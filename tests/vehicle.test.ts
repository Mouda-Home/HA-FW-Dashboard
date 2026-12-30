import {afterAll,describe,expect,test} from 'bun:test';
import {GlobalRegistrator} from '@happy-dom/global-registrator';
GlobalRegistrator.register({url:'http://localhost/'});
afterAll(()=>GlobalRegistrator.unregister());
const {VehicleSection}=await import('../src/extras');
import {paint} from '../src/vehicle-model';

const OLD='2026-12-23T15:00:00+00:00',NEW='2026-12-23T23:00:00+00:00';
function setup(id:string,button='unknown'){
  const calls:unknown[][]=[];let settle={resolve:()=>{},reject:(_:Error)=>{}};
  const hass=(updated=OLD)=>({states:{[id]:{entity_id:id,state:button,attributes:{}},'sensor.u':{entity_id:'sensor.u',state:updated,attributes:{}}},locale:{language:'en-US'},connection:{connected:true},
    callService:(...a:unknown[])=>{calls.push(a);return new Promise<void>((resolve,reject)=>{settle={resolve,reject};});}}) as any;
  const make=()=>{const s=new VehicleSection({name:'Accord',updated:'sensor.u',refresh:id});s.data=hass();return s;};
  const card=make();const b=card.element.querySelector<HTMLButtonElement>('.vehicle-refresh')!;
  return {card,b,calls,hass,make,text:()=>card.element.textContent!,finish:async(err?:Error)=>{err?settle.reject(err):settle.resolve();await new Promise(r=>setTimeout(r,0));}};
}
describe('vehicle refresh',()=>{
  test('no button unless configured',()=>{expect(new VehicleSection({name:'Accord'}).element.querySelector('button')).toBeNull();});
  test('presses only the refresh entity, once while the car is answering',async()=>{
    const v=setup('button.a');v.b.click();v.b.click();
    expect(v.calls).toEqual([['button','press',{entity_id:'button.a'}]]);expect(v.b.disabled).toBe(true);expect(v.text()).toContain('Asking the car');
    // Changing room rebuilds the card; the refresh is still running.
    expect(v.make().element.querySelector<HTMLButtonElement>('.vehicle-refresh')!.disabled).toBe(true);
    v.card.data=v.hass(NEW);await v.finish();
    expect(v.b.disabled).toBe(false);expect(v.text()).toContain('Updated');expect(v.text()).not.toContain('No new reading');
  });
  test('says so when nothing newer came back, until it does',async()=>{
    const v=setup('button.b');v.b.click();await v.finish();
    expect(v.text()).toContain('No new reading from the car');expect(v.b.disabled).toBe(false);
    v.card.data=v.hass(NEW);expect(v.text()).not.toContain('No new reading');
  });
  test('a failed call reports and can be retried',async()=>{
    const v=setup('button.c');let message='';v.card.element.addEventListener('hass-notification',(e:any)=>{message=e.detail.message;});
    v.b.click();await v.finish(new Error('offline'));
    expect(message).toContain('offline');expect(v.b.disabled).toBe(false);
  });
  test('disabled while the entity is unavailable',()=>{expect(setup('button.d','unavailable').b.disabled).toBe(true);});
});
describe('vehicle model',()=>{
  const make=(states:Record<string,string>)=>{const s=new VehicleSection({name:'Accord',lock:'k',model:{color:'#2f5575',lights:'l',running:'e'},openings:[{entity:'d',name:'Driver door',part:'left_front_door'},{entity:'w',name:'Rear window',part:'right_rear_window',optional:true}]});
    s.data={states:Object.fromEntries(Object.entries(states).map(([id,state])=>[id,{entity_id:id,state,attributes:{}}])),connection:{connected:true}} as any;return s.element;};
  const part=(root:HTMLElement,name:string)=>root.querySelector(`[data-part="${name}"]`)!.classList;
  test('no drawing unless configured',()=>{expect(new VehicleSection({name:'Accord'}).element.querySelector('svg')).toBeNull();});
  test('an open door and the lights show, and nothing else does',()=>{
    const root=make({d:'on',w:'off',l:'on'});expect(root.querySelectorAll('.open').length).toBe(1);expect(part(root,'left_front_door').contains('open')).toBe(true);
    expect(root.querySelector('svg')!.classList.contains('lights')).toBe(true);expect(root.textContent).toContain('Driver door open, lights on');
  });
  test('a window without a reading is unknown, not closed',()=>{
    const root=make({d:'off',w:'unknown',l:'off'});expect(part(root,'right_rear_window').contains('unknown')).toBe(true);
    expect(part(root,'left_front_door').contains('unknown')).toBe(false);expect(root.querySelector('.open')).toBeNull();expect(root.querySelector('svg')!.classList.contains('lights')).toBe(false);
  });
  test('a window that is not on the card is plain, not striped',()=>{
    const root=make({d:'off',w:'off',l:'off'});expect(root.querySelector('.unknown')).toBeNull();
  });
  test('the padlock and the engine sign follow the car, and an unknown lock shows no padlock',()=>{
    const shown=(root:HTMLElement,name:string)=>!root.querySelector<HTMLElement>(name)!.hidden;const lock=(root:HTMLElement)=>root.querySelector('.vehicle-lock')!.classList.contains('unlocked');
    const a=make({k:'locked',e:'on'});expect(shown(a,'.vehicle-lock')).toBe(true);expect(lock(a)).toBe(false);expect(shown(a,'.vehicle-exhaust')).toBe(true);expect(shown(a,'.vehicle-running')).toBe(true);
    const b=make({k:'unlocked',e:'off'});expect(lock(b)).toBe(true);expect(shown(b,'.vehicle-exhaust')).toBe(false);expect(shown(b,'.vehicle-running')).toBe(false);
    const c=make({k:'unavailable',e:'unknown'});expect(shown(c,'.vehicle-lock')).toBe(false);expect(shown(c,'.vehicle-exhaust')).toBe(false);
  });
  test('only a hex colour reaches the drawing',()=>{expect(paint('"><script>')).toEqual(paint());expect(paint('#2F5575').mid).toBe('#2f5575');});
});
