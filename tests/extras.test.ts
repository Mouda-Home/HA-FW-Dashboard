import {describe,expect,test} from 'bun:test';
import {openingsText,readingText} from '../src/extras';
import {stepTarget} from '../src/climate';
const e=(state:string,unit?:string)=>({entity_id:'x',state,attributes:{unit_of_measurement:unit}});
describe('v2 extras',()=>{
  test('readings',()=>{expect(readingText(e('unknown','%'))).toBe('—');expect(readingText(e('76','%'))).toBe('76%');expect(readingText(e('2951','mi'),0,'en-US')).toBe('2,951 mi');expect(readingText(e('0.022','mg/m³'),3,'en-US')).toBe('0.022 mg/m³');});
  test('openings never claim an unknown door is closed',()=>{
    const list=[{entity:'a',name:'Trunk'},{entity:'b',name:'Hood'}];const hass=(a:string,b:string)=>({states:{a:e(a),b:e(b)}}) as any;
    expect(openingsText(hass('off','off'),list).text).toBe('Everything closed');
    expect(openingsText(hass('off','unknown'),list).text).toBe('1 of 2 closed, rest unknown');
    expect(openingsText(hass('on','off'),list)).toEqual({text:'Trunk open',open:true});
    expect(openingsText(hass('unknown','unknown'),list).text).toBe('No door data');
  });
  test('Fahrenheit thermostats without a step move by whole degrees',()=>{expect(stepTarget({entity_id:'c',state:'heat',attributes:{min_temp:61,max_temp:88}},75,1)).toBe(76);});
});
