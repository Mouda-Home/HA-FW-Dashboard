/**
 * A wall mini split in 3D, drawn in code from the published size of a Pioneer Quantum Ultra 12k head (927 x 305 x 194 mm), so there is
 * no model file to load. Part of vehicle-3d.js, which holds everything that needs three.js and loads only when a card asks for it.
 */
// @ts-nocheck -- geometry code; its small public surface is typed in split-model.ts.
import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {toCreasedNormals} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const WIDTH=8,HEIGHT=7,L=.927;
const RAD=Math.PI/180;
/** The colour of the air on a dark card and on a light one. */
const TONES={cool:['#58b4ff','#1f86ec'],heat:['#ff9440','#f0700f'],dry:['#9fe0dc','#2ea39b'],fan:['#dfe6ee','#8593a3']};

function build(){
 const s=new T.Scene(),root=new T.Group();s.add(root);
 const std=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.42,metalness:.02,clearcoat:.45,clearcoatRoughness:.3,...o});
 const shell=std('#eceef0'),face=std('#fbfcfd',{roughness:.25,clearcoat:.8}),dark=std('#101214',{clearcoat:0,roughness:.85}),trim=std('#b4b9be',{metalness:.7,roughness:.3});
 const add=(g,m,p=root)=>{const x=new T.Mesh(g,m);p.add(x);return x;};
 // Side view (depth, height), pulled along the unit's length with rounded ends.
 const pull=(draw,length,bevel,m,p=root,segments=6)=>{const sh=new T.Shape();draw(sh);const g=new T.ExtrudeGeometry(sh,{depth:length-2*bevel,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelOffset:-bevel,bevelSegments:segments,curveSegments:20});g.translate(0,0,-(length/2-bevel));g.rotateY(-Math.PI/2);/* (depth,height,length) -> (length,height,depth) */const x=add(toCreasedNormals(g,.6),m,p);return x;};
 pull(c=>{c.moveTo(0,.012);c.lineTo(.088,0);c.lineTo(.17,.068);c.bezierCurveTo(.184,.11,.186,.2,.178,.262);c.bezierCurveTo(.174,.292,.16,.305,.13,.305);c.lineTo(.01,.305);c.lineTo(0,.295);},L,.016,shell);
 // Front panel, a hair proud of the shell so its seam shows, and a thin silver line under it.
 pull(c=>{c.moveTo(.164,.084);c.bezierCurveTo(.19,.12,.194,.2,.185,.262);c.bezierCurveTo(.182,.28,.176,.289,.166,.292);c.lineTo(.16,.28);c.lineTo(.158,.09);},L-.006,.003,face,root,3);
 pull(c=>{c.moveTo(.15,.071);c.lineTo(.176,.073);c.lineTo(.179,.0805);c.lineTo(.15,.0805);},L-.012,.0015,trim,root,2);
 // Intake slots on top.
 for(let i=0;i<7;i++){const m=add(new T.BoxGeometry(L-.1,.002,.007),dark);m.position.set(0,.3055,.028+i*.0145);}
 // The outlet: a dark recess in the sloping lower edge, with the left-right vanes in it.
 const slope=Math.atan2(.068,.082),mid=[.129,.034];const outlet=new T.Group();outlet.position.set(0,mid[1],mid[0]);outlet.rotation.x=-slope;root.add(outlet);
 {const m=add(new T.BoxGeometry(L-.07,.004,.092),dark,outlet);m.position.y=-.0008;}
 const vanes=[];for(let i=0;i<17;i++){const m=add(new T.BoxGeometry(.0022,.018,.05),std('#3a3f45',{clearcoat:0}),outlet);m.position.set(-.4+i*.05,-.009,0);vanes.push(m);}
 // The louver covers the recess when shut.
 const louver=new T.Group();louver.position.set(0,mid[1]-.012,mid[0]+.012);root.add(louver);
 pull(c=>{c.moveTo(-.05,-.003);c.quadraticCurveTo(0,-.0095,.05,-.003);c.quadraticCurveTo(.053,0,.05,.002);c.quadraticCurveTo(0,-.003,-.05,.002);c.quadraticCurveTo(-.053,0,-.05,-.003);},L-.062,.0012,std('#f6f8f9',{side:T.DoubleSide}),louver,2);
 // The number that shines through the panel.
 const texts=new Map();const text=t=>{let x=texts.get(t);if(!x){const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');g.fillStyle='#fff';g.font='600 104px Inter,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(t,128,68);x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;x.anisotropy=8;if(texts.size>24){for(const old of texts.values())old.dispose();texts.clear();}texts.set(t,x);}return x;};
 const led=add(new T.PlaneGeometry(.13,.065),new T.MeshBasicMaterial({transparent:true,depthWrite:false,toneMapped:false}));led.position.set(.335,.175,.1945);led.rotation.x=.02;
 // A soft shadow on the wall behind it.
 {const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');x.filter='blur(16px)';x.fillStyle='#000';x.fillRect(34,34,188,60);var shade=add(new T.PlaneGeometry(1.3,.62),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,toneMapped:false}));shade.position.set(.02,.12,-.002);}
 // Air: one sheet for the body of the stream and streaks inside it, all bent in the shader. Each point takes the louver's
 // direction from when that air left, so a swinging louver sends a wave down the stream.
 const stream=(strips,wide)=>{const n=40,pos=[],uv=[],seed=[],id=[];strips.forEach(([x,ph,w],i)=>{const o=pos.length/3;for(let k=0;k<=n;k++)for(const q of [0,1]){pos.push(x,0,0);uv.push(k/n,q);seed.push(ph,w,i%5);if(k<n&&!q){const b=o+k*2;id.push(b,b+1,b+2,b+1,b+3,b+2);}}});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('seed',new T.Float32BufferAttribute(seed,3));g.setIndex(id);
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:air,defines:wide?{WIDE:1}:{},vertexShader:`
   uniform float reach,lift,clock,flow,tilt,tiltBy,turnBy;attribute vec3 seed;varying vec2 u;varying vec3 k;
   void main(){u=uv;k=seed;float s=uv.x*reach,late=clock-uv.x*1.1;
    float a=tilt+tiltBy*sin(late*1.05),y=turnBy*sin(late*.8);
    float x=position.x+(uv.y-.5)*seed.y*(1.+uv.x*.9);x*=1.+uv.x*.12;
    x+=s*tan(y)+.012*uv.x*sin(uv.x*7.+seed.x*20.+clock*.9);
    vec3 p=vec3(x,.03-s*sin(a)-lift*s*s,.15+s*cos(a)+.012*sin(uv.x*6.+seed.z*1.7)*uv.x);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
   uniform vec3 color;uniform float strength,flow,many;varying vec2 u;varying vec3 k;
   void main(){float ends=smoothstep(0.,.1,u.x)*pow(1.-u.x,1.25);
    #ifdef WIDE
     float side=smoothstep(0.,.3,u.y)*smoothstep(1.,.7,u.y);gl_FragColor=vec4(color,strength*.3*ends*side);
    #else
     if(k.z/5.>=many)discard;float f=fract(u.x*1.15-flow+k.x);float dash=smoothstep(0.,.6,f)*smoothstep(1.,.85,f);
     gl_FragColor=vec4(color,min(1.,strength*1.15)*dash*ends*(1.-pow(abs(u.y*2.-1.),2.)));
    #endif
   }`});const x=add(g,m);x.frustumCulled=false;return x;};
 const air={color:{value:new T.Color()},strength:{value:1},reach:{value:.4},lift:{value:0},clock:{value:0},flow:{value:0},many:{value:1},tilt:{value:0},tiltBy:{value:0},turnBy:{value:0}};
 const streams=[stream([[0,0,L-.1]],true),stream(Array.from({length:40},(_,i)=>[-.405+.81*((i*.618)%1),(i*.381)%1,.012+.009*((i*.27)%1)]),false)];
 const sun=new T.DirectionalLight('#fff4e6',1.5);sun.position.set(-1.4,1.8,1.6);const fill=new T.PointLight('#fff',0,1,1.5);fill.position.set(0,-.05,.3);root.add(fill);s.add(sun);
 // Turned a little towards the readings on its left, and seen from slightly below, as it hangs.
 root.rotation.y=-22*RAD;root.position.set(.0,0,0);
 const cam=new T.PerspectiveCamera(20,WIDTH/HEIGHT,.1,20),t=new T.Vector3(-.015,-.045,.1),e=-9*RAD,d=2.95;cam.position.set(t.x,t.y+Math.sin(e)*d,t.z+Math.cos(e)*d);cam.lookAt(t);
 let now;
 return {scene:s,cam,
 set(st){now=st;const color=TONES[st.tone][st.light?1:0];air.color.value.set(color).convertLinearToSRGB();fill.color.set(color);fill.intensity=st.on?.35:0;
  const p=st.idle?.12:st.pct/100;for(const x of streams)x.visible=st.on;
  air.strength.value=(st.light?.95:.8)*(st.idle?.4:.65+.35*p);air.reach.value=.24+.26*p;air.many.value=.3+.7*p;
  /* Cold air sinks as it goes; warm air turns back up. */air.lift.value=st.tone==='heat'?-.2:st.tone==='cool'?.75:.2;
  air.tilt.value=(st.vertical?38:st.tone==='heat'?62:st.tone==='cool'?22:38)*RAD;air.tiltBy.value=(st.vertical?26:0)*RAD;air.turnBy.value=(st.horizontal?28:0)*RAD;
  led.visible=st.on&&st.target!==undefined;if(led.visible){led.material.map=text(String(st.target));led.material.color.set(st.light?'#4f5b66':'#7d8b98');}
  shade.material.opacity=st.light?.28:.6;s.environmentIntensity=st.light?.95:.72;},
 /** `clock` is seconds and drives the swing; `flow` is how far the air has travelled. */
 pose(clock,flow){air.clock.value=clock;air.flow.value=flow;const down=air.tilt.value+air.tiltBy.value*Math.sin(clock*1.05);
  /* Box and louver point along the depth axis; turning about the length by a positive angle dips the front edge. */
  louver.rotation.x=now.on?down*.92:-slope;for(const v of vanes)v.rotation.y=now.on?air.turnBy.value*Math.sin(clock*.8):0;}};
}

export class Split3D {
 constructor(){Object.assign(this,build());this.key='';}
 renderer(){
  clearTimeout(this.idle);
  if(!this.gl){const r=this.gl=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'low-power'});r.setPixelRatio(1);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;
   const p=new T.PMREMGenerator(r);this.env=p.fromScene(new RoomEnvironment(),.02);p.dispose();this.scene.environment=this.env.texture;}
  return this.gl;
 }
 release(){this.env?.dispose();this.gl?.dispose();this.gl?.forceContextLoss();this.gl=this.env=undefined;}
 /** Draws one picture into `canvas`, `width` pixels wide. Throws if the browser can't draw it. */
 draw(canvas,state,width,clock,flow){
  const w=Math.round(width),h=Math.round(w*HEIGHT/WIDTH),r=this.renderer();const size=r.getSize(new T.Vector2());if(size.x!==w||size.y!==h)r.setSize(w,h,false);
  const key=JSON.stringify(state);if(key!==this.key){this.set(state);this.key=key;}
  this.pose(clock,flow);r.render(this.scene,this.cam);if(r.getContext().isContextLost()){this.release();throw new Error('WebGL context lost');}
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}const out=canvas.getContext('2d');out.clearRect(0,0,w,h);out.drawImage(r.domElement,0,0);
  this.idle=setTimeout(()=>this.release(),8000);
 }
}
