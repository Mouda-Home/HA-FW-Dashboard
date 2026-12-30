/**
 * The Dyson tower purifier in 3D, drawn in code from its published measurements (metres), so there is no model file to load.
 * Part of vehicle-3d.js, which holds everything that needs three.js and loads only when a card asks for it.
 */
// @ts-nocheck -- geometry code; its small public surface is typed in purifier-model.ts.
import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

const V=(x,y,z)=>new T.Vector3(x,y,z);
const WIDTH=4,HEIGHT=5;
/** Which way the purifier faces at rest: towards the readings on the card's left. */
const FACE=-34*Math.PI/180;
const std=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.38,metalness:.05,clearcoat:.5,clearcoatRoughness:.25,...o});

function build(){
 const s=new T.Scene();
 const add=(p,g,m,y=0)=>{const x=new T.Mesh(g,m);x.position.y=y;x.castShadow=x.receiveShadow=true;p.add(x);return x;};
 const root=new T.Group();s.add(root);
 const head=new T.Group();root.add(head);
 const metal=(c,o={})=>new T.MeshPhysicalMaterial({color:c,metalness:.82,roughness:.34,...o});
 const lathe=(p,pts,m)=>add(p,new T.LatheGeometry(pts.map(a=>new T.Vector2(...a)),128),m);
 const silver=metal('#c3c7cb'),dark=std('#17191b',{clearcoat:0,roughness:.7});
 // Foot, then everything above it turns together.
 lathe(root,[[0,.001],[.104,.001],[.108,.005]],dark);lathe(root,[[.108,.005],[.109,.008],[.109,.056],[.108,.058]],silver);lathe(root,[[.1065,.056],[.1065,.063]],dark);
 // Steel filter shroud: plain bands above and below the holes.
 const steel='#9b9fa2';const drumMat=metal('#fff',{roughness:.3});
 const tc=document.createElement('canvas');tc.width=96;tc.height=176;{const x=tc.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,96,176);x.fillStyle='#0b0c0d';for(const [a,b] of [[24,44],[72,132]]){x.beginPath();x.ellipse(a,b,17,31,0,0,7);x.fill();}}
 const tex=new T.CanvasTexture(tc);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(44,13);tex.anisotropy=16;tex.colorSpace=T.SRGBColorSpace;drumMat.map=tex;
 const band=metal(steel);
 lathe(head,[[.1075,.061],[.1082,.063],[.1082,.074]],band);add(head,new T.CylinderGeometry(.1082,.1082,.196,128,1,true),drumMat,.172);lathe(head,[[.1082,.27],[.1082,.279],[.1075,.281]],band);
 lathe(head,[[.1068,.279],[.1068,.285]],dark);
 // Where the two filter halves meet, with their catch.
 for(const q of [1,-1]){const m=add(head,new T.BoxGeometry(.0025,.218,.026),metal('#777b7e'));m.position.set(q*.1078,.171,0);const l=add(head,new T.BoxGeometry(.003,.218,.0022),dark);l.position.set(q*.1084,.171,0);const c=add(head,new T.CapsuleGeometry(.005,.014,6,16),std('#2c2f32'));c.position.set(q*.108,.182,0);}
 // Collar: round at the shroud, narrowing to cradle the loop.
 {const P=[[.283,.1082,.1082],[.292,.1078,.1075],[.302,.107,.1058],[.314,.1055,.1025],[.327,.1035,.0965],[.34,.1012,.0885],[.352,.0988,.079],[.365,.0962,.069],[.378,.0932,.06]];
  const at=y=>{let i=0;while(i<P.length-2&&P[i+1][0]<y)i++;const f=(y-P[i][0])/(P[i+1][0]-P[i][0]);return [1,2].map(k=>P[i][k]+(P[i+1][k]-P[i][k])*f);};
  const n=192,R=18,p=[],id=[];for(let r=0;r<=R+1;r++)for(let k=0;k<=n;k++){const t=k/n*Math.PI*2,c=Math.cos(t);let top=.378;for(let q=0;q<12;q++){const x=Math.abs(at(top)[0]*c);top=(top+Math.min(.378,x<.102?.429-Math.sqrt(.102*.102-x*x):.378))/2;}
   const y=.283+(top-.283)*Math.min(1,r/R),[a,b]=at(y);let z=b*Math.sin(t);if(r>R)z=Math.sign(z)*Math.min(Math.abs(z),.03);p.push(a*c,r>R?y+.001:y,z);}
  for(let r=0;r<=R;r++)for(let k=0;k<n;k++){const a=r*(n+1)+k,b=a+n+1;id.push(a,b,a+1,a+1,b,b+1);}
  const mk=(ix,m)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();add(head,g,m);};mk(id.slice(0,R*n*6),metal('#b9bdc1',{side:T.DoubleSide}));mk(id.slice(R*n*6),metal('#8f9498',{side:T.DoubleSide}));}
 // The loop: one cross-section (distance from the middle line, depth) swept round a racetrack.
 const Y0=.429,Y1=.948;
 const sweep=(pts,mat)=>{const c=48,path=[];for(let k=0;k<=c;k++){const t=Math.PI*k/c;path.push([Math.cos(t),Math.sin(t),Y1]);}for(let k=0;k<=c;k++){const t=Math.PI+Math.PI*k/c;path.push([Math.cos(t),Math.sin(t),Y0]);}path.push(path[0]);const m=path.length,p=[],id=[];pts.forEach(([r,z])=>path.forEach(([x,y,o])=>p.push(x*r,o+y*r,z)));for(let a=0;a<pts.length-1;a++)for(let k=0;k<m-1;k++){const i=a*m+k,j=i+m;id.push(i,i+1,j,i+1,j+1,j);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(id);g.computeVertexNormals();mat.side=T.DoubleSide;return add(head,g,mat);};
 const white=()=>std('#fbfcff',{roughness:.3,metalness:.12});
 sweep([[.0985,-.0598],[.1008,-.058],[.102,-.055],[.102,-.0205]],white());sweep([[.102,-.0205],[.1003,-.0205],[.1003,-.0175],[.102,-.0175]],std('#565b60',{clearcoat:0}));sweep([[.102,-.0175],[.102,.056],[.1012,.0588],[.0998,.06],[.0984,.0588]],white());
 sweep([[.0984,.0588],[.0978,.05],[.0962,.05],[.0956,.0585]],dark);
 sweep([[.0956,.0585],[.0948,.0592],[.0938,.059]],white());sweep([[.0938,.059],[.0735,.043]],std('#f1f4f8',{roughness:.26,metalness:.3}));sweep([[.0735,.043],[.0655,.03]],std('#d9dee4',{roughness:.26,metalness:.45}));
 sweep([[.0655,.03],[.0655,-.046]],std('#eef1f5',{roughness:.28,metalness:.3}));sweep([[.0655,-.046],[.068,-.053],[.076,-.0585],[.0985,-.0598]],white());
 // Display.
 const lc=document.createElement('canvas');lc.width=lc.height=256;const lt=new T.CanvasTexture(lc);lt.colorSpace=T.SRGBColorSpace;lt.anisotropy=16;
 const lcd=new T.Mesh(new T.CircleGeometry(.0215,48),new T.MeshBasicMaterial({map:lt,toneMapped:false}));lcd.position.set(0,.3035,.1068);lcd.rotation.x=-.2;head.add(lcd);
 const bez=new T.Mesh(new T.TorusGeometry(.0217,.0011,12,64),std('#777c81',{metalness:.8}));bez.position.copy(lcd.position);bez.rotation.copy(lcd.rotation);head.add(bez);
 const screen=(st)=>{const c=lc.getContext('2d');c.fillStyle='#050607';c.fillRect(0,0,256,256);if(st.on){c.globalAlpha=st.night?.45:1;c.strokeStyle=st.color||'#8a9096';c.lineWidth=16;c.lineCap='round';c.beginPath();c.arc(128,128,104,Math.PI*.75,Math.PI*(.75+1.5*Math.min(1,Math.max(.06,(st.aqi??0)/200))));c.stroke();c.globalAlpha*=.25;c.beginPath();c.arc(128,128,104,Math.PI*.75,Math.PI*2.25);c.stroke();c.globalAlpha=st.night?.5:1;c.fillStyle='#fff';c.font='700 104px Inter,Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(st.aqi??'',128,134);c.globalAlpha=1;}lt.needsUpdate=true;};
 // Floor: contact shadow, a glow in the air-quality color, and the arc it sweeps.
 const flat=(size,fn)=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.scale(.5,.5);fn(x);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=16;const m=new T.Mesh(new T.PlaneGeometry(size,size),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));m.rotation.x=-Math.PI/2;s.add(m);return m;};
 const sh=flat(.7,c=>{const g=c.createRadialGradient(512,512,120,512,512,420);g.addColorStop(0,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,1024,1024);});sh.position.y=.001;
 let halo,arc;const clear=m=>{if(m){s.remove(m);m.geometry.dispose();m.material.map.dispose();m.material.dispose();}};
 const floor=st=>{sh.material.opacity=st.light?.4:1;clear(halo);clear(arc);halo=arc=undefined;if(!st.on)return;
  if(st.color){halo=flat(.7,c=>{c.globalAlpha=st.night?.45:1;const g=c.createRadialGradient(512,512,150,512,512,330);g.addColorStop(0,st.color);g.addColorStop(.15,st.color+'aa');g.addColorStop(.45,st.color+'33');g.addColorStop(1,st.color+'00');c.fillStyle=g;c.fillRect(0,0,1024,1024);});halo.position.y=.003;}
  if(st.sweep){arc=flat(.8,c=>{const h=st.sweep/2*Math.PI/180,m=Math.PI/2,R=400;c.globalAlpha=.75;c.lineCap='round';c.strokeStyle=st.light?'#33261f':'#fff';c.lineWidth=11;c.beginPath();c.arc(512,512,R,m-h,m+h);c.stroke();for(const q of [1,-1]){const a=m+q*h,X=512+R*Math.cos(a),Y=512+R*Math.sin(a),t=a+q*Math.PI/2;c.beginPath();c.moveTo(X-Math.cos(t-.7)*46,Y-Math.sin(t-.7)*46);c.lineTo(X,Y);c.lineTo(X-Math.cos(t+.7)*46,Y-Math.sin(t+.7)*46);c.stroke();}});arc.position.y=.004;arc.rotation.z=FACE;}};
 // Air: ribbons leaving the loop, longer and denser with fan speed.
 const N=22,air=[];const air0=new T.Group();head.add(air0);
 for(let i=0;i<N;i++){const y=.42+.55*((i*.618)%1),q=i%2?1:-1,ph=(i*.381)%1;const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{c:{value:new T.Color()},a:{value:0},t:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform vec3 c;uniform float a,t;void main(){float s=fract(u.x-t);float w=smoothstep(0.,.55,s)*smoothstep(1.,.8,s);float e=smoothstep(0.,.12,u.x)*pow(1.-u.x,1.1);gl_FragColor=vec4(c,a*w*e*(1.-abs(u.y*2.-1.)));}'});
  const me=new T.Mesh(new T.BufferGeometry(),m);air0.add(me);air.push({me,m,y,q,ph});}
 const shapeAir=st=>{const L=.16+.34*st.pct/100;air.forEach((r,i)=>{r.me.visible=st.on&&i<5+N*st.pct/100;const pts=[];for(let k=0;k<=24;k++){const f=k/24;pts.push(V(r.q*(.083+.02*f*f)+.004*Math.sin(f*7+i),r.y+.012*Math.sin(f*5+i*2),(st.back?-1:1)*(.055+L*f)));}const c=new T.CatmullRomCurve3(pts),n=48,p=[],uv=[],id=[];for(let k=0;k<=n;k++){const o=c.getPoint(k/n),h=.0065+.004*k/n;p.push(o.x,o.y-h,o.z,o.x,o.y+h,o.z);uv.push(k/n,0,k/n,1);if(k<n){const b=k*2;id.push(b,b+1,b+2,b+1,b+3,b+2);}}r.me.geometry.dispose();const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(id);r.me.geometry=g;r.m.uniforms.a.value=st.night?.8:1.35;r.m.uniforms.c.value.set(st.light?'#6fb3f2':'#c9e6ff');});};
 const sun=new T.DirectionalLight('#fff4e6',2.2);sun.position.set(-1.2,2.4,1.6);sun.target.position.set(0,.5,0);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-.7,right:.7,top:.8,bottom:-.8});sun.shadow.bias=-.0003;sun.shadow.normalBias=.004;s.add(sun,sun.target);
 const cam=new T.PerspectiveCamera(20,WIDTH/HEIGHT,.1,20),t=V(-.075,.5,0),e=17*Math.PI/180,d=3.42;cam.position.set(t.x,t.y+Math.sin(e)*d,Math.cos(e)*d);cam.lookAt(t);
 return {scene:s,sun,cam,
  set(st){drumMat.color.set(st.low?'#ff8458':steel);screen(st);floor(st);shapeAir(st);},
  pose(angle,time){head.rotation.y=FACE+angle*Math.PI/180;air.forEach(a=>a.m.uniforms.t.value=time+a.ph);}};
}

export class Purifier3D {
 constructor(){Object.assign(this,build());this.key='';}
 renderer(){
  clearTimeout(this.idle);
  if(!this.gl){const r=this.gl=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'low-power'});r.setPixelRatio(1);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
   const p=new T.PMREMGenerator(r);this.env=p.fromScene(new RoomEnvironment(),.02);p.dispose();this.scene.environment=this.env.texture;this.scene.environmentIntensity=.8;}
  return this.gl;
 }
 release(){this.env?.dispose();this.sun.shadow.map?.dispose();this.sun.shadow.map=null;this.gl?.dispose();this.gl?.forceContextLoss();this.gl=this.env=undefined;}
 /** Draws one picture into `canvas`, `width` pixels wide: `angle` is degrees from rest, `time` moves the air. Throws if the browser can't draw it. */
 draw(canvas,state,width,angle,time){
  const w=Math.round(width),h=Math.round(w*HEIGHT/WIDTH),r=this.renderer();const size=r.getSize(new T.Vector2());if(size.x!==w||size.y!==h)r.setSize(w,h,false);
  const key=JSON.stringify(state);if(key!==this.key){this.set(state);this.key=key;}
  this.pose(angle,time);r.render(this.scene,this.cam);if(r.getContext().isContextLost()){this.release();throw new Error('WebGL context lost');}
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}const out=canvas.getContext('2d');out.clearRect(0,0,w,h);out.drawImage(r.domElement,0,0);
  this.idle=setTimeout(()=>this.release(),8000);
 }
}
