import {readingText,type ExtraSection} from './extras';
import {openGraph} from './history-popup';
import {celsius,type PcReading} from './pc';
import {ServerModel,type ServerLevel} from './server-model';
import {connected,el,icon,moreInfo,setText,type Hass} from './types';

/** Server health: one dot per Uptime Kuma monitor. Status only: nothing here can start or stop an app. */
export interface ServerConfig {name?:string;/** Without a room, the card shows on the overview only. */room?:string;/** Status sensors to show, in this order. Without it, every Uptime Kuma monitor that isn't hidden. */items?:{entity:string;name?:string}[];/** The status monitors of the server's wired address and of its backup Wi-Fi address. */ethernet?:string;wifi?:string;/** The server's own numbers, above the apps. Tapping one opens its graph. */readings?:PcReading[];/** Processor use in percent: the heartbeat on the laptop's screen follows it. */load?:string;/** The laptop in 3D unless this is `false`. */model?:{motion?:boolean}|false;}
export interface Monitor {name:string;status:string;response?:string;}

/** Uptime Kuma makes one device per monitor. A group is left out: its members already show. */
export function findMonitors(hass:Hass,items?:ServerConfig['items']):Monitor[]{
  const byDevice=new Map<string,Record<string,string>>();
  for(const [id,r] of Object.entries(hass.entities||{}))if(r.platform==='uptime_kuma'&&r.device_id&&r.translation_key){const d=byDevice.get(r.device_id)||{};d[r.translation_key]=id;byDevice.set(r.device_id,d);}
  const monitor=(status:string,name?:string):Monitor=>{const device=hass.entities?.[status]?.device_id;const d=hass.devices?.[device];return {status,name:name||d?.name_by_user||d?.name||hass.states[status]?.attributes.friendly_name||status,response:byDevice.get(device)?.response_time};};
  if(items)return items.map(i=>monitor(i.entity,i.name));
  return [...byDevice.values()].filter(d=>d.status&&!hass.entities![d.status].hidden&&hass.states[d.type]?.state!=='group').map(d=>monitor(d.status)).sort((a,b)=>a.name.localeCompare(b.name));
}

const STATES=['up','down','pending','maintenance'];
/** `list` in the order saved from Customise; apps it doesn't name follow as they were. */
export function arrangeMonitors(list:Monitor[],order:string[]=[]):Monitor[]{const at=(m:Monitor)=>{const i=order.indexOf(m.status);return i<0?order.length:i;};return [...list].sort((a,b)=>at(a)-at(b));}
/** What the monitor says now, or `unknown` when nothing current is known. */
const stateOf=(m:Monitor,hass:Hass)=>{const s=hass.states[m.status]?.state;return connected(hass)&&STATES.includes(s)?s:'unknown';};

/** Ethernet is down and the backup Wi-Fi answers. */
export const onBackup=(c:ServerConfig,hass:Hass)=>!!c.ethernet&&!!c.wifi&&stateOf({name:'',status:c.ethernet},hass)==='down'&&stateOf({name:'',status:c.wifi},hass)==='up';

export function serverText(list:Monitor[],hass:Hass,c:ServerConfig={}):{text:string;level:ServerLevel}{
  if(!list.length)return {text:'No monitors found',level:'unsure'};
  const states=list.map(m=>stateOf(m,hass));const count=(s:string)=>states.filter(x=>x===s).length;const down=count('down'),up=count('up');
  if(onBackup(c,hass)){const others=down-(list.some(m=>m.status===c.ethernet)?1:0);return {text:`Ethernet down · on backup Wi-Fi${others?` · ${others} app${others>1?'s':''} down`:''}`,level:others?'down':'backup'};}
  if(down)return {text:down===1?`${list[states.indexOf('down')].name} is down`:`${down} of ${list.length} down`,level:'down'};
  if(count('unknown')===list.length)return {text:'No reading from Uptime Kuma',level:'unsure'};
  return up===list.length?{text:up===1?`${list[0].name} is running`:`All ${up} running`,level:'ok'}:{text:`${up} of ${list.length} running`,level:'unsure'};
}

export class ServerSection implements ExtraSection {
  readonly element=el('article','light-tile extra-card server-card');
  private state=el('div','device-state');private grid=el('div','server-apps');private stats=el('div','extra-readings server-readings');private values:{r:PcReading;value:HTMLElement}[]=[];private tiles:{m:Monitor;tile:HTMLButtonElement;text:HTMLElement}[]=[];private key='';private model?:ServerModel;
  constructor(private c:ServerConfig,private order?:string[]){
    const badge=el('span','power-toggle static');badge.append(icon('mdi:server'));const titles=el('div','server-titles');titles.append(el('div','device-name',c.name||'Server'),this.state);
    const head=el('div','server-head');head.append(badge,titles);
    this.values=(c.readings||[]).map(r=>{const b=el('button','extra-reading');b.type='button';b.addEventListener('click',()=>openGraph(this.element,{entity:r.entity,name:r.name,device:c.name||'Server',digits:r.digits,celsius:true}));const value=el('span','extra-value');b.append(value,el('span','extra-label',r.name));this.stats.append(b);return {r,value};});
    const body=el('div','server-body');if(this.values.length)body.append(this.stats);body.append(this.grid);this.element.append(head,body);
    if(c.model!==false){this.model=new ServerModel(c.model?.motion!==false);this.element.classList.add('has-model');this.element.append(this.model.element);}
  }
  set data(hass:Hass){
    const list=arrangeMonitors(findMonitors(hass,this.c.items),this.order);const key=JSON.stringify(list);
    if(key!==this.key){this.key=key;this.tiles=list.map(m=>{const tile=el('button','server-app');tile.type='button';tile.dataset.entity=m.status;tile.dataset.name=m.name;tile.addEventListener('click',()=>moreInfo(this.element,m.status));const text=el('span','extra-label');const words=el('span','server-words');words.append(el('span','server-name',m.name),text);tile.append(el('span','server-dot'),words);return {m,tile,text};});this.grid.replaceChildren(...this.tiles.map(t=>t.tile));}
    const backup=onBackup(this.c,hass);
    for(const {m,tile,text} of this.tiles){
      const s=stateOf(m,hass);if(tile.dataset.state!==s)tile.dataset.state=s;const raw=m.response?hass.states[m.response]?.state:undefined;const ms=raw&&Number.isFinite(Number(raw))?Math.round(Number(raw)):undefined;
      setText(text,s==='up'?(ms===undefined?'Running':`${ms.toLocaleString(hass.locale?.language)} ms`)+(backup&&m.status===this.c.wifi?' · In use':''):s==='down'?'Down':s==='pending'?'Checking again':s==='maintenance'?'Maintenance':'No reading');
    }
    for(const {r,value} of this.values){const e=hass.states[r.entity];/* Like the computer card: °C, whatever the house uses. */const hot=String(e?.attributes.unit_of_measurement).includes('°')?celsius(e):undefined;const n=hot??Number(e?.state);setText(value,hot===undefined?readingText(e,r.digits,hass.locale?.language):`${hot}°C`);value.classList.toggle('attention',r.warn!==undefined&&n>=r.warn);}
    const {text,level}=serverText(list,hass,this.c);setText(this.state,text);this.element.classList.toggle('ok',level==='ok');this.element.classList.toggle('down',level==='down');this.element.classList.toggle('backup',level==='backup');
    const apps=list.map(m=>stateOf(m,hass)),link=this.c.ethernet;const on=apps.some(s=>s!=='unknown');
    this.model?.update({on,level,apps,link:!on?'unknown':link?stateOf({name:'',status:link},hass):apps.includes('up')?'up':'unknown',wifi:backup,load:Math.max(0,Math.min(1,(Number(this.c.load&&hass.states[this.c.load]?.state)||0)/100))});
  }
}
