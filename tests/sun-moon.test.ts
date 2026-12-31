import {afterAll,describe,expect,test} from 'bun:test';
import {GlobalRegistrator} from '@happy-dom/global-registrator';
GlobalRegistrator.register({url:'http://localhost/'});
afterAll(()=>GlobalRegistrator.unregister());
const {sunDay,sunIsUp,moonAngle,moonLit,moonName,moonPath,pathY,GROUND}=await import('../src/sun-moon');
const {FlatwhiteWeatherCard}=await import('../src/weather');
customElements.define('sun-moon-weather',class extends FlatwhiteWeatherCard{});
const at=(iso:string)=>Date.parse(iso);
/** Minutes between a computed time and the published one. */
const off=(value:number|undefined,iso:string)=>Math.abs(value!-at(iso))/6e4;

describe('sun',()=>{
  // Published times for London (Greenwich), which shares the tests' time zone.
  test('rises and sets when the almanac says',()=>{
    const june=sunDay(new Date(2026,5,21,12),51.48,0);expect(off(june.rise,'2026-06-21T03:43Z')).toBeLessThan(3);expect(off(june.set,'2026-06-21T20:21Z')).toBeLessThan(3);
    const december=sunDay(new Date(2026,11,21,12),51.48,0);expect(off(december.rise,'2026-12-21T08:04Z')).toBeLessThan(3);expect(off(december.set,'2026-12-21T15:53Z')).toBeLessThan(3);
  });
  test('the far north has days without a sunrise',()=>{const d=sunDay(new Date(2026,11,21,12),78,15);expect(d.rise).toBeUndefined();expect(d.set).toBeUndefined();expect(pathY(d.start,d,false)).toBeGreaterThan(GROUND);});
  test('the drawn path crosses the horizon at sunrise and sunset',()=>{const d=sunDay(new Date(2026,2,1,12),51.48,0);for(const t of [d.rise!,d.set!])expect(pathY(t,d,true)).toBeCloseTo(GROUND,3);expect(pathY((d.rise!+d.set!)/2,d,true)).toBeLessThan(GROUND);expect(pathY(d.start,d,false)).toBeGreaterThan(GROUND);expect(sunIsUp(d.start,51.48,0)).toBe(false);});
});
describe('moon',()=>{
  // Eclipses fix the exact moments of new and full moon.
  test('new and full at known eclipses',()=>{
    for(const iso of ['2024-04-08T18:21Z','2026-08-12T17:37Z']){const a=moonAngle(at(iso));expect(Math.min(a,360-a)).toBeLessThan(1);expect(moonName(a)).toBe('New moon');}
    for(const iso of ['2025-03-14T06:55Z','2026-03-03T11:38Z']){const a=moonAngle(at(iso));expect(Math.abs(a-180)).toBeLessThan(1);expect(moonLit(a)).toBeGreaterThan(.99);expect(moonName(a)).toBe('Full moon');}
  });
  test('names follow the cycle',()=>expect([45,90,135,225,270,315,359].map(moonName)).toEqual(['Waxing crescent','First quarter','Waxing gibbous','Waning gibbous','Last quarter','Waning crescent','New moon']));
  test('a waxing moon is lit on the right, on the left south of the equator',()=>{expect(moonPath(90,24,22)).toContain('0 0 1 24.00 46.00');expect(moonPath(90,24,22,true)).toContain('0 0 0 24.00 46.00');expect(moonPath(270,24,22)).toContain('0 0 0 24.00 46.00');});
});
describe('weather card',()=>{
  const mount=(config?:any)=>{const c=document.createElement('sun-moon-weather') as any;c.setConfig({entity:'weather.home'});c.hass={states:{'weather.home':{entity_id:'weather.home',state:'cloudy',attributes:{temperature:9}}},config,locale:{language:'en-US'},callService:async()=>{}};document.body.append(c);return c.shadowRoot.querySelector('.sky') as HTMLElement;};
  test('shows times and phase, for screen readers too',()=>{const sky=mount({latitude:51.48,longitude:0});expect(sky.hidden).toBe(false);expect(sky.getAttribute('aria-label')).toMatch(/^Sunrise \d+:\d\d.AM, Sunset \d+:\d\d.PM, .+, \d+% lit$/);expect(sky.querySelector('.passed')!.getAttribute('d')).toMatch(/^M0\.0 /);});
  test('stays out of the way without coordinates',()=>expect(mount().hidden).toBe(true));
});
