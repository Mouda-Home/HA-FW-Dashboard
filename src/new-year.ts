import {button,el,icon,setText} from './types';

export type Phase={kind:'countdown';left:number;year:number}|{kind:'party';since:number;year:number}|{kind:'day';year:number};
const PARTY=30*60000,FRONT=60000;

/** New Year's Eve from 6 PM, half an hour of fireworks from midnight, then a greeting for the rest of the day. */
export function phaseAt(now:Date):Phase|undefined{
  const y=now.getFullYear();
  if(now.getMonth()===11&&now.getDate()===31&&now.getHours()>=18)return {kind:'countdown',left:new Date(y+1,0,1).getTime()-now.getTime(),year:y+1};
  if(now.getMonth()!==0||now.getDate()!==1)return undefined;
  const since=now.getTime()-new Date(y,0,1).getTime();
  return since<PARTY?{kind:'party',since,year:y}:{kind:'day',year:y};
}
/** 5:43:12, or 0:42 in the last hour. Rounded up, so it reaches 0:00 at midnight and not a second early. */
export function countdownText(ms:number){const s=Math.ceil(ms/1000),h=Math.floor(s/3600),m=Math.floor(s/60)%60,p=(n:number)=>String(n).padStart(2,'0');return h?`${h}:${p(m)}:${p(s%60)}`:`${m}:${p(s%60)}`;}
/** The gear offers a rehearsal in the days before. */
export const canRehearse=(now:Date)=>now.getMonth()===11&&now.getDate()>=26||now.getMonth()===0&&now.getDate()===1;

interface Spark{x:number;y:number;vx:number;vy:number;life:number;age:number;color:string;size:number;}
interface Rocket{x:number;y:number;vy:number;top:number;color:string;}
const COLORS=['#ffd27a','#ff7a8a','#7ac8ff','#b79bff','#8be8b0','#fff1d0','#ff9f5a'];
const FPS=30;

/** Fireworks on one canvas. It only exists while they run: half an hour a year. */
class Fireworks{
  readonly canvas=el('canvas','fireworks');
  private frame=0;private last=0;private next=0;private rockets:Rocket[]=[];private sparks:Spark[]=[];private ctx=this.canvas.getContext?.('2d')??undefined;/** Seconds between rockets. */gap=.7;
  constructor(){this.canvas.setAttribute('aria-hidden','true');}
  start(){if(this.frame||!this.ctx)return;this.last=performance.now();this.next=0;const step=(now:number)=>{this.frame=requestAnimationFrame(step);const past=now-this.last;if(past<1000/FPS-4)return;this.last=now;this.draw(Math.min(past,80)/1000);};this.frame=requestAnimationFrame(step);}
  stop(){cancelAnimationFrame(this.frame);this.frame=0;this.rockets=[];this.sparks=[];this.canvas.remove();}
  private draw(dt:number){
    const c=this.ctx!,box=this.canvas.getBoundingClientRect();if(!box.width||!box.height)return;
    /* At most 1000 pixels wide, stretched to fit: sparks are soft anyway and a wall tablet's GPU is weak. */
    const scale=Math.min(1,1000/box.width),w=Math.round(box.width*scale),h=Math.round(box.height*scale);if(this.canvas.width!==w||this.canvas.height!==h){this.canvas.width=w;this.canvas.height=h;}
    const u=Math.min(w,h)/700;
    if((this.next-=dt)<=0&&this.sparks.length<420){this.next=this.gap*(.5+Math.random());this.rockets.push({x:w*(.1+Math.random()*.8),y:h,vy:-h*(.75+Math.random()*.3),top:h*(.08+Math.random()*.34),color:COLORS[Math.floor(Math.random()*COLORS.length)]});}
    /* Old light fades instead of being wiped, which draws the trails. */
    c.globalCompositeOperation='destination-out';c.fillStyle='rgba(0,0,0,.17)';c.fillRect(0,0,w,h);c.globalCompositeOperation='lighter';c.lineCap='round';
    for(const r of this.rockets){const y=r.y;r.y+=r.vy*dt;c.globalAlpha=.7;c.strokeStyle='#ffe7bd';c.lineWidth=2*u;c.beginPath();c.moveTo(r.x,y);c.lineTo(r.x,r.y);c.stroke();if(r.y<=r.top)this.burst(r,u);}
    this.rockets=this.rockets.filter(r=>r.y>r.top);
    const drag=Math.pow(.22,dt);
    for(const s of this.sparks){const x=s.x,y=s.y;s.age+=dt;s.vx*=drag;s.vy=s.vy*drag+90*u*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;const left=1-s.age/s.life;if(left<=0)continue;c.globalAlpha=Math.min(1,left*1.6);c.strokeStyle=s.color;c.lineWidth=s.size*(.4+.6*left);c.beginPath();c.moveTo(x,y);c.lineTo(s.x,s.y);c.stroke();}
    this.sparks=this.sparks.filter(s=>s.age<s.life);c.globalAlpha=1;
  }
  private burst(r:Rocket,u:number){
    const count=70,ring=Math.random()<.25,power=(330+Math.random()*190)*u,second=Math.random()<.4?COLORS[Math.floor(Math.random()*COLORS.length)]:r.color;
    for(let i=0;i<count;i++){const a=Math.PI*2*i/count+Math.random()*.1,v=power*(ring?1:Math.sqrt(Math.random())*.95+.08);this.sparks.push({x:r.x,y:r.top,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1.2+Math.random()*1.1,age:0,color:i%3?r.color:second,size:(2+Math.random()*1.6)*u});}
  }
}

/** Countdown strip, the last ten seconds large, and the fireworks. Follows this screen's own clock. */
export class NewYear{
  readonly strip=el('section','new-year');readonly digit=el('div','new-year-digit');
  private name=el('span','new-year-name');private value=el('span','new-year-value');private works?:Fireworks;private timer=0;private ahead=0;private until=0;private front?:HTMLElement;private back?:HTMLElement;
  private still=!!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  constructor(private changed:()=>void){const badge=el('span','activity-icon');badge.append(icon('mdi:party-popper'));this.strip.append(badge,this.name,this.value);this.digit.setAttribute('aria-hidden','true');this.strip.hidden=this.digit.hidden=true;}
  /** The page it is on: `front` covers the cards, `back` is behind them. */
  place(front:HTMLElement,back:HTMLElement){this.front=front;this.back=back;front.append(this.digit);this.update();}
  phase(){if(this.until&&Date.now()>this.until)this.ahead=this.until=0;return phaseAt(new Date(Date.now()+this.ahead));}
  /** The last ten seconds and half a minute of fireworks, now. */
  rehearse(){const now=Date.now(),year=new Date(now).getFullYear()+(new Date(now).getMonth()?1:0);this.ahead=new Date(year,0,1).getTime()-10400-now;this.until=now+40000;this.changed();}
  update(){
    const p=this.phase();clearTimeout(this.timer);this.timer=0;
    this.strip.hidden=!p||p.kind==='day';const last=p?.kind==='countdown'&&p.left<=10000;this.digit.hidden=!last;
    if(p?.kind==='countdown'){setText(this.name,`${p.year} starts in`);setText(this.value,countdownText(p.left));if(last){const n=String(Math.ceil(p.left/1000));if(this.digit.textContent!==n){this.digit.textContent=n;if(!this.still)this.digit.animate?.([{opacity:0,transform:'scale(1.5)'},{opacity:1,transform:'none',offset:.25},{opacity:.9,transform:'none',offset:.75},{opacity:0,transform:'scale(.9)'}],{duration:1000,fill:'both'});}}}
    else if(p?.kind==='party'){setText(this.name,'Happy New Year!');setText(this.value,String(p.year));}
    if(p?.kind==='party'&&!this.still){this.works??=new Fireworks();const front=p.since<FRONT;this.works.gap=front?.55:1.6;const host=front?this.front:this.back;if(host&&this.works.canvas.parentElement!==host)host.append(this.works.canvas);this.works.canvas.classList.toggle('in-front',front);this.works.start();}
    else{this.works?.stop();this.works=undefined;}
    /* Woken on the second while there is something to count; the page's own clock starts it. */
    if(p&&p.kind!=='day'||this.until)this.timer=window.setTimeout(()=>{const before=p?.kind;this.update();if(this.phase()?.kind!==before)this.changed();},p?.kind==='countdown'?(p.left%1000||1000)+5:1000);
  }
  stop(){clearTimeout(this.timer);this.timer=0;this.works?.stop();this.works=undefined;}
}
export const rehearseButton=(action:()=>void)=>button('Play the New Year fireworks','mdi:play',action,'theme-button');
