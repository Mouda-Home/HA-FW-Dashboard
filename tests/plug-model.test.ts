import {afterAll,afterEach,describe,expect,test} from 'bun:test';
import {GlobalRegistrator} from '@happy-dom/global-registrator';
GlobalRegistrator.register({url:'http://localhost/'});
afterAll(()=>GlobalRegistrator.unregister());
afterEach(()=>document.body.replaceChildren());
const {FlatwhiteHomeCard}=await import('../src/home');
if(!customElements.get('test-plug-model-home'))customElements.define('test-plug-model-home',FlatwhiteHomeCard);

const outdoor={style:'outdoor',room:'out',outlets:[{entity:'switch.l',name:'Left'},{entity:'switch.r',name:'Right'}]};
const strip={style:'strip',room:'lr',outlets:[{entity:'light.lamp',name:'Lamp'},null,{entity:'switch.c',name:'Charger'}]};
function home(switches:any,values:Record<string,string>){
  const calls:any[]=[];const hass=(v:Record<string,string>):any=>({states:Object.fromEntries(Object.entries(v).map(([id,state])=>[id,{entity_id:id,state,attributes:{}}])),entities:{},devices:{},areas:{},user:{is_admin:false},locale:{language:'en'},connection:{connected:true},config:{},callWS:async()=>({}),callService:async(...a:any[])=>{calls.push(a);}});
  const card:any=document.createElement('test-plug-model-home');
  card.setConfig({discover:false,new_year:false,rooms:[{id:'lr',name:'Living Room',icon:'mdi:sofa'},{id:'out',name:'Outdoor',icon:'mdi:tree'}],switches:{title:'Plugs',...switches}});
  document.body.append(card);card.hass=hass(values);
  return {card,calls,set:(v:Record<string,string>)=>{card.hass=hass(v);},all:(s:string)=>[...card.shadowRoot.querySelectorAll(s)] as HTMLElement[]};
}
const on={'switch.l':'on','switch.r':'off','light.lamp':'on','switch.c':'on','switch.x':'on'};
describe('plugs in 3D',()=>{
  test('the card is a plain list unless configured',()=>{const h=home({items:[{entity:'switch.x',name:'Fan'}]},on);expect(h.all('.switch-row')).toHaveLength(1);expect(h.all('.has-plugs, .plug-device')).toHaveLength(0);});
  test('each named outlet shows its own state, and the count covers the list too',()=>{
    const h=home({models:[outdoor,strip],items:[{entity:'switch.x',name:'Fan'}]},on);
    expect(h.all('.plug-name').map(e=>e.textContent)).toEqual(['LeftOn','RightOff','LampOn','ChargerOn']);expect(h.all('.switches-card .device-state')[0].textContent).toBe('4 on');
  });
  test('a tap switches that outlet, whatever kind of entity it is',()=>{
    const h=home({models:[outdoor,strip]},on);const hits=h.all('.plug-outlet') as HTMLButtonElement[];hits[1].click();hits[2].click();
    expect(h.calls).toEqual([['switch','turn_on',{entity_id:'switch.r'}],['light','turn_off',{entity_id:'light.lamp'}]]);
  });
  test('an offline plug fades and can\'t be tapped; the other one still works',()=>{
    const h=home({models:[outdoor,strip]},on);h.set({...on,'switch.l':'unavailable','switch.r':'unavailable'});
    expect(h.all('.plug-device').map(e=>e.classList.contains('gone'))).toEqual([true,false]);expect((h.all('.plug-outlet') as HTMLButtonElement[]).map(b=>b.disabled)).toEqual([true,true,false,false]);expect(h.all('.plug-name')[0].textContent).toBe('LeftUnavailable');
  });
  test('a room shows only its own plug',()=>{const h=home({models:[outdoor,strip]},on);h.card.room='out';h.card.hass={...h.card.data};const seen=h.all('.plug-device');expect(seen).toHaveLength(1);expect(seen[0].dataset.style).toBe('outdoor');});
  test('mistakes are refused',()=>{
    expect(()=>home({models:[{...outdoor,style:'wall'}]},on)).toThrow('style');expect(()=>home({models:[{...outdoor,outlets:[...outdoor.outlets,...outdoor.outlets]}]},on)).toThrow('1 to 2 outlets');expect(()=>home({models:[{style:'strip',outlets:[{entity:'switch.l'}]}]},on)).toThrow('entity and a name');
  });
});
