import {afterAll,describe,expect,test} from 'bun:test';
import {GlobalRegistrator} from '@happy-dom/global-registrator';
GlobalRegistrator.register({url:'http://localhost/'});
afterAll(()=>GlobalRegistrator.unregister());
const {VehicleSection}=await import('../src/extras');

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
