import {el} from './types';
import {beside} from './vehicle-model';

/** Air quality as the purifier names it, and the color its glow takes. */
export const AIR_COLORS:Record<string,string>={good:'#5fd08a',fair:'#e3cb52',poor:'#ff9a4d',very_poor:'#ff6458',extremely_poor:'#c678e8',severe:'#b3475c'};
export interface PurifierState {on:boolean;/** Fan speed, 0 to 100. */pct:number;/** Degrees it swings through; 0 while it holds still. */sweep:number;/** Air leaves the back instead of the front. */back:boolean;night:boolean;/** The filter is nearly used up. */low:boolean;aqi?:number;color?:string;}
type Scene=PurifierState&{light:boolean};
interface Purifier3D {draw(canvas:HTMLCanvasElement,state:Scene,width:number,angle:number,time:number):void;}

/** Shown until the 3D picture is ready, and kept where the browser can't draw it. */
const FLAT=`<svg class="purifier-flat" viewBox="0 0 296 370" aria-hidden="true"><ellipse class="glow" cx="183" cy="334" rx="62" ry="17"/><path d="M147 262h72l6 26v44c0 9-84 9-84 0v-44z" fill="#a4a9ad"/><path d="M141 290h84v32h-84z" fill="#7f8488"/><rect x="153" y="38" width="60" height="232" rx="30" fill="none" stroke="#eef0f2" stroke-width="13"/><circle cx="183" cy="282" r="5.5" fill="#0b0c0d"/></svg>`;

let shared:Promise<Purifier3D>|undefined;
/** One for the page: changing room rebuilds the card. */
function load(){return shared??=(import(beside('vehicle-3d.js')) as Promise<{Purifier3D:new()=>Purifier3D}>).then(m=>new m.Purifier3D()).catch(err=>{shared=undefined;throw err;});}

/** Pictures a second while it runs: enough to read as motion, light enough for a wall tablet. */
const FPS=15;
/** At rest it swings half a turn of its sine first, so it starts from the middle. */
export const swing=(sweep:number,seconds:number)=>sweep/2*Math.sin(seconds*2*Math.PI/Math.max(5,sweep/15));

/**
 * The purifier, turning and blowing while the real one does. It draws only while it is on and in view; otherwise one still
 * picture per change. Home Assistant isn't told which way the head points, so the swing is timed here, not measured.
 */
export class PurifierModel {
  readonly element=el('div','purifier-model');
  private scene?:Purifier3D;private canvas=el('canvas','purifier-3d');private state?:PurifierState;private drawn='';private frame=0;private queued=0;private last=0;private clock=0;private seen=false;private slow=0;private moves;
  constructor(motion=true){
    this.element.innerHTML=FLAT;this.canvas.setAttribute('aria-hidden','true');this.moves=motion&&!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if(typeof IntersectionObserver!=='undefined')new IntersectionObserver(list=>{this.seen=list[list.length-1].isIntersecting;this.queue();}).observe(this.element);
    load().then(scene=>{this.scene=scene;this.queue();}).catch(err=>console.warn('Flat White v2: 3D purifier not available, showing the flat one.',err));
  }
  update(state:PurifierState){
    this.state=state;this.element.style.setProperty('--air',state.on&&state.color||'transparent');this.queue();
  }
  /** After the other cards have updated: the first picture takes a moment on a weak GPU. */
  private queue(){if(this.scene&&this.state&&!this.queued)this.queued=window.setTimeout(()=>{this.queued=0;if(this.moving())this.play();else this.still();});}
  private moving(){return this.moves&&this.seen&&!!this.state?.on&&this.element.isConnected;}
  private look():Scene{return {...this.state!,light:!this.element.closest('.dark')};}
  private still(){const look=this.look();const key=JSON.stringify(look);if(key!==this.drawn&&this.paint(look,look.sweep?-look.sweep/6:0,.3))this.drawn=key;}
  private play(){
    if(this.frame)return;this.last=performance.now();
    const step=(now:number)=>{
      this.frame=0;if(!this.moving()){this.still();return;}
      this.frame=requestAnimationFrame(step);const past=now-this.last;if(past<1000/FPS-4)return;this.last=now;
      /* A hidden page pauses this loop; it carries on from where it stopped instead of jumping. */
      this.clock+=Math.min(past,200)/1000;const look=this.look();const began=performance.now();this.drawn='';
      if(!this.paint(look,swing(look.sweep,this.clock),this.clock*(.35+look.pct/100))){cancelAnimationFrame(this.frame);this.frame=0;return;}
      /* Too slow here, several pictures in a row: hold still rather than make the page stutter. */
      this.slow=performance.now()-began>40?this.slow+1:0;if(this.slow>12)this.moves=false;
    };
    this.frame=requestAnimationFrame(step);
  }
  private paint(look:Scene,angle:number,time:number){
    if(!this.scene)return false;
    try{this.scene.draw(this.canvas,look,592,angle,time);if(!this.canvas.isConnected||this.canvas.parentElement!==this.element)this.element.replaceChildren(this.canvas);return true;}
    catch(err){console.warn('Flat White v2: could not draw the 3D purifier.',err);if(this.canvas.parentElement!==this.element)this.scene=undefined;this.moves=false;return false;}
  }
}
