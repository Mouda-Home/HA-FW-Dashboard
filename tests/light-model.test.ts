import {afterAll,afterEach,describe,expect,test} from 'bun:test';
import {GlobalRegistrator} from '@happy-dom/global-registrator';
GlobalRegistrator.register({url:'http://localhost/'});
afterAll(()=>GlobalRegistrator.unregister());
afterEach(()=>document.body.replaceChildren());
const {FlatwhiteHomeCard}=await import('../src/home');
if(!customElements.get('test-light-model-home'))customElements.define('test-light-model-home',FlatwhiteHomeCard);

const hass=(state:string,attributes:Record<string,unknown>={}):any=>({states:{'light.a':{entity_id:'light.a',state,attributes}},entities:{},devices:{},areas:{},user:{is_admin:false},locale:{language:'en'},connection:{connected:true},config:{},callWS:async()=>({}),callService:async()=>{}});
function home(model?:any){
  const card:any=document.createElement('test-light-model-home');
  card.setConfig({discover:false,new_year:false,rooms:[{id:'lr',name:'Living Room',icon:'mdi:sofa'}],lights:[{entity:'light.a',name:'Lamp',room:'lr',...(model?{model}:{})}]});
  document.body.append(card);card.hass=hass('off');
  const seen:any[]=[];const drawn=card.lightTiles[0].model;if(drawn)drawn.update=(s:unknown)=>seen.push(s);
  return {card,seen,tile:card.shadowRoot.querySelector('.light-tile') as HTMLElement};
}
describe('a light in 3D',()=>{
  test('the tile is unchanged unless configured',()=>{
    const {tile}=home();expect(tile.querySelector('.lamp-model')).toBeNull();expect(tile.classList.contains('has-lamp')).toBe(false);
    expect(tile.querySelector('.tile-top .device-state')).not.toBeNull();
  });
  test('it shows the kind asked for',()=>{for(const style of ['lamp','tree'])expect(home({style}).tile.querySelector<HTMLElement>('.lamp-model')!.dataset.style).toBe(style);});
  test('it is lit only while the light is on, by its brightness',()=>{
    const {card,seen}=home({style:'lamp'});card.hass=hass('on');card.hass=hass('on',{brightness:51});card.hass=hass('off');card.hass=hass('unavailable');
    expect(seen).toEqual([{on:true,level:1},{on:true,level:.2},{on:false,level:1},{on:false,level:1}]);
  });
  test('an unknown style is refused',()=>{expect(()=>home({style:'candle'})).toThrow('model.style');});
});
