import {pcOn,type PcConfig} from './pc';
import {openingsText,type VehicleConfig} from './extras';
import {button,connected,el,icon,setAttr,setChildren,setText,type Hass} from './types';

/** An evening strip of what is still on or open. Times are HH:MM. */
export interface GoodnightConfig{from?:string;to?:string;/** Entities to leave out, such as a lamp that stays on all night. */exclude?:string[];}
export interface NightHome{lights?:{entity:string;name:string}[];tvs?:{entity:string;name:string}[];pc?:PcConfig;vehicle?:VehicleConfig;}
export interface NightItem{id:string;title:string;detail?:string;glyph:string;/** `ask`: something to look at, `unknown`: no reading. */tone:'on'|'ask'|'unknown';off?:{domain:string;service:string;entity:string;wait:number};}

const minutes=(s:string)=>{const m=/^(\d{1,2}):(\d{2})$/.exec(s);return m&&Number(m[1])<24&&Number(m[2])<60?Number(m[1])*60+Number(m[2]):undefined;};
export function checkGoodnight(c?:GoodnightConfig){for(const k of ['from','to'] as const)if(c?.[k]!==undefined&&minutes(String(c[k]))===undefined)throw new Error(`goodnight.${k} must be a time such as "21:00"`);}
export function isNight(now:Date,c:GoodnightConfig){const a=minutes(c.from??'21:00')!,b=minutes(c.to??'04:00')!,n=now.getHours()*60+now.getMinutes();return a<=b?n>=a&&n<b:n>=a||n<b;}
/** One name for a whole night, also after midnight. */
export function nightKey(now:Date){const d=new Date(now.getTime()-12*3600000);return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;}

const known=(s?:string)=>!!s&&s!=='unknown'&&s!=='unavailable';
export function nightItems(hass:Hass,home:NightHome,exclude:string[]=[]):NightItem[]{
  const out:NightItem[]=[],skip=new Set(exclude),state=(id?:string)=>id?hass.states[id]?.state:undefined;
  for(const l of home.lights||[])if(!skip.has(l.entity)&&state(l.entity)==='on')out.push({id:l.entity,title:l.name,glyph:'mdi:lightbulb-on',tone:'on',off:{domain:l.entity.split('.')[0],service:'turn_off',entity:l.entity,wait:15000}});
  for(const v of home.tvs||[]){const s=state(v.entity);if(!skip.has(v.entity)&&known(s)&&!['off','standby'].includes(s!))out.push({id:v.entity,title:v.name,glyph:'mdi:television',tone:'on',off:{domain:'media_player',service:'turn_off',entity:v.entity,wait:20000}});}
  const pc=home.pc;/* Its readings come about once a minute, so sleep takes that long to show. */
  if(pc&&!skip.has(pc.sleep||pc.name)&&pcOn(hass,pc))out.push({id:'pc',title:pc.name,detail:'Awake',glyph:'mdi:desktop-tower',tone:'on',off:pc.sleep&&state(pc.sleep)&&state(pc.sleep)!=='unavailable'?{domain:'button',service:'press',entity:pc.sleep,wait:150000}:undefined});
  const car=home.vehicle;
  if(car&&!skip.has(car.lock||car.name)){
    const when=new Date(state(car.updated)||''),as=Number.isNaN(when.getTime())?undefined:`As of ${when.toLocaleTimeString(hass.locale?.language,{hour:'numeric',minute:'2-digit'})}`;
    if(car.lock&&state(car.lock)==='unlocked')out.push({id:'lock',title:`${car.name} unlocked`,detail:as,glyph:'mdi:car-door-lock-open',tone:'ask'});
    else if(car.lock&&state(car.lock)!=='locked')out.push({id:'lock',title:`${car.name} lock unknown`,detail:as,glyph:'mdi:car-door-lock',tone:'unknown'});
    if(car.openings?.length){const o=openingsText(hass,car.openings);if(o.open)out.push({id:'openings',title:o.text,detail:[car.name,as].filter(Boolean).join(' · '),glyph:'mdi:car-door',tone:'ask'});}
  }
  return out;
}

export class GoodnightStrip{
  readonly element=el('section','goodnight');private title=el('h2');private note=el('div','device-state');private list=el('div','goodnight-items');private all=el('button','goodnight-all');
  private armed=0;private waiting=new Map<string,number>();private hass?:Hass;private items:NightItem[]=[];
  constructor(private run:(item:NightItem)=>Promise<boolean>,private openCar:()=>void,private dismiss:()=>void,private changed:()=>void){
    setAttr(this.element,'aria-label','Goodnight check');const badge=el('span','activity-icon');badge.append(icon('mdi:weather-night'));const words=el('div','goodnight-words');words.append(this.title,this.note);
    this.all.type='button';this.all.addEventListener('click',()=>this.offAll());const head=el('div','goodnight-head');head.append(badge,words,this.all,button('Hide until tomorrow night','mdi:close',()=>this.dismiss(),'activity-control'));this.element.append(head,this.list);
  }
  private covers(h:NightHome){const n=[h.lights?.length&&'lights',h.tvs?.length&&'TVs',h.pc?.name].filter(Boolean) as string[];const s=n.length>1?`${n.slice(0,-1).join(', ')} and ${n[n.length-1]}`:n[0]||'Devices';return s[0].toUpperCase()+s.slice(1);}
  private busy(id:string){return (this.waiting.get(id)??0)>Date.now();}
  private async off(item:NightItem){if(!item.off||this.busy(item.id))return;this.waiting.set(item.id,Date.now()+item.off.wait);window.setTimeout(()=>this.changed(),item.off.wait+50);this.changed();if(!await this.run(item)){this.waiting.delete(item.id);this.changed();}}
  private offAll(){if(Date.now()-this.armed>4000){this.armed=Date.now();window.setTimeout(()=>this.changed(),4100);this.changed();return;}this.armed=0;for(const i of this.items)void this.off(i);}
  update(hass:Hass,home:NightHome,c:GoodnightConfig){
    this.hass=hass;const online=connected(hass);const items=this.items=nightItems(hass,home,c.exclude);for(const id of this.waiting.keys())if(!items.some(i=>i.id===id))this.waiting.delete(id);
    const on=items.filter(i=>i.tone==='on').length,ask=items.filter(i=>i.tone==='ask').length;
    setText(this.title,!online?'Goodnight check':items.length?'Before bed':'All set for tonight');
    setText(this.note,!online?'Home Assistant is disconnected':on||ask?[on?`${on} still on`:'',ask?`${ask} to check`:''].filter(Boolean).join(' · '):[`${this.covers(home)} are off`,!items.length&&home.vehicle?.lock?`${home.vehicle.name} locked`:''].filter(Boolean).join(' · '));
    this.element.classList.toggle('clear',online&&!items.length);
    const armed=Date.now()-this.armed<4000,can=items.filter(i=>i.off&&!this.busy(i.id));this.all.hidden=can.length<2;this.all.disabled=!online;setText(this.all,armed?'Tap again':'Turn all off');this.all.classList.toggle('armed',armed);
    this.list.hidden=!items.length;
    setChildren(this.list,JSON.stringify([online,items.map(i=>[i.id,i.title,i.detail,i.tone,!!i.off,this.busy(i.id)])]),()=>items.map(i=>{
      const row=el('div',`goodnight-item tone-${i.tone}`);row.dataset.id=i.id;const words=el('span','goodnight-text');words.append(el('span','goodnight-name',i.title));const busy=this.busy(i.id),detail=busy?(i.id==='pc'?'Going to sleep…':'Turning off…'):i.detail;if(detail)words.append(el('span','extra-label',detail));row.append(icon(i.glyph),words);
      if(i.off){const b=button(i.id==='pc'?`Put ${i.title} to sleep`:`Turn ${i.title} off`,i.id==='pc'?'mdi:power-sleep':'mdi:power',()=>void this.off(i),'room-toggle on');b.disabled=busy||!online;row.append(b);}
      else if(i.id!=='pc')row.append(button('Show the car','mdi:chevron-right',()=>this.openCar(),'room-toggle'));
      return row;}));
  }
}
