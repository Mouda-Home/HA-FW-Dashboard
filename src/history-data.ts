import type {Entity} from './types';

/** The arithmetic behind the 24-hour graph, kept apart from drawing it. Times are in milliseconds. */
export const DAY_MS=864e5;
const STEP_MS=3e5;
/** A value that held from `t` until the next sample; without `v` nothing was known. */
export interface Sample {t:number;v?:number;}
/** Five minutes of the day: the smoothed average, and the lowest and highest actual values. */
export interface Point {t:number;v?:number;min?:number;max?:number;}
/** Home Assistant's compressed row: state, attributes, last updated and last changed (seconds). */
export interface Row {s?:string;a?:Record<string,unknown>;lu?:number;lc?:number;}
/** `attribute` reads an attribute instead of the state. `celsius` turns °F into °C. Values from `limit` up are a failed reading. */
export interface Source {entity:string;attribute?:string;celsius?:boolean;limit?:number;}

const number=(v:unknown)=>v===null||v===undefined||v===''||!Number.isFinite(Number(v))?undefined:Number(v);
function convert(raw:unknown,s:Source,unit?:string){
  const v=number(raw);if(v===undefined||s.limit!==undefined&&v>=s.limit)return undefined;
  return s.celsius&&unit?.includes('F')?(v-32)*5/9:v;
}
export function liveValue(e:Entity|undefined,s:Source){return !e||e.state==='unavailable'?undefined:convert(s.attribute?e.attributes[s.attribute]:e.state,s,e.attributes.unit_of_measurement);}

/** Home Assistant's rows as samples. The first row is the state the day began with, whenever it was set. */
export function samples(rows:Row[],s:Source,from:number,unit?:string):Sample[]{
  const out:Sample[]=[];
  for(const r of rows){const at=r.lu??r.lc;if(at===undefined)continue;const v=r.s==='unavailable'?undefined:convert(s.attribute?r.a?.[s.attribute]:r.s,s,unit);
    if(!out.length||out[out.length-1].v!==v)out.push({t:Math.max(from,at*1000),v});}
  return out;
}

export interface Extreme {v:number;t:number;}
export interface Summary {low:Extreme;high:Extreme;average:number;}
/** Lowest and highest are real readings; the average counts how long each value held. */
export function summary(list:Sample[],to:number):Summary|undefined{
  let low:Extreme|undefined,high:Extreme|undefined,sum=0,time=0;
  list.forEach((s,i)=>{if(s.v===undefined)return;if(!low||s.v<low.v)low={v:s.v,t:s.t};if(!high||s.v>high.v)high={v:s.v,t:s.t};const held=Math.max(1,(list[i+1]?.t??to)-s.t);sum+=s.v*held;time+=held;});
  return low&&high?{low,high,average:sum/time}:undefined;
}

/** One point per five minutes, softened over about half an hour. Gaps stay gaps. */
export function points(list:Sample[],from:number,to:number):Point[]{
  const n=Math.max(1,Math.ceil((to-from)/STEP_MS));const sum=new Array(n).fill(0),time=new Array(n).fill(0);const min:number[]=[],max:number[]=[];
  list.forEach((s,i)=>{
    if(s.v===undefined)return;const start=Math.max(from,s.t),end=Math.min(to,list[i+1]?.t??to);
    for(let b=Math.floor((start-from)/STEP_MS);b<n&&from+b*STEP_MS<end;b++){
      const held=Math.min(end,from+(b+1)*STEP_MS)-Math.max(start,from+b*STEP_MS);if(held<=0)continue;
      sum[b]+=s.v*held;time[b]+=held;min[b]=Math.min(min[b]??Infinity,s.v);max[b]=Math.max(max[b]??-Infinity,s.v);
    }
  });
  const mean=sum.map((v,b)=>time[b]?v/time[b]:undefined);
  return mean.map((v,b)=>{
    const t=Math.min(to,from+(b+.5)*STEP_MS);if(v===undefined)return {t};
    let total=v,weight=1;
    for(const dir of [-1,1])for(let k=1;k<=7;k++){const near=mean[b+dir*k];if(near===undefined)break;const w=Math.exp(-(k*k)/12.5);total+=near*w;weight+=w;}
    return {t,v:total/weight,min:min[b],max:max[b]};
  });
}

/** Round axis values around the data. A nearly flat day keeps a sensible height, so noise doesn't look like weather. */
export function scale(low:number,high:number,unit=''):number[]{
  const least=unit.startsWith('°')?4:unit==='%'?10:Math.max(Math.abs(high)*.1,1e-3);
  let lo=low,hi=high;if(hi-lo<least){const mid=(lo+hi)/2;lo=mid-least/2;hi=mid+least/2;}
  if(low>=0&&lo<0){hi-=lo;lo=0;}if(unit==='%'&&high<=100&&hi>100){lo-=hi-100;hi=100;}
  const rough=(hi-lo)/3,power=10**Math.floor(Math.log10(rough));const step=[1,2,5,10].map(m=>m*power).find(s=>s>=rough*.999)!;
  const first=Math.floor(lo/step+1e-9),last=Math.ceil(hi/step-1e-9);
  return Array.from({length:last-first+1},(_,i)=>Number(((first+i)*step).toPrecision(12)));
}

/** A smooth path through the points that never rises above or falls below them between two of them. */
export function curve(p:[number,number][]):string{
  const f=(n:number)=>n.toFixed(1);if(!p.length)return '';let d=`M${f(p[0][0])} ${f(p[0][1])}`;if(p.length===1)return `${d}h0`;
  const slope=p.slice(1).map((q,i)=>(q[1]-p[i][1])/((q[0]-p[i][0])||1));
  const tangent=p.map((_,i)=>{const a=slope[i-1],b=slope[i];if(a===undefined)return b;if(b===undefined)return a;return a*b<=0?0:2*a*b/(a+b);});
  for(let i=1;i<p.length;i++){const third=(p[i][0]-p[i-1][0])/3;d+=`C${f(p[i-1][0]+third)} ${f(p[i-1][1]+tangent[i-1]*third)} ${f(p[i][0]-third)} ${f(p[i][1]-tangent[i]*third)} ${f(p[i][0])} ${f(p[i][1])}`;}
  return d;
}
/** Splits the points where nothing was known. */
export function runs(list:Point[]):Required<Point>[][]{const out:Required<Point>[][]=[];let open=false;for(const p of list){if(p.v===undefined){open=false;continue;}if(!open){out.push([]);open=true;}out[out.length-1].push(p as Required<Point>);}return out;}
/** Clock hours between two times, every `every` hours. */
export function hours(from:number,to:number,every:number):number[]{const d=new Date(from);d.setMinutes(0,0,0);const out:number[]=[];for(;;){d.setHours(d.getHours()+1);if(d.getTime()>=to)return out;if(d.getHours()%every===0)out.push(d.getTime());}}
