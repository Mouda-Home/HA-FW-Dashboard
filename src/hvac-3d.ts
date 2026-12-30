/**
 * An indoor wall unit in 3D (metres), drawn in code. A plain mini split, not one maker's model.
 * Part of vehicle-3d.js, which holds everything that needs three.js and loads only when a card asks for it.
 */
// @ts-nocheck -- geometry code; its small public surface is typed in hvac-model.ts.
import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

const WIDTH=16,HEIGHT=9;
const TINT={cool:['#66c0ff','#2f8fe6'],heat:['#ff9a4a','#e8691c'],dry:['#5fdcc6','#23a892'],fan:['#dfe7ee','#7f8d99']};
const RAD=Math.PI/180;

function build(){
 const s=new T.Scene(),root=new T.Group();s.add(root);
 const std=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.36,metalness:.02,clearcoat:.55,clearcoatRoughness:.28,...o});
 const add=(g,m,p=root)=>{const x=new T.Mesh(g,m);p.add(x);return x;};
 const L=.92;
 // Side profile (depth, height), pushed along the unit's length.
 const slab=(pts,len,bevel,mat)=>{const sh=new T.Shape();pts(sh);const g=new T.ExtrudeGeometry(sh,{depth:len-2*bevel,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,bevelOffset:-bevel,bevelSegments:6,curveSegments:24});g.translate(0,0,-(len/2-bevel));g.rotateY(-Math.PI/2);return add(g,mat);};
 const body=std('#f6f7f8');
 slab(h=>{h.moveTo(0,.045);h.lineTo(0,.292);h.quadraticCurveTo(0,.3,.01,.3);h.lineTo(.145,.3);h.bezierCurveTo(.19,.3,.208,.28,.211,.24);h.lineTo(.214,.115);h.bezierCurveTo(.213,.085,.2,.07,.182,.055);h.lineTo(.12,.012);h.quadraticCurveTo(.1,0,.07,.004);h.lineTo(.02,.014);h.quadraticCurveTo(0,.02,0,.045);},L,.014,body);
 // Front panel's lower edge, and the top grille.
 {const m=add(new T.BoxGeometry(L-.03,.0025,.002),std('#b9bec4',{clearcoat:0}));m.position.set(0,.112,.2135);}
 for(let i=0;i<9;i++){const m=add(new T.BoxGeometry(L-.1,.002,.006),std('#8f959b',{clearcoat:0}));m.position.set(0,.3008,.03+i*.0125);}
 // Outlet: a dark slot across the slanted lower front, with its guide vanes.
 const slot=new T.Group();slot.position.set(0,.036,.1555);slot.rotation.x=-34*RAD;root.add(slot);
 const hole=add(new T.BoxGeometry(L-.12,.008,.062),new T.MeshStandardMaterial({color:'#14181b',roughness:.9}),slot);hole.position.y=-.003;
 const vanes=[];for(let i=0;i<14;i++){const v=add(new T.BoxGeometry(.002,.014,.04),new T.MeshStandardMaterial({color:'#4b5359',roughness:.7}),slot);v.position.set(-(L-.18)/2+i*(L-.18)/13,-.008,0);vanes.push(v);}
 // Flap: hinged at the slot's rear edge; closed it covers the slot.
 const hinge=new T.Group();hinge.position.set(0,-.0085,-.031);slot.add(hinge);
 {const n=20,p=[],id=[],w=(L-.12)/2;const at=(k,side)=>{const f=k/n;return [.064*f,-.006*Math.sin(Math.PI*f)-(side?.0045:0)];};for(const side of [0,1])for(let k=0;k<=n;k++){const [z,y]=at(k,side);p.push(-w,y,z,w,y,z);}const q=(a,b,c,d)=>id.push(a,b,c,b,d,c);for(let k=0;k<n;k++){const a=2*k,b=2*(n+1)+2*k;q(a,a+1,a+2,a+3);q(b,b+1,b+2,b+3);q(a,a+2,b,b+2);q(a+1,a+3,b+1,b+3);}q(0,1,2*(n+1),2*(n+1)+1);q(2*n,2*n+1,4*n+2,4*n+3);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(id);g.computeVertexNormals();add(g,std('#eceef0',{side:T.DoubleSide}),hinge);}
 // Hidden display behind the front panel.
 const dc=document.createElement('canvas');dc.width=256;dc.height=128;const dt=new T.CanvasTexture(dc);dt.colorSpace=T.SRGBColorSpace;dt.anisotropy=8;
 const screen=add(new T.PlaneGeometry(.12,.06),new T.MeshBasicMaterial({map:dt,transparent:true,toneMapped:false}));screen.position.set(.33,.185,.2155);
 // Air: ribbons leaving the slot, bending down as they slow. Uniforms do the moving, so nothing is rebuilt per picture.
 const jet=new T.Group();jet.position.set(0,.03,.165);root.add(jet);const air=[],N=30;
 const vert='varying vec2 u;uniform float len,yaw,pitch,sway,seed;void main(){u=uv;float d=uv.x*len;float a=pitch+.35*uv.x;vec3 p=vec3(position.x+d*sin(yaw)*cos(a)+sway*uv.x*sin(uv.x*5.+seed*9.),-d*sin(a)+.006*sin(uv.x*6.+seed*20.),d*cos(a)*cos(yaw));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}';
 const frag='varying vec2 u;uniform vec3 c;uniform float a,t;void main(){float s=fract(u.x*.9-t);float w=smoothstep(0.,.6,s)*smoothstep(1.,.78,s);float e=smoothstep(0.,.06,u.x)*pow(1.-u.x,1.25);float k=1.-abs(u.y*2.-1.);gl_FragColor=vec4(c,a*(.3+.9*w)*e*k);}';
 for(let i=0;i<N;i++){const seed=(i*.618)%1,x=-(L-.2)/2+(L-.2)*(i+.5)/N,h=.007+.006*seed;const p=[],uv=[],id=[];for(let k=0;k<=30;k++){p.push(x-h,0,0,x+h,0,0);uv.push(k/30,0,k/30,1);if(k<30){const b=2*k;id.push(b,b+1,b+2,b+1,b+3,b+2);}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(id);
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:vert,fragmentShader:frag,uniforms:{c:{value:new T.Color()},a:{value:1},t:{value:0},len:{value:.4},yaw:{value:0},pitch:{value:1},sway:{value:.02},seed:{value:seed}}});
  const me=new T.Mesh(g,m);me.frustumCulled=false;jet.add(me);air.push({me,m,seed});}
 // Its soft shadow on the wall behind.
 {const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');x.filter='blur(22px)';x.fillStyle='rgba(0,0,0,.55)';x.fillRect(60,64,392,110);const t=new T.CanvasTexture(c);const m=add(new T.PlaneGeometry(1.2,.6),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));m.position.set(.015,.105,-.012);s.userData.shadow=m;}
 const key=new T.DirectionalLight('#fff6ea',2.1);key.position.set(-1.1,1.6,2);const fill=new T.DirectionalLight('#dfeaff',.5);fill.position.set(1.5,-.6,1.2);s.add(key,fill);
 const wash=new T.PointLight('#fff',0,.8,1.6);wash.position.set(0,-.08,.3);root.add(wash);
 root.rotation.y=-24*RAD;
 const cam=new T.PerspectiveCamera(20,WIDTH/HEIGHT,.1,10),t=new T.Vector3(0,.075,.06),e=3*RAD,d=2.62;cam.position.set(t.x,t.y+Math.sin(e)*d,t.z+Math.cos(e)*d);cam.lookAt(t);
 return {scene:s,cam,
  set(st){
   const [bright,deep]=TINT[st.air];air.forEach(r=>{r.me.visible=st.on;r.m.uniforms.c.value.set(st.light?deep:bright);r.m.uniforms.a.value=st.light?.75:.8;});
   wash.color.set(bright);wash.intensity=st.on?.35:0;s.userData.shadow.material.opacity=st.light?.35:.8;body.color.set(st.light?'#fbfcfd':st.on?'#eceff1':'#d3d7da');
   const x=dc.getContext('2d');x.clearRect(0,0,256,128);if(st.on&&st.target!==undefined){x.fillStyle=st.light?'#4c5a66':'#7e8b96';x.font='600 92px Inter,Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(Math.round(st.target)+'°',136,68);}dt.needsUpdate=true;
  },
  pose({open,yaw,flow,time}){
   hinge.rotation.x=open*RAD;vanes.forEach(v=>v.rotation.y=yaw*RAD);const pitch=(34+(open-48)*.75+14)*RAD;
   air.forEach(r=>{const u=r.m.uniforms;u.t.value=time+r.seed;u.len.value=.2+.3*flow+.06*r.seed;u.yaw.value=yaw*RAD;u.pitch.value=pitch;});
  }};
}

export class Hvac3D {
 constructor(){Object.assign(this,build());this.key='';}
 renderer(){
  clearTimeout(this.idle);
  if(!this.gl){const r=this.gl=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'low-power'});r.setPixelRatio(1);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.02;
   const p=new T.PMREMGenerator(r);this.env=p.fromScene(new RoomEnvironment(),.02);p.dispose();this.scene.environment=this.env.texture;this.scene.environmentIntensity=.75;}
  return this.gl;
 }
 release(){this.env?.dispose();this.gl?.dispose();this.gl?.forceContextLoss();this.gl=this.env=undefined;}
 /** Draws one picture into `canvas`, `width` pixels wide. Throws if the browser can't draw it. */
 draw(canvas,state,width,pose){
  const w=Math.round(width),h=Math.round(w*HEIGHT/WIDTH),r=this.renderer();const size=r.getSize(new T.Vector2());if(size.x!==w||size.y!==h)r.setSize(w,h,false);
  const key=JSON.stringify(state);if(key!==this.key){this.set(state);this.key=key;}
  this.pose(pose);r.render(this.scene,this.cam);if(r.getContext().isContextLost()){this.release();throw new Error('WebGL context lost');}
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}const out=canvas.getContext('2d');out.clearRect(0,0,w,h);out.drawImage(r.domElement,0,0);
  this.idle=setTimeout(()=>this.release(),8000);
 }
}
