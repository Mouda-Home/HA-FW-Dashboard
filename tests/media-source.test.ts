import {afterAll,afterEach,describe,expect,test} from 'bun:test';
import {GlobalRegistrator} from '@happy-dom/global-registrator';
GlobalRegistrator.register({url:'http://localhost/'});
afterAll(()=>GlobalRegistrator.unregister());
afterEach(()=>{document.body.replaceChildren();localStorage.clear();});
const {musicOn,withMusicApps,controlMusic}=await import('../src/media-source');
const {FlatwhiteHomeCard}=await import('../src/home');
customElements.define('media-source-home',class extends FlatwhiteHomeCard{});

const TABLET='media_player.tablet',SPOTIFY='media_player.spotify',SENSOR='sensor.tablet_media_session',YTM='com.google.android.apps.youtube.music';
const m={entity:TABLET,name:'Tablet',room:'x',spotify:{entity:SPOTIFY},session:SENSOR,notify:'notify.mobile_app_tablet'};
const ent=(id:string,state:string,attributes:any={})=>({entity_id:id,state,attributes});
const session=(app:string,state:string,title='Song')=>({[`title_${app}`]:title,[`artist_${app}`]:'Band',[`album_${app}`]:'null',[`duration_${app}`]:161653,[`playback_position_${app}`]:130612,[`playback_state_${app}`]:state});
const hass=(...list:any[])=>{const calls:any[]=[];return {calls,states:Object.fromEntries(list.map(e=>[e.entity_id,e])),entities:{},devices:{},areas:{},floors:{},locale:{language:'en'},connection:{connected:true},callWS:async()=>({}),callService:async(...c:any[])=>{calls.push(c);}} as any;};

describe('music apps on a speaker',()=>{
  test('Spotify shows on the speaker it plays on, with its cover',()=>{
    const e=musicOn(hass(ent(TABLET,'unavailable'),ent(SPOTIFY,'playing',{source:'Tablet',media_title:'A',entity_picture:'/c'})),m);
    expect(e?.attributes.entity_picture).toBe('/c');expect(e?.entity_id).toBe(SPOTIFY);
  });
  test('Spotify on another speaker is not shown here, not even through the sensor',()=>{
    const e=musicOn(hass(ent(TABLET,'off'),ent(SPOTIFY,'playing',{source:'TV',media_title:'A'}),ent(SENSOR,'Playing',session('com.spotify.music','Playing'))),m);
    expect(e?.state).toBe('off');
  });
  test('a Spotify pause shows at once, though the slower sensor still says playing',async()=>{
    const h=hass(ent(TABLET,'off'),ent(SPOTIFY,'paused',{source:'Tablet',media_title:'A'}),ent(SENSOR,'Playing',session('com.spotify.music','Playing')));
    const e=musicOn(h,m);expect(e?.state).toBe('paused');expect(e?.entity_id).toBe(SPOTIFY);
    await controlMusic(withMusicApps(h,[m]),m,TABLET,'media_play_pause');expect(h.calls[0]).toEqual(['media_player','media_play_pause',{entity_id:SPOTIFY}]);
  });
  test('once Spotify\'s player has gone idle, the sensor still offers the paused song',()=>{
    const e=musicOn(hass(ent(TABLET,'off'),ent(SPOTIFY,'idle'),ent(SENSOR,'Paused',session('com.spotify.music','Paused'))),m);
    expect(e?.state).toBe('paused');expect(e?.attributes.app_package).toBe('com.spotify.music');
  });
  test('an old "playing" from the sensor is a pause once Spotify is idle; a fresh one is a new song',()=>{
    const at=(seconds:number)=>musicOn(hass(ent(TABLET,'off'),ent(SPOTIFY,'idle'),{...ent(SENSOR,'Playing',session('com.spotify.music','Playing')),last_updated:new Date(Date.now()-seconds*1000).toISOString()}),m)?.state;
    expect(at(120)).toBe('paused');expect(at(5)).toBe('playing');
  });
  test('YouTube Music comes from the sensor, in seconds and without the word "null"',()=>{
    const e=musicOn(hass(ent(TABLET,'off'),ent(SENSOR,'Playing',session(YTM,'Playing'))),m)!;
    expect(e.state).toBe('playing');expect(e.attributes.media_title).toBe('Song');expect(e.attributes.media_album_name).toBeUndefined();expect(e.attributes.media_duration).toBeCloseTo(161.65,1);
  });
  test('videos and stopped apps are left out',()=>{
    const e=musicOn(hass(ent(TABLET,'off'),ent(SENSOR,'Playing',{...session('com.google.android.youtube','Playing'),...session(YTM,'Stopped')})),m);
    expect(e?.state).toBe('off');
  });
  test('a sensor that went silent long ago is not believed',()=>{
    const e=musicOn(hass(ent(TABLET,'off'),{...ent(SENSOR,'Playing',session(YTM,'Playing')),last_updated:new Date(Date.now()-3600e3).toISOString()}),m);
    expect(e?.state).toBe('off');
  });
  test('music that is on wins over music that is paused',()=>{
    const e=musicOn(hass(ent(TABLET,'off'),ent(SPOTIFY,'paused',{source:'Tablet',media_title:'Old'}),ent(SENSOR,'Playing',session(YTM,'Playing','New'))),m);
    expect(e?.attributes.media_title).toBe('New');
  });
  test('without extra sources nothing is copied',()=>{const h=hass(ent(TABLET,'off'));expect(withMusicApps(h,[{entity:TABLET,name:'Tablet',room:'x'}])).toBe(h);});
  test('controls go to Spotify or to the app on the device',async()=>{
    const s=hass(ent(TABLET,'off'),ent(SPOTIFY,'playing',{source:'Tablet',media_title:'A'}));await controlMusic(withMusicApps(s,[m]),m,TABLET,'media_next_track');
    expect(s.calls[0]).toEqual(['media_player','media_next_track',{entity_id:SPOTIFY}]);
    const y=hass(ent(TABLET,'off'),ent(SENSOR,'Playing',session(YTM,'Playing')));await controlMusic(withMusicApps(y,[m]),m,TABLET,'media_play_pause');
    expect(y.calls[0]).toEqual(['notify','mobile_app_tablet',{message:'command_media',data:{media_command:'play_pause',media_package_name:YTM}}]);
  });
});

describe('Listening card',()=>{
  const ROOM='media_player.room',media=[{entity:ROOM,name:'Room',room:'x'},m];
  const page=(h:any)=>{const c:any=document.createElement('media-source-home');c.setConfig({discover:false,rooms:[],media});document.body.append(c);c.hass=h;return c;};
  const title=(c:any)=>c.shadowRoot.querySelector('.track-title').textContent;
  test('moves to the speaker that starts, and stays where the person taps',()=>{
    const quiet=[ent(ROOM,'off',{supported_features:21}),ent(TABLET,'off')],on=ent(SENSOR,'Playing',session(YTM,'Playing'));
    const c=page(hass(...quiet));expect(title(c)).toBe('Player is off');
    c.hass=hass(...quiet,on);expect(title(c)).toBe('Song');
    c.shadowRoot.querySelector(`[data-entity="${ROOM}"]`).click();expect(title(c)).toBe('Player is off');
    c.hass=hass(...quiet,on);expect(title(c)).toBe('Player is off');
  });
  test('stays on a speaker that is already playing',()=>{
    const room=ent(ROOM,'playing',{media_title:'Here'});const c=page(hass(room,ent(TABLET,'off')));
    c.hass=hass(room,ent(TABLET,'off'),ent(SENSOR,'Playing',session(YTM,'Playing')));expect(title(c)).toBe('Here');
  });
});
