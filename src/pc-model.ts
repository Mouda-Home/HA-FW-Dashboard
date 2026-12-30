import {LiveModel} from './live-model';

export interface PcState {on:boolean;/** The graphics card, in °C. */temp?:number;color?:string;/** How fast the fans turn, 0 to 1. */fans:number;}
type Look=PcState&{light:boolean};
interface Pc3D {draw(canvas:HTMLCanvasElement,state:{on:boolean;temp?:number;color?:string;light:boolean},width:number,turns:number):void;}

const FLAT=`<svg class="pc-flat" viewBox="0 0 364 364" aria-hidden="true"><ellipse class="glow" cx="184" cy="306" rx="140" ry="30"/><path d="M52 68 116 54 316 71 262 87z" fill="#3a3d40"/><path d="M52 68 262 87V330L58 288z" fill="#17191c"/><path d="m262 87 54-16-6 221-48 38z" fill="#0e0f11"/><path d="m60 77 195 18v196L64 255z" fill="#23272c"/><circle class="screen" cx="134" cy="112" r="15" fill="#08090a" stroke-width="3"/></svg>`;

/** The fans' real speed isn't reported, so they follow how warm and busy the graphics card is. */
export class PcModel extends LiveModel<PcState,Pc3D> {
  private turns=0;private before=0;
  constructor(motion=true){super('Pc3D',{box:'pc-model',canvas:'pc-3d'},FLAT,motion);}
  override update(state:PcState){this.element.style.setProperty('--heat',state.on&&state.color||'transparent');super.update(state);}
  protected draw(scene:Pc3D,canvas:HTMLCanvasElement,look:Look,seconds?:number){
    /* Added up, so a change of speed doesn't make them jump. Under half a blade per picture, or they would seem to turn backwards. */
    if(seconds!==undefined){this.turns=(this.turns+Math.max(0,seconds-this.before)*(.25+.55*look.fans))%1;this.before=seconds;}
    const {fans:_,...still}=look;scene.draw(canvas,still,728,this.turns);
  }
}
