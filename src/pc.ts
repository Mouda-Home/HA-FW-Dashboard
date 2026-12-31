import {readingText,type ExtraSection,type Reading} from './extras';
import {openGraph} from './history-popup';
import {PcModel} from './pc-model';
import {button,connected,el,icon,setAttr,setText,type Entity,type Hass} from './types';

/** `warn`: the value turns red from this number up. */
export interface PcReading extends Reading {warn?:number;}
/** A computer. It counts as on while its temperature or memory sensor has a value, so it can't tell asleep from off. */
export interface PcConfig {name:string;room?:string;/** The graphics card's temperature. */temperature?:string;/** Percent used. */memory?:string;/** How long since anybody used it. */idle?:string;/** Percent; with the temperature it sets the fans' speed. */load?:string;readings?:PcReading[];/** Button entities. Sleep and restart need a second tap. */sleep?:string;lock?:string;restart?:string;/** Shown while it is off, such as a Wake on LAN button. */wake?:string;/** Minutes from falling asleep until the computer hibernates. */hibernate_after?:number;/** `false` keeps to still pictures. */motion?:boolean;}

const known=(e?:Entity)=>!!e&&e.state!=='unknown'&&e.state!=='unavailable'&&e.state!=='';
const num=(e?:Entity)=>known(e)&&Number.isFinite(Number(e!.state))?Number(e!.state):undefined;
export const pcOn=(hass:Hass,c:PcConfig)=>connected(hass)&&[c.temperature,c.memory].some(id=>!!id&&known(hass.states[id]));

/** Computer parts are rated in °C, whatever the house uses. */
export function celsius(e?:Entity){const n=num(e);return n===undefined?undefined:Math.round(String(e!.attributes.unit_of_measurement).includes('F')?(n-32)*5/9:n);}
export const heat=(t:number)=>t>=80?{word:'Hot',color:'#ff5a4a'}:t>=60?{word:'Warm',color:'#ffb340'}:{word:'Cool',color:'#4db8ff'};

const SECONDS:Record<string,number>={ms:.001,s:1,min:60,h:3600,d:86400};
/** In use until nobody has touched it for five minutes. */
export function useText(e?:Entity){
  const n=num(e);if(n===undefined)return 'On';
  const min=Math.floor(n*(SECONDS[String(e!.attributes.unit_of_measurement)]??1)/60);
  return min<5?'On · in use':`On · idle ${min<60?`${min} min`:`${Math.floor(min/60)}h`}`;
}
/** A computer that can't be reached can't say why, so this goes by how long it has been away. */
export function awayText(hass:Hass,c:PcConfig,now=Date.now()){
  const since=Math.min(...[c.temperature,c.memory].map(id=>new Date((id&&hass.states[id]?.last_changed)||'').getTime()).filter(Number.isFinite));
  return c.hibernate_after&&now-since>=c.hibernate_after*60000&&Number.isFinite(since)?'Hibernating or off':'Asleep or off';
}
/** Network speeds run from hundredths to hundreds: about two figures that matter. */
export function valueText(r:PcReading,e?:Entity,locale?:string){
  const n=num(e);const unit=e?.attributes.unit_of_measurement;
  if(n===undefined||unit!=='Mbit/s')return readingText(e,r.digits,locale);
  return `${n.toLocaleString(locale,{maximumFractionDigits:r.digits??(n>=10?0:n>=.095?1:2)})} Mb/s`;
}

/** Outside the card, because changing room rebuilds it. When each computer was last asked to wake. */
const woken=new Map<string,number>();
const WAKE_MS=90000,CONFIRM_MS=4000;
type Run=(key:string,domain:string,service:string,data:Record<string,unknown>)=>void;

export class PcSection implements ExtraSection {
  readonly element=el('article','light-tile extra-card has-purifier pc-card');
  private state=el('div','device-state');private temp=el('span','extra-value');private word=el('span','purifier-air');private memory=el('span','extra-value');private memoryBar=el('span','extra-gauge-fill');
  private facts:HTMLElement[]=[];private grid=el('div','extra-readings');private values:{r:PcReading;value:HTMLElement}[];private model:PcModel;private hass?:Hass;
  private actions=el('div','climate-modes');private buttons:{id:string;label:string;wake:boolean;confirm:boolean;b:HTMLButtonElement}[]=[];private armed='';private timer=0;
  constructor(private c:PcConfig,private run:Run){
    const badge=el('span','power-toggle static');badge.append(icon('mdi:desktop-tower'));const top=el('div','tile-top');top.append(badge);
    const id=el('div','vehicle-id');id.append(el('div','device-name',c.name),this.state);const facts=el('div','purifier-facts');facts.append(id);
    const fact=(entity:string,name:string,value:HTMLElement,extra:HTMLElement)=>{const b=el('button','purifier-fact');b.type='button';b.addEventListener('click',()=>openGraph(this.element,{entity,name,device:c.name,celsius:entity===c.temperature}));b.append(value,el('span','extra-label',name),extra);facts.append(b);this.facts.push(b);return b;};
    if(c.temperature)fact(c.temperature,'Graphics card',this.temp,this.word).classList.add('large');
    if(c.memory){const bar=el('span','extra-gauge');bar.append(this.memoryBar);fact(c.memory,'Memory used',this.memory,bar);}
    this.model=new PcModel(c.motion!==false);const row=el('div','purifier-row');row.append(facts,this.model.element);
    this.values=(c.readings||[]).map(r=>{const b=el('button','extra-reading');b.type='button';b.addEventListener('click',()=>openGraph(this.element,{entity:r.entity,name:r.name,device:c.name,digits:r.digits}));const value=el('span','extra-value');b.append(value,el('span','extra-label',r.name));this.grid.append(b);return {r,value};});
    this.actions.setAttribute('role','group');setAttr(this.actions,'aria-label',`${c.name} power`);
    for(const [entity,label,confirm] of [[c.sleep,'Sleep',true],[c.lock,'Lock',false],[c.restart,'Restart',true],[c.wake,'Wake',false]] as const)if(entity){
      const b=el('button','climate-mode text-mode',label);b.type='button';b.addEventListener('click',()=>this.press(entity));this.buttons.push({id:entity,label,wake:label==='Wake',confirm,b});this.actions.append(b);
    }
    this.element.append(top,row,this.grid,this.actions);
  }
  private arm(id:string){window.clearTimeout(this.timer);this.armed=id;if(id)this.timer=window.setTimeout(()=>{this.arm('');if(this.hass)this.data=this.hass;},CONFIRM_MS);}
  private press(id:string){
    const x=this.buttons.find(b=>b.id===id)!;
    if(x.confirm&&this.armed!==id)this.arm(id);
    else{this.arm('');if(x.wake){woken.set(id,Date.now());window.setTimeout(()=>{if(this.hass)this.data=this.hass;},WAKE_MS+50);}this.run(id,'button','press',{entity_id:id});}
    if(this.hass)this.data=this.hass;
  }
  set data(hass:Hass){
    this.hass=hass;const c=this.c,lang=hass.locale?.language,on=pcOn(hass,c),online=connected(hass);const read=(id?:string)=>id?hass.states[id]:undefined;
    this.element.classList.toggle('on',on);
    const asked=c.wake?woken.get(c.wake):undefined;if(on&&c.wake)woken.delete(c.wake);const waking=!on&&asked!==undefined&&Date.now()-asked<WAKE_MS;
    setText(this.state,!online?'Unavailable':on?useText(read(c.idle)):waking?'Waking up…':asked!==undefined?'Did not wake up':awayText(hass,c));
    const t=on?celsius(read(c.temperature)):undefined;const h=t===undefined?undefined:heat(t);setText(this.temp,t===undefined?'—':`${t}°C`);setText(this.word,h?.word||'');this.word.style.setProperty('--air',h?.color||'var(--muted)');
    const m=num(read(c.memory));setText(this.memory,readingText(read(c.memory),0,lang));this.memoryBar.style.width=`${Math.max(0,Math.min(100,m??0))}%`;this.memoryBar.classList.toggle('low',m!==undefined&&m>=90);
    for(const f of this.facts)f.hidden=!on;this.grid.hidden=!on||!this.values.length;
    for(const {r,value} of this.values){const e=read(r.entity);setText(value,valueText(r,e,lang));const n=num(e);value.classList.toggle('attention',r.warn!==undefined&&n!==undefined&&n>=r.warn);}
    if(!on&&this.armed)this.arm('');
    for(const x of this.buttons){const s=read(x.id)?.state;x.b.hidden=x.wake===on;x.b.disabled=!online||!s||s==='unavailable'||x.wake&&waking;const armed=this.armed===x.id;x.b.classList.toggle('selected',armed);setText(x.b,armed?'Tap again':x.label);}
    this.actions.hidden=!this.buttons.some(x=>!x.b.hidden);
    const load=num(read(c.load))??0;this.model.update({on,temp:t,color:h?.color??(on?'#8a94a0':undefined),fans:Math.max(0,Math.min(1,Math.max(((t??30)-35)/50,load/100)))});
  }
}
