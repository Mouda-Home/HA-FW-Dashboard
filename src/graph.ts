import {el,button,connected,moreInfo,setAttr,setText,type Hass,type Entity} from './types';
import {uiLocale} from './i18n';
import css from './graph.css' with {type:'text'};
import glass from './glass.css' with {type:'text'};

/** What a card can ask for on top of Home Assistant's own `hass-more-info`: `attribute` graphs that instead of the state; `celsius` shows °C whatever the sensor reports. */
export interface GraphRequest{entityId:string;attribute?:string;celsius?:boolean;}
export interface Change{t:number;v:number|undefined;}
export interface Point{t:number;v:number|undefined;}
const DAY=86400000,STEPS=96;
const num=(v:unknown)=>v!==null&&v!==undefined&&String(v).trim()!==''&&Number.isFinite(Number(v))?Number(v):undefined;

/** Only things with a number over time: a numeric sensor, or a number a card asked for by attribute. */
export function graphable(e:Entity|undefined,r:GraphRequest){if(!e)return false;return r.attribute?num(e.attributes[r.attribute])!==undefined:e.entity_id.startsWith('sensor.')&&num(e.state)!==undefined;}

/** Home Assistant's compressed history rows (`s` state, `a` attributes, `lu` / `lc` seconds) as changes. */
export function changes(rows:any[],attribute?:string):Change[]{return rows.map(r=>({t:Number(r.lu??r.lc)*1000,v:num(attribute?r.a?.[attribute]:r.s)})).filter(c=>Number.isFinite(c.t)).sort((a,b)=>a.t-b.t);}

/** The day in even steps. A value holds until the next change, so each step is the average over its time; a gap stays a gap. */
export function steps(list:Change[],from:number,to:number,count=STEPS):Point[]{
  const size=(to-from)/count,out:Point[]=[];let i=0,now:number|undefined;
  while(i<list.length&&list[i].t<=from)now=list[i++].v;
  for(let k=0;k<count;k++){const end=from+(k+1)*size;let at=from+k*size,sum=0,time=0;
    for(;;){const next=i<list.length&&list[i].t<end?list[i].t:end;if(now!==undefined){sum+=now*(next-at);time+=next-at;}at=next;if(next===end)break;now=list[i++].v;}
    out.push({t:from+(k+.5)*size,v:time>size*.05?sum/time:undefined});}
  return out;
}

/** A smooth line that never swings past its points (monotone cubic); one path per unbroken stretch. */
export function smooth(points:{x:number;y:number}[]){
  const n=points.length;if(!n)return '';const f=(v:number)=>v.toFixed(1);let d=`M${f(points[0].x)} ${f(points[0].y)}`;if(n===1)return d+'h.1';
  const slope=points.slice(1).map((p,i)=>(p.y-points[i].y)/(p.x-points[i].x)),m=points.map((_,i)=>i===0?slope[0]:i===n-1?slope[n-2]:slope[i-1]*slope[i]<=0?0:2*slope[i-1]*slope[i]/(slope[i-1]+slope[i]));
  for(let i=0;i<n-1;i++){const h=(points[i+1].x-points[i].x)/3;d+=`C${f(points[i].x+h)} ${f(points[i].y+m[i]*h)} ${f(points[i+1].x-h)} ${f(points[i+1].y-m[i+1]*h)} ${f(points[i+1].x)} ${f(points[i+1].y)}`;}
  return d;
}
/** Two or three round gridlines inside the range. */
export function ticks(min:number,max:number){const raw=(max-min)/3,mag=Math.pow(10,Math.floor(Math.log10(raw))),step=[1,2,2.5,5,10].map(k=>k*mag).find(s=>s>=raw)!;const out:number[]=[];for(let v=Math.ceil(min/step)*step;v<=max+1e-9;v+=step)out.push(Number(v.toFixed(6)));return out;}

const NS='http://www.w3.org/2000/svg';
const svg=(tag:string,attrs:Record<string,string|number>)=>{const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));return e;};
const W=640,H=250,TOP=14,BOTTOM=30,RIGHT=48;

/** The last day of one number, over the dashboard. */
export class FlatwhiteGraphPopup extends HTMLElement{
  private root=this.attachShadow({mode:'open'});private dialog=el('dialog');private name=el('h2');private value=el('span','value');private when=el('span','when');private plot=el('div','plot');private facts=el('div','facts');
  private data?:Hass;private request?:GraphRequest;private asked=0;private points:Point[]=[];private scale?:{x:(t:number)=>number;y:(v:number)=>number};private cross?:SVGElement;private dot?:SVGElement;private message=el('p','message');
  constructor(private owner:()=>HTMLElement){
    super();const style=el('style');style.textContent=css+glass;
    const head=el('header'),titles=el('div','titles'),line=el('div','reading');line.append(this.value,this.when);titles.append(this.name,line);head.append(titles,button('Close','mdi:close',()=>this.dialog.close(),'close'));
    const more=el('button','more','More details');more.type='button';more.addEventListener('click',()=>{const id=this.request?.entityId;this.dialog.close();if(id)moreInfo(this.owner(),id);});
    const foot=el('footer');foot.append(this.facts,more);this.dialog.append(head,this.plot,foot);this.root.append(style,this.dialog);
    this.dialog.addEventListener('click',e=>{if(e.target===this.dialog)this.dialog.close();});this.dialog.addEventListener('close',()=>{this.asked++;this.request=undefined;});
    this.plot.addEventListener('pointermove',e=>this.read(e));this.plot.addEventListener('pointerdown',e=>this.read(e));this.plot.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')this.now();});
    this.plot.tabIndex=0;this.plot.setAttribute('role','img');this.plot.addEventListener('keydown',e=>{if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;e.preventDefault();this.step(e.key==='ArrowLeft'?-1:1);});
  }
  disconnectedCallback(){if(this.dialog.open)this.dialog.close();}
  open(r:GraphRequest,hass:Hass,dark:boolean){
    this.request=r;this.data=hass;this.dialog.className=dark?'dark':'light';this.points=[];this.scale=undefined;const e=hass.states[r.entityId];const room=r.attribute==='current_temperature'?' temperature':'';
    setText(this.name,`${e?.attributes.friendly_name||r.entityId}${room}`);setAttr(this.plot,'aria-label',`${this.name.textContent}, last 24 hours`);this.now();this.facts.replaceChildren();this.say('Loading the last day…');if(!this.dialog.open)this.dialog.showModal();void this.load();
  }
  private say(text:string){setText(this.message,text);this.plot.replaceChildren(this.message);}
  private convert(v:number){const e=this.data?.states[this.request!.entityId];return this.request!.celsius&&String(e?.attributes.unit_of_measurement).includes('F')?(v-32)*5/9:v;}
  private text(v:number){const r=this.request!,e=this.data?.states[r.entityId];const unit=r.celsius?'°C':r.attribute?.includes('temperature')?this.data?.config?.unit_system?.temperature||'°':String(e?.attributes.unit_of_measurement||'');const a=Math.abs(v);return v.toLocaleString(uiLocale(this.data?.locale?.language),{maximumFractionDigits:a>=100?0:a>=1?1:3})+(unit?unit==='%'||unit.startsWith('°')?unit:` ${unit}`:'');}
  private clock(t:number){return new Date(t).toLocaleTimeString(uiLocale(this.data?.locale?.language),{hour:'numeric',minute:'2-digit'});}
  private now(){const r=this.request;if(!r)return;const e=this.data?.states[r.entityId],v=num(r.attribute?e?.attributes[r.attribute]:e?.state);setText(this.value,v===undefined?'—':this.text(this.convert(v)));setText(this.when,'now');this.mark();}
  private async load(){
    const r=this.request!,hass=this.data!,turn=++this.asked,to=Date.now(),from=to-DAY;
    try{
      if(!hass.callWS||!connected(hass))throw new Error('offline');
      const all=await hass.callWS({type:'history/history_during_period',start_time:new Date(from).toISOString(),end_time:new Date(to).toISOString(),entity_ids:[r.entityId],minimal_response:!r.attribute,no_attributes:!r.attribute,significant_changes_only:false});
      if(turn!==this.asked)return;const list=changes(all?.[r.entityId]||[],r.attribute).map(c=>({t:c.t,v:c.v===undefined?undefined:this.convert(c.v)}));this.points=steps(list,from,to);
      const seen=list.filter(c=>c.v!==undefined).map(c=>c.v!);if(!seen.length||!this.points.some(p=>p.v!==undefined)){this.say('No readings in the last day');return;}
      this.draw(from,to);const known=this.points.filter(p=>p.v!==undefined).map(p=>p.v!);const mean=known.reduce((a,b)=>a+b,0)/known.length;
      this.facts.replaceChildren(...([['Low',Math.min(...seen)],['Average',mean],['High',Math.max(...seen)]] as [string,number][]).map(([k,v])=>{const f=el('div','fact');f.append(el('span','label',k),el('span','number',this.text(v)));return f;}));
    }catch{if(turn===this.asked)this.say('Could not read the history from Home Assistant');}
  }
  private draw(from:number,to:number){
    const vs=this.points.filter(p=>p.v!==undefined).map(p=>p.v!);let lo=Math.min(...vs),hi=Math.max(...vs);
    /* A nearly flat day stays nearly flat instead of filling the graph with noise. */
    const least=Math.max(Math.abs(hi)*.04,hi-lo>0?0:1e-3);if(hi-lo<least){const mid=(hi+lo)/2;lo=mid-least/2;hi=mid+least/2;}const pad=(hi-lo)*.12;if(!(lo>=0&&lo-pad<0))lo-=pad;else lo=0;hi+=pad;
    const x=(t:number)=>(t-from)/(to-from)*(W-RIGHT),y=(v:number)=>TOP+(1-(v-lo)/(hi-lo))*(H-TOP-BOTTOM);this.scale={x,y};
    const s=svg('svg',{viewBox:`0 0 ${W} ${H}`,'aria-hidden':'true'});
    for(const v of ticks(lo,hi)){s.append(svg('line',{class:'grid',x1:0,x2:W-RIGHT,y1:y(v),y2:y(v)}));const t=svg('text',{class:'tick',x:W,y:y(v)+4,'text-anchor':'end'});t.textContent=v.toLocaleString(uiLocale(this.data?.locale?.language),{maximumFractionDigits:3});s.append(t);}
    const first=new Date(from);first.setMinutes(0,0,0);first.setHours(Math.ceil((first.getHours()+1)/6)*6);for(let t=first.getTime();t<=to;t+=DAY/4){if(x(t)<20||x(t)>W-RIGHT-20)continue;const label=svg('text',{class:'tick',x:x(t),y:H-8,'text-anchor':'middle'});label.textContent=new Date(t).toLocaleTimeString(uiLocale(this.data?.locale?.language),{hour:'numeric'});s.append(label);}
    const runs:{x:number;y:number}[][]=[[]];for(const p of this.points){if(p.v===undefined){if(runs[runs.length-1].length)runs.push([]);}else runs[runs.length-1].push({x:x(p.t),y:y(p.v)});}
    for(const run of runs)if(run.length){const d=smooth(run);if(run.length>1)s.append(svg('path',{class:'area',d:`${d}L${run[run.length-1].x.toFixed(1)} ${H-BOTTOM}L${run[0].x.toFixed(1)} ${H-BOTTOM}Z`}));s.append(svg('path',{class:'line',d}));}
    this.cross=svg('line',{class:'cross',y1:TOP,y2:H-BOTTOM});this.dot=svg('circle',{class:'dot',r:6});s.append(this.cross,this.dot);this.plot.replaceChildren(s);this.mark();
  }
  private at=-1;
  private mark(i=-1){this.at=i;const p=this.points[i];for(const n of [this.cross,this.dot])n?.toggleAttribute('hidden',!p||p.v===undefined);if(!p||p.v===undefined||!this.scale)return;const x=String(this.scale.x(p.t));this.cross!.setAttribute('x1',x);this.cross!.setAttribute('x2',x);this.dot!.setAttribute('cx',x);this.dot!.setAttribute('cy',String(this.scale.y(p.v)));setText(this.value,this.text(p.v));setText(this.when,this.clock(p.t));}
  private read(e:PointerEvent){if(!this.scale)return;const box=this.plot.getBoundingClientRect();const x=(e.clientX-box.left)/box.width*W/(W-RIGHT);this.nearest(Math.round(Math.max(0,Math.min(1,x))*(this.points.length-1)));}
  private nearest(i:number){for(let d=0;d<this.points.length;d++)for(const k of [i-d,i+d])if(this.points[k]?.v!==undefined){this.mark(k);return;}}
  private step(by:number){let i=this.at<0?this.points.length:this.at;do i+=by;while(this.points[i]&&this.points[i].v===undefined);if(this.points[i])this.mark(i);}
}
