import {afterAll,describe,expect,test} from 'bun:test';
import {applyEdits,customiseYaml} from '../src/customise';
import {GlobalRegistrator} from '@happy-dom/global-registrator';
GlobalRegistrator.register({url:'http://localhost/'});
afterAll(()=>GlobalRegistrator.unregister());
const {ServerSection,arrangeMonitors,findMonitors,serverText}=await import('../src/server');

type M=[name:string,state:string,ms?:string,type?:string];
function hass(list:M[]){
  const states:any={},entities:any={},devices:any={};
  list.forEach(([name,state,ms='12',type='http'],i)=>{const d=`d${i}`;devices[d]={name};
    for(const [key,value,unit] of [['status',state],['response_time',ms,'ms'],['type',type]] as const){const id=`sensor.m${i}_${key}`;states[id]={entity_id:id,state:value,attributes:unit?{unit_of_measurement:unit}:{}};entities[id]={entity_id:id,platform:'uptime_kuma',translation_key:key,device_id:d};}});
  return {states,entities,devices,connection:{connected:true},locale:{language:'en-US'}} as any;
}
const headline=(list:M[])=>{const h=hass(list);return serverText(findMonitors(h),h);};

describe('server health',()=>{
  test('finds each monitor by its device, sorted by name, without groups or hidden ones',()=>{
    const h=hass([['Uptime','up'],['Immich','up'],['All apps','up','','group'],['Old','up']]);h.entities['sensor.m3_status'].hidden=true;h.devices.d0.name_by_user='Backup';
    expect(findMonitors(h).map((m:any)=>[m.name,m.status,m.response])).toEqual([['Backup','sensor.m0_status','sensor.m0_response_time'],['Immich','sensor.m1_status','sensor.m1_response_time']]);
  });
  test('a chosen list keeps its order and names',()=>{
    const h=hass([['Immich','up'],['Plex','up']]);
    expect(findMonitors(h,[{entity:'sensor.m1_status',name:'Movies'},{entity:'sensor.m0_status'}]).map((m:any)=>m.name)).toEqual(['Movies','Immich']);
  });
  test('headline',()=>{
    expect(headline([['A','up'],['B','up']])).toEqual({text:'All 2 running',level:'ok'});
    expect(headline([['A','up'],['Immich','down']])).toEqual({text:'Immich is down',level:'down'});
    expect(headline([['A','down'],['B','down'],['C','up']])).toEqual({text:'2 of 3 down',level:'down'});
    expect(headline([['A','up'],['B','pending']])).toEqual({text:'1 of 2 running',level:'unsure'});
  });
  test('missing readings never count as running',()=>{
    expect(headline([['A','up'],['B','unavailable']])).toEqual({text:'1 of 2 running',level:'unsure'});
    expect(headline([['A','unavailable'],['B','unavailable']])).toEqual({text:'No reading from Uptime Kuma',level:'unsure'});
    expect(headline([])).toEqual({text:'No monitors found',level:'unsure'});
    const h=hass([['A','up']]);h.connection.connected=false;expect(serverText(findMonitors(h),h).level).toBe('unsure');
  });
  test('tiles say the state in words and follow new monitors',()=>{
    const s=new ServerSection({});const h=hass([['Immich','up','84.4'],['Plex','down',''],['Sonarr','maintenance']]);s.data=h;
    const read=()=>[...s.element.querySelectorAll('.server-app')].map(x=>[x.querySelector('.server-name')!.textContent,x.querySelector('.extra-label')!.textContent,(x as HTMLElement).dataset.state]);
    expect(read()).toEqual([['Immich','84 ms','up'],['Plex','Down','down'],['Sonarr','Maintenance','maintenance']]);
    expect(s.element.classList.contains('down')).toBe(true);
    const tile=s.element.querySelector('.server-app');s.data={...h,states:{...h.states}};expect(s.element.querySelector('.server-app')).toBe(tile);
    s.data=hass([['Immich','up'],['Plex','up'],['Sonarr','up'],['Vault','up']]);expect(read().length).toBe(4);expect(s.element.classList.contains('down')).toBe(false);
  });
  test('a saved order comes first, the rest follow by name, and gone monitors are ignored',()=>{
    const h=hass([['Immich','up'],['Plex','up'],['Glances','up']]);const names=(o?:string[])=>arrangeMonitors(findMonitors(h),o).map((m:any)=>m.name);
    expect(names()).toEqual(['Glances','Immich','Plex']);expect(names(['sensor.gone_status','sensor.m1_status'])).toEqual(['Plex','Glances','Immich']);
    const s=new ServerSection({},['sensor.m1_status']);s.data=h;expect(s.element.querySelector<HTMLElement>('.server-app')!.dataset.entity).toBe('sensor.m1_status');
  });
  test('the order is saved under customise and cleared when it is back to normal',()=>{
    const base={type:'x',server:{}};const next=applyEdits(base,[{kind:'serverOrder',order:['sensor.b','sensor.a']}]);
    expect(next).toEqual({...base,customise:{server:{order:['sensor.b','sensor.a']}}});expect(customiseYaml(next)).toContain('  server:\n    order:\n      - sensor.b');
    expect(applyEdits(next,[{kind:'serverOrder',order:[]}])).toEqual(base);
  });
  test('tapping a tile opens its history',()=>{
    const s=new ServerSection({});s.data=hass([['Immich','up']]);let id='';s.element.addEventListener('hass-more-info',e=>id=(e as CustomEvent).detail.entityId);
    s.element.querySelector<HTMLButtonElement>('.server-app')!.click();expect(id).toBe('sensor.m0_status');
  });
});
