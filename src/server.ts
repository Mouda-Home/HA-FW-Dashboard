import type {ExtraSection} from './extras';
import {ServerModel} from './server-model';
import {connected,el,icon,moreInfo,setText,type Hass} from './types';

/** Server health: one dot per Uptime Kuma monitor. Status only: nothing here can start or stop an app. */
export interface ServerConfig {name?:string;/** Without a room, the card shows on the overview only. */room?:string;/** Status sensors to show, in this order. Without it, every Uptime Kuma monitor that isn't hidden. */items?:{entity:string;name?:string}[];/** The laptop in 3D unless this is `false`. `link`: the monitor its Ethernet lights follow. */model?:{link?:string;motion?:boolean}|false;}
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

export function serverText(list:Monitor[],hass:Hass):{text:string;level:'ok'|'down'|'unsure'}{
  if(!list.length)return {text:'No monitors found',level:'unsure'};
  const states=list.map(m=>stateOf(m,hass));const count=(s:string)=>states.filter(x=>x===s).length;const down=count('down'),up=count('up');
  if(down)return {text:down===1?`${list[states.indexOf('down')].name} is down`:`${down} of ${list.length} down`,level:'down'};
  if(count('unknown')===list.length)return {text:'No reading from Uptime Kuma',level:'unsure'};
  return up===list.length?{text:up===1?`${list[0].name} is running`:`All ${up} running`,level:'ok'}:{text:`${up} of ${list.length} running`,level:'unsure'};
}

export class ServerSection implements ExtraSection {
  readonly element=el('article','light-tile extra-card server-card');
  private state=el('div','device-state');private grid=el('div','server-apps');private tiles:{m:Monitor;tile:HTMLButtonElement;text:HTMLElement}[]=[];private key='';private model?:ServerModel;
  constructor(private c:ServerConfig,private order?:string[]){
    const badge=el('span','power-toggle static');badge.append(icon('mdi:server'));const titles=el('div','server-titles');titles.append(el('div','device-name',c.name||'Server'),this.state);
    const head=el('div','server-head');head.append(badge,titles);this.element.append(head,this.grid);
    if(c.model!==false){this.model=new ServerModel(c.model?.motion!==false);this.element.classList.add('has-model');this.element.append(this.model.element);}
  }
  set data(hass:Hass){
    const list=arrangeMonitors(findMonitors(hass,this.c.items),this.order);const key=JSON.stringify(list);
    if(key!==this.key){this.key=key;this.tiles=list.map(m=>{const tile=el('button','server-app');tile.type='button';tile.dataset.entity=m.status;tile.dataset.name=m.name;tile.addEventListener('click',()=>moreInfo(this.element,m.status));const text=el('span','extra-label');const words=el('span','server-words');words.append(el('span','server-name',m.name),text);tile.append(el('span','server-dot'),words);return {m,tile,text};});this.grid.replaceChildren(...this.tiles.map(t=>t.tile));}
    for(const {m,tile,text} of this.tiles){
      const s=stateOf(m,hass);if(tile.dataset.state!==s)tile.dataset.state=s;const raw=m.response?hass.states[m.response]?.state:undefined;const ms=raw&&Number.isFinite(Number(raw))?Math.round(Number(raw)):undefined;
      setText(text,s==='up'?(ms===undefined?'Running':`${ms.toLocaleString(hass.locale?.language)} ms`):s==='down'?'Down':s==='pending'?'Checking again':s==='maintenance'?'Maintenance':'No reading');
    }
    const {text,level}=serverText(list,hass);setText(this.state,text);this.element.classList.toggle('ok',level==='ok');this.element.classList.toggle('down',level==='down');
    const apps=list.map(m=>stateOf(m,hass)),link=this.c.model&&this.c.model.link;const on=apps.some(s=>s!=='unknown');
    this.model?.update({on,level,apps,link:!on?'unknown':link?stateOf({name:'',status:link},hass):apps.includes('up')?'up':'unknown'});
  }
}
