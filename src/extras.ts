import {openGraph} from './history-popup';
import {PurifierModel,AIR_COLORS} from './purifier-model';
import {PlugModel,OUTLETS,type PlugKind,type PlugModelConfig} from './plug-model';
import {CAR_PARTS,VehicleModel,type CarPart,type CarState} from './vehicle-model';
import {el,icon,button,moreInfo,connected,emitError,setText,setAttr,syncRange,type Hass,type Entity} from './types';

/**
 * Flat White v2 additions: devices stock Flatwhite has no card for.
 * An air purifier (`fan.*`), a vehicle's status, and plain switches such as an outdoor plug.
 */
export interface Reading {entity:string;name:string;icon?:string;digits?:number;}
/** Shows the purifier in 3D, following the real one. All are optional entities; `motion: false` keeps it to still pictures. */
export interface PurifierModelConfig {air_quality?:string;/** Reads good, fair, poor, very_poor, extremely_poor or severe. */category?:string;/** Percent left. */filter?:string;night?:string;motion?:boolean;}
export interface PurifierConfig {entity:string;name:string;room?:string;readings?:Reading[];switches?:SwitchConfig[];model?:PurifierModelConfig;}
/** `part` moves that part of the drawn car; a part that no opening names is drawn plain. `optional`: left out of the status line while it has no reading. */
export interface Opening extends Reading {part?:CarPart;optional?:boolean;}
/** Status only by design: nothing in this card can lock, unlock, start or sound the car. `refresh` only asks it for a new reading. */
export interface VehicleConfig {name:string;room?:string;fuel?:string;range?:string;lock?:string;readings?:Reading[];openings?:Opening[];/** Draws the car from above. `color` is #rrggbb; `lights` and `running` are entities that are on while the lights or the engine are. `style: 3d` shows the Accord in 3D. */model?:{color?:string;lights?:string;running?:string;style?:'flat'|'3d'};/** Shown when every known opening is closed. */closed_text?:string;/** A timestamp sensor: when the car last reported. */updated?:string;/** A button entity that asks the car for a new reading. */refresh?:string;}
export interface SwitchConfig {entity:string;name:string;room?:string;icon?:string;}

const valid=(s?:string)=>!!s&&s!=='unknown'&&s!=='unavailable';
const words=(s:string)=>s.replace(/_/g,' ').replace(/^./,c=>c.toUpperCase());
export function readingText(e:Entity|undefined,digits=0,locale?:string){
  if(!valid(e?.state))return '—';
  const n=Number(e!.state);if(e!.state.trim()===''||!Number.isFinite(n))return words(e!.state);
  const unit=String(e!.attributes.unit_of_measurement||'');
  return n.toLocaleString(locale,{maximumFractionDigits:digits})+(unit?(unit==='%'||unit.startsWith('°')?unit:` ${unit}`):'');
}
export function openingsText(hass:Hass,all:Opening[],closed='Everything closed'){
  const list=all.filter(o=>!o.optional||valid(hass.states[o.entity]?.state));
  const known=list.filter(o=>valid(hass.states[o.entity]?.state));if(!known.length)return {text:'No door data',open:false};
  const open=known.filter(o=>['on','open'].includes(hass.states[o.entity].state));
  if(open.length)return {text:`${open.map(o=>o.name).join(', ')} open`,open:true};
  return {text:known.length===list.length?closed:`${known.length} of ${list.length} closed, rest unknown`,open:false};
}

export interface ExtraSection {readonly element:HTMLElement;data:Hass;}
type Run=(key:string,domain:string,service:string,data:Record<string,unknown>)=>void;

function readings(list:Reading[],host:HTMLElement,device:string){
  const grid=el('div','extra-readings');
  const items=list.map(r=>{const box=el('button','extra-reading');box.type='button';box.addEventListener('click',()=>openGraph(host,{entity:r.entity,name:r.name,device,digits:r.digits}));const value=el('span','extra-value');box.append(value,el('span','extra-label',r.name));grid.append(box);return {r,value};});
  return {grid,update:(hass:Hass)=>{for(const i of items)setText(i.value,readingText(hass.states[i.r.entity],i.r.digits,hass.locale?.language));}};
}

export class PurifierSection implements ExtraSection {
  readonly element=el('article','light-tile extra-card purifier-card');
  private state=el('div','device-state');private toggle:HTMLButtonElement;private range=el('input');private modes=el('div','climate-modes');private osc:HTMLButtonElement;private values;private modeKey='';private chips:{id:string;b:HTMLButtonElement}[]=[];private hass?:Hass;private model?:PurifierModel;private air=el('span','extra-value');private airWord=el('span','purifier-air');private filter=el('span','extra-value');private filterBar=el('span','extra-gauge-fill');
  constructor(private c:PurifierConfig,private run:Run){
    const id=c.entity;this.toggle=button(`Turn ${c.name} on`,'mdi:air-purifier',()=>run(id,'fan',this.hass?.states[id]?.state==='on'?'turn_off':'turn_on',{entity_id:id}),'power-toggle');
    const top=el('div','tile-top');top.append(this.toggle,this.state);const label=el('button','device-name',c.name);label.addEventListener('click',()=>moreInfo(this.element,id));
    const m=c.model;/* What the model's side shows large isn't repeated below it. */
    this.values=readings((c.readings||[]).filter(r=>!m||r.entity!==m.air_quality&&r.entity!==m.filter),this.element,c.name);
    const track=el('div','brightness');this.range.type='range';this.range.min='0';this.range.max='100';setAttr(this.range,'aria-label',`${c.name} fan speed`);
    /* Sent on release: run() drops calls while one is pending, so a stream of drag values could lose the last one. */
    this.range.addEventListener('input',()=>setText(this.state,`${this.range.value}%`));this.range.addEventListener('change',()=>run(id,'fan','set_percentage',{entity_id:id,percentage:Number(this.range.value)}));track.append(this.range);
    this.osc=button('Oscillate','mdi:arrow-oscillating',()=>run(id,'fan','oscillate',{entity_id:id,oscillating:!this.hass?.states[id]?.attributes.oscillating}),'climate-mode');
    this.chips=(c.switches||[]).map(s=>({id:s.entity,b:button(s.name,s.icon||'mdi:power',()=>run(s.entity,s.entity.split('.')[0],this.hass?.states[s.entity]?.state==='on'?'turn_off':'turn_on',{entity_id:s.entity}),'climate-mode')}));this.modes.setAttribute('role','group');setAttr(this.modes,'aria-label',`${c.name} mode`);
    if(m){
      this.model=new PurifierModel(m.motion!==false);this.element.classList.add('has-purifier');
      const fact=(id:string,name:string,value:HTMLElement,extra:HTMLElement)=>{const b=el('button','purifier-fact');b.type='button';b.addEventListener('click',()=>openGraph(this.element,{entity:id,name,device:c.name}));b.append(value,el('span','extra-label',name),extra);return b;};
      const facts=el('div','purifier-facts'),id=el('div','vehicle-id');id.append(label,this.state);facts.append(id);
      if(m.air_quality){const b=fact(m.air_quality,'Air quality',this.air,this.airWord);b.classList.add('large');facts.append(b);}
      if(m.filter){const bar=el('span','extra-gauge');bar.append(this.filterBar);facts.append(fact(m.filter,'Filter left',this.filter,bar));}
      const row=el('div','purifier-row');row.append(facts,this.model.element);this.element.append(top,row,this.values.grid,this.modes,track);
    }else this.element.append(top,label,this.values.grid,this.modes,track);
  }
  set data(hass:Hass){
    this.hass=hass;const e=hass.states[this.c.entity];const online=connected(hass)&&valid(e?.state);const on=online&&e!.state==='on';const pct=Number(e?.attributes.percentage||0);const features=Number(e?.attributes.supported_features||0);
    this.element.classList.toggle('on',on);this.toggle.disabled=!online;this.toggle.setAttribute('aria-pressed',String(on));setAttr(this.toggle,'aria-label',`Turn ${this.c.name} ${on?'off':'on'}`);
    const preset=e?.attributes.preset_mode as string|undefined;
    if(!this.range.matches(':active')){this.range.value=String(on?pct:0);setText(this.state,!online?'Unavailable':on?[preset&&words(preset),`${pct}%`].filter(Boolean).join(' · '):'Off');}
    this.range.step=String(e?.attributes.percentage_step||1);this.range.disabled=!on;this.range.parentElement!.hidden=!(features&1)||!on;syncRange(this.range);
    const presets:string[]=Array.isArray(e?.attributes.preset_modes)?e!.attributes.preset_modes:[];const key=presets.join('|');
    if(key!==this.modeKey||!this.modes.childElementCount){this.modeKey=key;this.modes.replaceChildren(...presets.map(p=>{const b=el('button','climate-mode text-mode',words(p));b.type='button';b.dataset.preset=p;b.addEventListener('click',()=>this.run(this.c.entity,'fan','set_preset_mode',{entity_id:this.c.entity,preset_mode:p}));return b;}),this.osc,...this.chips.map(x=>x.b));}
    for(const x of this.chips){const s=hass.states[x.id]?.state;x.b.classList.toggle('selected',s==='on');x.b.setAttribute('aria-pressed',String(s==='on'));x.b.disabled=!connected(hass)||!valid(s);}
    for(const b of this.modes.querySelectorAll<HTMLButtonElement>('[data-preset]')){const s=on&&b.dataset.preset===preset;b.classList.toggle('selected',s);b.setAttribute('aria-pressed',String(s));b.disabled=!online;}
    this.osc.hidden=!(features&2);this.osc.disabled=!on;const swinging=on&&!!e?.attributes.oscillating;this.osc.classList.toggle('selected',swinging);this.osc.setAttribute('aria-pressed',String(swinging));
    this.modes.hidden=!presets.length&&this.osc.hidden&&!this.chips.length;this.values.update(hass);
    const m=this.c.model;if(this.model&&m){
      const read=(id?:string)=>id?hass.states[id]:undefined;const number=(id?:string)=>{const s=read(id)?.state;return valid(s)&&Number.isFinite(Number(s))?Number(s):undefined;};const lang=hass.locale?.language;
      const word=read(m.category)?.state;const color=valid(word)?AIR_COLORS[word!]:undefined;setText(this.air,readingText(read(m.air_quality),0,lang));setText(this.airWord,valid(word)?words(word!):'');this.airWord.style.setProperty('--air',color||'var(--muted)');
      const left=number(m.filter);const low=left!==undefined&&left<=10;setText(this.filter,readingText(read(m.filter),0,lang));this.filterBar.style.width=`${Math.max(0,Math.min(100,left??0))}%`;this.filterBar.classList.toggle('low',low);
      const a=e?.attributes||{};const span=Number(a.oscillation_span);const aqi=number(m.air_quality);
      this.model.update({on,pct,sweep:swinging?(span>0?Math.min(350,span):90):0,back:a.direction==='reverse',night:read(m.night)?.state==='on',low,aqi:aqi===undefined?undefined:Math.round(aqi),color});
    }
  }
}

/**
 * Refreshes by button entity, kept outside the card because changing room rebuilds it. `before` is the car's last report
 * when asked: an integration can swallow a failed refresh, so only a newer report counts as an answer.
 */
const refreshes=new Map<string,{before?:string;waiting:boolean}>();

export class VehicleSection implements ExtraSection {
  readonly element=el('article','light-tile extra-card vehicle-card');
  private lock=el('div','device-state');private fuel=el('div','extra-gauge-fill');private fuelText=el('span','extra-value');private rangeText=el('span','extra-value');private openings=el('div','vehicle-openings');private updated=el('div','extra-label');private values;private badge=el('span','power-toggle static');private refresh?:HTMLButtonElement;private hass?:Hass;private model?:VehicleModel;private running=el('div','vehicle-running');
  constructor(private c:VehicleConfig){
    this.badge.append(icon('mdi:car'));const top=el('div','tile-top');top.append(this.badge,this.lock);
    if(c.refresh){this.refresh=button(`Refresh ${c.name}`,'mdi:refresh',()=>void this.ask(),'room-toggle vehicle-refresh');const side=el('div','vehicle-side');side.append(this.lock,this.refresh);top.append(side);}
    const gauge=el('div','extra-gauge');gauge.append(this.fuel);const line=el('div','vehicle-line');const fact=(entity:string|undefined,name:string)=>{const f=el('button');f.type='button';f.addEventListener('click',()=>openGraph(this.element,{entity:entity||'',name,device:c.name}));return f;};const a=fact(c.fuel,'Fuel'),b=fact(c.range,'Range');a.append(this.fuelText,el('span','extra-label','Fuel'));b.append(this.rangeText,el('span','extra-label','Range'));if(c.fuel)line.append(a);if(c.range)line.append(b);
    this.values=readings(c.readings||[],this.element,c.name);
    if(c.model){
      this.model=new VehicleModel(c.model.color,c.model.style==='3d');this.element.classList.add('has-model');if(c.fuel)a.append(gauge);
      const id=el('div','vehicle-id');this.running.append(icon('mdi:engine'),el('span','','Engine on'));id.append(el('div','device-name',c.name),this.lock,this.running);const facts=el('div','vehicle-facts');facts.append(id,line);const row=el('div','vehicle-row');row.append(facts,this.model.element);this.element.append(top,row);
    }else{this.element.append(top,el('div','device-name',c.name),line);if(c.fuel)this.element.append(gauge);}
    this.element.append(this.values.grid,this.openings,this.updated);
  }
  private reported(){return this.c.updated?this.hass?.states[this.c.updated]?.state:undefined;}
  /** The call stays open until the car answers, up to about a minute, and each one wakes the car: never two at once. */
  private async ask(){
    const id=this.c.refresh!;if(!this.hass||refreshes.get(id)?.waiting)return;
    refreshes.set(id,{before:this.reported(),waiting:true});this.data=this.hass;
    try{await this.hass.callService('button','press',{entity_id:id});if(this.c.updated)refreshes.get(id)!.waiting=false;else refreshes.delete(id);}
    catch(err){refreshes.delete(id);emitError(this.element,`${this.c.name} didn't refresh: ${(err as Error)?.message||'the car may be out of reach'}`);}
    this.data=this.hass;
  }
  set data(hass:Hass){
    this.hass=hass;const lang=hass.locale?.language;const fuel=this.c.fuel?hass.states[this.c.fuel]:undefined;setText(this.fuelText,readingText(fuel,0,lang));setText(this.rangeText,readingText(this.c.range?hass.states[this.c.range]:undefined,0,lang));
    const pct=valid(fuel?.state)?Math.max(0,Math.min(100,Number(fuel!.state)||0)):0;this.fuel.style.width=`${pct}%`;this.fuel.classList.toggle('low',valid(fuel?.state)&&pct<=15);
    const l=this.c.lock?hass.states[this.c.lock]:undefined;setText(this.lock,valid(l?.state)?words(l!.state):this.c.lock?'Lock unknown':'');this.lock.classList.toggle('attention',l?.state==='unlocked');
    const id=this.c.refresh;let asked=id?refreshes.get(id):undefined;if(id&&asked&&!asked.waiting&&this.reported()!==asked.before){refreshes.delete(id);asked=undefined;}
    const when=new Date(this.reported()||'');const stamp=Number.isNaN(when.getTime())?'':`Updated ${when.toLocaleString(lang,{weekday:'short',hour:'numeric',minute:'2-digit'})}`;
    const line=asked?.waiting?'Asking the car, up to a minute…':asked?['No new reading from the car',stamp].filter(Boolean).join(' · '):stamp;this.updated.hidden=!line;setText(this.updated,line);
    if(this.refresh){const state=hass.states[id!]?.state;this.refresh.disabled=!!asked?.waiting||!connected(hass)||!state||state==='unavailable';this.refresh.classList.toggle('busy',!!asked?.waiting);}
    const lit=!!this.c.model?.lights&&hass.states[this.c.model.lights]?.state==='on';
    if(this.model){const parts:CarState=Object.fromEntries(CAR_PARTS.map(p=>[p,false]));for(const o of this.c.openings||[]){const s=hass.states[o.entity]?.state;if(o.part)parts[o.part]=valid(s)?['on','open'].includes(s):undefined;}const on=!!this.c.model?.running&&hass.states[this.c.model.running]?.state==='on';this.running.hidden=!on;this.model.update(parts,{lights:lit,running:on,locked:l?.state==='locked'?true:l?.state==='unlocked'?false:undefined});}
    this.values.update(hass);this.openings.hidden=!this.c.openings?.length;if(this.c.openings?.length){const o=openingsText(hass,this.c.openings,this.c.closed_text);setText(this.openings,lit?(o.open?`${o.text}, lights on`:`Lights on. ${o.text}`):o.text);this.openings.classList.toggle('attention',o.open||lit);}
  }
}

/** A plug in 3D: tap an outlet to switch it, or its name for its details. */
class PlugDevice {
  readonly element=el('div','plug-device');
  private models:PlugModel[]=[];private outlets;private tall?:boolean;private hass?:Hass;
  constructor(private c:PlugModelConfig,run:Run){
    this.element.dataset.style=c.style;
    this.outlets=c.outlets.map(o=>{
      if(!o)return;const id=o.entity;const hit=el('button','plug-outlet');hit.type='button';hit.addEventListener('click',()=>run(id,id.split('.')[0],this.hass?.states[id]?.state==='on'?'turn_off':'turn_on',{entity_id:id}));
      const label=el('button','plug-name');label.type='button';label.addEventListener('click',()=>moreInfo(this.element,id));const text=el('small');label.append(el('span','',o.name),text);this.element.append(hit,label);return {id,name:o.name,hit,label,text};});
  }
  /** The strip lies down on a wide card and stands up on a narrow one. */
  set layout(tall:boolean){
    if(tall===this.tall)return;this.tall=tall;const kind:PlugKind=this.c.style==='strip'&&tall?'strip-tall':this.c.style;
    const model=this.models.find(m=>m.element.dataset.kind===kind)||new PlugModel(kind);if(!this.models.includes(model))this.models.push(model);
    this.element.querySelector('.plug-model')?.remove();this.element.prepend(model.element);
    this.outlets.forEach((o,i)=>{if(!o)return;const [x,y]=OUTLETS[kind][i];for(const e of [o.hit,o.label]){e.style.setProperty('--x',`${x*100}%`);e.style.setProperty('--y',`${y*100}%`);}});
    if(this.hass)this.data=this.hass;
  }
  /** How many are on. */
  get on(){return this.outlets.filter(o=>o&&this.hass?.states[o.id]?.state==='on').length;}
  set data(hass:Hass){
    this.hass=hass;const states=this.outlets.map(o=>{const s=o&&hass.states[o.id]?.state;return valid(s)?s==='on':undefined;});
    this.outlets.forEach((o,i)=>{if(!o)return;const s=states[i];setText(o.text,s===undefined?'Unavailable':s?'On':'Off');o.label.classList.toggle('on',!!s);o.hit.disabled=!connected(hass)||s===undefined;o.hit.setAttribute('aria-pressed',String(!!s));setAttr(o.hit,'aria-label',`Turn ${o.name} ${s?'off':'on'}`);});
    this.element.classList.toggle('gone',states.every(s=>s===undefined));
    this.models.find(m=>m.element.parentElement===this.element)?.update({on:states.includes(true),outlets:states});
  }
}

/** Narrower than this, the plugs stack and the strip stands up. */
const PLUGS_WIDE=640;

export class SwitchesSection implements ExtraSection {
  readonly element=el('article','light-tile extra-card switches-card');
  private rows;private hass?:Hass;private state=el('div','device-state');private badge=el('span','power-toggle static');private devices:PlugDevice[];
  constructor(title:string,glyph:string,list:SwitchConfig[],run:Run,models:PlugModelConfig[]=[]){
    this.badge.append(icon(glyph));const top=el('div','tile-top');top.append(this.badge,this.state);this.element.append(top,el('div','device-name',title));
    this.devices=models.map(m=>new PlugDevice(m,run));
    if(this.devices.length){
      this.element.classList.add('has-plugs');const body=el('div','plug-devices');body.append(...this.devices.map(d=>d.element));this.element.append(body);
      const fit=(width:number)=>{const tall=width<PLUGS_WIDE;this.element.classList.toggle('tall',tall);for(const d of this.devices)d.layout=tall;};
      fit(globalThis.innerWidth||PLUGS_WIDE);if(typeof ResizeObserver!=='undefined')new ResizeObserver(([e])=>{if(e.contentRect.width)fit(e.contentRect.width);}).observe(this.element);
    }
    this.rows=list.map(c=>{const row=el('div','switch-row');const name=el('button','switch-name',c.name);name.type='button';name.addEventListener('click',()=>moreInfo(this.element,c.entity));const text=el('span','extra-label');const b=button(`Turn ${c.name} on`,c.icon||'mdi:power',()=>run(c.entity,c.entity.split('.')[0],this.hass?.states[c.entity]?.state==='on'?'turn_off':'turn_on',{entity_id:c.entity}),'room-toggle');row.append(name,text,b);this.element.append(row);return {c,row,text,b};});
  }
  set data(hass:Hass){
    this.hass=hass;let on=0;for(const {c,text,b} of this.rows){const s=hass.states[c.entity]?.state;const lit=s==='on';if(lit)on++;setText(text,valid(s)?(lit?'On':'Off'):'Unavailable');b.classList.toggle('on',lit);b.disabled=!connected(hass)||!valid(s);b.setAttribute('aria-pressed',String(lit));setAttr(b,'aria-label',`Turn ${c.name} ${lit?'off':'on'}`);}
    for(const d of this.devices){d.data=hass;on+=d.on;}
    setText(this.state,on?`${on} on`:'All off');this.element.classList.toggle('on',on>0);
  }
}
