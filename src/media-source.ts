import type {Media} from './discover';
import type {Entity,Hass} from './types';

/**
 * Music that a device plays by itself. A Cast player only knows what was cast to it, so a phone or tablet can also name
 * the Spotify player (`spotify`) and its Home Assistant app's Media session sensor (`session`, `notify`). The rest of the
 * page keeps reading the one media player: its state is replaced by whichever source has music.
 */
const APPS=['com.google.android.apps.youtube.music','com.spotify.music'];
const SPOTIFY='com.spotify.music';
const STATES:Record<string,string>={Playing:'playing',Paused:'paused',Buffering:'buffering',Connecting:'buffering','Skip to Next':'buffering','Skip to Previous':'buffering','Skip to Queue Item':'buffering'};
/** Pause, previous, next and play: all that the app can be told to do. */
const FEATURES=1|16|32|16384;
const COMMANDS:Record<string,string>={media_play_pause:'play_pause',media_pause:'pause',media_play:'play',media_next_track:'next',media_previous_track:'previous'};
const live=(e?:Entity)=>!!e&&['playing','buffering'].includes(e.state);
/** The app writes a missing value as the word "null". */
const said=(v:unknown)=>v===undefined||v===null||v===''||v==='null'?undefined:v;
const elsewhere=(m:Media,e?:Entity)=>!!e&&['playing','paused','buffering'].includes(e.state)&&!!e.attributes.source&&e.attributes.source!==(m.spotify!.source||m.name);

function fromApp(m:Media,sensor:Entity,app:string):Entity|undefined{
  const a=sensor.attributes,read=(key:string)=>said(a[`${key}_${app}`]);const state=STATES[String(read('playback_state'))];const title=read('title');if(!state||!title)return undefined;
  const ms=(key:string)=>{const v=Number(read(key));return read(key)!==undefined&&v>=0?v/1000:undefined;};
  return {entity_id:m.entity,state,last_changed:sensor.last_changed,last_updated:sensor.last_updated,attributes:{friendly_name:m.name,media_content_type:'music',media_title:title,media_artist:read('artist'),media_album_name:read('album'),media_duration:ms('duration'),media_position:ms('playback_position'),media_position_updated_at:sensor.last_updated,supported_features:m.notify?FEATURES:0,app_package:app}};
}

/** What the speaker is really playing: the first source with music on, else the first paused one, else its own state. */
export function musicOn(hass:Hass,m:Media):Entity|undefined{
  const own=hass.states[m.entity];const found:Entity[]=[];
  if(own&&['playing','paused','buffering'].includes(own.state))found.push(own);
  const spotify=m.spotify?hass.states[m.spotify.entity]:undefined;const away=!!m.spotify&&elsewhere(m,spotify);
  if(spotify&&!away&&['playing','paused','buffering'].includes(spotify.state)&&spotify.attributes.source)found.push(spotify);
  const sensor=m.session?hass.states[m.session]:undefined;
  /* Playing music moves the position in every report, so a sensor silent for half an hour is a device that left. */
  const gone=sensor?.last_updated&&Date.now()-new Date(sensor.last_updated).getTime()>18e5;
  /* While Spotify plays on another speaker, the app that started it reports the song too. */
  if(sensor&&!gone&&!['unavailable','unknown'].includes(sensor.state))for(const app of APPS){if(app===SPOTIFY&&away)continue;const e=fromApp(m,sensor,app);if(e)found.push(e);}
  return found.find(live)||found[0]||own;
}

/** Home Assistant's data with those players' states replaced; the same object when no speaker names another source. */
export function withMusicApps(hass:Hass,media:Media[]=[]):Hass{
  const extra=media.filter(m=>m.spotify||m.session);if(!extra.length)return hass;const states={...hass.states};
  for(const m of extra){const e=musicOn(hass,m);if(e)states[m.entity]=e;}
  return {...hass,states};
}

/** Sends a media_player service to wherever that music plays. */
export function controlMusic(hass:Hass,m:Media|undefined,id:string,service:string,data:Record<string,unknown>={}):Promise<unknown>{
  const e=hass.states[id];const app=e?.attributes.app_package;
  if(!app||!m?.notify)return hass.callService('media_player',service,{entity_id:e?.entity_id||id,...data});
  const command=COMMANDS[service];if(!command)return Promise.reject(new Error(`${service} is not possible here`));
  const notify=m.notify.replace(/^notify\./,'');
  /* Ask for fresh readings right after, or the card would show the old song until the app's next turn. */
  return hass.callService('notify',notify,{message:'command_media',data:{media_command:command,media_package_name:app}}).then(r=>{setTimeout(()=>void hass.callService('notify',notify,{message:'command_update_sensors'}).catch(()=>{}),1500);return r;});
}
