import {el} from './types';

type Rgb=[number,number,number];
const toHsl=([r,g,b]:Rgb)=>{const R=r/255,G=g/255,B=b/255,max=Math.max(R,G,B),min=Math.min(R,G,B),d=max-min,l=(max+min)/2;const h=!d?0:max===R?((G-B)/d+6)%6:max===G?(B-R)/d+2:(R-G)/d+4;return [h*60,d?d/(1-Math.abs(2*l-1)):0,l];};

/** Up to three hues that stand out in a picture (RGBA bytes), strongest first and well apart; one gray for a colorless cover. */
export function coverColors(data:ArrayLike<number>):{h:number;s:number}[]{
  const bins=Array.from({length:24},()=>({w:0,s:0,x:0,y:0}));let pixels=0;
  for(let i=0;i<data.length;i+=4){if(data[i+3]<128)continue;pixels++;const [h,s,l]=toHsl([data[i],data[i+1],data[i+2]]);if(s<.18||l<.1||l>.94)continue;const w=s*(1-Math.abs(2*l-1)),b=bins[Math.floor(h/15)%24];b.w+=w;b.s+=s*w;b.x+=Math.cos(h*Math.PI/180)*w;b.y+=Math.sin(h*Math.PI/180)*w;}
  const out:{h:number;s:number}[]=[];
  for(const b of [...bins].sort((a,b)=>b.w-a.w)){if(b.w<pixels*.012||out.length===3)break;const h=(Math.atan2(b.y,b.x)*180/Math.PI+360)%360;if(out.every(o=>Math.abs((o.h-h+540)%360-180)>28))out.push({h,s:b.s/b.w});}
  return out.length||!pixels?out:[{h:30,s:.08}];
}

/** The page behind the cards takes the colors of the cover while music plays. */
export class MusicGlow{
  readonly element=el('div','bd-music-layer');private shown='';
  constructor(){this.element.setAttribute('aria-hidden','true');}
  update(url:string|undefined){
    if((url||'')===this.shown)return;this.shown=url||'';if(!url){this.element.classList.remove('playing');return;}
    const img=new Image();img.crossOrigin='anonymous';
    img.onload=()=>{if(this.shown!==url)return;let colors:{h:number;s:number}[]=[];
      try{const c=el('canvas');c.width=c.height=40;const x=c.getContext('2d',{willReadFrequently:true})!;x.drawImage(img,0,0,40,40);colors=coverColors(x.getImageData(0,0,40,40).data);}catch{/* a cover this page may not read */}
      [0,1,2].forEach(i=>{const k=colors[i%Math.max(1,colors.length)];if(k)this.element.style.setProperty(`--m${i+1}`,`${Math.round(k.h)} ${Math.round(Math.min(.85,k.s)*100)}%`);});
      this.element.classList.toggle('playing',!!colors.length);};
    img.onerror=()=>{if(this.shown===url)this.element.classList.remove('playing');};
    img.src=url;
  }
}
