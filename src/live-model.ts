import {el} from './types';
import {beside} from './vehicle-model';

const scenes=new Map<string,Promise<unknown>>();
/** One of each for the page: changing room rebuilds the cards. */
function load<S>(name:string){let scene=scenes.get(name) as Promise<S>|undefined;if(!scene){scene=(import(beside('vehicle-3d.js')) as Promise<Record<string,new()=>S>>).then(m=>new m[name]());scene.catch(()=>scenes.delete(name));scenes.set(name,scene);}return scene;}

/** Pictures a second while it runs: enough to read as motion, light enough for a wall tablet. */
const FPS=15;

/**
 * A device in 3D that moves while the real one runs. It draws only while the device is on and in view; otherwise one still
 * picture per change. `flat` shows until the 3D picture is ready, and stays where the browser can't draw it.
 */
export abstract class LiveModel<State extends {on:boolean},Scene> {
  readonly element:HTMLElement;
  private scene?:Scene;private canvas:HTMLCanvasElement;private state?:State;private drawn='';private frame=0;private queued=0;private last=0;private clock=0;private seen=false;private slow=0;private moves;
  constructor(name:string,classes:{box:string;canvas:string},flat:string,motion=true){
    this.element=el('div',classes.box);this.canvas=el('canvas',classes.canvas);
    this.element.innerHTML=flat;this.canvas.setAttribute('aria-hidden','true');this.moves=motion&&!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if(typeof IntersectionObserver!=='undefined')new IntersectionObserver(list=>{this.seen=list[list.length-1].isIntersecting;this.queue();}).observe(this.element);
    load<Scene>(name).then(scene=>{this.scene=scene;this.queue();}).catch(err=>console.warn('Flat White v2: 3D model not available, showing the flat one.',err));
  }
  /** Draws one picture. `seconds` is how long it has been running, or undefined for a still. */
  protected abstract draw(scene:Scene,canvas:HTMLCanvasElement,look:State&{light:boolean},seconds?:number):void;
  update(state:State){this.state=state;this.queue();}
  /** After the other cards have updated: the first picture takes a moment on a weak GPU. */
  private queue(){if(this.scene&&this.state&&!this.queued)this.queued=window.setTimeout(()=>{this.queued=0;if(this.moving())this.play();else this.still();});}
  private moving(){return this.moves&&this.seen&&!!this.state?.on&&this.element.isConnected;}
  private look(){return {...this.state!,light:!this.element.closest('.dark')};}
  private still(){const look=this.look();const key=JSON.stringify(look);if(key!==this.drawn&&this.paint(look))this.drawn=key;}
  private play(){
    if(this.frame)return;this.last=performance.now();
    const step=(now:number)=>{
      this.frame=0;if(!this.moving()){this.still();return;}
      this.frame=requestAnimationFrame(step);const past=now-this.last;if(past<1000/FPS-4)return;this.last=now;
      /* A hidden page pauses this loop; it carries on from where it stopped instead of jumping. */
      this.clock+=Math.min(past,200)/1000;const began=performance.now();this.drawn='';
      if(!this.paint(this.look(),this.clock)){cancelAnimationFrame(this.frame);this.frame=0;return;}
      /* Too slow here, several pictures in a row: hold still rather than make the page stutter. */
      this.slow=performance.now()-began>40?this.slow+1:0;if(this.slow>12)this.moves=false;
    };
    this.frame=requestAnimationFrame(step);
  }
  private paint(look:State&{light:boolean},seconds?:number){
    if(!this.scene)return false;
    try{this.draw(this.scene,this.canvas,look,seconds);if(!this.canvas.isConnected||this.canvas.parentElement!==this.element)this.element.replaceChildren(this.canvas);return true;}
    catch(err){console.warn('Flat White v2: could not draw the 3D model.',err);if(this.canvas.parentElement!==this.element)this.scene=undefined;this.moves=false;return false;}
  }
}
