import {afterAll,afterEach,describe,expect,test} from 'bun:test';
import {GlobalRegistrator} from '@happy-dom/global-registrator';
GlobalRegistrator.register({url:'http://localhost/'});
afterAll(()=>GlobalRegistrator.unregister());
afterEach(()=>{document.body.replaceChildren();localStorage.clear();});
const {AlbumGlow,glowSource,coverColors,bolden}=await import('../src/album-glow');
const {FlatwhiteHomeCard}=await import('../src/home');
customElements.define('album-glow-home',class extends FlatwhiteHomeCard{});
const player=(id:string,state:string,attributes:any={})=>({entity_id:id,state,attributes});
const hass=(...list:any[])=>({states:Object.fromEntries(list.map(e=>[e.entity_id,e])),entities:{},devices:{},areas:{},floors:{},locale:{language:'en'},connection:{connected:true},callWS:async()=>({}),callService:async()=>{}}) as any;
const A='media_player.a',B='media_player.b',media=[{entity:A,name:'A',room:'x'},{entity:B,name:'B',room:'x'}];
const pixels=(...runs:[number,number[]][])=>runs.flatMap(([count,c])=>Array.from({length:count},()=>[...c,255]).flat());
const settle=()=>new Promise(r=>setTimeout(r));

describe('album art glow',()=>{
  test('follows the picked speaker first, then any other that plays',()=>{
    const h=hass(player(A,'playing',{entity_picture:'/a'}),player(B,'playing',{entity_picture:'/b'}));
    expect(glowSource(h,media,B)?.cover).toBe('/b');
    h.states[B].state='paused';expect(glowSource(h,media,B)?.cover).toBe('/a');
    h.states[A].state='idle';expect(glowSource(h,media,B)).toBeUndefined();
  });
  test("reads Home Assistant's own copy of a cover",()=>expect(glowSource(hass(player(A,'playing',{entity_picture:'https://elsewhere/x',entity_picture_local:'/x'})),media,A)?.cover).toBe('/x'));
  test('video and TVs give no glow',()=>{for(const extra of [{media_content_type:'movie'},{device_class:'tv'}])expect(glowSource(hass(player(A,'playing',{entity_picture:'/a',...extra})),media,A)).toBeUndefined();});
  test('a vivid detail beats a large grey area, and clear pixels are ignored',()=>{
    const [first]=coverColors(pixels([900,[40,40,40]],[100,[230,30,60]]));expect(first).toEqual([230,30,60]);
    expect(coverColors([255,0,0,0])).toEqual([]);expect(coverColors(pixels([10,[90,90,90]])).length).toBe(1);
  });
  test('colors stay vivid, in a brightness that text on the page can sit on',()=>{
    const lum=(c:number[])=>c.reduce((n,v,i)=>n+[.2126,.7152,.0722][i]*((v/255+.055)/1.055)**2.4,0);
    for(const c of [[255,240,40],[10,10,60],[230,30,60],[0,0,0],[128,128,128],[255,255,255],[20,120,60]] as [number,number,number][]){
      const d=lum(bolden(c,true)),l=lum(bolden(c,false));expect(d).toBeGreaterThan(.06);expect(d).toBeLessThan(.135);expect(l).toBeGreaterThan(.38);expect(l).toBeLessThan(.6);
    }
    const red=bolden([230,30,60],true);expect(red[0]).toBeGreaterThan(red[1]*5);
  });
  test('a slow cover never replaces a newer one, and an unreadable one gives no glow',async()=>{
    const done:Record<string,(c:any)=>void>={};const g=new AlbumGlow(src=>src==='bad'?Promise.reject(new Error()):new Promise(r=>{done[src]=r;}));
    g.update('one',true);g.update('two',true);done.two([[200,0,0]]);await settle();const shown=()=>g.element.querySelector<HTMLElement>('.album-glow.on')!.style.getPropertyValue('--glow-1');const red=shown();
    done.one([[0,0,200]]);await settle();expect(shown()).toBe(red);expect(g.element.querySelectorAll('.album-glow.on').length).toBe(1);
    g.update(undefined,true);expect(g.element.classList.contains('on')).toBe(false);
    g.update('two',true);done.two([[200,0,0]]);await settle();expect(g.element.classList.contains('on')).toBe(true);
    g.update('bad',true);await settle();expect(g.element.classList.contains('on')).toBe(false);
  });
  test('the page glows with the speaker, and only its own card is tinted',async()=>{
    const card=document.createElement('album-glow-home') as any;card.setConfig({discover:false,rooms:[],lights:[],media});document.body.append(card);
    card.hass=hass(player(A,'playing',{entity_picture:'/a'}),player(B,'off'));const root=card.shadowRoot as ShadowRoot;
    expect(root.querySelector('.backdrop-view > .bd-glow-layer')).not.toBeNull();expect(root.querySelector('.media-card')!.classList.contains('glowing')).toBe(true);
    card.hass=hass(player(A,'paused',{entity_picture:'/a'}),player(B,'off'));expect(root.querySelector('.media-card')!.classList.contains('glowing')).toBe(false);
  });
});
