import {afterAll,afterEach,describe,expect,setSystemTime,test} from 'bun:test';
import {GlobalRegistrator} from '@happy-dom/global-registrator';
GlobalRegistrator.register({url:'http://localhost/'});
afterAll(()=>GlobalRegistrator.unregister());
afterEach(()=>{document.body.replaceChildren();setSystemTime();});
const {DAY_MS,curve,hours,liveValue,points,runs,samples,scale,summary}=await import('../src/history-data');
const {FlatwhiteHistoryPopup,openGraph}=await import('../src/history-popup');
const {PurifierSection,VehicleSection}=await import('../src/extras');
const {PcSection}=await import('../src/pc');
customElements.define('fw-history-test',FlatwhiteHistoryPopup);

const MIN=6e4,from=1.8e12,to=from+DAY_MS;
const row=(t:number,s:string,a?:any)=>({s,a,lu:t/1000});
const entity=(state:string,unit?:string,attributes={})=>({entity_id:'sensor.x',state,attributes:{unit_of_measurement:unit,...attributes}}) as any;

describe('history arithmetic',()=>{
  test('rows become samples; the first one starts with the day and unavailable is a gap',()=>{
    expect(samples([row(from-9e6,'20'),row(from+MIN,'20'),row(from+2*MIN,'unavailable'),row(from+3*MIN,'21.5')],{entity:'x'},from)).toEqual([{t:from,v:20},{t:from+2*MIN,v:undefined},{t:from+3*MIN,v:21.5}]);
  });
  test('°F becomes °C where a card shows °C, a failed ping is no reading, and a climate device is read by attribute',()=>{
    expect(samples([row(from,'212')],{entity:'x',celsius:true},from,'°F')[0].v).toBe(100);expect(liveValue(entity('50','°C'),{entity:'x',celsius:true})).toBe(50);
    expect(liveValue(entity('1800000','ms'),{entity:'x',limit:60000})).toBeUndefined();
    const g={entity:'x',attribute:'current_temperature'};expect(samples([row(from,'cool',{current_temperature:71})],g,from)[0].v).toBe(71);expect(liveValue(entity('cool',undefined,{current_temperature:72}),g)).toBe(72);expect(liveValue(entity('unavailable',undefined,{current_temperature:72}),g)).toBeUndefined();
  });
  test('the average counts how long each value held',()=>{
    const s=summary([{t:from,v:10},{t:from+DAY_MS/4,v:20},{t:from+DAY_MS/2}],to)!;expect(s.average).toBe(15);expect(s.low).toEqual({v:10,t:from});expect(s.high).toEqual({v:20,t:from+DAY_MS/4});expect(summary([{t:from}],to)).toBeUndefined();
  });
  test('five-minute points keep a short spike in the band, and gaps open',()=>{
    const p=points([{t:from,v:40},{t:from+60*MIN,v:90},{t:from+61*MIN,v:40},{t:from+120*MIN},{t:from+180*MIN,v:40}],from,to);
    expect(p).toHaveLength(288);expect(p[12].max).toBe(90);expect(p[12].min).toBe(40);expect(p[12].v!).toBeLessThan(50);expect(p[30].v).toBeUndefined();expect(p[200].v).toBeCloseTo(40);expect(runs(p).map(r=>r.length)).toEqual([24,252]);
  });
  test('axis: round values around the data, never below zero for a positive reading or above 100%',()=>{
    expect(scale(68,72,'°F')).toEqual([68,70,72]);expect(scale(71,71,'°F').length).toBeGreaterThan(2);
    expect(scale(0,3,'%')[0]).toBe(0);expect(Math.max(...scale(97,100,'%'))).toBe(100);expect(scale(.021,.024)[0]).toBeGreaterThan(0);expect(scale(0,0).every(Number.isFinite)).toBe(true);
    for(const [a,b] of [[1,2],[-7,13],[0,940],[.5,.52]]){const s=scale(a,b);expect(s[0]).toBeLessThanOrEqual(a);expect(s[s.length-1]).toBeGreaterThanOrEqual(b);}
  });
  test('the curve stays level through a peak and draws a lone point',()=>{expect(curve([[0,10],[3,0],[6,10]])).toBe('M0.0 10.0C1.0 6.7 2.0 0.0 3.0 0.0C4.0 0.0 5.0 6.7 6.0 10.0');expect(curve([[1,2]])).toBe('M1.0 2.0h0');expect(curve([])).toBe('');});
  test('hour labels fall on the clock',()=>{const h=hours(from,to,6);expect(h).toHaveLength(4);for(const t of h){expect(new Date(t).getHours()%6).toBe(0);expect(new Date(t).getMinutes()).toBe(0);}});
});

const flush=()=>new Promise(r=>setTimeout(r,0));
function setup(answer:(m:any)=>any,state=entity('71','°F')){
  const popup=new FlatwhiteHistoryPopup();document.body.append(popup);const asked:any[]=[];
  const hass=(e=state)=>({states:{'sensor.x':e},connection:{connected:true},locale:{language:'en-US'},callService:async()=>{},callWS:async(m:any)=>{asked.push(m);return answer(m);}}) as any;
  const $=(s:string)=>popup.shadowRoot!.querySelector<HTMLElement>(s)!;return {popup,hass,asked,$};
}
const graph={entity:'sensor.x',name:'Temperature',device:'Purifier'};
const day=()=>({'sensor.x':[row(Date.now()-DAY_MS,'68'),row(Date.now()-DAY_MS/2,'74')]});

describe('24-hour graph popup',()=>{
  test('asks only for this entity, then shows the line, the current value and the extremes',async()=>{
    const {popup,hass,asked,$}=setup(day);expect(popup.show(graph,hass(),true)).toBe(true);expect($('dialog').className).toBe('dark');expect($('.message').textContent).toBe('Loading…');await flush();
    expect(asked[0]).toMatchObject({entity_ids:['sensor.x'],no_attributes:true,minimal_response:true});expect($('h2').textContent).toBe('Temperature');expect($('.device').textContent).toBe('Purifier · Last 24 hours');expect($('.now').textContent).toBe('71°F');
    expect([...popup.shadowRoot!.querySelectorAll('.stat-value')].map(e=>e.textContent)).toEqual(['68°F','71°F','74°F']);expect(popup.shadowRoot!.querySelectorAll('.line')).toHaveLength(1);expect($('.message').hidden).toBe(true);
  });
  test('a new value moves it on while it is open',async()=>{const {popup,hass,$}=setup(day);popup.show(graph,hass(),true);await flush();popup.update(hass(entity('80','°F')),false);expect($('.now').textContent).toBe('80°F');expect($('.stat:last-child .stat-value').textContent).toBe('80°F');expect($('dialog').className).toBe('light');});
  test('arrow keys read it',async()=>{const {popup,hass,$}=setup(day);popup.show(graph,hass(),true);await flush();$('.plot').dispatchEvent(new KeyboardEvent('keydown',{key:'Home'}));expect($('.tip').hidden).toBe(false);expect($('.tip strong').textContent).toBe('68°F');expect($('.plot').getAttribute('aria-valuetext')).toContain('68°F');});
  test('says when there is nothing, or when it failed',async()=>{
    const a=setup(()=>({}));a.popup.show(graph,a.hass(),true);await flush();expect(a.$('.message').textContent).toBe('No readings in the last 24 hours');
    const b=setup(()=>{throw new Error('no');});b.popup.show(graph,b.hass(),true);await flush();expect(b.$('.message').textContent).toContain("Couldn't load");
  });
  test('an answer that arrives after closing, or for another number, is dropped',async()=>{
    let release=(_:any)=>{};const {popup,hass,$}=setup(()=>new Promise(r=>{release=r;}));popup.show(graph,hass(),true);const first=release;popup.show({...graph,name:'Humidity'},hass(),true);first(day());await flush();expect(popup.shadowRoot!.querySelector('.line')).toBeNull();
    release(day());await flush();expect($('.line')).not.toBeNull();$('.close').click();expect(popup.open).toBe(false);
  });
  test('words are left to Home Assistant, and More details opens its dialog',async()=>{
    const {popup,hass,$}=setup(day);expect(popup.show(graph,hass(entity('good')),true)).toBe(false);const seen:any[]=[];document.body.addEventListener('hass-more-info',(e:any)=>seen.push(e.detail.entityId));
    popup.show(graph,hass(),true);await flush();$('.more').click();expect(seen).toEqual(['sensor.x']);expect(popup.open).toBe(false);
  });
});

describe('what opens it',()=>{
  const seen=(card:HTMLElement,handled=true)=>{const graphs:any[]=[],info:string[]=[];const host=document.createElement('div');host.append(card);document.body.append(host);host.addEventListener('flatwhite-v2-graph',(e:any)=>{graphs.push(e.detail);if(handled)e.preventDefault();});host.addEventListener('hass-more-info',(e:any)=>info.push(e.detail.entityId));return {graphs,info};};
  test('without a dashboard to draw it, Home Assistant answers',()=>{const div=document.createElement('div');const {info}=seen(div,false);openGraph(div,graph);expect(info).toEqual(['sensor.x']);});
  test('purifier, car and computer numbers',()=>{
    const p=new PurifierSection({entity:'fan.p',name:'Purifier',readings:[{entity:'sensor.t',name:'Temperature',digits:1}],model:{air_quality:'sensor.aqi'}},()=>{}).element;let s=seen(p);p.querySelector<HTMLElement>('.extra-reading')!.click();p.querySelector<HTMLElement>('.purifier-fact')!.click();
    expect(s.graphs).toEqual([{entity:'sensor.t',name:'Temperature',device:'Purifier',digits:1},{entity:'sensor.aqi',name:'Air quality',device:'Purifier'}]);expect(s.info).toEqual([]);
    const v=new VehicleSection({name:'Car',fuel:'sensor.f',range:'sensor.r'}).element;s=seen(v);v.querySelectorAll<HTMLElement>('.vehicle-line button').forEach(b=>b.click());expect(s.graphs.map(g=>g.entity)).toEqual(['sensor.f','sensor.r']);
    const c=new PcSection({name:'PC',temperature:'sensor.gpu',memory:'sensor.m'},()=>{}).element;s=seen(c);c.querySelectorAll<HTMLElement>('.purifier-fact').forEach(b=>b.click());expect(s.graphs.map(g=>[g.entity,g.celsius])).toEqual([['sensor.gpu',true],['sensor.m',false]]);
  });
});
