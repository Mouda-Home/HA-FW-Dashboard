import {afterAll,describe,expect,test} from 'bun:test';
import {GlobalRegistrator} from '@happy-dom/global-registrator';
GlobalRegistrator.register({url:'http://localhost/'});
afterAll(()=>GlobalRegistrator.unregister());
const {ClimateSection,ClimateControls}=await import('../src/climate');
const {fanSpeed,splitState}=await import('../src/split-model');

const c={entity:'climate.a',name:'AC',room:'bedroom',fan:'fan',model:{vertical_swing:'v',horizontal_swing:'h'}};
const hass=(state:string,attributes:Record<string,unknown>={},others:Record<string,string>={}):any=>({states:{'climate.a':{entity_id:'climate.a',state,attributes:{hvac_modes:['off','cool','heat'],min_temp:61,max_temp:88,temperature:70,current_temperature:75,...attributes}},...Object.fromEntries(Object.entries({fan:'Auto',v:'off',h:'off',...others}).map(([id,state])=>[id,{entity_id:id,state,attributes:{}}]))},connection:{connected:true}});
function section(h:any,config:any=c){
  const controls=new ClimateControls(()=>h,()=>{},()=>{});const s=new ClimateSection([config],controls,{title:'Climate',roomName:()=>'Bedroom',hidden:new Set()});
  const seen:any[]=[];const model=(s as any).tiles[0].model;if(model)model.update=(x:unknown)=>seen.push(x);s.data=h;return {root:s.element,seen,controls,s};
}
describe('mini split model',()=>{
  test('the tile is unchanged unless configured',()=>{
    const {root}=section(hass('cool'),{...c,model:undefined});expect(root.querySelector('.split-model')).toBeNull();
    expect([...root.querySelector('.climate-tile')!.children].slice(0,4).map(e=>e.className)).toEqual(['tile-top','device-name','climate-room','climate-now']);
    expect(root.querySelector('.tile-top .device-state')!.textContent).toBe('Cool to 70°');
  });
  test('with the model, the name, room, temperature and state stand beside it',()=>{
    expect([...section(hass('cool')).root.querySelector('.split-facts')!.children].map(e=>e.textContent)).toEqual(['AC','Bedroom','75° now','Cool to 70°']);
  });
  test('cooling is blue and heating is orange',()=>{
    expect(splitState(hass('cool'),c).tone).toBe('cool');expect(splitState(hass('heat'),c).tone).toBe('heat');expect(splitState(hass('dry'),c).tone).toBe('dry');expect(splitState(hass('fan_only'),c).tone).toBe('fan');
  });
  test('Auto follows what the unit says, else where the room has to go',()=>{
    expect(splitState(hass('heat_cool',{hvac_action:'heating'}),c).tone).toBe('heat');
    expect(splitState(hass('auto'),c).tone).toBe('cool');expect(splitState(hass('auto',{current_temperature:60}),c).tone).toBe('heat');
    expect(splitState(hass('auto',{current_temperature:undefined}),c).tone).toBe('fan');expect(splitState(hass('auto',{hvac_action:'idle'}),c)).toMatchObject({tone:'fan',idle:true});
  });
  test('the fan speed orders as its names do',()=>{
    const all=['Quiet','Low','Medium low','Medium','Medium high','High','Strong'].map(fanSpeed);expect(all).toEqual([...all].sort((a,b)=>a-b));expect(new Set(all).size).toBe(7);
    expect(fanSpeed('medium_low')).toBe(fanSpeed('Medium-low'));expect(fanSpeed('Auto')).toBe(50);expect(fanSpeed(undefined)).toBe(50);expect(fanSpeed('80%')).toBe(80);
  });
  test('the louvers move only with their own switch, and only while on',()=>{
    expect(splitState(hass('cool',{},{v:'on'}),c)).toMatchObject({vertical:true,horizontal:false});expect(splitState(hass('cool',{},{h:'on'}),c)).toMatchObject({vertical:false,horizontal:true});
    expect(splitState(hass('off',{},{v:'on',h:'on'}),c)).toMatchObject({on:false,vertical:false,horizontal:false});
    expect(splitState(hass('cool',{swing_mode:'both'}),{entity:'climate.a',model:{}})).toMatchObject({vertical:true,horizontal:true});
  });
  test('an unavailable unit is drawn as off',()=>{
    expect(section(hass('unavailable')).seen[0].on).toBe(false);const h=hass('cool');h.connection.connected=false;expect(section(h).seen[0].on).toBe(false);
  });
  test('the display follows a tap before the unit answers',()=>{
    const h=hass('cool');const {controls,s,seen}=section(h);controls.nudge('climate.a','temperature',1);s.data=h;expect(seen.at(-1).target).toBe(71);controls.power('nothing');clearTimeout((controls as any).edits.get('climate.a').timer);
  });
});
