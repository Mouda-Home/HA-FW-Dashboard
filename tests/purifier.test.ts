import {afterAll,describe,expect,test} from 'bun:test';
import {GlobalRegistrator} from '@happy-dom/global-registrator';
GlobalRegistrator.register({url:'http://localhost/'});
afterAll(()=>GlobalRegistrator.unregister());
const {PurifierSection}=await import('../src/extras');
const {swing,AIR_COLORS}=await import('../src/purifier-model');

const model={air_quality:'aqi',category:'word',filter:'hepa',night:'night'};
const readings=[{entity:'aqi',name:'Air quality'},{entity:'pm',name:'PM2.5'},{entity:'hepa',name:'Filter left'}];
function make(fan:Record<string,unknown>={},states:Record<string,string>={},config:any={model}){
  const calls:unknown[][]=[];const card=new PurifierSection({entity:'fan.p',name:'Purifier',readings,...config},(...a)=>calls.push(a));const seen:any[]=[];
  const inner=(card as any).model;if(inner)inner.update=(s:unknown)=>seen.push(s);
  const {state='on',...attributes}=fan;const all={aqi:'8',word:'good',hepa:'43',night:'off',pm:'2',...states};
  card.data={states:{'fan.p':{entity_id:'fan.p',state,attributes:{percentage:40,supported_features:63,preset_modes:['auto','manual'],preset_mode:'auto',...attributes}},...Object.fromEntries(Object.entries(all).map(([id,state])=>[id,{entity_id:id,state,attributes:{}}]))},connection:{connected:true}} as any;
  return {root:card.element,seen:seen[0],calls};
}
describe('purifier model',()=>{
  test('the card is unchanged unless configured',()=>{
    const {root}=make({},{},{});expect(root.querySelector('.purifier-model')).toBeNull();expect(root.querySelectorAll('.extra-reading').length).toBe(3);
  });
  test('air quality and filter move beside the model instead of showing twice',()=>{
    const {root}=make();expect([...root.querySelectorAll('.extra-reading .extra-label')].map(e=>e.textContent)).toEqual(['PM2.5']);
    expect(root.querySelector('.purifier-facts')!.textContent).toContain('8Air qualityGood');expect(root.querySelector('.purifier-facts')!.textContent).toContain('43');
  });
  test('the model follows the fan, its direction and its swing',()=>{
    expect(make({oscillating:true,oscillation_span:180}).seen).toEqual({on:true,pct:40,sweep:180,back:false,night:false,low:false,aqi:8,color:AIR_COLORS.good});
    expect(make({oscillating:false,oscillation_span:180,direction:'reverse'}).seen).toMatchObject({sweep:0,back:true});
    expect(make({oscillating:true}).seen.sweep).toBe(90);
    expect(make({state:'off',oscillating:true}).seen).toMatchObject({on:false,sweep:0});
  });
  test('night mode, poor air and a filter at its end show',()=>{
    const {root,seen}=make({},{night:'on',word:'very_poor',aqi:'180',hepa:'10'});expect(seen).toMatchObject({night:true,low:true,aqi:180,color:AIR_COLORS.very_poor});
    expect(root.textContent).toContain('Very poor');expect(root.querySelector('.extra-gauge-fill')!.classList.contains('low')).toBe(true);
  });
  test('a missing reading is not taken for good air or an empty filter',()=>{
    const {root,seen}=make({},{word:'unknown',aqi:'unavailable',hepa:'unknown'});expect(seen).toMatchObject({low:false,aqi:undefined,color:undefined});
    expect(root.querySelector('.purifier-air')!.textContent).toBe('');expect(root.querySelector('.purifier-facts')!.textContent).toContain('—');
  });
  test('the power button still switches the fan',()=>{const {root,calls}=make();root.querySelector<HTMLButtonElement>('.power-toggle')!.click();expect(calls).toEqual([['fan.p','fan','turn_off',{entity_id:'fan.p'}]]);});
  test('the swing starts in the middle and stays within its angle',()=>{
    expect(swing(90,0)).toBe(0);for(let t=0;t<30;t+=.1){expect(Math.abs(swing(90,t))).toBeLessThanOrEqual(45);expect(swing(0,t)).toBeCloseTo(0);}
  });
});
