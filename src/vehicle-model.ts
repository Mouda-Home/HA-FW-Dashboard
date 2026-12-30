import {el,icon} from './types';

/**
 * A sedan seen from above, nose up, whose doors, windows, hood, trunk and lights follow the car.
 * `x` runs across the car (the driver's left is left), `y` from the nose (0) to the tail (270).
 */
export const CAR_PARTS=['left_front_door','left_rear_door','right_front_door','right_rear_door','left_front_window','left_rear_window','right_front_window','right_rear_window','hood','trunk'] as const;
export type CarPart=(typeof CAR_PARTS)[number];
/** `undefined`: the car sends no reading. Never drawn as closed for a window. */
export type CarState=Partial<Record<CarPart,boolean|undefined>>;

const DEFAULT_COLOR='#c9cdd1';
/** Highlight, body, shadow and roof tones of one paint. Anything but a #rrggbb colour falls back to silver. */
export function paint(color?:string){
  const hex=/^#[0-9a-f]{6}$/i.test(color||'')?color!:DEFAULT_COLOR;const rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
  const mix=(to:number,by:number)=>'#'+rgb.map(c=>Math.round(c+(to-c)*by).toString(16).padStart(2,'0')).join('');
  return {hi:mix(255,.3),mid:hex.toLowerCase(),lo:mix(0,.5),top:mix(255,.12)};
}

function draw(color?:string){
 const {hi,mid,lo,top}=paint(color);
 const body='M0,1 C16,1 30,3 38,12 C45,21 47.5,34 48.5,52 C50,80 51,110 51,150 C51,195 50,225 47,246 C45,260 38,267 26,269 C12,270.5 0,270.5 0,270.5';
 const mir=(g:string)=>g+`<g transform="scale(-1,1)">${g}</g>`;
 const side=(p:'left'|'right')=>`
 <path d="M-50.5,84 L-51.5,143 L-51.4,200 L-34,196 L-32,120 L-42,92 Z" fill="#0d0e10"/>
 <rect x="-45" y="112" width="13" height="25" rx="5" fill="#2b2d31"/><rect x="-45" y="166" width="13" height="26" rx="5" fill="#2b2d31"/>
 <g class="door r" data-part="${p}_rear_door">
  <path d="M-50.8,143 L-51.4,143.2 C-51.6,165 -51.2,185 -50.2,201 C-46,203 -44,198 -42.5,194 L-42.5,143 Z" fill="url(#vm-side)"/>
  <path d="M-43,143 L-43,196 L-33,188 L-32,143 Z" fill="#15181c"/>
  <g class="win" data-part="${p}_rear_window"><path d="M-42.4,145.5 L-42.4,193 L-34.2,186.5 L-33.3,145.5 Z" fill="#050607"/><path class="pane" d="M-42.4,145.5 L-42.4,193 L-34.2,186.5 L-33.3,145.5 Z" fill="url(#vm-glass)"/><path class="hl" d="M-42.4,145.5 L-42.4,193 L-34.2,186.5 L-33.3,145.5 Z"/></g>
  <path d="M-50.9,158 h1.6 v11 h-1.6z" fill="${lo}"/>
  <path class="hl" d="M-51.4,143.2 C-51.6,165 -51.2,185 -50.2,201 C-46,203 -44,198 -42.5,194 L-33,188 L-32,143 Z"/>
 </g>
 <g class="door f" data-part="${p}_front_door">
  <path d="M-49.6,83 C-50.6,103 -51.2,122 -51.3,142 L-42.5,142 L-43,97 L-44.5,83 Z" fill="url(#vm-side)"/>
  <path d="M-44,95 L-43,142 L-32,142 L-32.5,122 Z" fill="#15181c"/>
  <g class="win" data-part="${p}_front_window"><path d="M-42.8,99.5 L-42.3,139.6 L-33.3,139.6 L-33.8,122.5 Z" fill="#050607"/><path class="pane" d="M-42.8,99.5 L-42.3,139.6 L-33.3,139.6 L-33.8,122.5 Z" fill="url(#vm-glass)"/><path class="hl" d="M-42.8,99.5 L-42.3,139.6 L-33.3,139.6 L-33.8,122.5 Z"/></g>
  <path d="M-49.5,96 C-56,94 -61,96 -61.5,101 C-61.7,104 -59,105 -55,104 L-49.5,102 Z" fill="${mid}" stroke="${lo}" stroke-width=".5"/>
  <path d="M-50.9,122 h1.6 v11 h-1.6z" fill="${lo}"/>
  <path class="hl" d="M-49.6,83 C-50.6,103 -51.2,122 -51.3,142 L-32,142 L-32.5,122 L-44,95 Z"/>
 </g>`;
 const lampL='M-14,5.5 C-24,6 -33,9 -39,16 C-42.5,21 -44.5,28 -45.6,36 C-42,32 -39.5,25 -35,19.5 C-30,14 -22,10.5 -14,10 Z';
 return `<svg class="vehicle-model" viewBox="-116 -14 232 298" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
 <defs>
 <linearGradient id="vm-body" x1="-51" x2="51" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${lo}"/><stop offset=".1" stop-color="${mid}"/><stop offset=".3" stop-color="${hi}"/><stop offset=".5" stop-color="${top}"/><stop offset=".7" stop-color="${hi}"/><stop offset=".9" stop-color="${mid}"/><stop offset="1" stop-color="${lo}"/></linearGradient>
 <linearGradient id="vm-side" x1="-51" x2="-41" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${lo}"/><stop offset=".45" stop-color="${mid}"/><stop offset="1" stop-color="${hi}"/></linearGradient>
 <linearGradient id="vm-roof" x1="-33" x2="33" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${mid}"/><stop offset=".25" stop-color="${hi}"/><stop offset=".5" stop-color="${top}"/><stop offset=".75" stop-color="${hi}"/><stop offset="1" stop-color="${mid}"/></linearGradient>
 <linearGradient id="vm-ws" x1="0" x2="0" y1="80" y2="122" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#11161c"/><stop offset="1" stop-color="#3d4a57"/></linearGradient>
 <linearGradient id="vm-rg" x1="0" x2="0" y1="192" y2="236" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#35414d"/><stop offset="1" stop-color="#11161c"/></linearGradient>
 <linearGradient id="vm-glass" x1="-43" x2="-33" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#5d7183"/><stop offset="1" stop-color="#2c3843"/></linearGradient>
 <linearGradient id="vm-beam" x1="0" x2="0" y1="20" y2="-46" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff3cf" stop-opacity=".85"/><stop offset=".35" stop-color="#ffe9b0" stop-opacity=".32"/><stop offset="1" stop-color="#ffe9b0" stop-opacity="0"/></linearGradient>
 <pattern id="vm-unk" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="4" fill="#4b4e52"/><rect width="1.5" height="4" fill="#85898e"/></pattern><filter id="vm-b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2"/></filter><filter id="vm-b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
 </defs>
 <ellipse cx="0" cy="142" rx="56" ry="134" fill="#000" opacity=".38" filter="url(#vm-b2)"/>
 <g class="beam" filter="url(#vm-b)">${mir(`<path d="M-42,22 L-64,-46 L-4,-46 L-16,10 Z" fill="url(#vm-beam)"/>`)}</g>
 <g class="lit" filter="url(#vm-b2)"><path d="M-44,262 H44 L48,286 H-48Z" fill="#ff2a2a" opacity=".55"/></g>
 ${mir(`<rect x="-51.5" y="36" width="7" height="32" rx="3" fill="#101113"/><rect x="-52.5" y="208" width="7" height="32" rx="3" fill="#101113"/>`)}
 <path d="${body}" fill="url(#vm-body)"/><path d="${body}" fill="url(#vm-body)" transform="scale(-1,1)"/>
 <!-- grille and engine bay -->
 <path d="M-22,3.2 C-10,1.4 10,1.4 22,3.2 L18,7.6 C8,6.4 -8,6.4 -18,7.6 Z" fill="#15171a"/>
 <path d="M-33,17 C-20,9 20,9 33,17 L41,78 C20,71 -20,71 -41,78 Z" fill="#131518"/>
 <rect x="-17" y="24" width="34" height="27" rx="4" fill="#33373c"/><path d="M-12,30h24M-12,36h24M-12,42h24" stroke="#5a6067" stroke-width="1.6"/><rect x="21" y="30" width="13" height="16" rx="2" fill="#26292d"/><circle cx="-26" cy="34" r="5" fill="#2b2f34"/><rect x="-30" y="56" width="60" height="8" rx="4" fill="#24272b"/>
 <g class="hood" data-part="hood"><path d="M-34,16 C-20,8 20,8 34,16 C39,30 42,55 43,80 C22,72 -22,72 -43,80 C-42,55 -39,30 -34,16 Z" fill="url(#vm-body)" stroke="${lo}" stroke-width=".7"/><path d="M-22,14 C-24,35 -27,55 -29,73 M22,14 C24,35 27,55 29,73" stroke="${lo}" stroke-opacity=".45" stroke-width="1" fill="none"/><path class="hl" d="M-34,16 C-20,8 20,8 34,16 C39,30 42,55 43,80 C22,72 -22,72 -43,80 C-42,55 -39,30 -34,16 Z"/></g>
 <!-- lamps -->
 ${mir(`<path d="${lampL}" fill="#20262d"/><path d="M-16,7.8 C-25,8.6 -33,12 -37.5,18" stroke="#cfd8e0" stroke-width="1.5" fill="none" stroke-linecap="round"/><g class="lit"><path d="${lampL}" fill="#fff6dc"/><path d="${lampL}" fill="#ffe7a6" filter="url(#vm-b)"/></g>`)}
 <!-- trunk -->
 <path d="M-37,238 C-15,243 15,243 37,238 L35,263 C15,266 -15,266 -35,263 Z" fill="#111316"/><rect x="-26" y="246" width="52" height="13" rx="3" fill="#24272b"/>
 <g class="trunk" data-part="trunk"><path d="M-40,236 C-15,242 15,242 40,236 L38,262 C15,267 -15,267 -38,262 Z" fill="url(#vm-body)" stroke="${lo}" stroke-width=".7"/><path class="hl" d="M-40,236 C-15,242 15,242 40,236 L38,262 C15,267 -15,267 -38,262 Z"/></g>
 <path d="M-46,250 C-44,261 -36,265.5 -26,266.5 L26,266.5 C36,265.5 44,261 46,250 C45,263 37,268.5 26,269.3 L-26,269.3 C-37,268.5 -45,263 -46,250Z" fill="#7d1518"/>
 <g class="lit"><path d="M-46,250 C-44,261 -36,265.5 -26,266.5 L26,266.5 C36,265.5 44,261 46,250 C45,263 37,268.5 26,269.3 L-26,269.3 C-37,268.5 -45,263 -46,250Z" fill="#ff4340"/></g>
 <!-- greenhouse -->
 <path d="M-43,82 C-20,74.5 20,74.5 43,82 L32.5,122 C15,116 -15,116 -32.5,122 Z" fill="url(#vm-ws)"/>
 <path d="M-32,192 C-15,197 15,197 32,192 L40,234 C15,240 -15,240 -40,234 Z" fill="url(#vm-rg)"/>
 ${side('left')}<g transform="scale(-1,1)">${side('right')}</g>
 <path d="M-33,121 C-15,115 15,115 33,121 C34.5,145 34.5,170 33,193 C15,198 -15,198 -33,193 C-34.5,170 -34.5,145 -33,121 Z" fill="url(#vm-roof)" stroke="${lo}" stroke-width=".6"/>
 <path d="M-20,125 C-8,122 8,122 20,125 L20.5,147 C8,145 -8,145 -20.5,147 Z" fill="#1b2026"/>
 <path d="M-38,84 L-30,117" stroke="#fff" stroke-opacity=".12" stroke-width="5"/>
 <path d="M-3,186 q3,-4 6,0 l-1.5,7 h-3z" fill="${mid}" stroke="${lo}" stroke-width=".4"/>
 </svg>`
}

interface Car3D {at(name:'lock'|'exhaust'):{x:number;y:number};draw(canvas:HTMLCanvasElement,state:CarState,lights:boolean,warn:string,width:number):void;}
export interface CarSigns {lights:boolean;/** `undefined`: not known, so nothing is shown. */locked?:boolean;running:boolean;}
/** Beside this file, with its version query so that an update never pairs old and new files. */
export const beside=(name:string)=>{const u=new URL(name,import.meta.url);u.search=new URL(import.meta.url).search;return u.href;};
/** One per colour, kept while the page is open: changing room rebuilds the card. */
const cars=new Map<string,Promise<Car3D>>();
function loadCar(color:string){let car=cars.get(color);if(!car){const url=beside('vehicle-3d.js');car=(import(url) as Promise<{Car3D:{load(url:string,color:string):Promise<Car3D>}}>).then(m=>m.Car3D.load(beside('accord.glb'),color));cars.set(color,car);car.catch(()=>cars.delete(color));}return car;}

/** The car, flat at first. With `solid` the 3D picture replaces it once loaded; if that fails, the flat one stays. */
export class VehicleModel {
  readonly element=document.createElement('div');
  private lock=el('span','vehicle-lock');private lockIcon=icon('mdi:lock');private exhaust=el('span','vehicle-exhaust');
  private car?:Car3D;private canvas?:HTMLCanvasElement;private state:CarState={};private signs:CarSigns={lights:false,running:false};private drawn='';private queued=0;
  constructor(color?:string,solid=false){
    this.element.className='vehicle-model-box';this.element.innerHTML=draw(color);this.lock.append(el('i'),this.lockIcon);this.exhaust.append(el('i'),el('i'),el('i'));this.element.append(this.exhaust,this.lock);
    this.place({x:50,y:52},{x:50,y:95});
    if(solid)loadCar(paint(color).mid).then(car=>{this.car=car;this.canvas=el('canvas','vehicle-3d');this.canvas.setAttribute('aria-hidden','true');this.redraw();}).catch(err=>console.warn('Flat White v2: 3D car not available, showing the flat one.',err));
  }
  private place(lock:{x:number;y:number},exhaust:{x:number;y:number}){for(const [node,at] of [[this.lock,lock],[this.exhaust,exhaust]] as const){node.style.left=`${at.x}%`;node.style.top=`${at.y}%`;}}
  update(state:CarState,signs:CarSigns){
    this.state=state;this.signs=signs;const svg=this.element.querySelector('.vehicle-model');svg?.classList.toggle('lights',signs.lights);
    for(const node of this.element.querySelectorAll<SVGGElement>('[data-part]')){const open=state[node.dataset.part as CarPart];node.classList.toggle('open',open===true);node.classList.toggle('unknown',open===undefined);}
    this.lock.hidden=signs.locked===undefined;this.lock.classList.toggle('unlocked',signs.locked===false);this.lockIcon.setAttribute('icon',signs.locked===false?'mdi:lock-open-variant':'mdi:lock');this.exhaust.hidden=!signs.running;
    // After the other cards have updated: drawing takes a moment on a weak GPU.
    if(this.car&&!this.queued)this.queued=window.setTimeout(()=>{this.queued=0;this.redraw();});
  }
  private redraw(){
    if(!this.car||!this.canvas)return;
    const warn=getComputedStyle(this.element).getPropertyValue('--warn').trim()||'#ffab95';const key=JSON.stringify([CAR_PARTS.map(p=>this.state[p]??null),this.signs.lights,warn]);if(key===this.drawn)return;
    try{this.car.draw(this.canvas,this.state,this.signs.lights,warn,700);this.drawn=key;if(!this.canvas.isConnected||!this.element.contains(this.canvas)){this.element.querySelector('.vehicle-model')?.remove();this.element.prepend(this.canvas);this.element.classList.add('solid');this.place(this.car.at('lock'),this.car.at('exhaust'));}}
    catch(err){console.warn('Flat White v2: could not draw the 3D car.',err);if(!this.element.contains(this.canvas))this.car=undefined;}
  }
}
