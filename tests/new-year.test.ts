import {afterAll,afterEach,describe,expect,setSystemTime,test} from 'bun:test';
import {GlobalRegistrator} from '@happy-dom/global-registrator';
GlobalRegistrator.register({url:'http://localhost/'});
afterAll(()=>GlobalRegistrator.unregister());
afterEach(()=>{document.body.replaceChildren();localStorage.clear();setSystemTime();});
const {newYearPhase,countdownText,NewYear}=await import('../src/new-year');
const {FlatwhiteHomeCard}=await import('../src/home');
customElements.define('new-year-home',class extends FlatwhiteHomeCard{});
function home(config:any={}){
  const card=document.createElement('new-year-home') as any;card.setConfig({discover:false,rooms:[],lights:[],...config});document.body.append(card);
  const push=()=>{card.hass={states:{},entities:{},devices:{},areas:{},floors:{},locale:{language:'en'},connection:{connected:true},callWS:async()=>({}),callService:async()=>{}};};
  push();return {push,root:card.shadowRoot as ShadowRoot};
}
describe('new year',()=>{
  test('starts at 6 PM on December 31 and stays away on other days',()=>{
    for(const d of [new Date(2026,11,30,23,59),new Date(2026,11,31,17,59,59),new Date(2027,0,2),new Date(2026,5,30,23,59)])expect(newYearPhase(d)).toBeUndefined();
    expect(newYearPhase(new Date(2026,11,31,18))).toEqual({kind:'count',year:2027,left:21600});
    expect(newYearPhase(new Date(2026,11,31,23,59,59,1))).toEqual({kind:'count',year:2027,left:1});
  });
  test('midnight: title, then fireworks alone, then only the greeting',()=>{
    expect(newYearPhase(new Date(2027,0,1))).toEqual({kind:'new',year:2027,title:true,fireworks:true});
    expect(newYearPhase(new Date(2027,0,1,0,0,12))).toEqual({kind:'new',year:2027,title:false,fireworks:true});
    expect(newYearPhase(new Date(2027,0,1,0,15))).toEqual({kind:'new',year:2027,title:false,fireworks:false});
  });
  test('time left',()=>{expect(countdownText(21600)).toBe('6:00:00');expect(countdownText(3599)).toBe('59:59');expect(countdownText(65)).toBe('1:05');expect(countdownText(9)).toBe('0:09');});
  test('ticks by itself through midnight and tells the page once',async()=>{
    setSystemTime(new Date(2026,11,31,23,59,59,900));let told=0;const n=new NewYear(()=>told++);n.update();
    expect(n.large.textContent).toBe('1');expect(n.fireworks.childElementCount).toBe(0);
    setSystemTime(new Date(2027,0,1,0,0,0,10));await new Promise(r=>setTimeout(r,250));n.stop();
    expect(told).toBe(1);expect(n.large.textContent).toBe('Happy New Year2027');expect(n.countdown.hidden).toBe(true);expect(n.fireworks.childElementCount).toBe(8);
  });
  test('on the page: countdown, then greeting and fireworks, then nothing',()=>{
    setSystemTime(new Date(2026,11,31,22,30));const h=home();const count=h.root.querySelector<HTMLElement>('.ny-countdown')!;
    expect(count.hidden).toBe(false);expect(count.textContent).toBe('New Year in1:30:00');
    setSystemTime(new Date(2027,0,1,0,5));h.push();expect(count.hidden).toBe(true);expect(h.root.querySelector('h1')!.textContent).toBe('Happy New Year.');
    const first=h.root.querySelector('.fw-shell');expect(first).not.toBeNull();h.push();expect(h.root.querySelector('.fw-shell')).toBe(first);
    setSystemTime(new Date(2027,0,2,9));h.push();expect(h.root.querySelector('.fw-shell')).toBeNull();expect(h.root.querySelector('h1')!.textContent).toBe('Good morning.');
  });
  test('the gear can rehearse it in late December, and it ends by itself',()=>{
    setSystemTime(new Date(2026,11,20,10));const h=home();const row=()=>[...h.root.querySelectorAll<HTMLElement>('.settings-row')].find(r=>r.textContent!.includes('New Year fireworks'))!;expect(row().hidden).toBe(true);
    setSystemTime(new Date(2026,11,30,10));h.push();expect(row().hidden).toBe(false);row().querySelector('button')!.click();
    expect(h.root.querySelector('.ny-countdown .ny-time')!.textContent).toBe('0:11');
    setSystemTime(new Date(2026,11,30,10,0,11));h.push();expect(h.root.querySelector('.ny-large')!.textContent).toBe('Happy New Year2027');expect(h.root.querySelectorAll('.fw-shell').length).toBe(8);
    setSystemTime(new Date(2026,11,30,10,0,46));h.push();expect(h.root.querySelector('.fw-shell')).toBeNull();expect(h.root.querySelector('h1')!.textContent).toBe('Good morning.');
  });
  test('new_year: false leaves it out',()=>{setSystemTime(new Date(2027,0,1,0,5));const h=home({new_year:false});expect(h.root.querySelector('.bd-fireworks, .ny-countdown, .ny-large')).toBeNull();expect(h.root.querySelector('h1')!.textContent).toBe('Good morning.');});
});
