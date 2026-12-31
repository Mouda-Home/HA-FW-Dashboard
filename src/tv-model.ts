import {LiveModel} from './live-model';
import type {Hass} from './types';

/** Without `size` and `type`, both are read from the TV's model number. `motion: false` keeps it to still pictures. */
export interface TvModelConfig {/** Inches. */size?:number;type?:'oled'|'led';motion?:boolean;}
export interface TvState {on:boolean;kind:'oled'|'led';size:number;}
type Look=TvState&{light:boolean};
interface Tv3D {draw(canvas:HTMLCanvasElement,state:Look,width:number,level:number,time:number):void;}

const FLAT=`<svg class="tv-flat" viewBox="0 0 284 200" aria-hidden="true"><ellipse class="glow" cx="142" cy="178" rx="126" ry="18"/><path d="M70 160v18M214 160v18" stroke="#4a4e54" stroke-width="5"/><rect x="16" y="22" width="252" height="146" rx="4" fill="#2a2d31"/><rect class="lit" x="19" y="25" width="246" height="138" rx="2"/></svg>`;

/** Samsung's model numbers start with the kind of screen and the size, such as QN55S84F (S: OLED) and UN43CU7000F. */
export function tvShape(hass:Hass|undefined,entity:string,c:TvModelConfig={}):{kind:'oled'|'led';size:number}{
  const id=hass?.entities?.[entity]?.device_id;const model=String((id&&hass?.devices?.[id]?.model)||'');
  const found=[model,entity].map(s=>/(?:^|[^a-z0-9])[a-z]{2}(\d{2})([a-z]+)\d/i.exec(s)).find(Boolean);
  return {kind:c.type??(!found||/^s$/i.test(found[2])?'oled':'led'),size:c.size??(found?Number(found[1]):55)};
}

/** Seconds a TV takes to light up on the card. */
const RISE=.9;

/** The TV, lit while the real one is on. What is on its screen is made up: Home Assistant can't see the picture. */
export class TvModel extends LiveModel<TvState,Tv3D> {
  private lit=0;private before=0;
  constructor(motion=true){super('Tv3D',{box:'tv-model',canvas:'tv-3d'},FLAT,motion);}
  override update(state:TvState){this.element.classList.toggle('on',state.on);if(!state.on)this.lit=0;super.update(state);}
  protected draw(scene:Tv3D,canvas:HTMLCanvasElement,look:Look,seconds?:number){
    if(seconds!==undefined){this.lit=Math.min(1,this.lit+Math.max(0,seconds-this.before)/RISE);this.before=seconds;}else this.lit=look.on?1:0;
    scene.draw(canvas,look,640,look.on?this.lit*this.lit*(3-2*this.lit):0,(seconds??0)+4);
  }
}
