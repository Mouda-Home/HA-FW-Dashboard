/**
 * The Accord in 3D, built as its own file and loaded only when a card asks for it. It draws one still picture per state:
 * nothing runs between changes, and the graphics context is let go once idle.
 * Model: "Honda Accord" by Nieve5677 (sketchfab.com/niev), CC BY 4.0, simplified with tools/car/slim.mjs.
 */
// @ts-nocheck -- geometry code; its small public surface is typed in vehicle-model.ts.
import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {MeshoptDecoder} from 'meshoptimizer';
export {Purifier3D} from './purifier-3d';
export {Pc3D} from './pc-3d';
export {Split3D} from './split-3d';
export {Tv3D} from './tv-3d';
export {Light3D} from './light-3d';
export {Server3D} from './server-3d';
export {Plug3D} from './plug-3d';

const V=(x,y,z)=>new T.Vector3(x,y,z);
const DOORS={left_front_door:'FL',left_rear_door:'RL',right_front_door:'FR',right_rear_door:'RR'};
const WINDOW={FL:'left_front_window',RL:'left_rear_window',FR:'right_front_window',RR:'right_rear_window'};
const S=.025396; // the file's units in metres
const WIDTH=5,HEIGHT=4;

async function build(url,color){
 const root=(await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(url)).scene;root.updateMatrixWorld(true);
 const meshes=[];root.traverse(o=>{if(o.isMesh)meshes.push(o);});
 const list=meshes.map(m=>{let n=m,name='';while(n){const s=n.name||'';if(/^Car_/.test(s)&&!/_0_\d+$/.test(s)){name=s;break;}n=n.parent;}
  const geo=new T.BufferGeometry();geo.setIndex([...m.geometry.index.array]);for(const k of ['position','normal']){const a=m.geometry.attributes[k],f=new Float32Array(a.count*3);for(let i=0;i<a.count;i++){f[i*3]=a.getX(i);f[i*3+1]=a.getY(i);f[i*3+2]=a.getZ(i);}geo.setAttribute(k,new T.BufferAttribute(f,3));}geo.applyMatrix4(m.matrixWorld);geo.computeBoundingBox();return {name,geo,mat:m.material.name};});
 const full=new T.Box3();for(const l of list)full.union(l.geo.boundingBox);
 const base={};meshes.forEach(m=>base[m.material.name]=m.material);const mats={};
 // The renderer lights the paint brighter than a flat swatch, so start darker.
 const paint=new T.MeshPhysicalMaterial({color:new T.Color(color).multiplyScalar(.55),metalness:.5,roughness:.38,clearcoat:1,clearcoatRoughness:.05,side:T.DoubleSide,envMapIntensity:.95});
 const std=(c,o={})=>new T.MeshStandardMaterial({color:c,side:T.DoubleSide,roughness:.6,...o});
 const glass=new T.MeshPhysicalMaterial({color:'#0a0f14',metalness:.1,roughness:.04,transparent:true,opacity:.62,clearcoat:1,side:T.DoubleSide,depthWrite:false});
 const lamp=std('#eef2f6',{roughness:.25,emissive:'#fff1cf',emissiveIntensity:0}),tail=std('#a01418',{roughness:.3,emissive:'#ff0a0a',emissiveIntensity:0});
 const stripe=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#2b2f33';x.fillRect(0,0,64,64);x.strokeStyle='#7d848b';x.lineWidth=18;for(const d of [-64,0,64]){x.beginPath();x.moveTo(d,64);x.lineTo(d+64,0);x.stroke();}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;return std('#777',{map:t,roughness:.9});})();
 const M=n=>mats[n]??=n==='Car_Paint'?paint:n==='Window_Glass'?glass:n==='Light'?lamp:n==='Light_Red'?tail:
  n==='Metal_2'?std('#b9bec4',{metalness:.75,roughness:.32}):n==='Rim_Black'?std('#17191c',{roughness:.5}):
  n==='Light_Glass'?new T.MeshPhysicalMaterial({color:'#dfe6ec',transparent:true,opacity:.18,roughness:.03,clearcoat:1,side:T.DoubleSide,depthWrite:false}):
  n==='Light_Glass_Red'?std('#8d1015',{transparent:true,opacity:.85,roughness:.12}):n==='Light_Glass_Orange'?std('#c9702a',{transparent:true,opacity:.8,roughness:.15}):
  Object.assign(base[n].clone(),{side:T.DoubleSide});
 const car=new T.Group(),parts={},wins={};const c0=full.getCenter(V()),front=full.min.x;
 const box=re=>{const b=new T.Box3();for(const l of list)if(re.test(l.name))b.union(l.geo.boundingBox);return b;};
 const hinge=(name,x,y,z)=>{const o=new T.Group();o.position.set(x,y,z);const i=new T.Group();i.position.set(-x,-y,-z);o.add(i);car.add(o);parts[name]={o,i};};
 const body=box(/^Car_Body/);const U=x=>body.min.x+(x+37.29)*S,yy=y=>y*S+body.min.y+2.6*S;
 for(const k in DOORS){const b=box(new RegExp(`^Car_Door_${DOORS[k]}_Body`)),inset=DOORS[k][0]==='F'?.27:.12;hinge(k,b.min.x+.05,0,DOORS[k][1]==='L'?b.max.z-inset:b.min.z+inset);}
 hinge('hood',U(15.5),yy(25.5),0);hinge('trunk',U(134),yy(29.3),0);
 const split=(geo,test)=>{const p=geo.attributes.position,I=geo.index.array,a=[],b=[];for(let i=0;i<I.length;i+=3){const c=V((p.getX(I[i])+p.getX(I[i+1])+p.getX(I[i+2]))/3,(p.getY(I[i])+p.getY(I[i+1])+p.getY(I[i+2]))/3,(p.getZ(I[i])+p.getZ(I[i+1])+p.getZ(I[i+2]))/3);(test(I[i],c)?a:b).push(I[i],I[i+1],I[i+2]);}const mk=x=>{const g=geo.clone();g.setIndex(x);return g;};return [mk(a),mk(b)];};
 const comps=geo=>{const p=geo.attributes.position,key=new Map(),rep=new Int32Array(p.count);for(let i=0;i<p.count;i++){const k=`${p.getX(i).toFixed(4)},${p.getY(i).toFixed(4)},${p.getZ(i).toFixed(4)}`;if(!key.has(k))key.set(k,i);rep[i]=key.get(k);}const par=Int32Array.from(rep);const f=i=>{while(par[i]!==i){par[i]=par[par[i]];i=par[i];}return i;};const I=geo.index.array;for(let i=0;i<I.length;i+=3){const a=f(rep[I[i]]);par[f(rep[I[i+1]])]=a;par[f(rep[I[i+2]])]=a;}const bb=new Map();for(let i=0;i<p.count;i++){const r=f(rep[i]);if(!bb.has(r))bb.set(r,new T.Box3());bb.get(r).expandByPoint(V().fromBufferAttribute(p,i));}return {of:i=>f(rep[i]),bb};};
 const put=(geo,mat,parent)=>{const m=new T.Mesh(geo,M(mat));m.userData.mat=mat;m.castShadow=!m.material.transparent;m.receiveShadow=true;parent.add(m);return m;};
 for(const l of list){const d=/^Car_Door_(FL|FR|RL|RR)_/.exec(l.name);
  if(d){const k=Object.keys(DOORS).find(k=>DOORS[k]===d[1]);const m=put(l.geo,l.mat,parts[k].i);if(/_Window/.test(l.name)){wins[WINDOW[d[1]]]=m;const p=l.geo.attributes.position,uv=[];for(let i=0;i<p.count;i++)uv.push(p.getX(i)*7,p.getY(i)*7);l.geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));}continue;}
  if(/^Car_Body/.test(l.name)){const c=comps(l.geo);const is=(b,x0,x1,ylo)=>Math.abs(b.min.x-U(x0))<.03&&Math.abs(b.max.x-U(x1))<.03&&b.min.y>yy(ylo)-.03;
   const [hood,r1]=split(l.geo,i=>is(c.bb.get(c.of(i)),-31.4,15.8,18));const [tr,r2]=split(r1,i=>{const b=c.bb.get(c.of(i));const zz=Math.max(Math.abs(b.min.z),Math.abs(b.max.z));return (b.min.x>U(131)&&b.max.x<U(152.8)&&b.min.y>yy(23.5)&&zz<27.5*S)||(b.min.x>U(149)&&b.min.y>yy(11)&&b.max.y<yy(21.5)&&zz<24*S);});
   put(hood,l.mat,parts.hood.i);put(tr,l.mat,parts.trunk.i);put(r2,l.mat,car);continue;}
  if(/Tail_Light|Rear|Logo_Rear/.test(l.name)){const mid=c0.z;const [a,b]=split(l.geo,(i,c)=>Math.abs(c.z-mid)<25.7*S&&c.y>yy(11.7)&&c.x>U(140));if(a.index.count)put(a,l.mat,parts.trunk.i);if(b.index.count)put(b,l.mat,car);continue;}
  put(l.geo,l.mat,car);}
 // The file has no engine bay or trunk well: simple ones, so an open lid shows some depth.
 const z0=c0.z;const bx=(w,hh,d,x,y,c,o)=>{const m=new T.Mesh(new T.BoxGeometry(w,hh,d),std(c,o));m.position.set(x,y,z0);car.add(m);m.receiveShadow=m.castShadow=true;m.userData.mat='x';return m;};
 {const a=U(-21),b=U(14.5);bx(b-a,.03,1.3,(a+b)/2,yy(5),'#0d0e10');bx(.03,.5,1.5,U(15.6),yy(14),'#111215');const e=bx(.5,.24,.62,U(-7),yy(14.5),'#3b4046',{roughness:.5});for(const i of [-1,0,1]){const r=bx(.03,.012,.5,U(-7)+i*.12,yy(14.5)+.126,'#9aa1a8',{metalness:.8,roughness:.3});}const t=bx(.3,.18,.24,U(-9),yy(15),'#1c1f23');t.position.z+=.5;const r=new T.Mesh(new T.CylinderGeometry(.06,.06,.12,20),std('#cfd2d6'));r.position.set(U(2),yy(17),z0-.48);r.userData.mat='x';car.add(r);for(const s of [1,-1]){const q=bx(b-a,.36,.03,(a+b)/2,yy(11),'#0d0e10');q.position.z+=s*.64;}}
 {const a=U(120),b=U(149);bx(b-a,.03,1.2,(a+b)/2,yy(9),'#15161a');for(const s of [1,-1]){const q=bx(b-a,.42,.03,(a+b)/2,yy(14.5),'#15161a');q.position.z+=s*.6;}}
 const bt=(()=>{const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');const im=x.createImageData(512,256);for(let j=0;j<256;j++)for(let i=0;i<512;i++){const t=1-i/511,w=.15+.3*t,d=Math.abs(j/255-.5)/w,a=Math.max(0,1-d*d)**1.5*(1-t)**1.5*Math.min(1,t*14);im.data.set([255,233,176,a*225],(j*512+i)*4);}x.putImageData(im,0,0);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;})();
 const beams=[1,-1].map(s=>{const m=new T.Mesh(new T.PlaneGeometry(2.3,1.7),new T.MeshBasicMaterial({map:bt,transparent:true,depthWrite:false,toneMapped:false}));m.rotation.x=-Math.PI/2;m.position.set(front-1.02,full.min.y+.012,z0+s*.62);m.visible=false;m.userData.mat='beam';car.add(m);return m;});
 const gt=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,248,228,1)');g.addColorStop(.18,'rgba(255,240,205,.75)');g.addColorStop(.5,'rgba(255,232,180,.22)');g.addColorStop(1,'rgba(255,232,180,0)');x.fillStyle=g;x.fillRect(0,0,128,128);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;})();
 for(const s of [1,-1]){const q=new T.Sprite(new T.SpriteMaterial({map:gt,transparent:true,depthWrite:false,toneMapped:false}));q.scale.set(.85,.5,1);q.position.set(U(-31.5),yy(15.3),z0+s*25*S);q.visible=false;car.add(q);beams.push(q);}
 // Seen only by the outline pass: the front wheel wells, through which a door's edge would show.
 const wells=[1,-1].map(s=>{const m=new T.Mesh(new T.CircleGeometry(.43,32),std('#000'));m.position.set(U(0),full.min.y+.34,z0+s*.9);m.visible=false;car.add(m);return m;});
 return {car,parts,wins,beams,wells,lamp,tail,glass,stripe,ctr:V(c0.x,full.min.y,c0.z),anchors:{lock:V(U(57),full.max.y,c0.z),exhaust:V(full.max.x+.12,full.min.y+.3,z0+.55)}};
}

export class Car3D {
 static async load(url,color){return new Car3D(await build(url,color));}
 constructor(m){Object.assign(this,m);
  const s=this.scene=new T.Scene();s.add(this.car);
  const sun=this.sun=new T.DirectionalLight('#fff4e6',2.4);sun.position.copy(this.ctr).add(V(-2.5,8,3.5));sun.target.position.copy(this.ctr);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-4,right:4,top:4,bottom:-4});sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;s.add(sun,sun.target);
  const g=this.ground=new T.Mesh(new T.PlaneGeometry(16,16),new T.ShadowMaterial({opacity:.38}));g.rotation.x=-Math.PI/2;g.position.copy(this.ctr);g.receiveShadow=true;s.add(g);
  const cam=this.cam=new T.PerspectiveCamera(20,WIDTH/HEIGHT,.1,80),t=this.ctr.clone().add(V(-.22,.42,0)),a=42*Math.PI/180,e=32*Math.PI/180,d=13.4;
  cam.position.set(t.x-Math.cos(a)*Math.cos(e)*d,t.y+Math.sin(e)*d,t.z+Math.sin(a)*Math.cos(e)*d);cam.lookAt(t);cam.updateMatrixWorld(true);
  this.mine=new T.MeshBasicMaterial({color:'#fff',side:T.DoubleSide,toneMapped:false});this.hide=new T.MeshBasicMaterial({color:0,opacity:0,transparent:true,blending:T.NoBlending,side:T.DoubleSide,toneMapped:false});
 }
 /** Where a point of the car lands in the picture, in percent. */
 at(name){const p=this.anchors[name].clone().project(this.cam);return {x:(p.x+1)*50,y:(1-p.y)*50};}
 renderer(){
  clearTimeout(this.idle);
  if(!this.gl){const r=this.gl=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'low-power'});r.setPixelRatio(1);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.2;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
   const p=new T.PMREMGenerator(r);this.env=p.fromScene(new RoomEnvironment(),.02);p.dispose();this.scene.environment=this.env.texture;this.scene.environmentIntensity=.8;}
  return this.gl;
 }
 release(){this.env?.dispose();this.sun.shadow.map?.dispose();this.sun.shadow.map=null;this.gl?.dispose();this.gl?.forceContextLoss();this.gl=this.env=undefined;}
 /** Draws `state` into `canvas`, `width` pixels wide. Throws if the browser can't draw it. */
 draw(canvas,state,lights,warn,width){
  const w=Math.round(width),h=Math.round(w*HEIGHT/WIDTH),r=this.renderer(),{parts,wins}=this;r.setSize(w,h,false);
  for(const k in DOORS)parts[k].o.rotation.y=state[k]?(k[0]==='l'?-1.08:1.08):0;parts.hood.o.rotation.z=state.hood?-.8:0;parts.trunk.o.rotation.z=state.trunk?1.15:0;
  for(const k in wins){wins[k].visible=state[k]!==true;wins[k].material=state[k]===undefined?this.stripe:this.glass;}
  this.lamp.emissiveIntensity=lights?3.2:0;this.tail.emissiveIntensity=lights?1.2:0;this.beams.forEach(b=>b.visible=lights);
  r.render(this.scene,this.cam);if(r.getContext().isContextLost())throw new Error('WebGL context lost');
  canvas.width=w;canvas.height=h;const out=canvas.getContext('2d');out.drawImage(r.domElement,0,0);
  const open=[...Object.keys(parts),...Object.keys(wins)].filter(k=>state[k]===true);if(open.length)this.outline(out,open,warn,w,h);
  this.idle=setTimeout(()=>this.release(),8000);
 }
 /** Each open part again as a plain shape, spread by a few pixels and hollowed out: an even line at any size. */
 outline(out,open,warn,w,h){
  const r=this.gl,{scene,ground,beams,wells}=this;const shown=beams.map(b=>b.visible);beams.forEach(b=>b.visible=false);ground.visible=false;wells.forEach(m=>{m.visible=true;m.userData.mat='x';});r.shadowMap.autoUpdate=false;
  const layer=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};const shape=layer(),line=layer(),sc=shape.getContext('2d'),lc=line.getContext('2d');const reach=Math.max(1.5,w/330);
  for(const k of open){
   const own=new Set();(parts=>parts?parts.i:this.wins[k])(this.parts[k]).traverse(o=>own.add(o));const win=this.wins[k];if(win)win.visible=true;const kept=[],off=[];
   scene.traverse(o=>{if(!o.isMesh||o===ground)return;if(o.userData.mat==='Light_Glass'){if(o.visible)off.push(o);return;}kept.push([o,o.material]);o.material=own.has(o)?this.mine:this.hide;});off.forEach(o=>o.visible=false);
   r.render(scene,this.cam);kept.forEach(([o,m])=>o.material=m);off.forEach(o=>o.visible=true);if(win)win.visible=false;
   sc.globalCompositeOperation='copy';sc.drawImage(r.domElement,0,0);sc.globalCompositeOperation='source-in';sc.fillStyle=warn;sc.fillRect(0,0,w,h);
   lc.globalCompositeOperation='source-over';lc.clearRect(0,0,w,h);for(let i=0;i<16;i++)lc.drawImage(shape,Math.cos(i*Math.PI/8)*reach,Math.sin(i*Math.PI/8)*reach);lc.globalCompositeOperation='destination-out';lc.drawImage(shape,0,0);
   out.drawImage(line,0,0);if(win){out.globalAlpha=.3;out.drawImage(shape,0,0);out.globalAlpha=1;}
  }
  beams.forEach((b,i)=>b.visible=shown[i]);ground.visible=true;wells.forEach(m=>m.visible=false);r.shadowMap.autoUpdate=true;
 }
}
