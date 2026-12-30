import {LiveModel} from './live-model';

/** Air quality as the purifier names it, and the color its glow takes. */
export const AIR_COLORS:Record<string,string>={good:'#5fd08a',fair:'#e3cb52',poor:'#ff9a4d',very_poor:'#ff6458',extremely_poor:'#c678e8',severe:'#b3475c'};
export interface PurifierState {on:boolean;/** Fan speed, 0 to 100. */pct:number;/** Degrees it swings through; 0 while it holds still. */sweep:number;/** Air leaves the back instead of the front. */back:boolean;night:boolean;/** The filter is nearly used up. */low:boolean;aqi?:number;color?:string;}
type Look=PurifierState&{light:boolean};
interface Purifier3D {draw(canvas:HTMLCanvasElement,state:Look,width:number,angle:number,time:number):void;}

const FLAT=`<svg class="purifier-flat" viewBox="0 0 296 370" aria-hidden="true"><ellipse class="glow" cx="183" cy="334" rx="62" ry="17"/><path d="M147 262h72l6 26v44c0 9-84 9-84 0v-44z" fill="#a4a9ad"/><path d="M141 290h84v32h-84z" fill="#7f8488"/><rect x="153" y="38" width="60" height="232" rx="30" fill="none" stroke="#eef0f2" stroke-width="13"/><circle cx="183" cy="282" r="5.5" fill="#0b0c0d"/></svg>`;

/** At rest it swings half a turn of its sine first, so it starts from the middle. */
export const swing=(sweep:number,seconds:number)=>sweep/2*Math.sin(seconds*2*Math.PI/Math.max(5,sweep/15));

/** The purifier, turning and blowing while the real one does. Home Assistant isn't told which way the head points, so the swing is timed here, not measured. */
export class PurifierModel extends LiveModel<PurifierState,Purifier3D> {
  constructor(motion=true){super('Purifier3D',{box:'purifier-model',canvas:'purifier-3d'},FLAT,motion);}
  override update(state:PurifierState){this.element.style.setProperty('--air',state.on&&state.color||'transparent');super.update(state);}
  protected draw(scene:Purifier3D,canvas:HTMLCanvasElement,look:Look,seconds?:number){
    if(seconds===undefined)scene.draw(canvas,look,592,look.sweep?-look.sweep/6:0,.3);
    else scene.draw(canvas,look,592,swing(look.sweep,seconds),seconds*(.35+look.pct/100));
  }
}
