import {afterAll,afterEach,describe,expect,test} from 'bun:test';
import {GlobalRegistrator} from '@happy-dom/global-registrator';
GlobalRegistrator.register({url:'http://localhost/'});
afterAll(()=>GlobalRegistrator.unregister());
afterEach(()=>{document.body.replaceChildren();localStorage.clear();});
const {sceneFor,layersFor,WeatherBackdrop}=await import('../src/weather-backdrop');
const {FlatwhiteHomeCard}=await import('../src/home');
customElements.define('weather-backdrop-home',class extends FlatwhiteHomeCard{});
const weather=(state:string)=>({entity_id:'weather.home',state,attributes:{}}) as any;

function home(state:string,sun:string,config:any={weather:'weather.home'}){
  const card=document.createElement('weather-backdrop-home') as any;card.setConfig({discover:false,rooms:[],lights:[],/* only the page around the cards matters here */customise:{overview:{hidden:['weather']}},...config});document.body.append(card);
  const set=(s:string,sunState=sun)=>{card.hass={states:{'weather.home':weather(s),'sun.sun':{entity_id:'sun.sun',state:sunState,attributes:{}}},entities:{},devices:{},areas:{},floors:{},locale:{language:'en'},connection:{connected:true},callWS:async()=>({}),callService:async()=>{}};};
  set(state);const root=card.shadowRoot as ShadowRoot;
  return {card,set,root,page:()=>root.querySelector('.home')!,layer:()=>root.querySelector<HTMLElement>('.bd-weather-layer')!};
}
describe('weather backdrop',()=>{
  test('stars only at night, sun only by day',()=>{
    expect(layersFor(sceneFor(weather('clear-night'),false)!)).toContain('stars');
    expect(layersFor(sceneFor(weather('partlycloudy'),true)!)).toContain('stars');
    expect(layersFor(sceneFor(weather('sunny'),false)!)).toEqual(['sun']);
  });
  test('gusts only when it is windy',()=>{expect(layersFor(sceneFor(weather('windy'),false)!)).toContain('gusts');expect(layersFor(sceneFor(weather('partlycloudy'),false)!)).not.toContain('gusts');});
  test('unknown weather draws nothing',()=>{for(const s of ['unavailable','unknown',''])expect(sceneFor(weather(s),false)).toBeUndefined();expect(sceneFor(undefined,true)).toBeUndefined();});
  test('layers are kept while the weather stays the same and dropped when hidden',()=>{
    const b=new WeatherBackdrop();const rain=sceneFor(weather('rainy'),false)!;b.update(rain,false);const first=b.front.firstChild;b.update({...rain},false);expect(b.front.firstChild).toBe(first);b.update(undefined,false);expect(b.front.childElementCount).toBe(0);
  });
  test('the page follows the weather and keeps the last sky through a gap',()=>{
    const h=home('snowy','above_horizon');expect(h.page().classList.contains('bd-weather')).toBe(true);expect(h.root.querySelectorAll('.wx-snow').length).toBe(2);
    h.set('unavailable');expect(h.layer().dataset.sky).toBe('snow');h.set('pouring','below_horizon');expect(h.root.querySelectorAll('.wx-snow').length).toBe(0);expect(h.layer().dataset.time).toBe('night');
  });
  test('stone shows until the weather is known',()=>{const h=home('unavailable','above_horizon');expect(h.page().classList.contains('no-weather')).toBe(true);h.set('sunny');expect(h.page().classList.contains('no-weather')).toBe(false);});
  test('a background picked before stays, with no weather layers running',()=>{
    localStorage.setItem('flatwhite-home',JSON.stringify({backdrop:'coffee'}));const h=home('rainy','above_horizon');expect(h.page().classList.contains('bd-coffee')).toBe(true);expect(h.root.querySelector('.bd-weather-front')!.childElementCount).toBe(0);
    h.root.querySelector<HTMLButtonElement>('.swatch-weather')!.click();expect(h.root.querySelectorAll('.wx-rain').length).toBe(2);
  });
  test('no weather entity: stone, and no weather choice',()=>{const h=home('rainy','above_horizon',{});expect(h.page().classList.contains('bd-stone')).toBe(true);expect(h.root.querySelector('.swatch-weather')).toBeNull();});
});
