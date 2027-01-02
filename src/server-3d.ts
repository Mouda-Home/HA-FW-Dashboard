/**
 * The home server in 3D: an open 14" ZenBook with its cables and USB-C hub, drawn in code from Asus's and Anker's published sizes, so there is no
 * model file to load. Its screen shows one light per app. Part of vehicle-3d.js, which holds everything that needs three.js and loads
 * only when a card asks for it.
 */
// @ts-nocheck -- geometry code; its small public surface is typed in server-model.ts.
import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {join} from './pc-3d';

export const ASPECT=1.4;
const COLORS={up:'#30d158',down:'#ff453a',pending:'#ff9f0a',maintenance:'#ff9f0a',unknown:'#59616b'};
const LEVEL={ok:'#30d158',backup:'#ff9f0a',down:'#ff453a',unsure:'#ff9f0a'};

/** Metres; x: across, y: up, z: towards the keyboard's front edge. */
function build(){
 const M=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.45,metalness:.3,...o});
 const s=new T.Scene(),root=new T.Group();s.add(root);
 const W=.319,D=.21,H=.0135;
 const add=(g,m,x,y,z,p)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o;};
 const box=(w,h,d,x,y,z,m,r=0,p=root)=>add(r?new RoundedBoxGeometry(w,h,d,4,r):new T.BoxGeometry(w,h,d),m,x,y,z,p);
 const pine=M('#4a5055',{metalness:.6,roughness:.55}),edge=M('#7b8389',{metalness:.9,roughness:.28}),black=M('#0d0f11',{roughness:.6}),key=M('#1a1d20',{roughness:.62,metalness:.1}),port=M('#050607',{roughness:.9,metalness:0}),rubber=M('#15171a',{roughness:.75,metalness:0}),steel=M('#9aa1a8',{metalness:.95,roughness:.3}),hubM=M('#5b6478',{metalness:.7,roughness:.38});
 // The opened lid lifts the back of the base a little.
 const base=new T.Group();base.rotation.x=.045;base.position.set(0,.003,D/2);root.add(base);
 const top=H;const at=z=>z-D/2;/* z from the hinge */
 box(W,H,D,0,H/2,-D/2,pine,.0045,base);box(W*.9,.0012,.0012,0,top-.0004,-.0008,edge,0,base);
 // keyboard: a lit sheet with the keys standing on it
 const kw=.302,kz=.03,kd=.102;const back=new T.MeshBasicMaterial({color:'#fff',toneMapped:false});const sheet=new T.Mesh(new T.PlaneGeometry(kw,kd),back);sheet.rotation.x=-Math.PI/2;sheet.position.set(0,top+.0002,-D+kz+kd/2);base.add(sheet);
 {const rows=[[...Array(15).fill(1)],[...Array(13).fill(1),1.7,1],[1.45,...Array(12).fill(1),1.25,1],[1.7,...Array(11).fill(1),2,1],[2.2,...Array(10).fill(1),1.5,1,1],[1.2,1,1,1.2,5,1.2,1.1,1,1,1]];
  const g=.0024;let z=-D+kz;const u=(kd-.0125)/5;rows.forEach((row,i)=>{const h=i?u:.0125,sum=row.reduce((a,b)=>a+b);let x=-kw/2;for(const k of row){const w=k/sum*kw;box(w-g,.0016,h-g,x+w/2,top+.0009,z+h/2,key,.0006,base);x+=w;}z+=h;});}
 // touchpad, with a bright cut edge
 box(.1302,.0004,.0662,0,top,-.039,edge,0,base);box(.129,.0006,.065,0,top+.0001,-.039,M('#43494e',{metalness:.3,roughness:.8}),0,base);
 // left side, from the hinge: HDMI, then two USB-C
 const PZ=[-D+.03,-D+.052,-D+.068];box(.0012,.0052,.0145,-W/2-.0001,H*.5,PZ[0],port,0,base);for(const z of PZ.slice(1))box(.0012,.003,.009,-W/2-.0001,H*.5,z,port,0,base);
 {const led=box(.0008,.0016,.0016,-W/2-.0003,H*.5,PZ[2]+.011,new T.MeshBasicMaterial({color:'#fff',toneMapped:false}),0,base);base.userData.led=led;}
 // lid
 const lid=new T.Group();lid.position.set(0,top+.001,-D+.006);lid.rotation.x=-.3;base.add(lid);const LH=.2;
 box(W,LH,.0048,0,LH/2,-.0024,pine,.0022,lid);box(W-.003,LH-.003,.0008,0,LH/2,.0002,black,0,lid);
 const SW=.309,SH=SW*9/16,sy=LH-.0085-SH/2;
 const sc=document.createElement('canvas');sc.width=1024;sc.height=576;const st=new T.CanvasTexture(sc);st.colorSpace=T.SRGBColorSpace;st.anisotropy=8;
 const screen=new T.Mesh(new T.PlaneGeometry(SW,SH),new T.MeshBasicMaterial({map:st,toneMapped:false}));screen.position.set(0,sy,.0009);lid.add(screen);
 const sheen=document.createElement('canvas');sheen.width=512;sheen.height=288;{const c=sheen.getContext('2d'),g=c.createLinearGradient(60,0,400,288);g.addColorStop(0,'rgba(255,255,255,.22)');g.addColorStop(.5,'rgba(255,255,255,.05)');g.addColorStop(.505,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,512,288);}
 const gloss=new T.Mesh(new T.PlaneGeometry(SW,SH),new T.MeshBasicMaterial({map:new T.CanvasTexture(sheen),transparent:true,depthWrite:false,toneMapped:false}));gloss.position.set(0,sy,.0014);lid.add(gloss);
 const cam0=new T.Mesh(new T.CircleGeometry(.0014,20),M('#1b2530',{roughness:.2}));cam0.position.set(0,LH-.0045,.0008);lid.add(cam0);
 const hinge=new T.Mesh(new T.CylinderGeometry(.0042,.0042,W*.86,24),black);hinge.rotation.z=Math.PI/2;hinge.position.set(0,top,-D+.0045);base.add(hinge);
 // cables: HDMI and power leave behind the screen; the second USB-C goes to the hub
 const cable=(pts,r,m)=>{const c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));const o=new T.Mesh(new T.TubeGeometry(c,80,r,12),m);o.castShadow=o.receiveShadow=true;root.add(o);return c;};
 const weave=document.createElement('canvas');weave.width=weave.height=32;{const c=weave.getContext('2d');c.fillStyle='#17191c';c.fillRect(0,0,32,32);c.strokeStyle='#4a5058';c.lineWidth=4;for(const k of [-32,0,32]){c.beginPath();c.moveTo(k,0);c.lineTo(k+32,32);c.moveTo(k+32,0);c.lineTo(k,32);c.stroke();}}const wt=new T.CanvasTexture(weave);wt.colorSpace=T.SRGBColorSpace;wt.wrapS=wt.wrapT=T.RepeatWrapping;wt.repeat.set(26,4);const braid=M('#fff',{map:wt,roughness:.6});
 const X=-W/2,Y=.0155,z0=at(D+PZ[0]),z1=at(D+PZ[1]),z2=at(D+PZ[2]);
 box(.03,.0095,.019,X-.0155,Y,z0,rubber,.003);box(.023,.0065,.0115,X-.012,Y-.001,z1,rubber,.0025);box(.023,.0065,.0115,X-.012,Y-.002,z2,hubM,.0025);
 cable([[X-.028,Y,z0],[X-.046,Y-.002,z0-.004],[X-.06,.006,z0-.035],[X-.03,.004,z0-.085],[X+.06,.004,z0-.1]],.0032,rubber);
 cable([[X-.022,Y-.001,z1],[X-.046,Y-.004,z1],[X-.073,.006,z1-.03],[X-.05,.0035,z1-.09],[X+.07,.0035,z1-.125]],.002,rubber);
 const hx=X-.066,hz=.043;/* the hub's middle */
 cable([[X-.022,Y-.002,z2],[X-.045,Y-.004,z2+.002],[hx+.006,.012,z2+.004],[hx,.0095,hz-.066]],.0024,braid);
 // The hub: a slim metal stick, 132 mm long, with HDMI and two USB-C on this side and Ethernet in its black near end.
 const hub=new T.Group();hub.position.set(hx,0,hz);root.add(hub);const HL=.132;box(.0226,.0183,HL,0,.0095,0,hubM,.0045,hub);box(.0216,.0173,.003,0,.0095,HL/2,black,.0014,hub);box(.0216,.0173,.003,0,.0095,-HL/2,black,.0014,hub);
 for(const [z,h,l] of [[-.043,.0052,.0145],[-.008,.0031,.009],[.021,.0031,.009]])box(.0008,h,l,-.0113,.0098,z,port,0,hub);
 // Ethernet, out of the hub's near end
 const jack=M('#c9d0d6',{roughness:.25,metalness:.1});box(.0135,.0115,.0006,0,.0088,HL/2+.0016,port,0,hub);box(.0115,.008,.02,0,.0082,HL/2+.007,jack,.0012,hub);
 const netM=M('#d9dde0',{roughness:.6,metalness:0});const wire=cable([[hx,.0082,hz+.081],[hx-.005,.0055,hz+.093],[hx-.026,.003,hz+.094],[hx-.042,.003,hz+.062],[hx-.045,.003,hz-.03],[hx-.005,.003,hz-.14],[X+.05,.003,hz-.2]],.0026,netM);
 const lamps=[-1,1].map(q=>{const m=new T.MeshBasicMaterial({color:'#222',toneMapped:false});const o=new T.Mesh(new T.BoxGeometry(.003,.0022,.0012),m);o.position.set(q*.0048,.0158,HL/2+.0016);hub.add(o);return m;});
 const pulse=[0,1,2].map(()=>{const o=new T.Mesh(new T.SphereGeometry(.0036,14,10),new T.MeshBasicMaterial({color:'#7cf2a0',toneMapped:false,transparent:true}));root.add(o);return o;});
 // light and shade
 const wash=new T.PointLight('#fff',.1,.6,1.5);wash.position.set(0,.13,-.06);root.add(wash);
 const sun=new T.DirectionalLight('#fff4e6',2.1);sun.position.set(-.7,1.5,1.1);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-.35,right:.35,top:.35,bottom:-.3});sun.shadow.bias=-.0003;sun.shadow.normalBias=.0015;s.add(sun);
 const flat=(w,h,stops)=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),g=x.createRadialGradient(128,128,20,128,128,126);for(const [a,b] of stops)g.addColorStop(a,`rgba(255,255,255,${b})`);x.fillStyle=g;x.fillRect(0,0,256,256);const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,toneMapped:false}));m.rotation.x=-Math.PI/2;root.add(m);return m;};
 const shadow=flat(.56,.4,[[0,.8],[.5,.5],[1,0]]);shadow.material.color.set('#000');shadow.position.set(-.02,.0004,0);
 const pool=flat(.47,.36,[[0,.95],[.5,.5],[1,0]]);pool.position.set(-.015,.0008,.015);
 root.rotation.y=27*Math.PI/180;root.position.x=.036;
 const cam=new T.PerspectiveCamera(20,ASPECT,.1,8);const t=new T.Vector3(0,.076,0),e=21*Math.PI/180,d=1.1;cam.position.set(0,t.y+Math.sin(e)*d,Math.cos(e)*d);cam.lookAt(t);
 join(root,[base.userData.led,...pulse]);
 // Wi-Fi waves from beside the lid, for when the backup carries the server
 const waves=new T.Group();s.add(waves);root.updateMatrixWorld(true);waves.position.copy(lid.localToWorld(new T.Vector3(W/2+.001,LH*.6,0)));waves.quaternion.copy(cam.quaternion);
 const arcs=[.02,.036,.052].map(q=>{const o=new T.Mesh(new T.TorusGeometry(q,.003,10,40,1.5),new T.MeshBasicMaterial({color:LEVEL.backup,toneMapped:false,transparent:true}));o.rotation.z=-.75;waves.add(o);return o;});
 let state={on:false,apps:[],level:'unsure'};
 /* One beat, as on a heart monitor. 0 to 1 across it. */
 const beat=k=>k<.3?0:k<.36?-.12*(k-.3)/.06:k<.42?-.12+1.12*(k-.36)/.06:k<.49?1-1.4*(k-.42)/.07:k<.55?-.4+.4*(k-.49)/.06:k<.72?0:k<.84?.2*Math.sin((k-.72)/.12*Math.PI):0;
 const paint=time=>{
  const c=sc.getContext('2d');if(!state.on){c.fillStyle='#040506';c.fillRect(0,0,1024,576);st.needsUpdate=true;return;}
  const color=LEVEL[state.level];const bg=c.createLinearGradient(0,0,0,576);bg.addColorStop(0,'#101a24');bg.addColorStop(1,'#070b10');c.fillStyle=bg;c.fillRect(0,0,1024,576);
  // the trace, drawn by a moving point that fades what it left behind
  const len=1024/3,mid=190,head=((time*190)%1180);c.lineWidth=11;c.lineJoin=c.lineCap='round';c.strokeStyle=color;
  const flatline=state.level==='unsure'&&!state.apps.some(a=>a!=='unknown');
  const y=x=>mid-(flatline?0:beat((x%len)/len)*118);
  for(let x=0;x<1024;x+=8){let age=(head-x+1180)%1180;if(time<0)age=300;c.globalAlpha=Math.max(.14,1-age/900);if(age>1130)c.globalAlpha=0;c.beginPath();c.moveTo(x,y(x));c.lineTo(x+8,y(x+8));c.stroke();}
  c.globalAlpha=1;if(time>=0&&head<1024){c.fillStyle='#fff';c.beginPath();c.arc(head,y(head),13,0,7);c.fill();}
  // one light per app, in the card's order
  const n=Math.max(1,state.apps.length),rows=n>8?2:1,per=Math.ceil(n/rows),gap=22,w=Math.min(150,(1024-112-gap*(per-1))/per),h=rows>1?74:104,left=(1024-per*w-gap*(per-1))/2;
  state.apps.forEach((a,i)=>{const r=Math.floor(i/per),x=left+(i%per)*(w+gap),yy=(rows>1?352:376)+r*(h+gap);const bad=a==='down',soft=a==='pending';
   const breathe=time<0?1:bad||soft?.45+.55*Math.abs(Math.sin(time*2.4)):.72+.28*Math.max(0,Math.sin(time*1.6-i*.55));c.globalAlpha=breathe;c.fillStyle=COLORS[a]||COLORS.unknown;c.beginPath();c.roundRect(x,yy,w,h,20);c.fill();});
  c.globalAlpha=1;st.needsUpdate=true;
 };
 return {scene:s,sun,cam,
 set(v){
  state=v;const color=new T.Color(LEVEL[v.level]);back.color.set(v.on?'#8d99a6':'#0b0c0e');gloss.material.opacity=v.on?.25:1;
  wash.color.copy(color).lerp(new T.Color('#bcd4ff'),.45);wash.intensity=v.on?.05:0;pool.visible=v.on;pool.material.color.copy(color);pool.material.opacity=v.light?.3:.34;shadow.material.opacity=v.light?.5:1;s.environmentIntensity=v.on?.55:.45;
  base.userData.led.material.color.set(v.on?'#fff':'#222');
 },
 /** Below 0: a still picture. */
 pose(time){
  paint(time);waves.visible=!!(state.on&&state.wifi);arcs.forEach((o,i)=>o.material.opacity=time<0?1:.22+.78*Math.max(0,Math.cos(time*3.2-i*.95)));
  const net=state.on&&state.link;const c=net==='down'?'#ff453a':net==='up'?'#30d158':'#23272b';
  lamps[0].color.set(c);if(net==='down'&&time>=0&&Math.sin(time*5)<-.2)lamps[0].color.set('#4a1512');netM.color.set(net==='down'?'#b8443c':'#d9dde0');lamps[1].color.set(net==='up'&&(time<0||Math.sin(time*9)+Math.sin(time*5.3)>-.3)?'#ffb340':'#23272b');
  pulse.forEach((o,i)=>{const k=1-((Math.max(0,time)*.22+i/3)%1);o.visible=net==='up'&&time>=0;if(o.visible){wire.getPointAt(k,o.position);o.material.opacity=Math.min(1,k*8,(1-k)*8);}});
 }};
}

export class Server3D {
 constructor(){Object.assign(this,build());this.key='';}
 renderer(){
  clearTimeout(this.idle);
  if(!this.gl){const r=this.gl=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'low-power'});r.setPixelRatio(1);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;/* Nothing solid moves, so the shadows are worked out once per change. */r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=true;
   const p=new T.PMREMGenerator(r);this.env=p.fromScene(new RoomEnvironment(),.02);p.dispose();this.scene.environment=this.env.texture;}
  return this.gl;
 }
 release(){this.env?.dispose();this.sun.shadow.map?.dispose();this.sun.shadow.map=null;this.gl?.dispose();this.gl?.forceContextLoss();this.gl=this.env=undefined;}
 /** Draws one picture into `canvas`, `width` pixels wide. `time` in seconds, or below 0 for a still. Throws if the browser can't draw it. */
 draw(canvas,state,width,time){
  const r=this.renderer(),height=Math.round(width/ASPECT);const size=r.getSize(new T.Vector2());if(size.x!==width)r.setSize(width,height,false);
  const key=JSON.stringify(state);if(key!==this.key){this.set(state);this.key=key;r.shadowMap.needsUpdate=true;}
  this.pose(time);r.render(this.scene,this.cam);if(r.getContext().isContextLost()){this.release();throw new Error('WebGL context lost');}
  if(canvas.width!==width){canvas.width=width;canvas.height=height;}const out=canvas.getContext('2d');out.clearRect(0,0,width,height);out.drawImage(r.domElement,0,0);
  this.idle=setTimeout(()=>this.release(),8000);
 }
}
