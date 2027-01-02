/**
 * The outdoor plug and the power strip in 3D, drawn in code, so there is no model file to load.
 * Part of vehicle-3d.js, which holds everything that needs three.js and loads only when a card asks for it.
 */
// @ts-nocheck -- geometry code; its small public surface is typed in plug-model.ts.
import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {toCreasedNormals} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

// Centimetres. The face with the outlets looks along +z.
const M=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.5,...o});
const mesh=(p,g,m,x=0,y=0,z=0)=>{const b=new T.Mesh(g,m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b;};
const glowTex=(()=>{let t;return()=>{if(t)return t;const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),g=x.createRadialGradient(128,128,0,128,128,128);for(const [s,a] of [[0,1],[.35,.5],[.65,.14],[1,0]])g.addColorStop(s,`rgba(255,255,255,${a})`);x.fillStyle=g;x.fillRect(0,0,256,256);return t=new T.CanvasTexture(c);};})();
const rr=(w,h,r,P=T.Shape)=>{const s=new P(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);return s;};
const extr=(s,d,b=.05)=>new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:24});
/** A three-prong socket set on a face at z, with the ring that lights while it's on. */
function socket(p,x,y,z,color,turn=0){
 const g=new T.Group();g.position.set(x,y,z);g.rotation.z=turn;p.add(g);
 const ringM=M(color.ring,{roughness:.35,emissive:'#ffa63d',emissiveIntensity:0});
 const ring=rr(3.5,3.5,1.45);ring.holes.push(rr(3.1,3.1,1.27,T.Path));mesh(g,extr(ring,.06,.03),ringM,0,0,0);
 const faceM=M(color.face,{roughness:.5,emissive:'#ff9a3a',emissiveIntensity:0});
 const face=rr(3,3,1.22);
 const slot=(x,w,h)=>{const q=new T.Path();q.moveTo(x-w/2,.5-h/2);q.lineTo(x+w/2,.5-h/2);q.lineTo(x+w/2,.5+h/2);q.lineTo(x-w/2,.5+h/2);q.closePath();return q;};
 const gnd=new T.Path();gnd.absarc(0,-.72,.26,Math.PI,Math.PI*2);gnd.lineTo(.26,-.5);gnd.absarc(0,-.5,.26,0,Math.PI);gnd.closePath();
 face.holes.push(slot(-.63,.24,.86),slot(.63,.2,.7),gnd);mesh(g,extr(face,.1,.02),faceM,0,0,.0);
 mesh(g,new T.PlaneGeometry(2.4,2.4),new T.MeshBasicMaterial({color:'#050505'}),0,0,.01);
 const glow=new T.Sprite(new T.SpriteMaterial({map:glowTex(),color:'#ff9a2e',transparent:true,depthWrite:false,depthTest:!color.dark,toneMapped:false}));glow.position.set(0,0,.5);glow.scale.setScalar(6.2);g.add(glow);
 return {g,set(on,light){ringM.emissiveIntensity=on?1.9:0;faceM.emissiveIntensity=on?(color.dark?.16:.2):0;glow.visible=on;glow.material.opacity=light?.6:.55;}};
}
const led=(p,x,y,z)=>{const m=M('#8d9195',{roughness:.25,emissive:'#3dff7c',emissiveIntensity:0});const lit=new T.MeshBasicMaterial({color:'#2fe06d',toneMapped:false});const dot=mesh(p,new T.SphereGeometry(.17,16,12),m,x,y,z);dot.scale.z=.5;return on=>{dot.material=on?lit:m;};};
const cord=(p,pts,r,m)=>mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a))),80,r,18),m);

/** Kasa HS300: 36 x 6.3 x 3.8 cm, six outlets in a row, a button and light beside each, USB at the far end. */
function strip(turned){
 const g=new T.Group(),W=36,H=6.33,D=3.75,z=D/2,white=M('#c9cccf',{roughness:.42,clearcoat:.25}),socks=[],leds=[],at=[];
 mesh(g,new RoundedBoxGeometry(W,H,D,8,.95),white);
 const panel=mesh(g,extr(rr(W-1.5,H-1.1,1),.03,.03),M('#cfd2d4',{roughness:.4,clearcoat:.2}),0,0,z-.01);panel.castShadow=false;
 const pitch=4.62,x0=-14.1;
 for(let i=0;i<6;i++){const x=x0+i*pitch;at.push([x,-.45,z]);socks.push(socket(g,x,-.45,z+.05,{face:'#c3c7ca',ring:'#a9aeb2'},turned?Math.PI/2:0));
  const b=mesh(g,new T.CylinderGeometry(.34,.34,.12,32),M('#b4b9bd',{roughness:.35}),x-.3,2.05,z+.08);b.rotation.x=Math.PI/2;leds.push(led(g,x+.55,2.05,z+.07));}
 const dark=M('#15171a',{roughness:.5});
 for(let i=0;i<3;i++){const y=1.45-i*1.45;mesh(g,extr(rr(1.55,.75,.1),.03,.02),M('#d5d8da'),14.5,y,z+.02);mesh(g,extr(rr(1.25,.48,.05),.02,0),dark,14.5,y,z+.06);mesh(g,new T.BoxGeometry(1.05,.15,.03),M('#3c7bd9'),14.5,y+.08,z+.09);}
 cord(g,[[-17.6,0,0],[-19.5,0,0],[-22,-.2,-.3],[-26,-.5,-.6]],.42,white);mesh(g,new T.CylinderGeometry(.62,.8,1.7,28),white,-18.5,0,0).rotation.z=Math.PI/2;
 return {g,at,set(s,l){s.forEach((v,i)=>{socks[i].set(v===true,l);leds[i](v===true);});}};
}
/** GE Cync outdoor plug, 13 x 7.1 x 6.4 cm: a black pill with two outlets on its face, a cover over each, and the buttons, lights and cord on top. */
function outdoor(){
 const g=new T.Group(),z=3.2,black=M('#26272a',{roughness:.42,clearcoat:.35,clearcoatRoughness:.4}),matt=M('#45484d',{roughness:.6}),socks=[],leds=[],at=[];
 const pill=(w,h,d,b,t,seg)=>toCreasedNormals(new T.ExtrudeGeometry(rr(w-2*b,h-2*b,(h-2*b)/2-.001),{depth:d-2*t,bevelEnabled:true,bevelSize:b,bevelThickness:t,bevelSegments:seg,curveSegments:40}),.7);
 mesh(g,pill(13,7.1,4.1,.9,1.3,10),black,0,0,-1.9);mesh(g,pill(13,7.1,2.1,.45,.5,8),black,0,0,1.55);
 const gap=rr(11.9,6,2.99);gap.holes.push(rr(11.6,5.7,2.84,T.Path));mesh(g,extr(gap,.02,0),M('#08090a'),0,0,z-.04);mesh(g,extr(rr(11.55,5.65,2.82),.04,.02),matt,0,0,z-.06);
 for(const s of [-1,1]){const x=s*2.75,y=-.75;at.push([x,y,z]);socks.push(socket(g,x,y,z+.01,{face:'#4b4e54',ring:'#63676e',dark:true}));
  // Each cover is half of the face, hinged along the top and lifted towards the viewer.
  const lid=new T.Group();lid.position.set(0,2.95,z+.12);lid.rotation.x=Math.PI/2-.3;g.add(lid);
  const q=new T.Shape(),e=s*.12,o=s*5.9,r=2.9;q.moveTo(e,0);q.lineTo(o-s*r,0);q.absarc(o-s*r,r,r,-Math.PI/2,Math.PI/2,s<0);q.lineTo(e,5.8);q.closePath();
  mesh(lid,toCreasedNormals(new T.ExtrudeGeometry(q,{depth:.3,bevelEnabled:true,bevelSize:.1,bevelThickness:.16,bevelSegments:5,curveSegments:32}),.7),M('#2b2d30',{roughness:.45,clearcoat:.3}),0,0,-.2).castShadow=false;
  mesh(g,new T.CylinderGeometry(.2,.2,3.2,18),black,s*2.2,2.95,z).rotation.z=Math.PI/2;
  const b=mesh(g,new T.CylinderGeometry(.78,.78,.14,40),M('#17181a',{roughness:.5}),s*2.7,3.56,-.1);b.scale.z=.8;
  const d=led(g,s*1.25,3.56,-.1);g.children.at(-1).scale.set(1.15,.5,1.15);leds.push(d);}
 const rubber=M('#1b1c1e',{roughness:.6});mesh(g,new T.CylinderGeometry(.5,.66,1.3,28),rubber,0,4,-1.9);cord(g,[[0,3.8,-1.9],[0,5.4,-1.95],[.7,7.4,-2.3],[2.6,9.4,-3],[6,11,-4]],.42,rubber);
 return {g,at,set(s,l){s.forEach((v,i)=>{socks[i].set(v===true,l);leds[i](v===true);});}};
}

/** What each picture shows, in centimetres, and how the device is turned. Where its outlets land is in OUTLETS in plug-model.ts. */
const VIEWS={strip:{w:38,h:9.4,cx:-.6,cy:0,turn:[-.3,0,0]},'strip-tall':{w:9.6,h:38,cx:0,cy:.6,turn:[0,-.3,0]},outdoor:{w:15.8,h:13,cx:-.35,cy:1.5,turn:[.36,-.26,0]}};
const DISTANCE=110;

export class Plug3D {
 constructor(){
  const s=this.scene=new T.Scene();this.built={};
  const sun=this.sun=new T.DirectionalLight('#fff4e6',2.3);sun.position.set(-14,24,30);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-24,right:24,top:24,bottom:-24,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;s.add(sun);
 }
 device(kind){
  return this.built[kind]??=(()=>{const tall=kind==='strip-tall',m=kind==='outdoor'?outdoor():strip(tall),v=VIEWS[kind],pivot=new T.Group(),inner=new T.Group();inner.add(m.g);if(tall)inner.rotation.z=-Math.PI/2;pivot.add(inner);pivot.rotation.set(...v.turn);this.scene.add(pivot);
   const cam=new T.PerspectiveCamera(2*Math.atan(v.h/2/DISTANCE)*180/Math.PI,v.w/v.h,10,200);cam.position.set(v.cx,v.cy,DISTANCE);return {...m,pivot,cam,v};})();
 }
 /** Where each outlet is in the picture, as fractions of its width and height. */
 spots(kind){const d=this.device(kind);this.scene.updateMatrixWorld(true);d.cam.updateMatrixWorld();return d.at.map(a=>{const p=d.g.localToWorld(new T.Vector3(...a)).project(d.cam);return [(p.x+1)/2,(1-p.y)/2];});}
 renderer(){
  clearTimeout(this.idle);
  if(!this.gl){const r=this.gl=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'low-power'});r.setPixelRatio(1);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
   const p=new T.PMREMGenerator(r);this.env=p.fromScene(new RoomEnvironment(),.03);p.dispose();this.scene.environment=this.env.texture;}
  return this.gl;
 }
 release(){this.env?.dispose();this.sun.shadow.map?.dispose();this.sun.shadow.map=null;this.gl?.dispose();this.gl?.forceContextLoss();this.gl=this.env=undefined;}
 /** Draws one picture into `canvas`, `width` pixels wide. Throws if the browser can't draw it. */
 draw(canvas,look,width){
  const r=this.renderer(),d=this.device(look.kind),height=Math.round(width*d.v.h/d.v.w);r.setSize(width,height,false);
  for(const o of Object.values(this.built))o.pivot.visible=o===d;const k=look.light?1.12:.5;this.sun.intensity=2.3*k;this.scene.environmentIntensity=.62*k;
  d.set(look.outlets,look.light);r.render(this.scene,d.cam);if(r.getContext().isContextLost()){this.release();throw new Error('WebGL context lost');}
  if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}const out=canvas.getContext('2d');out.clearRect(0,0,width,height);out.drawImage(r.domElement,0,0);
  this.idle=setTimeout(()=>this.release(),8000);
 }
}
