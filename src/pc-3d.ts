/**
 * A black desktop PC with a glass side in 3D, drawn in code, so there is no model file to load. Its lights show the graphics
 * card's temperature. Part of vehicle-3d.js, which holds everything that needs three.js and loads only when a card asks for it.
 */
// @ts-nocheck -- geometry code; its small public surface is typed in pc-model.ts.
import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/** Joins the meshes under `group` that share a material: hundreds of small parts would each cost a draw call. */
export function join(group,keep=[]){
 group.updateMatrixWorld(true);const back=group.matrixWorld.clone().invert(),sets=new Map();
 const walk=o=>{if(keep.includes(o))return;for(const c of o.children)walk(c);if(o.isMesh&&!o.material.transparent){const k=[o.material.uuid,o.castShadow,o.receiveShadow].join();(sets.get(k)||sets.set(k,[]).get(k)).push(o);}};walk(group);
 for(const list of sets.values()){if(list.length<2)continue;
  const parts=list.map(o=>{const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();for(const n of Object.keys(g.attributes))if(n!=='position'&&n!=='normal'&&!(n==='uv'&&o.material.map))g.deleteAttribute(n);g.applyMatrix4(back.clone().multiply(o.matrixWorld));return g;});
  const one=new T.Mesh(mergeGeometries(parts),list[0].material);one.castShadow=list[0].castShadow;one.receiveShadow=list[0].receiveShadow;for(const o of list){o.removeFromParent();o.geometry.dispose();}for(const g of parts)g.dispose();group.add(one);}
}

/** Metres; x: back to front, y: up, z: towards the glass. */
function build(){
 const M=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.45,metalness:.3,...o});
 const s=new T.Scene(),root=new T.Group();s.add(root);
 const box=(w,h,d,x,y,z,m,r=0,p=root)=>{const g=r?new RoundedBoxGeometry(w,h,d,4,r):new T.BoxGeometry(w,h,d);const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o;};
 const L=.45,H=.445,W=.225,F=.012;const shell=M('#1c1e21',{metalness:.45,roughness:.5}),black=M('#0f1113',{roughness:.65}),grey=M('#a9a18f',{metalness:.9,roughness:.32}),pcb=M('#15181c',{roughness:.6,metalness:.2}),panel=M('#17191c',{metalness:.4,roughness:.5});
 const lit=[];const glow=()=>{const m=new T.MeshBasicMaterial({toneMapped:false});lit.push(m);return m;};
 const mesh=(rx,ry,bg='#24272b')=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,64,64);x.fillStyle='#050607';for(const [a,b] of [[16,16],[48,48]]){x.beginPath();x.arc(a,b,12.5,0,7);x.fill();}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=16;return M('#fff',{map:t,roughness:.55,metalness:.35});};
 const plane=(w,h,m,x,y,z,rx=0,ry=0)=>{const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.set(rx,ry,0);o.receiveShadow=true;root.add(o);return o;};
 const SK=.075; // solid skirt under the window
 box(L,.006,W,0,F+.003,0,shell,.002);box(L,.01,W,0,F+H-.005,0,shell,.004);box(L,H,.006,0,F+H/2,-W/2+.003,shell,.002);box(.008,H,W,-L/2+.004,F+H/2,0,shell,.003);
 box(L,SK,.008,0,F+SK/2,W/2-.004,shell,.003);box(.012,H,.01,-L/2+.006,F+H/2,W/2-.005,shell,.004);
 // front: a solid frame around fine mesh
 box(.014,H,W,L/2-.007,F+H/2,0,shell,.005);plane(W-.022,H-.028,mesh(30,62),L/2+.0006,F+H/2,0,0,Math.PI/2);
 plane(L*.73,W-.05,mesh(56,30),-.045,F+H+.0006,0,-Math.PI/2);
 for(const [x,z,r] of [[.183,.03,.0045],[.183,.012,.0028]]){const o=new T.Mesh(new T.CylinderGeometry(r,r,.0012,32),black);o.position.set(x,F+H+.0006,z);root.add(o);}
 {const o=new T.Mesh(new T.TorusGeometry(.0062,.0011,10,48),glow());o.rotation.x=Math.PI/2;o.position.set(.183,F+H+.001,.03);root.add(o);}
 for(const a of [1,-1])for(const b of [1,-1])box(.05,F,.028,a*.17,F/2,b*.085,black,.004);
 // power supply cover, sloping down to the bottom fan at the front
 box(.265,.105,W-.02,-.088,F+.058,-.006,panel,.004);
 {const g=new T.BufferGeometry(),x0=.045,x1=.165,y0=F+.11,y1=F+.055,z0=-W/2+.008,z1=W/2-.012;g.setAttribute('position',new T.Float32BufferAttribute([x0,y0,z1,x1,y1,z1,x1,y1,z0,x0,y0,z0],3));g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals();const o=new T.Mesh(g,panel);o.receiveShadow=true;root.add(o);}
 // board
 const bz=-W/2+.014,by=F+.285;box(.244,.3,.004,-.08,by,bz,pcb);
 box(.045,.12,.03,-.182,F+.37,bz+.015,M('#26292d',{metalness:.6}),.004);box(.1,.026,.026,-.1,F+.425,bz+.013,M('#26292d',{metalness:.6}),.004);
 for(let i=0;i<6;i++)box(.0018,.12,.0315,-.198+i*.0066,F+.37,bz+.015,black);
 box(.115,.02,.008,-.1,F+.262,bz+.006,M('#30343a',{metalness:.7}),.003);box(.07,.05,.01,.0,F+.17,bz+.007,M('#26292d',{metalness:.7}),.003);
 const ram=M('#1d2024',{metalness:.6,roughness:.4});for(let i=0;i<4;i++){const x=-.004+i*.0095;if(i%2){box(.0062,.132,.036,x,F+.35,bz+.02,ram,.002);for(let k=0;k<9;k++)box(.0066,.007,.003,x,F+.296+k*.0135,bz+.038,black);}else box(.0055,.132,.006,x,F+.35,bz+.005,black);}
 // recessed cable cover beside the board
 box(.05,.3,.012,.075,by,bz+.004,panel,.003);box(.004,.09,.002,.075,F+.36,bz+.011,black);
 const cyl=(r,h,x,y,z,m,ax='z',p=root)=>{const o=new T.Mesh(new T.CylinderGeometry(r,r,h,72),m);o.position.set(x,y,z);if(ax==='z')o.rotation.x=Math.PI/2;if(ax==='x')o.rotation.z=Math.PI/2;o.castShadow=true;p.add(o);return o;};
 // pump with its round screen
 const cx=-.098,cy=F+.347;cyl(.041,.012,cx,cy,bz+.012,black);cyl(.0375,.052,cx,cy,bz+.034,black);const ring=new T.Mesh(new T.TorusGeometry(.0352,.0022,14,80),glow());ring.position.set(cx,cy,bz+.0605);root.add(ring);
 const lc=document.createElement('canvas');lc.width=lc.height=384;const lt=new T.CanvasTexture(lc);lt.colorSpace=T.SRGBColorSpace;lt.anisotropy=8;const lcd=new T.Mesh(new T.CircleGeometry(.0338,64),new T.MeshBasicMaterial({map:lt,toneMapped:false}));lcd.position.set(cx,cy,bz+.0612);root.add(lcd);
 // braided tubes: out of the bottom of the pump, down across the card, into the foot of the radiator
 const bc=document.createElement('canvas');bc.width=bc.height=32;{const c=bc.getContext('2d');c.fillStyle='#1b1d20';c.fillRect(0,0,32,32);c.strokeStyle='#34383d';c.lineWidth=3;for(const k of [-32,0,32]){c.beginPath();c.moveTo(k,0);c.lineTo(k+32,32);c.moveTo(k+32,0);c.lineTo(k,32);c.stroke();}}const bt=new T.CanvasTexture(bc);bt.colorSpace=T.SRGBColorSpace;bt.wrapS=bt.wrapT=T.RepeatWrapping;bt.repeat.set(70,5);const braid=M('#fff',{map:bt,roughness:.6});
 const RX=.135;const tube=pts=>{const o=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),90,.0066,14),braid);o.castShadow=true;root.add(o);const [x,y,z]=pts.at(-1);cyl(.0088,.018,x-.004,y,z,black,'x');};
 tube([[cx-.012,cy-.033,bz+.034],[cx-.002,F+.284,bz+.07],[-.045,F+.264,bz+.1],[.025,F+.265,bz+.112],[.076,F+.232,bz+.112],[.088,F+.172,bz+.105],[RX-.014,F+.128,bz+.09]]);
 tube([[cx+.013,cy-.033,bz+.034],[cx+.035,F+.296,bz+.06],[-.02,F+.287,bz+.078],[.045,F+.286,bz+.086],[.088,F+.25,bz+.088],[.1,F+.2,bz+.088],[RX-.014,F+.168,bz+.09]]);
 // graphics card
 const gy=F+.213,gx=-.083;const cardM=M('#25282c',{metalness:.55,roughness:.42});box(.262,.012,.118,gx,gy-.02,bz+.068,cardM,.004);box(.262,.004,.118,gx,gy+.024,bz+.068,cardM,.002);for(const q of [1,-1])box(.006,.046,.118,gx+q*.128,gy,bz+.068,cardM,.002);box(.25,.032,.105,gx,gy+.004,bz+.064,black);
 for(let i=0;i<84;i++){if(i>38&&i<48)continue;box(.0011,.03,.002,gx-.122+i*.0029,gy+.005,bz+.1185,grey);}
 for(let i=0;i<22;i++)box(.0011,.001,.07,gx+.062+i*.0028,gy+.0266,bz+.07,grey);
 box(.022,.016,.012,gx+.015,gy+.008,bz+.124,black,.002);
 // fans: plain black, one at the back, two in the roof, one low at the front
 const fans=[],blades=[];const fan=(x,y,z,rx,ry,q=.06,bare)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.set(rx,ry,0);root.add(g);const fr=new T.Shape();fr.moveTo(-q,-q);fr.lineTo(q,-q);fr.lineTo(q,q);fr.lineTo(-q,q);fr.closePath();const hole=new T.Path();hole.absarc(0,0,q*.945,0,Math.PI*2);fr.holes.push(hole);const f=new T.Mesh(new T.ExtrudeGeometry(fr,{depth:.024,bevelEnabled:false,curveSegments:48}),black);f.position.z=-.012;f.castShadow=true;if(!bare)g.add(f);else{g.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(.055,.12,0).normalize());const d=new T.Mesh(new T.CircleGeometry(q*.96,64),new T.MeshStandardMaterial({color:'#060708',roughness:.9}));d.position.z=.0012;g.add(d);const e=new T.Mesh(new T.TorusGeometry(q*.96,.0016,10,72),M('#3a3e44',{metalness:.6}));e.position.z=.0015;g.add(e);}
  const rot=new T.Group();g.add(rot);cyl(q*.34,.022,0,0,0,black,'z',rot);const bl=M('#33373c',{roughness:.4,side:T.DoubleSide});blades.push(bl);
  for(let i=0;i<7;i++){const p=[],id=[];for(let a=0;a<=10;a++)for(let b=0;b<=4;b++){const r=q*(.3+.61*a/10),t=(b/4-.5)*.78+a*.04;p.push(Math.cos(t)*r,Math.sin(t)*r,(b/4-.5)*.017);if(a<10&&b<4){const k=a*5+b;id.push(k,k+1,k+5,k+1,k+6,k+5);}}const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(p,3));gg.setIndex(id);gg.computeVertexNormals();const m=new T.Mesh(gg,bl);m.rotation.z=i*Math.PI*2/7;rot.add(m);}fans.push(rot);};
 fan(-L/2+.024,F+.352,.004,0,Math.PI/2);fan(-.108,F+H-.025,.004,Math.PI/2,0);fan(.02,F+H-.025,.004,Math.PI/2,0);
 fan(.105,F+.0825,.036,0,0,.05,1);fans.at(-1).position.z=.008;blades.at(-1).roughness=.8;blades.at(-1).metalness=0;
 box(.095,.003,.062,-.165,F+.145,bz+.04,M('#5c6167',{metalness:.7,roughness:.35}),.001);
 // radiator standing at the front, its side towards the glass
 box(.03,.285,.125,RX+.012,F+.262,-.004,black,.003);box(.032,.283,.004,RX+.012,F+.262,.06,M('#2b2e32',{metalness:.7,roughness:.35}),.002);box(.034,.02,.125,RX+.012,F+.412,-.004,M('#202326',{metalness:.5}),.005);box(.034,.02,.125,RX+.012,F+.112,-.004,M('#202326',{metalness:.5}),.005);
 for(const y of [.385,.262,.14]){cyl(.0035,.0012,RX+.012,F+y,.0625,black);}
 box(.026,.285,.122,RX+.042,F+.262,-.004,black,.003);box(.012,H-SK-.02,.02,L/2-.024,F+SK+(H-SK)/2,W/2-.02,shell,.003);
 // glass
 const glass=new T.MeshPhysicalMaterial({color:'#9fb4c4',transparent:true,opacity:.06,roughness:.04,metalness:0,depthWrite:false});box(L-.016,H-SK-.004,.003,0,F+SK+(H-SK)/2,W/2-.001,glass).castShadow=false;
 const sheen=document.createElement('canvas');sheen.width=sheen.height=256;{const c=sheen.getContext('2d');const g=c.createLinearGradient(0,0,256,200);g.addColorStop(.12,'rgba(255,255,255,0)');g.addColorStop(.2,'rgba(255,255,255,.1)');g.addColorStop(.36,'rgba(255,255,255,.04)');g.addColorStop(.37,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,256,256);}
 const sm=new T.Mesh(new T.PlaneGeometry(L-.02,H-SK-.006),new T.MeshBasicMaterial({map:new T.CanvasTexture(sheen),transparent:true,depthWrite:false}));sm.position.set(0,F+SK+(H-SK)/2,W/2+.002);root.add(sm);
 // lights
 const inner=[[.06,F+.35,.075,.42],[-.15,F+.29,.08,.28],[.03,F+.17,.085,.3]].map(([x,y,z,k])=>{const l=new T.PointLight('#fff',k,.7,1.6);l.position.set(x,y,z);l.userData.k=k;root.add(l);return l;});
 const work=new T.PointLight('#eef4ff',.5,.8,1.4);work.position.set(-.02,F+.36,.19);root.add(work);
 const sun=new T.DirectionalLight('#fff4e6',1.7);sun.position.set(-.8,1.8,1.6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-.5,right:.5,top:.6,bottom:-.4});sun.shadow.bias=-.0004;sun.shadow.normalBias=.003;s.add(sun);
 const flat=(w,h,fn)=>{const c=document.createElement('canvas');c.width=c.height=512;fn(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));m.rotation.x=-Math.PI/2;root.add(m);return m;};
 const rad=(c,stops)=>{const g=c.createRadialGradient(256,256,60,256,256,250);for(const [a,b] of stops)g.addColorStop(a,b);c.fillStyle=g;c.fillRect(0,0,512,512);};
 const shadow=flat(.74,.52,c=>rad(c,[[0,'rgba(0,0,0,.75)'],[.45,'rgba(0,0,0,.5)'],[1,'rgba(0,0,0,0)']]));shadow.position.y=.001;
 const pool=flat(.8,.62,c=>rad(c,[[0,'rgba(255,255,255,.9)'],[.4,'rgba(255,255,255,.35)'],[1,'rgba(255,255,255,0)']]));pool.position.y=.002;
 root.rotation.y=-29*Math.PI/180;
 const cam=new T.PerspectiveCamera(20,1,.1,20);const t=new T.Vector3(0,.235,0),e=15*Math.PI/180,d=2.02;cam.position.set(0,t.y+Math.sin(e)*d,Math.cos(e)*d);cam.lookAt(t);
 for(const f of fans)join(f);join(root,fans);
 return {scene:s,sun,cam,
 set(st){
 const c=new T.Color(st.color||'#000');for(const m of lit)m.color.copy(st.on?c:new T.Color('#1d2023'));
 for(const l of inner){l.color.copy(c);l.intensity=st.on?l.userData.k:0;}work.intensity=st.on?.5:.22;blades.forEach((b,i)=>b.color.set(!st.on?'#2c3034':i===3?'#24272b':'#3a3f45'));
 pool.visible=!!st.on;pool.material.color.copy(c);pool.material.opacity=.55;shadow.material.opacity=st.light?.5:1;s.environmentIntensity=st.on?.55:.42;
 const x=lc.getContext('2d');x.fillStyle='#050607';x.fillRect(0,0,384,384);if(st.on){x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.font='700 168px Inter,Arial';x.fillText(st.temp===undefined?'–':st.temp+'°',st.temp===undefined?192:208,182);x.font='600 52px Inter,Arial';x.fillStyle=st.color;x.fillText('GPU',192,294);}lt.needsUpdate=true;
 },
 pose(turns){fans.forEach((f,i)=>f.rotation.z=turns*Math.PI*2+i*.5);}};
}

export class Pc3D {
 constructor(){Object.assign(this,build());this.key='';}
 renderer(){
  clearTimeout(this.idle);
  if(!this.gl){const r=this.gl=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'low-power'});r.setPixelRatio(1);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;/* Only the fans move, so the shadows are worked out once per change. */r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=true;
   const p=new T.PMREMGenerator(r);this.env=p.fromScene(new RoomEnvironment(),.02);p.dispose();this.scene.environment=this.env.texture;}
  return this.gl;
 }
 release(){this.env?.dispose();this.sun.shadow.map?.dispose();this.sun.shadow.map=null;this.gl?.dispose();this.gl?.forceContextLoss();this.gl=this.env=undefined;}
 /** Draws one picture into `canvas`, `width` pixels square, with the fans turned by `turns`. Throws if the browser can't draw it. */
 draw(canvas,state,width,turns){
  const r=this.renderer();const size=r.getSize(new T.Vector2());if(size.x!==width)r.setSize(width,width,false);
  const key=JSON.stringify(state);if(key!==this.key){this.set(state);this.key=key;r.shadowMap.needsUpdate=true;}
  this.pose(turns);r.render(this.scene,this.cam);if(r.getContext().isContextLost()){this.release();throw new Error('WebGL context lost');}
  if(canvas.width!==width){canvas.width=canvas.height=width;}const out=canvas.getContext('2d');out.clearRect(0,0,width,width);out.drawImage(r.domElement,0,0);
  this.idle=setTimeout(()=>this.release(),8000);
 }
}
