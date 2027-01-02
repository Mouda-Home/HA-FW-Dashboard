import {LiveModel} from './live-model';

/** A plug drawn in 3D on the plugs card. `outlets` go from left to right, on the strip from the cord's end; `null` leaves one without a name. */
export interface PlugModelConfig {/** `outdoor`: a black outdoor plug with two outlets. `strip`: a white power strip with six. */style:'outdoor'|'strip';room?:string;outlets:({entity:string;name:string}|null)[];}
/** `strip-tall`: the strip standing up, for a narrow card. */
export type PlugKind='outdoor'|'strip'|'strip-tall';
/** Per outlet: on, off, or undefined without a reading. */
export interface PlugState {on:boolean;outlets:(boolean|undefined)[];}
type Look=PlugState&{light:boolean;kind:PlugKind};
interface Plug3D {draw(canvas:HTMLCanvasElement,look:Look,width:number):void;}

const COUNT={outdoor:2,strip:6};
/** Where the outlets are in each picture, as fractions of its width and height: Plug3D.spots() in plug-3d.ts. */
const along=[.138,.262,.386,.51,.633,.757];
export const OUTLETS:Record<PlugKind,[number,number][]>={outdoor:[[.298,.738],[.643,.781]],strip:along.map(x=>[x,.487]),'strip-tall':along.map(y=>[.396,y])};
const SIZE:Record<PlugKind,{w:number;h:number;px:number;body:string}>={
  outdoor:{w:158,h:130,px:520,body:'<path d="M88 42V12" stroke="#1b1c1e" stroke-width="8"/><rect x="13" y="38" width="130" height="86" rx="43" fill="#303236"/>'},
  strip:{w:380,h:94,px:1500,body:'<rect x="15" y="14" width="360" height="66" rx="11" fill="#d9dcde"/>'},
  'strip-tall':{w:96,h:380,px:240,body:'<rect x="12" y="15" width="66" height="360" rx="11" fill="#d9dcde"/>'},
};
function flat(kind:PlugKind){const {w,h,body}=SIZE[kind];return `<svg class="plug-flat" viewBox="0 0 ${w} ${h}" aria-hidden="true">${body}${OUTLETS[kind].map(([x,y])=>`<g transform="translate(${x*w} ${y*h})"><rect class="ring" x="-16" y="-16" width="32" height="32" rx="13"/><path d="M-6-9v8M6-9v7M0 5v3" stroke="#111" stroke-width="3" stroke-linecap="round"/></g>`).join('')}</svg>`;}

/** Refuses a plug the card can't draw, so a typing mistake shows up at once. */
export function checkPlugModels(list?:PlugModelConfig[]){
  for(const c of list||[]){
    if(c.style!=='outdoor'&&c.style!=='strip')throw new Error('A plug model\'s style must be "outdoor" or "strip"');
    if(!Array.isArray(c.outlets)||!c.outlets.length||c.outlets.length>COUNT[c.style])throw new Error(`A plug model with style "${c.style}" needs 1 to ${COUNT[c.style]} outlets`);
    if(c.outlets.some(o=>o&&(!o.entity||!o.name)))throw new Error('Each outlet of a plug model needs an entity and a name');
  }
}

/** The plug, each outlet lit while it is on. Nothing in it moves, so it is a still picture. */
export class PlugModel extends LiveModel<PlugState,Plug3D> {
  constructor(private kind:PlugKind){
    super('Plug3D',{box:'plug-model',canvas:'plug-3d'},flat(kind),false);this.element.dataset.kind=kind;
  }
  override update(state:PlugState){this.element.querySelectorAll('.plug-flat .ring').forEach((e,i)=>e.classList.toggle('on',!!state.outlets[i]));super.update(state);}
  protected draw(scene:Plug3D,canvas:HTMLCanvasElement,look:PlugState&{light:boolean}){scene.draw(canvas,{...look,kind:this.kind},SIZE[this.kind].px);}
}
