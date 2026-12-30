import {DAY_MS,curve,hours,liveValue,points,runs,samples,scale,summary,type Point,type Row,type Sample,type Source} from './history-data';
import {connected,el,moreInfo,setText,type Hass} from './types';
import {bindTranslation,t as translate,uiLocale} from './i18n';
import css from './history-popup.css' with {type:'text'};
import glass from './glass.css' with {type:'text'};

/** A number on a card whose last day can be opened. */
export interface Graph extends Source {name:string;/** What it belongs to, such as "Purifier". */device?:string;unit?:string;digits?:number;}

/** Opens the last 24 hours of a number. Outside the home card, or for something that isn't a number, Home Assistant's own dialog opens. */
export function openGraph(target:HTMLElement,graph:Graph){
  if(!graph.entity)return;
  if(target.dispatchEvent(new CustomEvent('flatwhite-v2-graph',{detail:graph,bubbles:true,composed:true,cancelable:true})))moreInfo(target,graph.entity);
}

const SVG='http://www.w3.org/2000/svg';
const svg=(tag:string,attributes:Record<string,string|number>={},text?:string)=>{const n=document.createElementNS(SVG,tag);for(const [k,v] of Object.entries(attributes))n.setAttribute(k,String(v));if(text!==undefined)n.textContent=text;return n;};
const HEIGHT=260,TOP=12,BOTTOM=30,RIGHT=10;

/**
 * The last 24 hours of one number: a smooth line of five-minute averages over a faint band that
 * reaches the lowest and highest readings. Like the doorbell popup, a modal <dialog> in the home
 * card's shadow root, so it is drawn above the page.
 */
export class FlatwhiteHistoryPopup extends HTMLElement {
  private root=this.attachShadow({mode:'open'});private dialog=el('dialog');private name=el('h2');private device=el('p','device');private now=el('div','now');private message=el('p','message');private stats=el('div','stats');
  private plot=el('div','plot');private tip=el('div','tip');private tipValue=el('strong');private tipTime=el('span');
  private graph?:Graph;private target?:HTMLElement;private data?:Hass;private list:Sample[]=[];private loaded=false;private request=0;private width=0;private observer?:ResizeObserver;
  private drawn?:{points:Point[];x:(t:number)=>number;y:(v:number)=>number;cross:Element;dot:Element;from:number;to:number};private at=-1;

  constructor(){
    super();const style=el('style');style.textContent=css+glass;
    const head=el('header'),titles=el('div','titles');titles.append(this.name,this.device);const close=el('button','close','Close');close.type='button';close.addEventListener('click',()=>this.dialog.close());head.append(titles,close);
    const more=el('button','more','More details');more.type='button';more.addEventListener('click',()=>{const id=this.graph?.entity,from=this.target?.isConnected?this.target:this;this.dialog.close();if(id)moreInfo(from,id);});
    this.tip.append(this.tipValue,this.tipTime);this.tip.hidden=true;this.plot.tabIndex=0;this.plot.setAttribute('role','slider');bindTranslation(this.plot,'Time of day','aria-label');
    this.message.setAttribute('role','status');this.dialog.append(head,this.now,this.plot,this.message,this.stats,more);
    this.dialog.addEventListener('click',e=>{if(e.target===this.dialog)this.dialog.close();});
    this.dialog.addEventListener('close',()=>{this.request++;this.graph=undefined;this.target=undefined;this.observer?.disconnect();});
    const point=(e:PointerEvent)=>{const d=this.drawn;if(!d)return;const x=e.clientX-this.plot.getBoundingClientRect().left;this.pick(d.points.reduce((best,p,i)=>p.v!==undefined&&(best<0||Math.abs(d.x(p.t)-x)<Math.abs(d.x(d.points[best].t)-x))?i:best,-1));};
    this.plot.addEventListener('pointerdown',point);this.plot.addEventListener('pointermove',point);this.plot.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')this.pick(-1);});
    this.plot.addEventListener('keydown',e=>this.key(e));
    this.root.append(style,this.dialog);
  }
  disconnectedCallback(){if(this.dialog.open)this.dialog.close();}
  get open(){return this.dialog.open;}

  /** False when there is no number to graph: the caller then falls back to Home Assistant's dialog. */
  show(graph:Graph,hass:Hass,dark:boolean,target?:HTMLElement):boolean{
    const e=hass.states[graph.entity];const known=!!e&&e.state!=='unknown'&&e.state!=='unavailable';
    if(!hass.callWS||known&&!graph.attribute&&!Number.isFinite(Number(e.state)))return false;
    this.graph=graph;this.target=target;this.list=[];this.loaded=false;this.at=-1;this.drawn=undefined;this.width=0;this.tip.hidden=true;
    setText(this.name,graph.name);setText(this.device,[graph.device,'Last 24 hours'].filter(Boolean).join(' · '));setText(this.message,'Loading…');this.message.hidden=false;this.stats.replaceChildren();this.plot.replaceChildren();this.plot.classList.add('empty');
    if(!this.dialog.open)this.dialog.showModal();
    if(typeof ResizeObserver!=='undefined'){this.observer?.disconnect();this.observer=new ResizeObserver(()=>{if(Math.abs(this.plot.clientWidth-this.width)>1)this.draw();});this.observer.observe(this.plot);}
    this.update(hass,dark);void this.load(graph,hass);return true;
  }

  update(hass:Hass,dark:boolean){
    this.data=hass;const g=this.graph;if(!g||!this.dialog.open)return;this.dialog.className=dark?'dark':'light';
    const v=liveValue(hass.states[g.entity],g);setText(this.now,v===undefined||!connected(hass)?'—':this.format(v));
    if(this.loaded&&connected(hass)&&this.list[this.list.length-1]?.v!==v){this.list.push({t:Date.now(),v});this.draw();}
  }

  private async load(g:Graph,hass:Hass){
    const id=++this.request,from=Date.now()-DAY_MS;let rows:Row[];
    try{
      const answer=await hass.callWS!({type:'history/history_during_period',start_time:new Date(from).toISOString(),entity_ids:[g.entity],minimal_response:!g.attribute,no_attributes:!g.attribute,significant_changes_only:false});
      rows=answer?.[g.entity]||[];
    }catch{if(id===this.request)setText(this.message,"Couldn't load the last 24 hours. Close this and try again.");return;}
    if(id!==this.request)return;
    const e=this.data?.states[g.entity];this.list=samples(rows,g,from,e?.attributes.unit_of_measurement);
    if(!this.list.some(s=>s.v!==undefined)){setText(this.message,'No readings in the last 24 hours');return;}
    this.loaded=true;const v=liveValue(e,g);if(this.list[this.list.length-1].v!==v)this.list.push({t:Date.now(),v});this.draw();
  }

  private unit(){const g=this.graph!;return g.celsius?'°C':g.unit??String(this.data?.states[g.entity]?.attributes.unit_of_measurement||'');}
  /** In the words of the tiles: "71°F", "0.6 Mb/s". */
  private format(v:number,digits?:number){
    const unit=this.unit(),g=this.graph!;const n=Math.abs(v);const most=digits??g.digits??(unit==='Mbit/s'?(n>=10?0:n>=.095?1:2):0);
    const text=(Number(v.toFixed(most))||0).toLocaleString(uiLocale(this.data?.locale?.language),{maximumFractionDigits:most});
    return text+(!unit?'':unit==='%'||unit.startsWith('°')?unit:` ${unit==='Mbit/s'?'Mb/s':unit}`);
  }
  private time(t:number){return new Date(t).toLocaleTimeString(uiLocale(this.data?.locale?.language),{hour:'numeric',minute:'2-digit'});}

  private draw(){
    if(!this.graph||!this.loaded)return;const to=Date.now(),from=to-DAY_MS;
    /* What held when the day began moves along with it. */
    while(this.list.length>1&&this.list[1].t<=from)this.list.shift();if(this.list[0].t<from)this.list[0]={...this.list[0],t:from};
    const s=summary(this.list,to);if(!s){this.loaded=false;setText(this.message,'No readings in the last 24 hours');this.message.hidden=false;this.plot.replaceChildren();this.plot.classList.add('empty');this.stats.replaceChildren();return;}
    this.message.hidden=true;this.plot.classList.remove('empty');
    const width=this.width=this.plot.clientWidth||640;const ticks=scale(s.low.v,s.high.v,this.unit());const step=ticks[1]-ticks[0];const digits=Math.max(0,-Math.floor(Math.log10(step)+1e-9));
    const labels=ticks.map(v=>v.toLocaleString(uiLocale(this.data?.locale?.language),{minimumFractionDigits:digits,maximumFractionDigits:digits}));
    const left=Math.max(...labels.map(l=>l.length))*7.5+12;const bottom=HEIGHT-BOTTOM;
    const x=(t:number)=>left+(t-from)/DAY_MS*(width-left-RIGHT);const y=(v:number)=>bottom-(v-ticks[0])/(ticks[ticks.length-1]-ticks[0])*(bottom-TOP);
    const chart=svg('svg',{width,height:HEIGHT,viewBox:`0 0 ${width} ${HEIGHT}`,'aria-hidden':'true'});
    ticks.forEach((v,i)=>chart.append(svg('line',{class:'grid',x1:left,x2:width-RIGHT,y1:y(v),y2:y(v)}),svg('text',{class:'axis',x:left-10,y:y(v)+4,'text-anchor':'end'},labels[i])));
    for(const h of hours(from,to,width<520?6:3)){const at=x(h);if(at<left+18||at>width-RIGHT-18)continue;chart.append(svg('text',{class:'axis',x:at,y:HEIGHT-8,'text-anchor':'middle'},new Date(h).toLocaleTimeString(uiLocale(this.data?.locale?.language),{hour:'numeric'})));}
    const list=points(this.list,from,to);let end:Point|undefined;
    for(const run of runs(list)){
      const high=run.map(p=>[x(p.t),y(Math.max(p.max,p.v))] as [number,number]),low=run.map(p=>[x(p.t),y(Math.min(p.min,p.v))] as [number,number]).reverse();
      chart.append(svg('path',{class:'band',d:`${curve(high)}${curve(low).replace('M','L')}Z`}),svg('path',{class:'line',d:curve(run.map(p=>[x(p.t),y(p.v)]))}));end=run[run.length-1];
    }
    if(end&&end===list[list.length-1])chart.append(svg('circle',{class:'dot',cx:x(end.t),cy:y(end.v!),r:5}));
    const cross=svg('line',{class:'cross',y1:TOP,y2:bottom,visibility:'hidden'}),dot=svg('circle',{class:'dot',r:5,visibility:'hidden'});chart.append(cross,dot);
    this.drawn={points:list,x,y,cross,dot,from,to};this.plot.replaceChildren(chart,this.tip);this.plot.setAttribute('aria-valuemin','0');this.plot.setAttribute('aria-valuemax',String(list.length-1));
    this.stats.replaceChildren(...([['Lowest',s.low.v,s.low.t],['Average',s.average],['Highest',s.high.v,s.high.t]] as [string,number,number?][]).map(([label,v,t])=>{const box=el('div','stat');box.append(el('span','stat-label',label),el('span','stat-value',this.format(v)),el('span','stat-label',t===undefined?'over the day':this.time(t)));return box;}));
    this.pick(this.at);
  }

  private pick(i:number){
    const d=this.drawn;if(!d)return;const p=d.points[i];this.at=p?.v===undefined?-1:i;const shown=this.at>=0;
    for(const n of [d.cross,d.dot])n.setAttribute('visibility',shown?'visible':'hidden');this.tip.hidden=!shown;
    const now=shown?p:d.points.filter(q=>q.v!==undefined).pop();if(now){this.plot.setAttribute('aria-valuenow',String(d.points.indexOf(now)));this.plot.setAttribute('aria-valuetext',`${this.time(now.t)}, ${this.format(now.v!)}`);}
    if(!shown)return;const x=d.x(p.t);d.cross.setAttribute('x1',String(x));d.cross.setAttribute('x2',String(x));d.dot.setAttribute('cx',String(x));d.dot.setAttribute('cy',String(d.y(p.v!)));
    const low=this.format(p.min!),high=this.format(p.max!);this.tipValue.textContent=this.format(p.v!);this.tipTime.textContent=`${this.time(p.t)}${low===high?'':` · ${low} ${translate('to')} ${high}`}`;
    const half=this.tip.offsetWidth/2;this.tip.style.left=`${Math.max(half,Math.min(this.width-half,x))}px`;
  }

  private key(e:KeyboardEvent){
    const d=this.drawn;if(!d)return;const step=({ArrowLeft:-3,ArrowDown:-3,ArrowRight:3,ArrowUp:3} as Record<string,number>)[e.key];
    const last=d.points.length-1;const from=this.at<0?last:this.at;const dir=e.key==='Home'?1:e.key==='End'?-1:Math.sign(step||0);if(!dir)return;e.preventDefault();
    let i=e.key==='Home'?0:e.key==='End'?last:Math.max(0,Math.min(last,from+step));while(d.points[i]&&d.points[i].v===undefined)i+=dir;if(d.points[i])this.pick(i);
  }
}
