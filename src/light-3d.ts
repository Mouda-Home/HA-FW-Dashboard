/**
 * A table lamp and a Christmas tree in 3D, drawn in code, so there is no model file to load.
 * Part of vehicle-3d.js, which holds everything that needs three.js and loads only when a card asks for it.
 */
// @ts-nocheck -- geometry code; its small public surface is typed in light-model.ts.
import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const ASPECT=.8;
const WARM='#ffb45c',MULTI=['#ff3b30','#ffb020','#34c759','#2f8bff','#ff5fc4'];

/** The same tree every time. */
function random(seed){return ()=>(seed=seed*16807%2147483647)/2147483647;}
const paint=(w,h,fn,srgb=true)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;};
const spot=(c,x,y,rx,ry,color,a)=>{c.save();c.translate(x,y);c.scale(rx,ry);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(${color},${a})`);g.addColorStop(.4,`rgba(${color},${a*.42})`);g.addColorStop(.7,`rgba(${color},${a*.12})`);g.addColorStop(1,`rgba(${color},0)`);c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();};
const M=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.5,metalness:0,...o});
const mesh=(p,g,m,x=0,y=0,z=0)=>{const b=new T.Mesh(g,m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b;};
const floor=(p,size,fn)=>{const m=new T.Mesh(new T.PlaneGeometry(size,size),new T.MeshBasicMaterial({map:paint(256,256,fn),transparent:true,depthWrite:false,toneMapped:false}));m.rotation.x=-Math.PI/2;m.position.y=.002;p.add(m);return m;};

/** A table lamp: a thick brushed brass disc, a brass tube bent into an arch on it, and a straight white linen shade. Three times its real size, so it fills the same view as the tree. */
function lamp(){
 const g=new T.Group();
 const rough=paint(256,256,c=>{const q=random(9);c.fillStyle='#888';c.fillRect(0,0,256,256);for(let i=0;i<256;i++){c.fillStyle=`rgba(${q()<.5?'0,0,0':'255,255,255'},${q()*.1})`;c.fillRect(0,i,256,1);}},false);rough.wrapS=rough.wrapT=T.RepeatWrapping;
 const brass=M('#d3b06c',{metalness:1,roughness:.75,roughnessMap:rough}),tube=M('#d3b06c',{metalness:1,roughness:.36});
 mesh(g,new T.LatheGeometry([[0,0],[.218,0],[.225,.006],[.225,.082],[.219,.09],[.1,.09],[0,.09]].map(([x,y])=>new T.Vector2(x,y)),96),brass);
 // The arch: two uprights and a half circle between them.
 const R=.163,legs=.625;class Arch extends T.Curve{getPoint(u,p=new T.Vector3()){const arc=Math.PI*R,all=legs-.08+(legs-.08)+arc,s=u*all,l=legs-.08;if(s<l)return p.set(-R,.08+s,0);if(s<l+arc){const a=Math.PI-(s-l)/R;return p.set(Math.cos(a)*R,legs+Math.sin(a)*R,0);}return p.set(R,legs-(s-l-arc),0);}}
 mesh(g,new T.TubeGeometry(new Arch(),120,.0205,20),tube);
 mesh(g,new T.CylinderGeometry(.0205,.0205,.2,24),tube,0,legs+R+.1,0);
 const top=.405,low=.42,h=.6,mid=1.215;
 const weave=paint(512,256,c=>{c.fillStyle='#fff';c.fillRect(0,0,512,256);const r=random(5);for(let i=0;i<512;i+=2){c.fillStyle=`rgba(70,72,80,${r()*.08})`;c.fillRect(i,0,1,256);}for(let i=0;i<256;i+=2){c.fillStyle=`rgba(70,72,80,${r()*.08})`;c.fillRect(0,i,512,1);}});weave.wrapS=T.RepeatWrapping;weave.repeat.set(4,2);
 // The bulb behind the linen: brightest a little below the middle, fading to the rims.
 const behind=paint(8,256,c=>{const f=c.createLinearGradient(0,0,0,256);f.addColorStop(0,'#c98a4a');f.addColorStop(.3,'#ffcf90');f.addColorStop(.58,'#ffeccb');f.addColorStop(.85,'#ffd498');f.addColorStop(1,'#e0a25c');c.fillStyle=f;c.fillRect(0,0,8,256);});
 const linen=M('#f3f2ef',{map:weave,roughness:.95,emissive:'#fff',emissiveMap:behind,side:T.DoubleSide});
 mesh(g,new T.CylinderGeometry(top,low,h,96,1,true),linen,0,mid,0).receiveShadow=false;
 const hem=M('#f0eee9',{roughness:.95,emissive:'#d8964f'});for(const [r,y] of [[top,mid+h/2],[low,mid-h/2]])mesh(g,new T.TorusGeometry(r,.005,8,96),hem,0,y,0).rotation.x=Math.PI/2;
 const halo=new T.Sprite(new T.SpriteMaterial({map:paint(256,256,c=>spot(c,128,128,128,128,'255,176,92',.85)),transparent:true,depthWrite:false,toneMapped:false}));halo.position.set(0,mid,-.6);halo.scale.setScalar(1.55);g.add(halo);
 const shadow=floor(g,.95,c=>spot(c,128,128,118,118,'0,0,0',.95)),pool=floor(g,1.5,c=>spot(c,128,128,126,126,'255,172,86',.8));pool.position.y=.003;
 const bulb=new T.PointLight('#ffbe78',0,2.4,1.4);bulb.position.set(.1,.86,.55);g.add(bulb);g.rotation.y=-.32;
 return {group:g,set(st){shadow.material.opacity=st.light?.4:.85;},pose(rise,time,st){const v=rise*(.35+.65*st.level);linen.color.set('#f3f2ef').multiplyScalar(1-.8*v);linen.emissiveIntensity=v*(st.light?1.7:1.25);hem.color.set('#f0eee9').multiplyScalar(1-.8*v);hem.emissiveIntensity=v*.6;halo.visible=pool.visible=v>0;halo.material.opacity=v*(st.light?.75:.8);pool.material.opacity=v*(st.light?.7:.6);bulb.intensity=v*2.6;}};
}

/** Metres; y: up, z: towards the viewer. */
const TRUNK=.16,TIP=1.86;
/** How far the branches reach at `t`, 0 at the lowest and 1 at the tip. */
const reach=t=>.6*(1-t)**.92+.02;

function tree(){
 const g=new T.Group(),r=random(11),up=new T.Vector3(0,1,0);
 // One twig: a stem with needles on both sides, cut out of two crossed cards.
 const needles=paint(256,128,c=>{const q=random(3);c.lineCap='round';c.strokeStyle='#5a4027';c.lineWidth=5;c.beginPath();c.moveTo(0,64);c.lineTo(224,64);c.stroke();
  for(let i=0;i<150;i++){const x=q()*226,s=q()<.5?-1:1,len=(34+q()*26)*(1-x/420),a=.5+q()*.5;const l=30+q()*26;c.strokeStyle=`hsl(${112+q()*30} ${30+q()*14}% ${l*.72}%)`;c.lineWidth=4.5+q()*2;c.beginPath();c.moveTo(x,64);c.lineTo(Math.min(254,x+Math.cos(a)*len),64+s*Math.sin(a)*len);c.stroke();}});
 const card=new T.BufferGeometry();{const L=.25,W=.066,p=[],n=[],u=[],id=[];for(const [y,z] of [[1,0],[0,1]]){const o=p.length/3;for(const [x,q] of [[0,-1],[L,-1],[L,1],[0,1]]){p.push(x,y*q*W,z*q*W);n.push(.86,.5,0);u.push(x/L,(q+1)/2);}id.push(o,o+1,o+2,o,o+2,o+3);}card.setAttribute('position',new T.Float32BufferAttribute(p,3));card.setAttribute('normal',new T.Float32BufferAttribute(n,3));card.setAttribute('uv',new T.Float32BufferAttribute(u,2));card.setIndex(id);}
 // The string of lights winds up the outside.
 const bulbs=[];for(let i=0;i<150;i++){const t=1-Math.sqrt(1-(i+.5)/150*.985),a=t*Math.PI*2*8.5+r()*.25,R=reach(t)*(.93+r()*.06);bulbs.push(new T.Vector3(Math.cos(a)*R,TRUNK+.1+t*(TIP-TRUNK-.16)-R*.13,Math.sin(a)*R));}
 const at=[],glow=[],shade=[],m=new T.Matrix4(),dir=new T.Vector3(),q=new T.Quaternion(),e=new T.Vector3(),k=new T.Vector3();
 const RINGS=30;for(let i=0;i<RINGS;i++){const t=i/(RINGS-1),R=reach(t),y=TRUNK+.12+t*(TIP-TRUNK-.16);
  for(const depth of [1,.66,.36]){if(depth<1&&R*depth<.05)continue;const n=Math.max(4,Math.round(Math.PI*2*R*depth/.062));
   for(let j=0;j<n;j++){const a=(j+r()*.7)/n*Math.PI*2+i*1.7,tip=R*depth*(.9+r()*.2),lift=-.32+t*1.15+(r()-.5)*.35;dir.set(Math.cos(a)*Math.cos(lift),Math.sin(lift),Math.sin(a)*Math.cos(lift)).normalize();
    const size=(.62+.38*(1-t))*(.85+r()*.3);e.set(Math.cos(a)*tip,y-tip*.13+(r()-.5)*.03,Math.sin(a)*tip);
    // Card's length along the branch, its face to the sky.
    const side=new T.Vector3().crossVectors(dir,up).normalize(),top=new T.Vector3().crossVectors(side,dir);m.makeBasis(dir,top,side);q.setFromRotationMatrix(m);const start=e.clone().addScaledVector(dir,-.25*size);m.compose(start,q,k.setScalar(size));at.push(m.clone());
    let near=0;const c=e.clone().addScaledVector(dir,-.06*size);for(const b of bulbs){const d=c.distanceToSquared(b);near+=.0016/(d+.0022);}glow.push(Math.min(1.25,near));shade.push(.34+.66*depth*(.8+r()*.2));}}}
 const green=new T.MeshStandardMaterial({map:needles,alphaTest:.45,side:T.DoubleSide,roughness:.85});const lit={value:0},tint={value:new T.Color(WARM)};
 // Needles near a bulb take its light. It is worked out once here instead of with 150 lamps.
 green.onBeforeCompile=s=>{s.uniforms.lit=lit;s.uniforms.tint=tint;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float near;varying float vNear;').replace('#include <begin_vertex>','#include <begin_vertex>\nvNear=near;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float lit;uniform vec3 tint;varying float vNear;').replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;').replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=(diffuseColor.rgb*.8+.05)*tint*vNear*lit;');};
 card.setAttribute('near',new T.InstancedBufferAttribute(new Float32Array(glow),1));
 const twigs=new T.InstancedMesh(card,green,at.length);at.forEach((x,i)=>{twigs.setMatrixAt(i,x);twigs.setColorAt(i,new T.Color().setScalar(shade[i]));});twigs.castShadow=twigs.receiveShadow=true;twigs.frustumCulled=false;g.add(twigs);
 mesh(g,new T.CylinderGeometry(.04,.045,.4,14),M('#4d3524',{roughness:.95}),0,.2,0);mesh(g,new T.CylinderGeometry(.008,.04,TIP-.45,14),M('#2c5233',{roughness:1}),0,.4+(TIP-.45)/2,0);
 mesh(g,new T.CylinderGeometry(.13,.1,.15,32),M('#8b6a48',{roughness:.85}),0,.075,0);
 // Baubles, hung just outside the needles and clear of one another.
 const ball=new T.SphereGeometry(1,24,18),finish=[M('#b3202a',{metalness:.55,roughness:.2,clearcoat:1}),M('#d9a441',{metalness:.9,roughness:.24}),M('#e9e4da',{metalness:.35,roughness:.3,clearcoat:1})],hung=[];
 for(let i=0;hung.length<44&&i<900;i++){const t=1-Math.sqrt(1-r()*.86),a=r()*Math.PI*2,R=reach(t)*1.02,p=new T.Vector3(Math.cos(a)*R,TRUNK+.07+t*(TIP-TRUNK-.2)-R*.13,Math.sin(a)*R);if(hung.some(h=>h.distanceTo(p)<.15))continue;hung.push(p);const b=mesh(g,ball,finish[hung.length%3],p.x,p.y,p.z);b.scale.setScalar(.03*(1.1-.35*t));}
 // The star.
 const star=new T.Shape();for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,q=i%2?.034:.082;star[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q);}star.closePath();
 const gold=M('#e3b04b',{metalness:.75,roughness:.28,emissive:'#ffb648'});mesh(g,new T.ExtrudeGeometry(star,{depth:.008,bevelEnabled:true,bevelThickness:.014,bevelSize:.012,bevelOffset:-.012,bevelSegments:2}),gold,0,TIP+.045,0);
 // Presents.
 const box=(w,h,d,x,z,turn,paper,ribbon)=>{const p=new T.Group();p.position.set(x,0,z);p.rotation.y=turn;g.add(p);mesh(p,new RoundedBoxGeometry(w,h,d,3,.006),M(paper,{roughness:.55}),0,h/2,0);const s=M(ribbon,{roughness:.35,metalness:.2});mesh(p,new T.BoxGeometry(w*.16,h+.004,d+.004),s,0,h/2,0);mesh(p,new T.BoxGeometry(w+.004,h+.004,d*.16),s,0,h/2,0);for(const k of [1,-1]){const l=mesh(p,new T.TorusGeometry(.024,.007,8,20),s,k*.022,h+.016,0);l.scale.set(1.25,.7,1);l.rotation.z=k*.35;}};
 box(.2,.15,.2,.33,.3,.35,'#a8242c','#e6c27a');box(.17,.1,.15,-.32,.36,-.5,'#e8e0d0','#a8242c');box(.13,.19,.13,.12,.46,-.15,'#23533f','#e6c27a');
 // The bulbs: a bright point and a soft halo each, twinkling on their own time.
 const pts=new T.BufferGeometry(),star3=new T.Vector3(0,TIP+.045,.04);pts.setAttribute('position',new T.Float32BufferAttribute([...bulbs.map(b=>b.clone().multiply(new T.Vector3(1.03,1,1.03))),star3].flatMap(b=>[b.x,b.y,b.z]),3));pts.setAttribute('seed',new T.Float32BufferAttribute([...bulbs.map(()=>r()),-1],1));
 const color=new T.BufferAttribute(new Float32Array((bulbs.length+1)*3),3);pts.setAttribute('color',color);
 const light=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{level:{value:1},time:{value:0},px:{value:1},white:{value:.75}},vertexShader:'attribute float seed;attribute vec3 color;uniform float time,px;varying vec3 c;varying float k,s;void main(){c=color;s=seed;k=seed<0.?.8:.62+.38*sin(time*(.9+seed*1.3)+seed*40.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=px*(seed<0.?.26:.062);}',
  fragmentShader:'uniform float level,white;varying vec3 c;varying float k,s;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float core=s<0.?0.:smoothstep(.3,.12,d),halo=pow(1.-d,2.6)*.6;gl_FragColor=vec4(mix(c,vec3(1.,.97,.9),core*white),(core+halo)*k*level);\n#include <colorspace_fragment>\n}'});
 const points=new T.Points(pts,light);points.frustumCulled=false;g.add(points);
 // The unlit bulbs are still there.
 const glass=new T.InstancedMesh(new T.SphereGeometry(.0065,8,6),M('#efe6d2',{roughness:.2}),bulbs.length);bulbs.forEach((b,i)=>glass.setMatrixAt(i,m.makeTranslation(b.x*1.04,b.y,b.z*1.04)));g.add(glass);
 const halo=new T.Sprite(new T.SpriteMaterial({map:paint(256,256,c=>spot(c,128,128,128,128,'255,255,255',.6)),transparent:true,depthWrite:false,toneMapped:false}));halo.position.set(0,.95,-.75);halo.scale.set(1.75,2.3,1);g.add(halo);
 const shadow=floor(g,1.7,c=>spot(c,128,128,118,118,'0,0,0',.95)),pool=floor(g,2,c=>spot(c,128,128,126,126,'255,170,84',.7));pool.position.y=.003;
 const front=new T.PointLight(WARM,0,2.6,1.5);front.position.set(0,.55,.95);g.add(front);
 return {group:g,resize(h){light.uniforms.px.value=h;},set(st){const one=new T.Color();bulbs.forEach((_,i)=>{one.set(st.multi?MULTI[i%MULTI.length]:WARM);color.setXYZ(i,one.r,one.g,one.b);});one.set(WARM);color.setXYZ(bulbs.length,one.r,one.g,one.b);color.needsUpdate=true;light.uniforms.white.value=st.multi?.3:.75;tint.value.set(st.multi?'#ffa27a':WARM);halo.material.color.set(st.multi?'#ff9a6a':'#ffae5c');shadow.material.opacity=st.light?.45:.9;},
 pose(rise,time,st){const v=rise*(.4+.6*st.level);lit.value=v*.72;light.uniforms.level.value=v;light.uniforms.time.value=time;points.visible=halo.visible=pool.visible=v>0;halo.material.opacity=v*(st.light?.45:.42);pool.material.opacity=v*.6;gold.emissiveIntensity=v*.9;front.intensity=v*.8;}};
}

function build(){
 const s=new T.Scene(),models={lamp:lamp(),tree:tree()};
 for(const m of Object.values(models))s.add(m.group);
 const sun=new T.DirectionalLight('#fff1df',2);sun.position.set(-1.6,2.6,2.2);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-1.1,right:1.1,top:1.3,bottom:-1.3});sun.shadow.bias=-.001;sun.shadow.normalBias=.01;sun.target.position.set(0,.9,0);s.add(sun,sun.target);
 const cam=new T.PerspectiveCamera(20,ASPECT,1,12);
 const views={lamp:{y:.775,d:5,up:4.5},tree:{y:.955,d:6.3,up:7}};
 return {scene:s,cam,models,sun,set(st){
  for(const [k,m] of Object.entries(models))m.group.visible=k===st.kind;const {y,d,up}=views[st.kind],e=up*Math.PI/180;cam.position.set(0,y+Math.sin(e)*d,Math.cos(e)*d);cam.lookAt(0,y,0);
  /* Lit, the room steps back so its own light shows; more so on a dark card. */const dim=st.on?(st.light?.8:.5):(st.light?1:.72);sun.intensity=2*dim;s.environmentIntensity=.6*dim;models[st.kind].set(st);}};
}

export class Light3D {
 constructor(){Object.assign(this,build());this.key='';}
 renderer(){
  clearTimeout(this.idle);
  if(!this.gl){const r=this.gl=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'low-power'});r.setPixelRatio(1);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.1;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;/* Only the lights change, so the shadows are worked out once per change. */r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=true;
   const p=new T.PMREMGenerator(r);this.env=p.fromScene(new RoomEnvironment(),.02);p.dispose();this.scene.environment=this.env.texture;}
  return this.gl;
 }
 release(){this.env?.dispose();this.sun.shadow.map?.dispose();this.sun.shadow.map=null;this.gl?.dispose();this.gl?.forceContextLoss();this.gl=this.env=undefined;}
 /** Draws one picture into `canvas`, `width` pixels wide, with the light `rise` of the way on (0 to 1). Throws if the browser can't draw it. */
 draw(canvas,state,width,rise,time){
  const r=this.renderer(),height=Math.round(width/ASPECT);const size=r.getSize(new T.Vector2());if(size.x!==width){r.setSize(width,height,false);this.models.tree.resize(height);}
  const key=JSON.stringify(state);if(key!==this.key){this.set(state);this.key=key;r.shadowMap.needsUpdate=true;}
  this.models[state.kind].pose(rise,time,state);r.render(this.scene,this.cam);if(r.getContext().isContextLost()){this.release();throw new Error('WebGL context lost');}
  if(canvas.width!==width){canvas.width=width;canvas.height=height;}const out=canvas.getContext('2d');out.clearRect(0,0,width,height);out.drawImage(r.domElement,0,0);
  this.idle=setTimeout(()=>this.release(),8000);
 }
}
