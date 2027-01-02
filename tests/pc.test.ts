import {afterAll,describe,expect,setSystemTime,test} from 'bun:test';
import {GlobalRegistrator} from '@happy-dom/global-registrator';
GlobalRegistrator.register({url:'http://localhost/'});
afterAll(()=>GlobalRegistrator.unregister());
const {PcSection,awayText,celsius,heat,useText,valueText}=await import('../src/pc');
const {discover}=await import('../src/discover');

const e=(state:string,unit?:string)=>({entity_id:'x',state,attributes:unit?{unit_of_measurement:unit}:{}}) as any;
const config={name:'Desk PC',temperature:'temp',memory:'mem',idle:'idle',load:'load',readings:[{entity:'down',name:'Download'},{entity:'d',name:'D: used',warn:90}],sleep:'button.sleep',lock:'button.lock',restart:'button.restart',wake:'button.wake'};
const ON={temp:e('27','°C'),mem:e('52.4','%'),idle:e('20','s'),load:e('2','%'),down:e('0.56','Mbit/s'),d:e('92.1','%')};
const OFF=Object.fromEntries(Object.keys(ON).map(k=>[k,e('unavailable')]));
const BUTTONS={'button.sleep':e('unknown'),'button.lock':e('unknown'),'button.restart':e('unknown'),'button.wake':e('unknown')};
function make(states:Record<string,any>=ON,c:any=config){
  const calls:unknown[][]=[],seen:any[]=[];const card=new PcSection(c,(...a:unknown[])=>calls.push(a));(card as any).model.update=(s:unknown)=>seen.push(s);
  const set=(s:Record<string,any>,connected=true)=>{card.data={states:{...BUTTONS,...s},connection:{connected},locale:{language:'en-US'}} as any;};set(states);
  const root=card.element;const buttons=()=>[...root.querySelectorAll<HTMLButtonElement>('.climate-mode')].filter(b=>!b.hidden);
  return {root,calls,seen,set,buttons,state:()=>root.querySelector('.device-state')!.textContent,tap:(label:string)=>buttons().find(b=>b.textContent===label)!.click()};
}
describe('computer card',()=>{
  test('shows the readings, with a full drive in red',()=>{
    const {root,state,buttons,seen}=make();expect(state()).toBe('On · in use');expect(root.querySelector('.purifier-facts')!.textContent).toContain('27°CGraphics cardCool52%Memory used');
    expect([...root.querySelectorAll('.extra-reading')].map(b=>b.textContent)).toEqual(['0.6 Mb/sDownload','92%D: used']);
    expect([...root.querySelectorAll('.extra-reading .attention')].map(b=>b.textContent)).toEqual(['92%']);
    expect(buttons().map(b=>b.textContent)).toEqual(['Sleep','Lock','Restart']);expect(seen[0]).toMatchObject({on:true,temp:27,color:heat(27).color});
  });
  test('temperatures are in °C also in a house that uses °F',()=>{expect(celsius(e('80.6','°F'))).toBe(27);expect(celsius(e('27','°C'))).toBe(27);expect(celsius(e('unknown','°C'))).toBeUndefined();expect([59,60,79,80].map(t=>heat(t).word)).toEqual(['Cool','Warm','Warm','Hot']);});
  test('idle time in any unit',()=>{expect(useText(e('299','s'))).toBe('On · in use');expect(useText(e('12','min'))).toBe('On · idle 12 min');expect(useText(e('7300','s'))).toBe('On · idle 2h');expect(useText(e('unknown'))).toBe('On');});
  test('network speeds keep the figures that matter',()=>{expect(['0','0.03','0.56','4.2','38.4','940.2'].map(v=>valueText({entity:'x',name:''},e(v,'Mbit/s'),'en-US'))).toEqual(['0 Mb/s','0.03 Mb/s','0.6 Mb/s','4.2 Mb/s','38 Mb/s','940 Mb/s']);expect(valueText({entity:'x',name:''},e('unavailable','Mbit/s'))).toBe('—');});
  test('sleep and restart need a second tap on the same button; lock does not',()=>{
    const {calls,tap,buttons}=make();tap('Sleep');expect(calls).toEqual([]);expect(buttons()[0].textContent).toBe('Tap again');
    tap('Restart');expect(calls).toEqual([]);expect(buttons().map(b=>b.textContent)).toEqual(['Sleep','Lock','Tap again']);
    tap('Tap again');expect(calls).toEqual([['button.restart','button','press',{entity_id:'button.restart'}]]);expect(buttons()[2].textContent).toBe('Restart');
    tap('Lock');expect(calls[1]).toEqual(['button.lock','button','press',{entity_id:'button.lock'}]);
  });
  test('a computer that went to sleep between the taps is not asked again',()=>{const {tap,set,buttons}=make();tap('Sleep');set(OFF);set(ON);expect(buttons()[0].textContent).toBe('Sleep');});
  test('asleep: only Wake, and it says how waking went',()=>{
    try{setSystemTime(new Date('2026-12-30T12:00:00Z'));const {root,calls,set,state,buttons,tap,seen}=make(OFF);
      expect(state()).toBe('Asleep or off');expect(buttons().map(b=>b.textContent)).toEqual(['Wake']);expect(root.querySelector<HTMLElement>('.extra-readings')!.hidden).toBe(true);expect(seen[0]).toMatchObject({on:false});
      tap('Wake');expect(calls).toEqual([['button.wake','button','press',{entity_id:'button.wake'}]]);expect(state()).toBe('Waking up…');expect(buttons()[0].disabled).toBe(true);
      setSystemTime(new Date('2026-12-30T12:01:31Z'));set(OFF);expect(state()).toBe('Did not wake up');expect(buttons()[0].disabled).toBe(false);
      set(ON);expect(state()).toBe('On · in use');set(OFF);expect(state()).toBe('Asleep or off');
    }finally{setSystemTime();}
  });
  test('tells sleep from hibernation by how long it has been away',()=>{
    const now=Date.parse('2026-12-31T12:00:00Z');const away=(minutes:number,c:any={...config,hibernate_after:120})=>awayText({states:{temp:{...OFF.temp,last_changed:new Date(now-minutes*60000).toISOString()},mem:{...OFF.mem,last_changed:new Date(now-minutes*60000).toISOString()}}} as any,c,now);
    expect([0,119,120,900].map(m=>away(m))).toEqual(['Asleep or off','Asleep or off','Hibernating or off','Hibernating or off']);
    expect(away(900,config)).toBe('Asleep or off');expect(awayText({states:{}} as any,{...config,hibernate_after:120},now)).toBe('Asleep or off');
  });
  test('without Home Assistant nothing can be pressed',()=>{const {set,state,buttons}=make();set(ON,false);expect(state()).toBe('Unavailable');expect(buttons().every(b=>b.disabled)).toBe(true);});
  test('a missing temperature is not taken for a cool one',()=>{const {root,seen}=make({...ON,temp:e('unknown')});expect(root.querySelector('.purifier-air')!.textContent).toBe('');expect(root.querySelector('.purifier-facts')!.textContent).toContain('—');expect(seen[0].temp).toBeUndefined();expect(seen[0].on).toBe(true);});
  test("a computer's own temperature is not its room's",()=>{
    const t={state:'80',attributes:{device_class:'temperature',unit_of_measurement:'°F'}};const reg=(platform:string)=>({area_id:'office',platform});
    const found=discover({states:{'sensor.a_gpu':{entity_id:'sensor.a_gpu',...t},'sensor.a_srv':{entity_id:'sensor.a_srv',...t},'sensor.b_room':{entity_id:'sensor.b_room',...t}},entities:{'sensor.a_gpu':reg('system_bridge'),'sensor.a_srv':reg('glances'),'sensor.b_room':reg('mqtt')},devices:{},areas:{office:{area_id:'office',name:'Office'}}} as any);
    expect(found.temperatures).toEqual({office:'sensor.b_room'});
  });
});
