import {LiveModel} from './live-model';

export type AirKind='cool'|'heat'|'dry'|'fan';
export interface HvacState {on:boolean;air:AirKind;/** How hard it blows, 0 to 1. */flow:number;/** The vent sweeps up and down / side to side. */vertical:boolean;horizontal:boolean;/** What its display shows. */target?:number;}
type Look=HvacState&{light:boolean};
interface Hvac3D {draw(canvas:HTMLCanvasElement,state:{on:boolean;air:AirKind;target?:number;light:boolean},width:number,pose:{open:number;yaw:number;flow:number;time:number}):void;}

export const AIR_TINTS:Record<AirKind,string>={cool:'#4db4ff',heat:'#ff8a3c',dry:'#45cdb6',fan:'#c9d3dc'};
const FLAT=`<svg class="hvac-flat" viewBox="0 0 320 180" aria-hidden="true"><path class="glow" d="M70 98h180l34 74H36z"/><rect x="28" y="22" width="264" height="78" rx="16" fill="#f3f4f5"/><path d="M44 88h232v5a7 7 0 0 1-7 7H51a7 7 0 0 1-7-7z" fill="#3a3f44"/></svg>`;

const WORDS:[RegExp,number][]=[[/quiet|silent|sleep|whisper/,.2],[/strong|turbo|boost|power|max/,1],[/medium.?low|low.?mid/,.45],[/medium.?high|high.?mid/,.75],[/low|min/,.3],[/high/,.9],[/med|mid/,.6]];
/** How hard it blows, from the name of its fan speed. "Auto" doesn't say, so it gets the middle. */
export function flowOf(speed?:string){const s=(speed||'').toLowerCase();const n=/^\d+$/.test(s)?Number(s):NaN;if(n>=1)return Math.min(1,n>10?n/100:n/6);return WORDS.find(([w])=>w.test(s))?.[1]??.55;}
/** The color of the air: what it is doing when it says so, else what the mode and temperatures suggest. */
export function airOf(mode?:string,action?:string,now?:number,target?:number):AirKind{
  if(action==='heating'||action==='preheating')return 'heat';if(action==='cooling')return 'cool';if(action==='drying')return 'dry';if(action==='fan'||action==='idle')return 'fan';
  if(mode==='heat'||mode==='cool'||mode==='dry')return mode;if((mode==='auto'||mode==='heat_cool')&&now!==undefined&&target!==undefined&&now!==target)return now>target?'cool':'heat';return 'fan';
}
/** Degrees the vent opens and the air turns. It starts from its resting angle. Home Assistant only knows that it swings, not where it points, so the sweep is timed here. */
export const vent=(s:Pick<HvacState,'vertical'|'horizontal'>,seconds:number)=>({open:48+(s.vertical?24*Math.sin(seconds*2*Math.PI/7):0),yaw:s.horizontal?26*Math.sin(seconds*2*Math.PI/9):0});

/** An indoor wall unit. Several share one scene, so everything that moves is passed with each picture. */
export class HvacModel extends LiveModel<HvacState,Hvac3D> {
  private air=0;private before=0;
  constructor(motion=true){super('Hvac3D',{box:'hvac-model',canvas:'hvac-3d'},FLAT,motion);}
  override update(state:HvacState){this.element.style.setProperty('--air',state.on?AIR_TINTS[state.air]:'transparent');super.update(state);}
  protected draw(scene:Hvac3D,canvas:HTMLCanvasElement,look:Look,seconds?:number){
    /* Added up, so a change of speed doesn't make the air jump. */
    if(seconds!==undefined){this.air+=Math.max(0,seconds-this.before)*(.25+look.flow);this.before=seconds;}
    const {flow,vertical,horizontal,...still}=look;scene.draw(canvas,still,640,{...(look.on?vent({vertical,horizontal},seconds??0):{open:0,yaw:0}),flow,time:this.air});
  }
}
