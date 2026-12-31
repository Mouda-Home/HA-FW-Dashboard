import {LiveModel} from './live-model';

/** A light drawn in 3D on its tile. `colors` is for the tree's string lights; `motion: false` stops them twinkling. */
export interface LightModelConfig {style:'lamp'|'tree';colors?:'warm'|'multi';motion?:boolean;}
/** `level`: brightness, 0 to 1. */
export interface LightState {on:boolean;level:number;}
type Look=LightState&{light:boolean;kind:'lamp'|'tree';multi:boolean};
interface Light3D {draw(canvas:HTMLCanvasElement,state:Look,width:number,rise:number,time:number):void;}

const FLAT={
  lamp:`<svg class="lamp-flat" viewBox="0 0 160 200" aria-hidden="true"><circle class="glow" cx="80" cy="50" r="50"/><path d="M64 172v-60a16 16 0 0 1 32 0v60M80 96V80" fill="none" stroke="#b98f4a" stroke-width="4"/><rect x="57" y="172" width="46" height="10" rx="2" fill="#b98f4a"/><path class="shade" d="M39 20h82l2 64H37z"/></svg>`,
  tree:`<svg class="lamp-flat" viewBox="0 0 160 200" aria-hidden="true"><path d="M74 160h12v24H74z" fill="#6b4a32"/><path d="M80 24l26 48H92l30 46h-18l32 48H24l32-48H38l30-46H54z" fill="#2f6b45"/><g class="bulbs"><circle cx="80" cy="22" r="6"/><circle cx="72" cy="62" r="3"/><circle cx="92" cy="84" r="3"/><circle cx="66" cy="100" r="3"/><circle cx="104" cy="124" r="3"/><circle cx="78" cy="134" r="3"/><circle cx="48" cy="154" r="3"/><circle cx="112" cy="156" r="3"/></g></svg>`,
};

/** Refuses a model the card can't draw, so a typing mistake shows up at once. */
export function checkLightModel(c?:LightModelConfig){if(c&&c.style!=='lamp'&&c.style!=='tree')throw new Error('A light\'s model.style must be "lamp" or "tree"');}

/** Seconds the tree's lights take to come on. */
const RISE=.9;

/** A table lamp or a Christmas tree, lit while the real one is on. The lamp has nothing that moves, so it is a still picture. */
export class LightModel extends LiveModel<LightState,Light3D> {
  private lit=0;private before=0;
  constructor(private config:LightModelConfig){super('Light3D',{box:'lamp-model',canvas:'lamp-3d'},FLAT[config.style],config.style==='tree'&&config.motion!==false);this.element.dataset.style=config.style;}
  override update(state:LightState){this.element.classList.toggle('on',state.on);if(!state.on)this.lit=0;super.update(state);}
  protected draw(scene:Light3D,canvas:HTMLCanvasElement,look:LightState&{light:boolean},seconds?:number){
    if(seconds!==undefined){this.lit=Math.min(1,this.lit+Math.max(0,seconds-this.before)/RISE);this.before=seconds;}else this.lit=look.on?1:0;
    scene.draw(canvas,{...look,kind:this.config.style,multi:this.config.colors==='multi'},440,look.on?this.lit*this.lit*(3-2*this.lit):0,(seconds??0)+4);
  }
}
