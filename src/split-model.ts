import {LiveModel} from './live-model';
import type {Entity,Hass} from './types';

/** Shows the unit in 3D. Without the switches, the climate entity's own swing settings are used; `motion: false` keeps it to still pictures. */
export interface SplitModelConfig {vertical_swing?:string;horizontal_swing?:string;motion?:boolean;}
export interface SplitState {on:boolean;/** What the air does, and so its color. */tone:'cool'|'heat'|'dry'|'fan';/** Fan speed, 0 to 100. */pct:number;/** On, but not heating or cooling right now. */idle:boolean;vertical:boolean;horizontal:boolean;/** Shown on the unit's display. */target?:number;}
type Look=SplitState&{light:boolean};
interface Split3D {draw(canvas:HTMLCanvasElement,state:Look,width:number,clock:number,flow:number):void;}

const FLAT=`<svg class="split-flat" viewBox="0 0 320 280" aria-hidden="true"><path class="glow" d="M60 128h200l24 96H36z"/><rect x="28" y="44" width="264" height="84" rx="16" fill="#eceef0"/><path d="M40 108h240" stroke="#b4b9be" stroke-width="2"/><rect x="44" y="114" width="232" height="9" rx="4" fill="#cfd4d8"/></svg>`;

const SPEEDS:Record<string,number>={silent:12,quiet:15,mute:15,low:30,min:20,medium_low:42,low_medium:42,mid_low:42,medium:55,middle:55,mid:55,medium_high:70,mid_high:70,high_medium:70,high:85,strong:100,turbo:100,max:100,powerful:100};
/** A fan setting as a speed from 0 to 100. Auto, and any name not known here, reads as the middle: the unit doesn't say how fast Auto is running. */
export function fanSpeed(option:unknown):number{const s=String(option??'').trim().toLowerCase().replace(/[\s-]+/g,'_');if(/^\d+%?$/.test(s)){const n=parseInt(s,10);return n>10||s.endsWith('%')?Math.min(100,n):50;}return SPEEDS[s]??50;}

const num=(v:unknown)=>v!==null&&v!==undefined&&v!==''&&Number.isFinite(Number(v))?Number(v):undefined;

/** What the model should show for a climate entity. `target` is the setpoint on the card, which can be ahead of the unit's own. */
export function splitState(hass:Hass,c:{entity:string;fan?:string;model?:SplitModelConfig},target?:number):SplitState{
  const e:Entity|undefined=hass.states[c.entity];const a=e?.attributes||{};const state=e?.state;const on=!!state&&!['off','unavailable','unknown'].includes(state);
  const action=a.hvac_action as string|undefined;const now=num(a.current_temperature),aim=num(a.temperature);
  let tone:SplitState['tone']='fan';
  if(action==='heating'||action==='preheating')tone='heat';else if(action==='cooling')tone='cool';else if(action==='drying')tone='dry';
  else if(state==='heat'||state==='cool'||state==='dry')tone=state;
  /* Auto, with no word on which way it is working: whichever way the room has to go. */
  else if((state==='auto'||state==='heat_cool')&&action===undefined&&now!==undefined&&aim!==undefined&&now!==aim)tone=now>aim?'cool':'heat';
  const swings=(id:string|undefined,own:unknown,words:string[])=>on&&(id?hass.states[id]?.state==='on':words.includes(String(own??'').toLowerCase()));
  return {on,tone,pct:fanSpeed((c.fan&&hass.states[c.fan]?.state)||a.fan_mode),idle:on&&action==='idle',
    vertical:swings(c.model?.vertical_swing,a.swing_mode,['on','vertical','both','swing']),horizontal:swings(c.model?.horizontal_swing,a.swing_horizontal_mode??(['horizontal','both'].includes(String(a.swing_mode).toLowerCase())?'on':undefined),['on','swing']),
    target:target===undefined?undefined:Math.round(target*10)/10};
}

/** The mini split, blowing and swinging while the real one does. The unit doesn't report where its louvers point, so the swing is timed here, not measured. */
export class SplitModel extends LiveModel<SplitState,Split3D> {
  private flow=0;private before=0;
  constructor(motion=true){super('Split3D',{box:'split-model',canvas:'split-3d'},FLAT,motion);}
  override update(state:SplitState){this.element.dataset.tone=state.on?state.tone:'off';super.update(state);}
  protected draw(scene:Split3D,canvas:HTMLCanvasElement,look:Look,seconds?:number){
    /* Added up, so a change of speed doesn't make the air jump. */
    if(seconds!==undefined){this.flow+=Math.max(0,seconds-this.before)*(look.idle?.2:.25+.95*look.pct/100);this.before=seconds;}
    scene.draw(canvas,look,640,this.before,this.flow+.3);
  }
}
