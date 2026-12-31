/**
 * Two flat TVs in 3D, drawn in code from Samsung's published sizes, so there is no model file to load: a 55" S84F OLED and a 43" CU7000.
 * Part of vehicle-3d.js, which holds everything that needs three.js and loads only when a card asks for it.
 */
// @ts-nocheck -- geometry code; its small public surface is typed in tv-model.ts.
import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const ASPECT=1.42;

/** Slow bands of color. Home Assistant can't see the picture, so this only says that the TV is on. */
const PICTURE=`uniform float time,level;varying vec2 at;
vec3 mixed(float k){return mix(mix(vec3(.05,.13,.55),vec3(.0,.62,.82),smoothstep(0.,.42,k)),mix(vec3(.62,.2,.85),vec3(1.,.5,.3),smoothstep(.62,1.,k)),smoothstep(.34,.74,k));}
void main(){vec2 p=at*vec2(1.78,1.);float t=time*.22;
 float bend=.16*sin(p.x*2.1+t*1.3)+.09*sin(p.x*4.3-t*1.7+1.2);float y=p.y-.5-bend;
 float k=clamp(at.x*.72+.14+.2*sin(y*3.+t)+.1*sin(p.x*3.-t*.8),0.,1.);vec3 c=mixed(k);
 float light=.2;for(int i=0;i<4;i++){float n=float(i);float d=y+.2*(n-1.5)+.05*sin(p.x*(2.4+n*.7)+t*(1.+n*.3)+n*2.);light+=smoothstep(.17,.0,d)*smoothstep(-.012,.0,d)*(.62-.07*n);}
 c=c*light*1.5+vec3(1.)*pow(max(light-.62,0.),2.)*.5;
 vec2 e=at*(1.-at);c*=mix(.72,1.,smoothstep(0.,.05,e.x*e.y));
 gl_FragColor=vec4(mix(vec3(.006,.007,.009),c,level),1.);
 #include <colorspace_fragment>
}`;

/** Metres; x: across, y: up, z: towards the viewer. */
function build(){
 const M=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.45,metalness:.3,...o});
 const s=new T.Scene(),root=new T.Group();s.add(root);
 const picture=new T.ShaderMaterial({uniforms:{time:{value:0},level:{value:1}},vertexShader:'varying vec2 at;void main(){at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:PICTURE,toneMapped:false,depthTest:false});
 const sheen=document.createElement('canvas');sheen.width=512;sheen.height=288;{const c=sheen.getContext('2d'),g=c.createLinearGradient(60,0,400,288);g.addColorStop(0,'rgba(255,255,255,.3)');g.addColorStop(.3,'rgba(255,255,255,.1)');g.addColorStop(.52,'rgba(255,255,255,.035)');g.addColorStop(.525,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,512,288);}
 const gloss=new T.MeshBasicMaterial({map:new T.CanvasTexture(sheen),transparent:true,depthWrite:false,depthTest:false,toneMapped:false});
 const make=o=>{
  const g=new T.Group();root.add(g);const box=(w,h,d,x,y,z,m,r=0)=>{const b=new T.Mesh(r?new RoundedBoxGeometry(w,h,d,4,r):new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;g.add(b);return b;};
  const plane=(w,h,m,x,y,z)=>{const p=new T.Mesh(new T.PlaneGeometry(w,h),m);p.position.set(x,y,z);g.add(p);return p;};
  const {w,h,up,edge,chin}=o,cy=up+h/2;
  box(w,h,o.panel,0,cy,-o.panel/2,o.frame,Math.min(.004,o.panel/2.2));
  box(w*.8,h*o.back,o.deep-o.panel,0,up+h*o.back/2+.02,-o.panel-(o.deep-o.panel)/2+.004,o.rear,.012);
  const sw=w-edge*2,sh=h-edge-chin,sy=up+chin+sh/2;/* Nothing stands in front of the screen, so it is drawn over the rest: the body's edges behind it left specks otherwise. */plane(sw,sh,picture,0,sy,.0012).renderOrder=1;plane(sw,sh,gloss,0,sy,.0024).renderOrder=1;
  o.feet(box);return g;
 };
 const metal=M('#4a4e54',{metalness:.85,roughness:.34}),black=M('#1b1d20',{roughness:.5});
 // The OLED: a panel as thin as glass over a slim body, on two straight feet.
 const oled=make({w:1.2246,h:.7062,up:.0588,panel:.008,deep:.0339,back:.62,edge:.0045,chin:.0065,frame:metal,rear:black,feet:box=>{for(const q of [1,-1]){box(.012,.075,.03,q*.4425,.0375,-.016,metal,.003);box(.012,.009,.2353,q*.4425,.0045,-.006,metal,.003);}}});
 // The 43": a deeper black body with a thicker lower edge, on two splayed legs near its ends.
 const led=make({w:.9639,h:.5589,up:.0689,panel:.026,deep:.0596,back:.7,edge:.0065,chin:.017,frame:black,rear:black,feet:box=>{for(const q of [1,-1])for(const z of [1,-1]){const b=box(.018,.012,.118,q*.375,.036,-.02+z*.045,black,.004);b.rotation.x=z*.62;}}});
 const flat=(w,h,fn)=>{const c=document.createElement('canvas');c.width=512;c.height=256;fn(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));m.rotation.x=-Math.PI/2;root.add(m);return m;};
 const spot=(c,x,y,rx,ry,color,a)=>{c.save();c.translate(x,y);c.scale(rx,ry);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(${color},${a})`);g.addColorStop(.45,`rgba(${color},${a*.45})`);g.addColorStop(1,`rgba(${color},0)`);c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();};
 const shadow=flat(1.5,.5,c=>spot(c,256,128,250,122,'0,0,0',.8));shadow.position.set(0,.001,-.02);
 // Light from the screen on whatever it stands on.
 const pool=flat(1.42,.56,c=>{c.globalCompositeOperation='lighter';spot(c,150,110,150,108,'30,130,225',.75);spot(c,265,112,150,110,'120,90,235',.7);spot(c,375,110,136,108,'245,125,110',.75);});pool.position.set(0,.002,.15);
 const sun=new T.DirectionalLight('#fff4e6',2.2);sun.position.set(-1.2,2,1.8);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-1,right:1,top:1,bottom:-.6});sun.shadow.bias=-.0005;s.add(sun);
 root.rotation.y=24*Math.PI/180;
 const cam=new T.PerspectiveCamera(20,ASPECT,1.5,6);const t=new T.Vector3(.015,.335,0),e=9*Math.PI/180,d=2.84;cam.position.set(0,t.y+Math.sin(e)*d,Math.cos(e)*d);cam.lookAt(t);
 return {scene:s,sun,cam,
 set(st){
  const big=st.kind==='oled';oled.visible=big;led.visible=!big;
  /* The size on the box, with the smaller one brought a little closer so it still fills its card. */
  const k=(st.size/(big?55:43))**.5*(big?1:1.2);root.scale.setScalar(Math.max(.8,Math.min(1.06,k)));
  pool.scale.x=shadow.scale.x=big?1:.8;shadow.material.opacity=st.light?.45:.95;s.environmentIntensity=st.on?.5:.62;
 },
 pose(level,time){picture.uniforms.level.value=level;picture.uniforms.time.value=time;pool.visible=level>0;pool.material.opacity=level*.85;gloss.opacity=1-level*.86;}};
}

export class Tv3D {
 constructor(){Object.assign(this,build());this.key='';}
 renderer(){
  clearTimeout(this.idle);
  if(!this.gl){const r=this.gl=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'low-power'});r.setPixelRatio(1);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.1;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;/* Nothing moves but the picture, so the shadows are worked out once per change. */r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=true;
   const p=new T.PMREMGenerator(r);this.env=p.fromScene(new RoomEnvironment(),.02);p.dispose();this.scene.environment=this.env.texture;}
  return this.gl;
 }
 release(){this.env?.dispose();this.sun.shadow.map?.dispose();this.sun.shadow.map=null;this.gl?.dispose();this.gl?.forceContextLoss();this.gl=this.env=undefined;}
 /** Draws one picture into `canvas`, `width` pixels wide, with the screen lit by `level` (0 to 1). Throws if the browser can't draw it. */
 draw(canvas,state,width,level,time){
  const r=this.renderer(),height=Math.round(width/ASPECT);const size=r.getSize(new T.Vector2());if(size.x!==width)r.setSize(width,height,false);
  const key=JSON.stringify(state);if(key!==this.key){this.set(state);this.key=key;r.shadowMap.needsUpdate=true;}
  this.pose(level,time);r.render(this.scene,this.cam);if(r.getContext().isContextLost()){this.release();throw new Error('WebGL context lost');}
  if(canvas.width!==width){canvas.width=width;canvas.height=height;}const out=canvas.getContext('2d');out.clearRect(0,0,width,height);out.drawImage(r.domElement,0,0);
  this.idle=setTimeout(()=>this.release(),8000);
 }
}
