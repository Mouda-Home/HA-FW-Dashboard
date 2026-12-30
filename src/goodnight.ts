import {climateStatus} from './climate';
import {openingsText,type VehicleConfig} from './extras';
import {pcOn,useText,type PcConfig} from './pc';
import {button,connected,el,icon,setAttr,setText,type Entity,type Hass} from './types';

/** An evening strip of what is still on or open. Times are HH:MM on this screen's clock and may cross midnight. */
export interface GoodnightConfig {from?:string;until?:string;/** The climate units to include. None by default, as one may be meant to run all night. */climate?:string[];}
/** What it looks at, taken from the cards the page already has. The car is status only: no item for it can act. */
export interface GoodnightSources {tvs:{entity:string;name:string}[];lights:{entity:string;name:string}[];climate?:{entity:string;name:string}[];vehicle?:VehicleConfig;pc?:PcConfig;}
export interface Call {domain:string;service:string;entity_id:string|string[];data?:Record<string,unknown>;}
export interface Item {key:string;tone:string;glyph:string;title:string;detail:string;/** The card it scrolls to. */target:string;/** Missing where it can only be looked at. */off?:Call[];/** What the button does, for its label. */action?:string;confirm?:boolean;/** How long it may take to show as off. */wait:number;}

const TIME=/^([01]?\d|2[0-3]):([0-5]\d)$/;
const FROM='20:00',UNTIL='04:00',CONFIRM_MS=4000;
const minutes=(s:string)=>{const m=TIME.exec(s)!;return Number(m[1])*60+Number(m[2]);};
const valid=(s?:string)=>!!s&&s!=='unknown'&&s!=='unavailable';
const listed=(l:string[])=>l.length>1?`${l.slice(0,-1).join(', ')} and ${l[l.length-1]}`:l[0]||'';
const tvIsOn=(e?:Entity)=>valid(e?.state)&&!['off','standby'].includes(e!.state);

export function checkGoodnight(c?:GoodnightConfig){for(const k of ['from','until'] as const){const v=c?.[k];if(v!==undefined&&(typeof v!=='string'||!TIME.test(v)))throw new Error(`goodnight.${k} must be a time such as "20:00"`);}if(c?.climate!==undefined&&(!Array.isArray(c.climate)||c.climate.some(id=>typeof id!=='string'||!id.startsWith('climate.'))))throw new Error('goodnight.climate must be a list of climate entities');}
export function goodnightTime(c:GoodnightConfig,now:Date){const a=minutes(c.from??FROM),b=minutes(c.until??UNTIL),n=now.getHours()*60+now.getMinutes();return a<=b?n>=a&&n<b:n>=a||n<b;}

/** Everything still on or open, and what could not be read, so a silent car is never taken for a locked one. */
export function goodnightItems(hass:Hass,s:GoodnightSources,now=new Date()):{items:Item[];unknown:string[];fine:string[]}{
  const items:Item[]=[],unknown:string[]=[],fine:string[]=[];const st=(id?:string)=>id?hass.states[id]?.state:undefined;
  const v=s.vehicle;if(v){
    const lock=st(v.lock);const issues:string[]=[];
    // Anything but locked counts, such as jammed.
    if(valid(lock)&&lock!=='locked')issues.push(lock==='unlocked'?'Unlocked':`Lock ${lock}`);
    const open=openingsText(hass,v.openings||[]);if(open.open)issues.push(open.text);
    if(st(v.model?.lights)==='on')issues.push('Lights on');if(st(v.model?.running)==='on')issues.push('Engine on');
    const when=new Date(st(v.updated)||'');const lang=hass.locale?.language;const today=when.toDateString()===now.toDateString();
    const stamp=Number.isNaN(when.getTime())?'':`As of ${when.toLocaleString(lang,{...(today?{}:{weekday:'short'}),hour:'numeric',minute:'2-digit'})}`;
    const silent=(!!v.lock&&!valid(lock))||(v.openings||[]).some(o=>!o.optional&&!valid(st(o.entity)));
    if(issues.length){const unlocked=lock==='unlocked';items.push({key:'car',tone:'red',glyph:unlocked?'mdi:car-key':'mdi:car-door',title:unlocked?`${v.name} unlocked`:issues[0],detail:[unlocked?'':v.name,...issues.slice(1),stamp].filter(Boolean).join(' · '),target:'.vehicle-card',wait:0});}
    else if(silent)unknown.push(v.name);else if(lock==='locked')fine.push(`${v.name} locked`);
  }
  let tvs=0;for(const tv of s.tvs){const e=hass.states[tv.entity];if(!tvIsOn(e)){if(valid(e?.state))tvs++;else unknown.push(tv.name);continue;}
    items.push({key:`tv-${tv.entity}`,tone:'indigo',glyph:'mdi:television',title:`${tv.name} on`,detail:e.attributes.media_title||e.attributes.source||'',target:'flatwhite-v2-tv-card',action:`Turn ${tv.name} off`,off:[{domain:'media_player',service:'turn_off',entity_id:tv.entity}],wait:45000});}
  if(tvs&&tvs===s.tvs.length)fine.push(tvs===1?'TV off':'TVs off');
  const lit=s.lights.filter(l=>st(l.entity)==='on');
  if(lit.length){const domains=[...new Set(lit.map(l=>l.entity.split('.')[0]))];items.push({key:'lights',tone:'amber',glyph:'mdi:lightbulb-on',title:lit.length===1?`${lit[0].name} on`:`${lit.length} lights on`,detail:lit.length===1?'Light':lit.map(l=>l.name).slice(0,2).join(', ')+(lit.length>2?` +${lit.length-2}`:''),target:'.lights-section',action:lit.length===1?`Turn ${lit[0].name} off`:'Turn all lights off',off:domains.map(domain=>({domain,service:'turn_off',entity_id:lit.map(l=>l.entity).filter(id=>id.startsWith(domain+'.'))})),wait:10000});}
  else if(s.lights.length&&s.lights.every(l=>valid(st(l.entity))))fine.push('lights off');
  for(const l of s.lights)if(!valid(st(l.entity)))unknown.push(l.name);
  for(const c of s.climate||[]){const e=hass.states[c.entity];if(!valid(e?.state)){unknown.push(c.name);continue;}if(e.state==='off'){fine.push(`${c.name} off`);continue;}
    const features=e.attributes.supported_features;const direct=features===undefined||!!(Number(features)&128);const off=direct||(e.attributes.hvac_modes||[]).includes('off');
    items.push({key:`climate-${c.entity}`,tone:'teal',glyph:'mdi:air-conditioner',title:`${c.name} on`,detail:climateStatus(e),target:'.climate-section',wait:45000,...(off?{action:`Turn ${c.name} off`,off:[{domain:'climate',service:direct?'turn_off':'set_hvac_mode',entity_id:c.entity,...(direct?{}:{data:{hvac_mode:'off'}})}]}:{})});}
  const pc=s.pc;if(pc){
    if(pcOn(hass,pc)){const sleep=pc.sleep&&st(pc.sleep)&&st(pc.sleep)!=='unavailable'?pc.sleep:undefined;const use=useText(pc.idle?hass.states[pc.idle]:undefined).replace(/^On( · )?/,'');
      items.push({key:'pc',tone:'blue',glyph:'mdi:desktop-tower',title:`${pc.name} awake`,detail:use?use[0].toUpperCase()+use.slice(1):'Computer',target:'.pc-card',wait:120000,...(sleep?{action:`Put ${pc.name} to sleep`,confirm:true,off:[{domain:'button',service:'press',entity_id:sleep}]}:{})});}
    else fine.push(`${pc.name} asleep or off`);
  }
  return {items,unknown,fine};
}

interface Row {root:HTMLElement;title:HTMLElement;detail:HTMLElement;badge:HTMLElement;off:HTMLButtonElement;}
/** Kept across page rebuilds: it remembers what was asked, because a TV or computer takes a while to show as off and a second press could turn a TV back on. */
export class GoodnightStrip {
  readonly element=el('section','goodnight');
  private badge=el('span','activity-icon goodnight-badge');private title=el('h2');private detail=el('div','goodnight-detail');private all=el('button','goodnight-all');private list=el('div','goodnight-list');
  private rows=new Map<string,Row>();private items:Item[]=[];private order='';
  /** Key to when it was asked; `failed` once the wait is over and it is still on. */
  private asked=new Map<string,number>();private armed='';private timer=0;private again?:()=>void;
  constructor(private send:(call:Call)=>Promise<boolean>,private go:(target:string)=>void){
    setAttr(this.element,'aria-label','Goodnight check');this.badge.append(icon('mdi:weather-night'));const words=el('div','goodnight-words');words.append(this.title,this.detail);
    this.all.type='button';this.all.addEventListener('click',()=>this.pressAll());const head=el('div','goodnight-head');head.append(this.badge,words,this.all);this.element.append(head,this.list);
  }
  /** Returns whether the strip shows, so the page can leave out what it already lists. */
  update(config:GoodnightConfig|undefined,sources:GoodnightSources,hass:Hass,now=new Date()):boolean{
    this.again=()=>{this.update(config,sources,hass);};
    const show=!!config&&connected(hass)&&goodnightTime(config,now);this.element.hidden=!show;
    if(!show){this.arm('');this.asked.clear();return false;}
    const {items,unknown,fine}=goodnightItems(hass,sources,now);this.items=items;
    for(const key of [...this.asked.keys()])if(!items.some(i=>i.key===key))this.asked.delete(key);
    const order=items.map(i=>i.key).join('|');
    if(order!==this.order){this.order=order;for(const key of [...this.rows.keys()])if(!items.some(i=>i.key===key)){this.rows.get(key)!.root.remove();this.rows.delete(key);}
      items.forEach((i,n)=>{const row=this.rows.get(i.key)??this.row(i);if(this.list.children[n]!==row.root)this.list.insertBefore(row.root,this.list.children[n]??null);});}
    const can=this.ready();const allKey=this.allKey();if(this.armed.startsWith('all:')&&this.armed!==allKey||this.armed&&!this.armed.startsWith('all:')&&!can.some(i=>i.key===this.armed))this.arm('');
    for(const i of items){const r=this.rows.get(i.key)!;const at=this.asked.get(i.key);const waiting=this.waiting(i);const armed=this.armed===i.key;
      setText(r.title,i.title);setText(r.detail,waiting?(i.key==='pc'?'Going to sleep…':'Turning off…'):armed?'Tap again to put it to sleep':at!==undefined?(i.key==='pc'?'Still awake. Try again?':'Still on. Try again?'):i.detail);
      const glyph=r.badge.firstElementChild!;if(glyph.getAttribute('icon')!==i.glyph)glyph.setAttribute('icon',i.glyph);
      r.off.hidden=!i.off;r.off.disabled=waiting;r.off.classList.toggle('armed',armed);const g=armed?'mdi:check':i.key==='pc'?'mdi:power-sleep':'mdi:power';const gi=r.off.firstElementChild!;if(gi.getAttribute('icon')!==g)gi.setAttribute('icon',g);if(i.action){const label=armed?`Confirm: ${i.action}`:i.action;setAttr(r.off,'aria-label',label);setAttr(r.off,'title',label);}}
    const armedAll=this.armed===allKey;this.element.classList.toggle('clear',!items.length);
    setText(this.title,items.length?'Before bed':unknown.length?'Nothing left on':'All set for the night');
    const names=can.filter(i=>i.key!=='pc').map(i=>i.title.replace(/ on$/,''));const parts=[names.length?`turns off ${listed(names)}`:'',can.some(i=>i.key==='pc')?`puts ${sources.pc!.name} to sleep`:''].filter(Boolean).join(', and ');
    const missing=unknown.length?`Can't check: ${unknown.join(', ')}`:'';
    setText(this.detail,armedAll?parts[0].toUpperCase()+parts.slice(1):[items.length?`${items.length} ${items.length===1?'thing':'things'} still on or open`:fine.join(', ').replace(/^./,c=>c.toUpperCase()),missing].filter(Boolean).join(' · '));
    const glyph=!items.length&&!unknown.length?'mdi:check':'mdi:weather-night';const bi=this.badge.firstElementChild!;if(bi.getAttribute('icon')!==glyph)bi.setAttribute('icon',glyph);
    this.all.hidden=can.length<2;setText(this.all,armedAll?'Tap again':'Turn all off');this.all.classList.toggle('armed',armedAll);
    return true;
  }
  private waiting(i:Item){const at=this.asked.get(i.key);return at!==undefined&&Date.now()-at<i.wait;}
  private ready(){return this.items.filter(i=>i.off&&!this.waiting(i));}
  /** The second tap covers only what the first one showed: any change to the list asks again. */
  private allKey(){return `all:${this.ready().map(i=>i.key+JSON.stringify(i.off)).join('|')}`;}
  private arm(key:string){window.clearTimeout(this.timer);this.armed=key;if(key)this.timer=window.setTimeout(()=>{this.arm('');this.again?.();},CONFIRM_MS);}
  private row(i:Item):Row{
    const root=el('div',`activity tone-${i.tone}`);root.dataset.key=i.key;const main=el('button','activity-main');main.type='button';main.addEventListener('click',()=>this.go(i.target));
    const badge=el('span','activity-icon');badge.append(icon(i.glyph));const text=el('span','activity-text');const title=el('span','activity-title'),detail=el('span','activity-detail');text.append(title,detail);main.append(badge,text);
    const off=button(i.action||'','mdi:power',()=>this.press(i.key),'activity-control');root.append(main,off);const row={root,title,detail,badge,off};this.rows.set(i.key,row);return row;
  }
  private press(key:string){const i=this.ready().find(x=>x.key===key);if(!i)return;if(i.confirm&&this.armed!==key)this.arm(key);else{this.arm('');this.turnOff([i]);}this.again?.();}
  private pressAll(){const key=this.allKey();if(this.armed!==key)this.arm(key);else{const list=this.ready();this.arm('');this.turnOff(list);}this.again?.();}
  private turnOff(list:Item[]){for(const i of list){
    this.asked.set(i.key,Date.now());window.setTimeout(()=>this.again?.(),i.wait+50);
    void Promise.all(i.off!.map(c=>this.send(c))).then(ok=>{if(ok.every(Boolean))return;this.asked.delete(i.key);this.again?.();});
  }}
}
