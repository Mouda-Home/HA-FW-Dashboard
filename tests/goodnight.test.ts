import {afterAll,afterEach,describe,expect,setSystemTime,test} from 'bun:test';
import {GlobalRegistrator} from '@happy-dom/global-registrator';
GlobalRegistrator.register({url:'http://localhost/'});
afterAll(()=>GlobalRegistrator.unregister());
const {GoodnightStrip,checkGoodnight,goodnightItems,goodnightTime}=await import('../src/goodnight');
afterEach(()=>{setSystemTime();});

const e=(state:string,attributes:Record<string,unknown>={})=>({entity_id:'x',state,attributes}) as any;
const at=(h:number,m=0)=>new Date(2026,11,30,h,m);
const sources={tvs:[{entity:'media_player.a',name:'Office TV'},{entity:'media_player.b',name:'Den TV'}],lights:[{entity:'light.a',name:'Lamp'},{entity:'switch.b',name:'Tree'}],vehicle:{name:'Accord',lock:'lock.car',openings:[{entity:'trunk',name:'Trunk'}],updated:'upd'},pc:{name:'Desk PC',memory:'mem',idle:'idle',sleep:'button.sleep'}};
const OFF={'media_player.a':e('off'),'media_player.b':e('off'),'light.a':e('off'),'switch.b':e('off'),'lock.car':e('locked'),trunk:e('off'),upd:e(at(21,14).toISOString()),mem:e('unavailable'),idle:e('unavailable'),'button.sleep':e('unavailable')};
const ON={...OFF,'media_player.a':e('on'),'light.a':e('on'),'switch.b':e('on'),'lock.car':e('unlocked'),mem:e('50'),idle:e('720',{unit_of_measurement:'s'}),'button.sleep':e('unknown')};
const hass=(states:Record<string,any>,connected=true)=>({states,connection:{connected},locale:{language:'en-US'}}) as any;
const tick=()=>new Promise(r=>setTimeout(r,0));
function make(states:Record<string,any>=ON,ok=true){
  setSystemTime(at(22));const calls:any[]=[],went:string[]=[];const strip=new GoodnightStrip(async c=>{calls.push(c);return ok;},t=>went.push(t));
  const set=(s:Record<string,any>,connected=true)=>strip.update({},sources as any,hass(s,connected));set(states);const root=strip.element;
  const row=(key:string)=>root.querySelector<HTMLElement>(`[data-key="${key}"]`);
  return {root,calls,went,set,row,off:(key:string)=>row(key)!.querySelector<HTMLButtonElement>('.activity-control')!,all:root.querySelector<HTMLButtonElement>('.goodnight-all')!,titles:()=>[...root.querySelectorAll('.activity-title')].map(x=>x.textContent),head:()=>root.querySelector('h2')!.textContent,detail:()=>root.querySelector('.goodnight-detail')!.textContent};
}
describe('goodnight check',()=>{
  test('hours cross midnight',()=>{expect([19,20,23,0,3,4,12].map(h=>goodnightTime({},at(h)))).toEqual([false,true,true,true,true,false,false]);expect(goodnightTime({from:'18:30',until:'23:00'},at(18,29))).toBe(false);expect(goodnightTime({from:'18:30',until:'23:00'},at(18,30))).toBe(true);});
  test('refuses times it cannot read',()=>{expect(()=>checkGoodnight({from:1200} as any)).toThrow('goodnight.from');expect(()=>checkGoodnight({until:'25:00'})).toThrow('goodnight.until');checkGoodnight({});checkGoodnight(undefined);});
  test('lists what is on or open',()=>{const {titles,root,detail}=make();expect(titles()).toEqual(['Accord unlocked','Office TV on','2 lights on','Desk PC awake']);expect(detail()).toBe('4 things still on or open');expect(root.textContent).toContain('As of 9:14');expect(root.textContent).toContain('Idle 12 min');});
  test('the car can only be looked at',()=>{const {off,row,went,calls}=make({...ON,trunk:e('on')});expect(off('car').hidden).toBe(true);expect(row('car')!.textContent).toContain('Trunk open');row('car')!.querySelector<HTMLButtonElement>('.activity-main')!.click();expect(went).toEqual(['.vehicle-card']);expect(calls).toEqual([]);expect(goodnightItems(hass(ON),sources as any).items[0].off).toBeUndefined();});
  test('a TV goes off with one tap and is not asked twice, which could turn it back on',()=>{const {off,calls,row,set}=make();off('tv-media_player.a').click();off('tv-media_player.a').click();expect(calls).toEqual([{domain:'media_player',service:'turn_off',entity_id:'media_player.a'}]);expect(row('tv-media_player.a')!.textContent).toContain('Turning off…');
    setSystemTime(new Date(at(22).getTime()+46000));set(ON);expect(row('tv-media_player.a')!.textContent).toContain('Still on');expect(off('tv-media_player.a').disabled).toBe(false);});
  test('lights go off by kind',()=>{const {off,calls}=make();off('lights').click();expect(calls).toEqual([{domain:'light',service:'turn_off',entity_id:['light.a']},{domain:'switch',service:'turn_off',entity_id:['switch.b']}]);});
  test('the computer needs a second tap',()=>{const {off,calls,row}=make();off('pc').click();expect(calls).toEqual([]);expect(row('pc')!.textContent).toContain('Tap again');off('pc').click();expect(calls).toEqual([{domain:'button',service:'press',entity_id:'button.sleep'}]);});
  test('turn all off names what it covers, then does it on the second tap',()=>{const {all,calls,detail,set}=make();all.click();expect(calls).toEqual([]);expect(detail()).toBe('Turns off Office TV and 2 lights, and puts Desk PC to sleep');all.click();expect(calls.map(c=>c.domain)).toEqual(['media_player','light','switch','button']);
    set(OFF);expect(all.hidden).toBe(true);});
  test('a change between the two taps asks again',()=>{const {all,calls,set}=make();all.click();set({...ON,'media_player.b':e('on')});expect(all.textContent).toBe('Turn all off');all.click();expect(calls).toEqual([]);});
  test('a call that fails can be tried again',async()=>{const {off}=make(ON,false);off('lights').click();expect(off('lights').disabled).toBe(true);await tick();expect(off('lights').disabled).toBe(false);});
  test('nothing left on',()=>{const {head,detail}=make(OFF);expect(head()).toBe('All set for the night');expect(detail()).toBe('Accord locked, TVs off, lights off, Desk PC asleep or off');});
  test('a car that does not report is never called locked',()=>{const {head,detail}=make({...OFF,'lock.car':e('unavailable')});expect(head()).toBe('Nothing left on');expect(detail()).toContain("Can't check: Accord");expect(detail()).not.toContain('locked');});
  test('a chosen climate unit goes off with one tap',()=>{
    const s={...sources,climate:[{entity:'climate.down',name:'Downstairs HVAC'}]} as any;const unit=(state:string,a={})=>goodnightItems(hass({...OFF,'climate.down':e(state,a)}),s);
    expect(unit('cool',{temperature:74,supported_features:385}).items).toMatchObject([{title:'Downstairs HVAC on',detail:'Cool to 74°',off:[{domain:'climate',service:'turn_off',entity_id:'climate.down'}]}]);
    expect(unit('cool',{supported_features:1,hvac_modes:['off','cool']}).items[0].off).toEqual([{domain:'climate',service:'set_hvac_mode',entity_id:'climate.down',data:{hvac_mode:'off'}}]);
    expect(unit('cool',{supported_features:1,hvac_modes:['cool']}).items[0].off).toBeUndefined();
    expect(unit('off').fine).toContain('Downstairs HVAC off');expect(unit('unavailable').unknown).toEqual(['Downstairs HVAC']);
    expect(()=>checkGoodnight({climate:'climate.down'} as any)).toThrow('goodnight.climate');
  });
  test('hidden while Home Assistant is away',()=>{const {root,set}=make();expect(root.hidden).toBe(false);set(ON,false);expect(root.hidden).toBe(true);});
});
