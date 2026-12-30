var xh="180";var yh=0,Qr=1,vh=2;var $r=1,Vn=2,la=3,Ba=0,Lt=1,dt=2,da=0,Si=1,eo=2,to=3,ao=4,_h=5,Xn=100,Mh=101,wh=102,Sh=103,Eh=104,Ah=200,Th=201,Rh=202,Ih=203,Ch=204,kh=205,Nh=206,Ph=207,Dh=208,Fh=209,Lh=210,Uh=211,Oh=212,zh=213,jh=214,Ts=0,Rs=1,Is=2,Ei=3,Cs=4,ks=5,Ns=6,Ps=7,Bh=0,Gh=1,Hh=2,Ra=0,Wh=1,Vh=2,Xh=3,qn=4,qh=5,Jh=6,Kh=7;var Jn=301,hn=302,Ds=303,Fs=304,Ai=306,fa=1000,Ls=1001,Us=1002,Ia=1003,Os=1004;var ln=1005;var ia=1006,Kn=1007;var Ca=1008;var Ga=1009,Yh=1010,Zh=1011,Ti=1012,no=1013,Yn=1014,Ha=1015,Ri=1016,io=1017,so=1018,Zn=1020,Qh=35902,$h=35899,el=1021,tl=1022,ua=1023,zs=1026,Ii=1027,al=1028,ro=1029,nl=1030,oo=1031;var co=1033,js=33776,Bs=33777,Gs=33778,Hs=33779,ho=35840,lo=35841,fo=35842,uo=35843,bo=36196,po=37492,mo=37496,go=37808,xo=37809,yo=37810,vo=37811,_o=37812,Mo=37813,wo=37814,So=37815,Eo=37816,Ao=37817,To=37818,Ro=37819,Io=37820,Co=37821,ko=36492,No=36494,Po=36495,Do=36283,Fo=36284,Lo=36285,Uo=36286;var Oo=2300,Ws=2301;var zo=0,Ci=1,Qn=2;var il=3201;var sl=0,rl=1,dn="",Ct="srgb",Ut="srgb-linear",jo="linear",ct="srgb";var ol=512,cl=513,hl=514,Bo=515,ll=516,dl=517,fl=518,ul=519;var Go="300 es",Ho=2000;class Wa{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let a=this._listeners;if(a[e]===void 0)a[e]=[];if(a[e].indexOf(t)===-1)a[e].push(t)}hasEventListener(e,t){let a=this._listeners;if(a===void 0)return!1;return a[e]!==void 0&&a[e].indexOf(t)!==-1}removeEventListener(e,t){let a=this._listeners;if(a===void 0)return;let n=a[e];if(n!==void 0){let i=n.indexOf(t);if(i!==-1)n.splice(i,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let a=t[e.type];if(a!==void 0){e.target=this;let n=a.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}}var Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dc=1234567,Mi=Math.PI/180,on=180/Math.PI;function na(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,a=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rt[e&255]+Rt[e>>8&255]+Rt[e>>16&255]+Rt[e>>24&255]+"-"+Rt[t&255]+Rt[t>>8&255]+"-"+Rt[t>>16&15|64]+Rt[t>>24&255]+"-"+Rt[a&63|128]+Rt[a>>8&255]+"-"+Rt[a>>16&255]+Rt[a>>24&255]+Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function We(e,t,a){return Math.max(t,Math.min(a,e))}function Wo(e,t){return(e%t+t)%t}function Qd(e,t,a,n,i){return n+(e-t)*(i-n)/(a-t)}function $d(e,t,a){if(e!==t)return(a-e)/(t-e);else return 0}function wi(e,t,a){return(1-a)*e+a*t}function ef(e,t,a,n){return wi(e,t,1-Math.exp(-a*n))}function tf(e,t=1){return t-Math.abs(Wo(e,t*2)-t)}function af(e,t,a){if(e<=t)return 0;if(e>=a)return 1;return e=(e-t)/(a-t),e*e*(3-2*e)}function nf(e,t,a){if(e<=t)return 0;if(e>=a)return 1;return e=(e-t)/(a-t),e*e*e*(e*(e*6-15)+10)}function sf(e,t){return e+Math.floor(Math.random()*(t-e+1))}function rf(e,t){return e+Math.random()*(t-e)}function of(e){return e*(0.5-Math.random())}function cf(e){if(e!==void 0)Dc=e;let t=Dc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hf(e){return e*Mi}function lf(e){return e*on}function df(e){return(e&e-1)===0&&e!==0}function ff(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function uf(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function bf(e,t,a,n,i){let{cos:s,sin:r}=Math,o=s(a/2),c=r(a/2),h=s((t+n)/2),l=r((t+n)/2),d=s((t-n)/2),f=r((t-n)/2),p=s((n-t)/2),x=r((n-t)/2);switch(i){case"XYX":e.set(o*l,c*d,c*f,o*h);break;case"YZY":e.set(c*f,o*l,c*d,o*h);break;case"ZXZ":e.set(c*d,c*f,o*l,o*h);break;case"XZX":e.set(o*l,c*x,c*p,o*h);break;case"YXY":e.set(c*p,o*l,c*x,o*h);break;case"ZYZ":e.set(c*x,c*p,o*l,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function aa(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function tt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("Invalid component type.")}}var Vo={DEG2RAD:Mi,RAD2DEG:on,generateUUID:na,clamp:We,euclideanModulo:Wo,mapLinear:Qd,inverseLerp:$d,lerp:wi,damp:ef,pingpong:tf,smoothstep:af,smootherstep:nf,randInt:sf,randFloat:rf,randFloatSpread:of,seededRandom:cf,degToRad:hf,radToDeg:lf,isPowerOfTwo:df,ceilPowerOfTwo:ff,floorPowerOfTwo:uf,setQuaternionFromProperEuler:bf,normalize:tt,denormalize:aa};class Ce{constructor(e=0,t=0){Ce.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,a=this.y,n=e.elements;return this.x=n[0]*t+n[3]*a+n[6],this.y=n[1]*t+n[4]*a+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(We(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let a=this.dot(e)/t;return Math.acos(We(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,a=this.y-e.y;return t*t+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let a=Math.cos(t),n=Math.sin(t),i=this.x-e.x,s=this.y-e.y;return this.x=i*a-s*n+e.x,this.y=i*n+s*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class sa{constructor(e=0,t=0,a=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=a,this._w=n}static slerpFlat(e,t,a,n,i,s,r){let o=a[n+0],c=a[n+1],h=a[n+2],l=a[n+3],d=i[s+0],f=i[s+1],p=i[s+2],x=i[s+3];if(r===0){e[t+0]=o,e[t+1]=c,e[t+2]=h,e[t+3]=l;return}if(r===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=x;return}if(l!==x||o!==d||c!==f||h!==p){let m=1-r,b=o*d+c*f+h*p+l*x,u=b>=0?1:-1,M=1-b*b;if(M>Number.EPSILON){let g=Math.sqrt(M),w=Math.atan2(g,b*u);m=Math.sin(m*w)/g,r=Math.sin(r*w)/g}let y=r*u;if(o=o*m+d*y,c=c*m+f*y,h=h*m+p*y,l=l*m+x*y,m===1-r){let g=1/Math.sqrt(o*o+c*c+h*h+l*l);o*=g,c*=g,h*=g,l*=g}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=l}static multiplyQuaternionsFlat(e,t,a,n,i,s){let r=a[n],o=a[n+1],c=a[n+2],h=a[n+3],l=i[s],d=i[s+1],f=i[s+2],p=i[s+3];return e[t]=r*p+h*l+o*f-c*d,e[t+1]=o*p+h*d+c*l-r*f,e[t+2]=c*p+h*f+r*d-o*l,e[t+3]=h*p-r*l-o*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,a,n){return this._x=e,this._y=t,this._z=a,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:a,_y:n,_z:i,_order:s}=e,{cos:r,sin:o}=Math,c=r(a/2),h=r(n/2),l=r(i/2),d=o(a/2),f=o(n/2),p=o(i/2);switch(s){case"XYZ":this._x=d*h*l+c*f*p,this._y=c*f*l-d*h*p,this._z=c*h*p+d*f*l,this._w=c*h*l-d*f*p;break;case"YXZ":this._x=d*h*l+c*f*p,this._y=c*f*l-d*h*p,this._z=c*h*p-d*f*l,this._w=c*h*l+d*f*p;break;case"ZXY":this._x=d*h*l-c*f*p,this._y=c*f*l+d*h*p,this._z=c*h*p+d*f*l,this._w=c*h*l-d*f*p;break;case"ZYX":this._x=d*h*l-c*f*p,this._y=c*f*l+d*h*p,this._z=c*h*p-d*f*l,this._w=c*h*l+d*f*p;break;case"YZX":this._x=d*h*l+c*f*p,this._y=c*f*l+d*h*p,this._z=c*h*p-d*f*l,this._w=c*h*l-d*f*p;break;case"XZY":this._x=d*h*l-c*f*p,this._y=c*f*l-d*h*p,this._z=c*h*p+d*f*l,this._w=c*h*l+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let a=t/2,n=Math.sin(a);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,a=t[0],n=t[4],i=t[8],s=t[1],r=t[5],o=t[9],c=t[2],h=t[6],l=t[10],d=a+r+l;if(d>0){let f=0.5/Math.sqrt(d+1);this._w=0.25/f,this._x=(h-o)*f,this._y=(i-c)*f,this._z=(s-n)*f}else if(a>r&&a>l){let f=2*Math.sqrt(1+a-r-l);this._w=(h-o)/f,this._x=0.25*f,this._y=(n+s)/f,this._z=(i+c)/f}else if(r>l){let f=2*Math.sqrt(1+r-a-l);this._w=(i-c)/f,this._x=(n+s)/f,this._y=0.25*f,this._z=(o+h)/f}else{let f=2*Math.sqrt(1+l-a-r);this._w=(s-n)/f,this._x=(i+c)/f,this._y=(o+h)/f,this._z=0.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let a=e.dot(t)+1;if(a<0.00000001)if(a=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=a;else this._x=0,this._y=-e.z,this._z=e.y,this._w=a;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=a;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let a=this.angleTo(e);if(a===0)return this;let n=Math.min(1,t/a);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:a,_y:n,_z:i,_w:s}=e,{_x:r,_y:o,_z:c,_w:h}=t;return this._x=a*h+s*r+n*c-i*o,this._y=n*h+s*o+i*r-a*c,this._z=i*h+s*c+a*o-n*r,this._w=s*h-a*r-n*o-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let a=this._x,n=this._y,i=this._z,s=this._w,r=s*e._w+a*e._x+n*e._y+i*e._z;if(r<0)this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r;else this.copy(e);if(r>=1)return this._w=s,this._x=a,this._y=n,this._z=i,this;let o=1-r*r;if(o<=Number.EPSILON){let f=1-t;return this._w=f*s+t*this._w,this._x=f*a+t*this._x,this._y=f*n+t*this._y,this._z=f*i+t*this._z,this.normalize(),this}let c=Math.sqrt(o),h=Math.atan2(c,r),l=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=s*l+this._w*d,this._x=a*l+this._x*d,this._y=n*l+this._y*d,this._z=i*l+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,a){return this.copy(e).slerp(t,a)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),a=Math.random(),n=Math.sqrt(1-a),i=Math.sqrt(a);return this.set(n*Math.sin(e),n*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,a=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=a}set(e,t,a){if(a===void 0)a=this.z;return this.x=e,this.y=t,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,a=this.y,n=this.z,i=e.elements;return this.x=i[0]*t+i[3]*a+i[6]*n,this.y=i[1]*t+i[4]*a+i[7]*n,this.z=i[2]*t+i[5]*a+i[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,a=this.y,n=this.z,i=e.elements,s=1/(i[3]*t+i[7]*a+i[11]*n+i[15]);return this.x=(i[0]*t+i[4]*a+i[8]*n+i[12])*s,this.y=(i[1]*t+i[5]*a+i[9]*n+i[13])*s,this.z=(i[2]*t+i[6]*a+i[10]*n+i[14])*s,this}applyQuaternion(e){let t=this.x,a=this.y,n=this.z,{x:i,y:s,z:r,w:o}=e,c=2*(s*n-r*a),h=2*(r*t-i*n),l=2*(i*a-s*t);return this.x=t+o*c+s*l-r*h,this.y=a+o*h+r*c-i*l,this.z=n+o*l+i*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,a=this.y,n=this.z,i=e.elements;return this.x=i[0]*t+i[4]*a+i[8]*n,this.y=i[1]*t+i[5]*a+i[9]*n,this.z=i[2]*t+i[6]*a+i[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(We(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this.z=e.z+(t.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:a,y:n,z:i}=e,{x:s,y:r,z:o}=t;return this.x=n*o-i*r,this.y=i*s-a*o,this.z=a*r-n*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let a=e.dot(this)/t;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return vr.copy(this).projectOnVector(e),this.sub(vr)}reflect(e){return this.sub(vr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let a=this.dot(e)/t;return Math.acos(We(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,a=this.y-e.y,n=this.z-e.z;return t*t+a*a+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,a){let n=Math.sin(t)*e;return this.x=n*Math.sin(a),this.y=Math.cos(t)*e,this.z=n*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,a){return this.x=e*Math.sin(t),this.y=a,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=a,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,a=Math.sqrt(1-t*t);return this.x=a*Math.cos(e),this.y=t,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var vr=new P,Fc=new sa;class Ge{constructor(e,t,a,n,i,s,r,o,c){if(Ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,a,n,i,s,r,o,c)}set(e,t,a,n,i,s,r,o,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=r,h[3]=t,h[4]=i,h[5]=o,h[6]=a,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,a=e.elements;return t[0]=a[0],t[1]=a[1],t[2]=a[2],t[3]=a[3],t[4]=a[4],t[5]=a[5],t[6]=a[6],t[7]=a[7],t[8]=a[8],this}extractBasis(e,t,a){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let a=e.elements,n=t.elements,i=this.elements,s=a[0],r=a[3],o=a[6],c=a[1],h=a[4],l=a[7],d=a[2],f=a[5],p=a[8],x=n[0],m=n[3],b=n[6],u=n[1],M=n[4],y=n[7],g=n[2],w=n[5],v=n[8];return i[0]=s*x+r*u+o*g,i[3]=s*m+r*M+o*w,i[6]=s*b+r*y+o*v,i[1]=c*x+h*u+l*g,i[4]=c*m+h*M+l*w,i[7]=c*b+h*y+l*v,i[2]=d*x+f*u+p*g,i[5]=d*m+f*M+p*w,i[8]=d*b+f*y+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],a=e[1],n=e[2],i=e[3],s=e[4],r=e[5],o=e[6],c=e[7],h=e[8];return t*s*h-t*r*c-a*i*h+a*r*o+n*i*c-n*s*o}invert(){let e=this.elements,t=e[0],a=e[1],n=e[2],i=e[3],s=e[4],r=e[5],o=e[6],c=e[7],h=e[8],l=h*s-r*c,d=r*o-h*i,f=c*i-s*o,p=t*l+a*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=l*x,e[1]=(n*c-h*a)*x,e[2]=(r*a-n*s)*x,e[3]=d*x,e[4]=(h*t-n*o)*x,e[5]=(n*i-r*t)*x,e[6]=f*x,e[7]=(a*o-c*t)*x,e[8]=(s*t-a*i)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,a,n,i,s,r){let o=Math.cos(i),c=Math.sin(i);return this.set(a*o,a*c,-a*(o*s+c*r)+s+e,-n*c,n*o,-n*(-c*s+o*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(_r.makeScale(e,t)),this}rotate(e){return this.premultiply(_r.makeRotation(-e)),this}translate(e,t){return this.premultiply(_r.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),a=Math.sin(e);return this.set(t,-a,0,a,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,a=e.elements;for(let n=0;n<9;n++)if(t[n]!==a[n])return!1;return!0}fromArray(e,t=0){for(let a=0;a<9;a++)this.elements[a]=e[a+t];return this}toArray(e=[],t=0){let a=this.elements;return e[t]=a[0],e[t+1]=a[1],e[t+2]=a[2],e[t+3]=a[3],e[t+4]=a[4],e[t+5]=a[5],e[t+6]=a[6],e[t+7]=a[7],e[t+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var _r=new Ge;function Xo(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Hn(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function bl(){let e=Hn("canvas");return e.style.display="block",e}var Lc={};function Wn(e){if(e in Lc)return;Lc[e]=!0,console.warn(e)}function pl(e,t,a){return new Promise(function(n,i){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(s,a);break;default:n()}}setTimeout(s,a)})}var Uc=new Ge().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Oc=new Ge().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function pf(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(i,s,r){if(this.enabled===!1||s===r||!s||!r)return i;if(this.spaces[s].transfer==="srgb")i.r=Ea(i.r),i.g=Ea(i.g),i.b=Ea(i.b);if(this.spaces[s].primaries!==this.spaces[r].primaries)i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ);if(this.spaces[r].transfer==="srgb")i.r=Gn(i.r),i.g=Gn(i.g),i.b=Gn(i.b);return i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){if(i==="")return"linear";return this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Wn("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Wn("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(i,s)}},t=[0.64,0.33,0.3,0.6,0.15,0.06],a=[0.2126,0.7152,0.0722],n=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:n,transfer:"linear",toXYZ:Uc,fromXYZ:Oc,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:n,transfer:"srgb",toXYZ:Uc,fromXYZ:Oc,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var Ye=pf();function Ea(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Gn(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Sn;class qo{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let a;if(e instanceof HTMLCanvasElement)a=e;else{if(Sn===void 0)Sn=Hn("canvas");Sn.width=e.width,Sn.height=e.height;let n=Sn.getContext("2d");if(e instanceof ImageData)n.putImageData(e,0,0);else n.drawImage(e,0,0,e.width,e.height);a=Sn}return a.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hn("canvas");t.width=e.width,t.height=e.height;let a=t.getContext("2d");a.drawImage(e,0,0,e.width,e.height);let n=a.getImageData(0,0,e.width,e.height),i=n.data;for(let s=0;s<i.length;s++)i[s]=Ea(i[s]/255)*255;return a.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let a=0;a<t.length;a++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[a]=Math.floor(Ea(t[a]/255)*255);else t[a]=Ea(t[a]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var mf=0;class ki{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=na(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(t instanceof VideoFrame)e.set(t.displayHeight,t.displayWidth,0);else if(t!==null)e.set(t.width,t.height,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let a={uuid:this.uuid,url:""},n=this.data;if(n!==null){let i;if(Array.isArray(n)){i=[];for(let s=0,r=n.length;s<r;s++)if(n[s].isDataTexture)i.push(Mr(n[s].image));else i.push(Mr(n[s]))}else i=Mr(n);a.url=i}if(!t)e.images[this.uuid]=a;return a}}function Mr(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return qo.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var gf=0,wr=new P;class gt extends Wa{constructor(e=gt.DEFAULT_IMAGE,t=gt.DEFAULT_MAPPING,a=1001,n=1001,i=1006,s=1008,r=1023,o=1009,c=gt.DEFAULT_ANISOTROPY,h=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=na(),this.name="",this.source=new ki(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=a,this.wrapT=n,this.magFilter=i,this.minFilter=s,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=o,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(wr).x}get height(){return this.source.getSize(wr).y}get depth(){return this.source.getSize(wr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let a=e[t];if(a===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}if(n&&a&&(n.isVector2&&a.isVector2))n.copy(a);else if(n&&a&&(n.isVector3&&a.isVector3))n.copy(a);else if(n&&a&&(n.isMatrix3&&a.isMatrix3))n.copy(a);else this[t]=a}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)a.userData=this.userData;if(!t)e.textures[this.uuid]=a;return a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}gt.DEFAULT_IMAGE=null;gt.DEFAULT_MAPPING=300;gt.DEFAULT_ANISOTROPY=1;class $e{constructor(e=0,t=0,a=0,n=1){$e.prototype.isVector4=!0,this.x=e,this.y=t,this.z=a,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,a,n){return this.x=e,this.y=t,this.z=a,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,a=this.y,n=this.z,i=this.w,s=e.elements;return this.x=s[0]*t+s[4]*a+s[8]*n+s[12]*i,this.y=s[1]*t+s[5]*a+s[9]*n+s[13]*i,this.z=s[2]*t+s[6]*a+s[10]*n+s[14]*i,this.w=s[3]*t+s[7]*a+s[11]*n+s[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,a,n,i,s=0.01,r=0.1,o=e.elements,c=o[0],h=o[4],l=o[8],d=o[1],f=o[5],p=o[9],x=o[2],m=o[6],b=o[10];if(Math.abs(h-d)<0.01&&Math.abs(l-x)<0.01&&Math.abs(p-m)<0.01){if(Math.abs(h+d)<0.1&&Math.abs(l+x)<0.1&&Math.abs(p+m)<0.1&&Math.abs(c+f+b-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(f+1)/2,g=(b+1)/2,w=(h+d)/4,v=(l+x)/4,A=(p+m)/4;if(M>y&&M>g)if(M<0.01)a=0,n=0.707106781,i=0.707106781;else a=Math.sqrt(M),n=w/a,i=v/a;else if(y>g)if(y<0.01)a=0.707106781,n=0,i=0.707106781;else n=Math.sqrt(y),a=w/n,i=A/n;else if(g<0.01)a=0.707106781,n=0.707106781,i=0;else i=Math.sqrt(g),a=v/i,n=A/i;return this.set(a,n,i,t),this}let u=Math.sqrt((m-p)*(m-p)+(l-x)*(l-x)+(d-h)*(d-h));if(Math.abs(u)<0.001)u=1;return this.x=(m-p)/u,this.y=(l-x)/u,this.z=(d-h)/u,this.w=Math.acos((c+f+b-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(We(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this.z=e.z+(t.z-e.z)*a,this.w=e.w+(t.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jo extends Wa{constructor(e=1,t=1,a={}){super();a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},a),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=a.depth,this.scissor=new $e(0,0,e,t),this.scissorTest=!1,this.viewport=new $e(0,0,e,t);let n={width:e,height:t,depth:a.depth},i=new gt(n);this.textures=[];let s=a.count;for(let r=0;r<s;r++)this.textures[r]=i.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(e!==null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,a=1){if(this.width!==e||this.height!==t||this.depth!==a){this.width=e,this.height=t,this.depth=a;for(let n=0,i=this.textures.length;n<i;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=a,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,a=e.textures.length;t<a;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ki(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null)this.depthTexture=e.depthTexture.clone();return this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ka extends Jo{constructor(e=1,t=1,a={}){super(e,t,a);this.isWebGLRenderTarget=!0}}class Vs extends gt{constructor(e=null,t=1,a=1,n=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:a,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ko extends gt{constructor(e=null,t=1,a=1,n=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:a,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kt{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t+=3)this.expandByPoint($t.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,a=e.count;t<a;t++)this.expandByPoint($t.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let a=$t.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let a=e.geometry;if(a!==void 0){let i=a.getAttribute("position");if(t===!0&&i!==void 0&&e.isInstancedMesh!==!0)for(let s=0,r=i.count;s<r;s++){if(e.isMesh===!0)e.getVertexPosition(s,$t);else $t.fromBufferAttribute(i,s);$t.applyMatrix4(e.matrixWorld),this.expandByPoint($t)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Zi.copy(e.boundingBox)}else{if(a.boundingBox===null)a.computeBoundingBox();Zi.copy(a.boundingBox)}Zi.applyMatrix4(e.matrixWorld),this.union(Zi)}}let n=e.children;for(let i=0,s=n.length;i<s;i++)this.expandByObject(n[i],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$t),$t.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,a;if(e.normal.x>0)t=e.normal.x*this.min.x,a=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,a=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z;return t<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(di),Qi.subVectors(this.max,di),En.subVectors(e.a,di),An.subVectors(e.b,di),Tn.subVectors(e.c,di),Da.subVectors(An,En),Fa.subVectors(Tn,An),an.subVectors(En,Tn);let t=[0,-Da.z,Da.y,0,-Fa.z,Fa.y,0,-an.z,an.y,Da.z,0,-Da.x,Fa.z,0,-Fa.x,an.z,0,-an.x,-Da.y,Da.x,0,-Fa.y,Fa.x,0,-an.y,an.x,0];if(!Sr(t,En,An,Tn,Qi))return!1;if(t=[1,0,0,0,1,0,0,0,1],!Sr(t,En,An,Tn,Qi))return!1;return $i.crossVectors(Da,Fa),t=[$i.x,$i.y,$i.z],Sr(t,En,An,Tn,Qi)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$t).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize($t).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return xa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xa),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var xa=[new P,new P,new P,new P,new P,new P,new P,new P],$t=new P,Zi=new kt,En=new P,An=new P,Tn=new P,Da=new P,Fa=new P,an=new P,di=new P,Qi=new P,$i=new P,nn=new P;function Sr(e,t,a,n,i){for(let s=0,r=e.length-3;s<=r;s+=3){nn.fromArray(e,s);let o=i.x*Math.abs(nn.x)+i.y*Math.abs(nn.y)+i.z*Math.abs(nn.z),c=t.dot(nn),h=a.dot(nn),l=n.dot(nn);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>o)return!1}return!0}var xf=new kt,fi=new P,Er=new P;class Wt{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let a=this.center;if(t!==void 0)a.copy(t);else xf.setFromPoints(e).getCenter(a);let n=0;for(let i=0,s=e.length;i<s;i++)n=Math.max(n,a.distanceToSquared(e[i]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let a=this.center.distanceToSquared(e);if(t.copy(e),a>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fi.subVectors(e,this.center);let t=fi.lengthSq();if(t>this.radius*this.radius){let a=Math.sqrt(t),n=(a-this.radius)*0.5;this.center.addScaledVector(fi,n/a),this.radius+=n}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Er.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fi.copy(e.center).add(Er)),this.expandByPoint(fi.copy(e.center).sub(Er));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var ya=new P,Ar=new P,es=new P,La=new P,Tr=new P,ts=new P,Rr=new P;class $n{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ya)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let a=t.dot(this.direction);if(a<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ya.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return ya.copy(this.origin).addScaledVector(this.direction,t),ya.distanceToSquared(e)}distanceSqToSegment(e,t,a,n){Ar.copy(e).add(t).multiplyScalar(0.5),es.copy(t).sub(e).normalize(),La.copy(this.origin).sub(Ar);let i=e.distanceTo(t)*0.5,s=-this.direction.dot(es),r=La.dot(this.direction),o=-La.dot(es),c=La.lengthSq(),h=Math.abs(1-s*s),l,d,f,p;if(h>0)if(l=s*o-r,d=s*r-o,p=i*h,l>=0)if(d>=-p)if(d<=p){let x=1/h;l*=x,d*=x,f=l*(l+s*d+2*r)+d*(s*l+d+2*o)+c}else d=i,l=Math.max(0,-(s*d+r)),f=-l*l+d*(d+2*o)+c;else d=-i,l=Math.max(0,-(s*d+r)),f=-l*l+d*(d+2*o)+c;else if(d<=-p)l=Math.max(0,-(-s*i+r)),d=l>0?-i:Math.min(Math.max(-i,-o),i),f=-l*l+d*(d+2*o)+c;else if(d<=p)l=0,d=Math.min(Math.max(-i,-o),i),f=d*(d+2*o)+c;else l=Math.max(0,-(s*i+r)),d=l>0?i:Math.min(Math.max(-i,-o),i),f=-l*l+d*(d+2*o)+c;else d=s>0?-i:i,l=Math.max(0,-(s*d+r)),f=-l*l+d*(d+2*o)+c;if(a)a.copy(this.origin).addScaledVector(this.direction,l);if(n)n.copy(Ar).addScaledVector(es,d);return f}intersectSphere(e,t){ya.subVectors(e.center,this.origin);let a=ya.dot(this.direction),n=ya.dot(ya)-a*a,i=e.radius*e.radius;if(n>i)return null;let s=Math.sqrt(i-n),r=a-s,o=a+s;if(o<0)return null;if(r<0)return this.at(o,t);return this.at(r,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let a=-(this.origin.dot(e.normal)+e.constant)/t;return a>=0?a:null}intersectPlane(e,t){let a=this.distanceToPlane(e);if(a===null)return null;return this.at(a,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let a,n,i,s,r,o,c=1/this.direction.x,h=1/this.direction.y,l=1/this.direction.z,d=this.origin;if(c>=0)a=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c;else a=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c;if(h>=0)i=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h;else i=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h;if(a>s||i>n)return null;if(i>a||isNaN(a))a=i;if(s<n||isNaN(n))n=s;if(l>=0)r=(e.min.z-d.z)*l,o=(e.max.z-d.z)*l;else r=(e.max.z-d.z)*l,o=(e.min.z-d.z)*l;if(a>o||r>n)return null;if(r>a||a!==a)a=r;if(o<n||n!==n)n=o;if(n<0)return null;return this.at(a>=0?a:n,t)}intersectsBox(e){return this.intersectBox(e,ya)!==null}intersectTriangle(e,t,a,n,i){Tr.subVectors(t,e),ts.subVectors(a,e),Rr.crossVectors(Tr,ts);let s=this.direction.dot(Rr),r;if(s>0){if(n)return null;r=1}else if(s<0)r=-1,s=-s;else return null;La.subVectors(this.origin,e);let o=r*this.direction.dot(ts.crossVectors(La,ts));if(o<0)return null;let c=r*this.direction.dot(Tr.cross(La));if(c<0)return null;if(o+c>s)return null;let h=-r*La.dot(Rr);if(h<0)return null;return this.at(h/s,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class je{constructor(e,t,a,n,i,s,r,o,c,h,l,d,f,p,x,m){if(je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,a,n,i,s,r,o,c,h,l,d,f,p,x,m)}set(e,t,a,n,i,s,r,o,c,h,l,d,f,p,x,m){let b=this.elements;return b[0]=e,b[4]=t,b[8]=a,b[12]=n,b[1]=i,b[5]=s,b[9]=r,b[13]=o,b[2]=c,b[6]=h,b[10]=l,b[14]=d,b[3]=f,b[7]=p,b[11]=x,b[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new je().fromArray(this.elements)}copy(e){let t=this.elements,a=e.elements;return t[0]=a[0],t[1]=a[1],t[2]=a[2],t[3]=a[3],t[4]=a[4],t[5]=a[5],t[6]=a[6],t[7]=a[7],t[8]=a[8],t[9]=a[9],t[10]=a[10],t[11]=a[11],t[12]=a[12],t[13]=a[13],t[14]=a[14],t[15]=a[15],this}copyPosition(e){let t=this.elements,a=e.elements;return t[12]=a[12],t[13]=a[13],t[14]=a[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,a){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this}makeBasis(e,t,a){return this.set(e.x,t.x,a.x,0,e.y,t.y,a.y,0,e.z,t.z,a.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,a=e.elements,n=1/Rn.setFromMatrixColumn(e,0).length(),i=1/Rn.setFromMatrixColumn(e,1).length(),s=1/Rn.setFromMatrixColumn(e,2).length();return t[0]=a[0]*n,t[1]=a[1]*n,t[2]=a[2]*n,t[3]=0,t[4]=a[4]*i,t[5]=a[5]*i,t[6]=a[6]*i,t[7]=0,t[8]=a[8]*s,t[9]=a[9]*s,t[10]=a[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:a,y:n,z:i}=e,s=Math.cos(a),r=Math.sin(a),o=Math.cos(n),c=Math.sin(n),h=Math.cos(i),l=Math.sin(i);if(e.order==="XYZ"){let d=s*h,f=s*l,p=r*h,x=r*l;t[0]=o*h,t[4]=-o*l,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-r*o,t[2]=x-d*c,t[6]=p+f*c,t[10]=s*o}else if(e.order==="YXZ"){let d=o*h,f=o*l,p=c*h,x=c*l;t[0]=d+x*r,t[4]=p*r-f,t[8]=s*c,t[1]=s*l,t[5]=s*h,t[9]=-r,t[2]=f*r-p,t[6]=x+d*r,t[10]=s*o}else if(e.order==="ZXY"){let d=o*h,f=o*l,p=c*h,x=c*l;t[0]=d-x*r,t[4]=-s*l,t[8]=p+f*r,t[1]=f+p*r,t[5]=s*h,t[9]=x-d*r,t[2]=-s*c,t[6]=r,t[10]=s*o}else if(e.order==="ZYX"){let d=s*h,f=s*l,p=r*h,x=r*l;t[0]=o*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=o*l,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=r*o,t[10]=s*o}else if(e.order==="YZX"){let d=s*o,f=s*c,p=r*o,x=r*c;t[0]=o*h,t[4]=x-d*l,t[8]=p*l+f,t[1]=l,t[5]=s*h,t[9]=-r*h,t[2]=-c*h,t[6]=f*l+p,t[10]=d-x*l}else if(e.order==="XZY"){let d=s*o,f=s*c,p=r*o,x=r*c;t[0]=o*h,t[4]=-l,t[8]=c*h,t[1]=d*l+x,t[5]=s*h,t[9]=f*l-p,t[2]=p*l-f,t[6]=r*h,t[10]=x*l+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yf,e,vf)}lookAt(e,t,a){let n=this.elements;if(Bt.subVectors(e,t),Bt.lengthSq()===0)Bt.z=1;if(Bt.normalize(),Ua.crossVectors(a,Bt),Ua.lengthSq()===0){if(Math.abs(a.z)===1)Bt.x+=0.0001;else Bt.z+=0.0001;Bt.normalize(),Ua.crossVectors(a,Bt)}return Ua.normalize(),as.crossVectors(Bt,Ua),n[0]=Ua.x,n[4]=as.x,n[8]=Bt.x,n[1]=Ua.y,n[5]=as.y,n[9]=Bt.y,n[2]=Ua.z,n[6]=as.z,n[10]=Bt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let a=e.elements,n=t.elements,i=this.elements,s=a[0],r=a[4],o=a[8],c=a[12],h=a[1],l=a[5],d=a[9],f=a[13],p=a[2],x=a[6],m=a[10],b=a[14],u=a[3],M=a[7],y=a[11],g=a[15],w=n[0],v=n[4],A=n[8],I=n[12],_=n[1],S=n[5],R=n[9],U=n[13],F=n[2],z=n[6],Y=n[10],H=n[14],X=n[3],C=n[7],j=n[11],q=n[15];return i[0]=s*w+r*_+o*F+c*X,i[4]=s*v+r*S+o*z+c*C,i[8]=s*A+r*R+o*Y+c*j,i[12]=s*I+r*U+o*H+c*q,i[1]=h*w+l*_+d*F+f*X,i[5]=h*v+l*S+d*z+f*C,i[9]=h*A+l*R+d*Y+f*j,i[13]=h*I+l*U+d*H+f*q,i[2]=p*w+x*_+m*F+b*X,i[6]=p*v+x*S+m*z+b*C,i[10]=p*A+x*R+m*Y+b*j,i[14]=p*I+x*U+m*H+b*q,i[3]=u*w+M*_+y*F+g*X,i[7]=u*v+M*S+y*z+g*C,i[11]=u*A+M*R+y*Y+g*j,i[15]=u*I+M*U+y*H+g*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],a=e[4],n=e[8],i=e[12],s=e[1],r=e[5],o=e[9],c=e[13],h=e[2],l=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],b=e[15];return p*(+i*o*l-n*c*l-i*r*d+a*c*d+n*r*f-a*o*f)+x*(+t*o*f-t*c*d+i*s*d-n*s*f+n*c*h-i*o*h)+m*(+t*c*l-t*r*f-i*s*l+a*s*f+i*r*h-a*c*h)+b*(-n*r*h-t*o*l+t*r*d+n*s*l-a*s*d+a*o*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,a){let n=this.elements;if(e.isVector3)n[12]=e.x,n[13]=e.y,n[14]=e.z;else n[12]=e,n[13]=t,n[14]=a;return this}invert(){let e=this.elements,t=e[0],a=e[1],n=e[2],i=e[3],s=e[4],r=e[5],o=e[6],c=e[7],h=e[8],l=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],b=e[15],u=l*m*c-x*d*c+x*o*f-r*m*f-l*o*b+r*d*b,M=p*d*c-h*m*c-p*o*f+s*m*f+h*o*b-s*d*b,y=h*x*c-p*l*c+p*r*f-s*x*f-h*r*b+s*l*b,g=p*l*o-h*x*o-p*r*d+s*x*d+h*r*m-s*l*m,w=t*u+a*M+n*y+i*g;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/w;return e[0]=u*v,e[1]=(x*d*i-l*m*i-x*n*f+a*m*f+l*n*b-a*d*b)*v,e[2]=(r*m*i-x*o*i+x*n*c-a*m*c-r*n*b+a*o*b)*v,e[3]=(l*o*i-r*d*i-l*n*c+a*d*c+r*n*f-a*o*f)*v,e[4]=M*v,e[5]=(h*m*i-p*d*i+p*n*f-t*m*f-h*n*b+t*d*b)*v,e[6]=(p*o*i-s*m*i-p*n*c+t*m*c+s*n*b-t*o*b)*v,e[7]=(s*d*i-h*o*i+h*n*c-t*d*c-s*n*f+t*o*f)*v,e[8]=y*v,e[9]=(p*l*i-h*x*i-p*a*f+t*x*f+h*a*b-t*l*b)*v,e[10]=(s*x*i-p*r*i+p*a*c-t*x*c-s*a*b+t*r*b)*v,e[11]=(h*r*i-s*l*i-h*a*c+t*l*c+s*a*f-t*r*f)*v,e[12]=g*v,e[13]=(h*x*n-p*l*n+p*a*d-t*x*d-h*a*m+t*l*m)*v,e[14]=(p*r*n-s*x*n-p*a*o+t*x*o+s*a*m-t*r*m)*v,e[15]=(s*l*n-h*r*n+h*a*o-t*l*o-s*a*d+t*r*d)*v,this}scale(e){let t=this.elements,{x:a,y:n,z:i}=e;return t[0]*=a,t[4]*=n,t[8]*=i,t[1]*=a,t[5]*=n,t[9]*=i,t[2]*=a,t[6]*=n,t[10]*=i,t[3]*=a,t[7]*=n,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],a=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,a,n))}makeTranslation(e,t,a){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,a,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),a=Math.sin(e);return this.set(1,0,0,0,0,t,-a,0,0,a,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),a=Math.sin(e);return this.set(t,0,a,0,0,1,0,0,-a,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),a=Math.sin(e);return this.set(t,-a,0,0,a,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let a=Math.cos(t),n=Math.sin(t),i=1-a,{x:s,y:r,z:o}=e,c=i*s,h=i*r;return this.set(c*s+a,c*r-n*o,c*o+n*r,0,c*r+n*o,h*r+a,h*o-n*s,0,c*o-n*r,h*o+n*s,i*o*o+a,0,0,0,0,1),this}makeScale(e,t,a){return this.set(e,0,0,0,0,t,0,0,0,0,a,0,0,0,0,1),this}makeShear(e,t,a,n,i,s){return this.set(1,a,i,0,e,1,s,0,t,n,1,0,0,0,0,1),this}compose(e,t,a){let n=this.elements,{_x:i,_y:s,_z:r,_w:o}=t,c=i+i,h=s+s,l=r+r,d=i*c,f=i*h,p=i*l,x=s*h,m=s*l,b=r*l,u=o*c,M=o*h,y=o*l,{x:g,y:w,z:v}=a;return n[0]=(1-(x+b))*g,n[1]=(f+y)*g,n[2]=(p-M)*g,n[3]=0,n[4]=(f-y)*w,n[5]=(1-(d+b))*w,n[6]=(m+u)*w,n[7]=0,n[8]=(p+M)*v,n[9]=(m-u)*v,n[10]=(1-(d+x))*v,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,a){let n=this.elements,i=Rn.set(n[0],n[1],n[2]).length(),s=Rn.set(n[4],n[5],n[6]).length(),r=Rn.set(n[8],n[9],n[10]).length();if(this.determinant()<0)i=-i;e.x=n[12],e.y=n[13],e.z=n[14],ea.copy(this);let c=1/i,h=1/s,l=1/r;return ea.elements[0]*=c,ea.elements[1]*=c,ea.elements[2]*=c,ea.elements[4]*=h,ea.elements[5]*=h,ea.elements[6]*=h,ea.elements[8]*=l,ea.elements[9]*=l,ea.elements[10]*=l,t.setFromRotationMatrix(ea),a.x=i,a.y=s,a.z=r,this}makePerspective(e,t,a,n,i,s,r=2000,o=!1){let c=this.elements,h=2*i/(t-e),l=2*i/(a-n),d=(t+e)/(t-e),f=(a+n)/(a-n),p,x;if(o)p=i/(s-i),x=s*i/(s-i);else if(r===2000)p=-(s+i)/(s-i),x=-2*s*i/(s-i);else if(r===2001)p=-s/(s-i),x=-s*i/(s-i);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=l,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,a,n,i,s,r=2000,o=!1){let c=this.elements,h=2/(t-e),l=2/(a-n),d=-(t+e)/(t-e),f=-(a+n)/(a-n),p,x;if(o)p=1/(s-i),x=s/(s-i);else if(r===2000)p=-2/(s-i),x=-(s+i)/(s-i);else if(r===2001)p=-1/(s-i),x=-i/(s-i);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=l,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,a=e.elements;for(let n=0;n<16;n++)if(t[n]!==a[n])return!1;return!0}fromArray(e,t=0){for(let a=0;a<16;a++)this.elements[a]=e[a+t];return this}toArray(e=[],t=0){let a=this.elements;return e[t]=a[0],e[t+1]=a[1],e[t+2]=a[2],e[t+3]=a[3],e[t+4]=a[4],e[t+5]=a[5],e[t+6]=a[6],e[t+7]=a[7],e[t+8]=a[8],e[t+9]=a[9],e[t+10]=a[10],e[t+11]=a[11],e[t+12]=a[12],e[t+13]=a[13],e[t+14]=a[14],e[t+15]=a[15],e}}var Rn=new P,ea=new je,yf=new P(0,0,0),vf=new P(1,1,1),Ua=new P,as=new P,Bt=new P,zc=new je,jc=new sa;class Yt{constructor(e=0,t=0,a=0,n=Yt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=a,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,a,n=this._order){return this._x=e,this._y=t,this._z=a,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,a=!0){let n=e.elements,i=n[0],s=n[4],r=n[8],o=n[1],c=n[5],h=n[9],l=n[2],d=n[6],f=n[10];switch(t){case"XYZ":if(this._y=Math.asin(We(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,i);else this._x=Math.atan2(d,c),this._z=0;break;case"YXZ":if(this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(r,f),this._z=Math.atan2(o,c);else this._y=Math.atan2(-l,i),this._z=0;break;case"ZXY":if(this._x=Math.asin(We(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-l,f),this._z=Math.atan2(-s,c);else this._y=0,this._z=Math.atan2(o,i);break;case"ZYX":if(this._y=Math.asin(-We(l,-1,1)),Math.abs(l)<0.9999999)this._x=Math.atan2(d,f),this._z=Math.atan2(o,i);else this._x=0,this._z=Math.atan2(-s,c);break;case"YZX":if(this._z=Math.asin(We(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-h,c),this._y=Math.atan2(-l,i);else this._x=0,this._y=Math.atan2(r,f);break;case"XZY":if(this._z=Math.asin(-We(s,-1,1)),Math.abs(s)<0.9999999)this._x=Math.atan2(d,c),this._y=Math.atan2(r,i);else this._x=Math.atan2(-h,f),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,a===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,a){return zc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zc,t,a)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jc.setFromEuler(this),this.setFromQuaternion(jc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yt.DEFAULT_ORDER="XYZ";class Xs{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var _f=0,Bc=new P,In=new sa,va=new je,ns=new P,ui=new P,Mf=new P,wf=new sa,Gc=new P(1,0,0),Hc=new P(0,1,0),Wc=new P(0,0,1),Vc={type:"added"},Sf={type:"removed"},Cn={type:"childadded",child:null},Ir={type:"childremoved",child:null};class it extends Wa{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=it.DEFAULT_UP.clone();let e=new P,t=new Yt,a=new sa,n=new P(1,1,1);function i(){a.setFromEuler(t,!1)}function s(){t.setFromQuaternion(a,void 0,!1)}t._onChange(i),a._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new je},normalMatrix:{value:new Ge}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=it.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=it.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return In.setFromAxisAngle(e,t),this.quaternion.multiply(In),this}rotateOnWorldAxis(e,t){return In.setFromAxisAngle(e,t),this.quaternion.premultiply(In),this}rotateX(e){return this.rotateOnAxis(Gc,e)}rotateY(e){return this.rotateOnAxis(Hc,e)}rotateZ(e){return this.rotateOnAxis(Wc,e)}translateOnAxis(e,t){return Bc.copy(e).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gc,e)}translateY(e){return this.translateOnAxis(Hc,e)}translateZ(e){return this.translateOnAxis(Wc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(va.copy(this.matrixWorld).invert())}lookAt(e,t,a){if(e.isVector3)ns.copy(e);else ns.set(e,t,a);let n=this.parent;if(this.updateWorldMatrix(!0,!1),ui.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)va.lookAt(ui,ns,this.up);else va.lookAt(ns,ui,this.up);if(this.quaternion.setFromRotationMatrix(va),n)va.extractRotation(n.matrixWorld),In.setFromRotationMatrix(va),this.quaternion.premultiply(In.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vc),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sf),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),va.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),va.multiply(e.parent.matrixWorld);return e.applyMatrix4(va),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vc),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let a=0,n=this.children.length;a<n;a++){let s=this.children[a].getObjectByProperty(e,t);if(s!==void 0)return s}return}getObjectsByProperty(e,t,a=[]){if(this[e]===t)a.push(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].getObjectsByProperty(e,t,a);return a}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ui,e,Mf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ui,wf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let a=0,n=t.length;a<n;a++)t[a].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let a=0,n=t.length;a<n;a++)t[a].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let a=0,n=t.length;a<n;a++)t[a].updateMatrixWorld(e)}updateWorldMatrix(e,t){let a=this.parent;if(e===!0&&a!==null)a.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(t===!0){let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==="string",a={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let n={};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.castShadow===!0)n.castShadow=!0;if(this.receiveShadow===!0)n.receiveShadow=!0;if(this.visible===!1)n.visible=!1;if(this.frustumCulled===!1)n.frustumCulled=!1;if(this.renderOrder!==0)n.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)n.userData=this.userData;if(n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1)n.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)n.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map((r)=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map((r)=>({...r})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)n.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)n.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)n.boundingBox=this.boundingBox.toJSON()}function i(r,o){if(r[o.uuid]===void 0)r[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)n.background=this.background.toJSON();else if(this.background.isTexture)n.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)n.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){n.geometry=i(e.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let o=r.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let l=o[c];i(e.shapes,l)}else i(e.shapes,o)}}if(this.isSkinnedMesh){if(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)i(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let o=0,c=this.material.length;o<c;o++)r.push(i(e.materials,this.material[o]));n.material=r}else n.material=i(e.materials,this.material);if(this.children.length>0){n.children=[];for(let r=0;r<this.children.length;r++)n.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let r=0;r<this.animations.length;r++){let o=this.animations[r];n.animations.push(i(e.animations,o))}}if(t){let r=s(e.geometries),o=s(e.materials),c=s(e.textures),h=s(e.images),l=s(e.shapes),d=s(e.skeletons),f=s(e.animations),p=s(e.nodes);if(r.length>0)a.geometries=r;if(o.length>0)a.materials=o;if(c.length>0)a.textures=c;if(h.length>0)a.images=h;if(l.length>0)a.shapes=l;if(d.length>0)a.skeletons=d;if(f.length>0)a.animations=f;if(p.length>0)a.nodes=p}return a.object=n,a;function s(r){let o=[];for(let c in r){let h=r[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let a=0;a<e.children.length;a++){let n=e.children[a];this.add(n.clone())}return this}}it.DEFAULT_UP=new P(0,1,0);it.DEFAULT_MATRIX_AUTO_UPDATE=!0;it.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ta=new P,_a=new P,Cr=new P,Ma=new P,kn=new P,Nn=new P,Xc=new P,kr=new P,Nr=new P,Pr=new P,Dr=new $e,Fr=new $e,Lr=new $e;class Ht{constructor(e=new P,t=new P,a=new P){this.a=e,this.b=t,this.c=a}static getNormal(e,t,a,n){n.subVectors(a,t),ta.subVectors(e,t),n.cross(ta);let i=n.lengthSq();if(i>0)return n.multiplyScalar(1/Math.sqrt(i));return n.set(0,0,0)}static getBarycoord(e,t,a,n,i){ta.subVectors(n,t),_a.subVectors(a,t),Cr.subVectors(e,t);let s=ta.dot(ta),r=ta.dot(_a),o=ta.dot(Cr),c=_a.dot(_a),h=_a.dot(Cr),l=s*c-r*r;if(l===0)return i.set(0,0,0),null;let d=1/l,f=(c*o-r*h)*d,p=(s*h-r*o)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,a,n){if(this.getBarycoord(e,t,a,n,Ma)===null)return!1;return Ma.x>=0&&Ma.y>=0&&Ma.x+Ma.y<=1}static getInterpolation(e,t,a,n,i,s,r,o){if(this.getBarycoord(e,t,a,n,Ma)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(i,Ma.x),o.addScaledVector(s,Ma.y),o.addScaledVector(r,Ma.z),o}static getInterpolatedAttribute(e,t,a,n,i,s){return Dr.setScalar(0),Fr.setScalar(0),Lr.setScalar(0),Dr.fromBufferAttribute(e,t),Fr.fromBufferAttribute(e,a),Lr.fromBufferAttribute(e,n),s.setScalar(0),s.addScaledVector(Dr,i.x),s.addScaledVector(Fr,i.y),s.addScaledVector(Lr,i.z),s}static isFrontFacing(e,t,a,n){return ta.subVectors(a,t),_a.subVectors(e,t),ta.cross(_a).dot(n)<0?!0:!1}set(e,t,a){return this.a.copy(e),this.b.copy(t),this.c.copy(a),this}setFromPointsAndIndices(e,t,a,n){return this.a.copy(e[t]),this.b.copy(e[a]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,a,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,a),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ta.subVectors(this.c,this.b),_a.subVectors(this.a,this.b),ta.cross(_a).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Ht.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ht.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,a,n,i){return Ht.getInterpolation(e,this.a,this.b,this.c,t,a,n,i)}containsPoint(e){return Ht.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ht.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let a=this.a,n=this.b,i=this.c,s,r;kn.subVectors(n,a),Nn.subVectors(i,a),kr.subVectors(e,a);let o=kn.dot(kr),c=Nn.dot(kr);if(o<=0&&c<=0)return t.copy(a);Nr.subVectors(e,n);let h=kn.dot(Nr),l=Nn.dot(Nr);if(h>=0&&l<=h)return t.copy(n);let d=o*l-h*c;if(d<=0&&o>=0&&h<=0)return s=o/(o-h),t.copy(a).addScaledVector(kn,s);Pr.subVectors(e,i);let f=kn.dot(Pr),p=Nn.dot(Pr);if(p>=0&&f<=p)return t.copy(i);let x=f*c-o*p;if(x<=0&&c>=0&&p<=0)return r=c/(c-p),t.copy(a).addScaledVector(Nn,r);let m=h*p-f*l;if(m<=0&&l-h>=0&&f-p>=0)return Xc.subVectors(i,n),r=(l-h)/(l-h+(f-p)),t.copy(n).addScaledVector(Xc,r);let b=1/(m+x+d);return s=x*b,r=d*b,t.copy(a).addScaledVector(kn,s).addScaledVector(Nn,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var ml={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oa={h:0,s:0,l:0},is={h:0,s:0,l:0};function Ur(e,t,a){if(a<0)a+=1;if(a>1)a-=1;if(a<0.16666666666666666)return e+(t-e)*6*a;if(a<0.5)return t;if(a<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-a);return e}class ke{constructor(e,t,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,a)}set(e,t,a){if(t===void 0&&a===void 0){let n=e;if(n&&n.isColor)this.copy(n);else if(typeof n==="number")this.setHex(n);else if(typeof n==="string")this.setStyle(n)}else this.setRGB(e,t,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,a,n=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=a,Ye.colorSpaceToWorking(this,n),this}setHSL(e,t,a,n=Ye.workingColorSpace){if(e=Wo(e,1),t=We(t,0,1),a=We(a,0,1),t===0)this.r=this.g=this.b=a;else{let i=a<=0.5?a*(1+t):a+t-a*t,s=2*a-i;this.r=Ur(s,i,e+0.3333333333333333),this.g=Ur(s,i,e),this.b=Ur(s,i,e-0.3333333333333333)}return Ye.colorSpaceToWorking(this,n),this}setStyle(e,t="srgb"){function a(i){if(i===void 0)return;if(parseFloat(i)<1)console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,s=n[1],r=n[2];switch(s){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return a(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return a(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return a(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let i=n[1],s=i.length;if(s===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,t);else if(s===6)return this.setHex(parseInt(i,16),t);else console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let a=ml[e.toLowerCase()];if(a!==void 0)this.setHex(a,t);else console.warn("THREE.Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ea(e.r),this.g=Ea(e.g),this.b=Ea(e.b),this}copyLinearToSRGB(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Ye.workingToColorSpace(It.copy(this),e),Math.round(We(It.r*255,0,255))*65536+Math.round(We(It.g*255,0,255))*256+Math.round(We(It.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(It.copy(this),t);let{r:a,g:n,b:i}=It,s=Math.max(a,n,i),r=Math.min(a,n,i),o,c,h=(r+s)/2;if(r===s)o=0,c=0;else{let l=s-r;switch(c=h<=0.5?l/(s+r):l/(2-s-r),s){case a:o=(n-i)/l+(n<i?6:0);break;case n:o=(i-a)/l+2;break;case i:o=(a-n)/l+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e="srgb"){Ye.workingToColorSpace(It.copy(this),e);let{r:t,g:a,b:n}=It;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${a.toFixed(3)} ${n.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(a*255)},${Math.round(n*255)})`}offsetHSL(e,t,a){return this.getHSL(Oa),this.setHSL(Oa.h+e,Oa.s+t,Oa.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,a){return this.r=e.r+(t.r-e.r)*a,this.g=e.g+(t.g-e.g)*a,this.b=e.b+(t.b-e.b)*a,this}lerpHSL(e,t){this.getHSL(Oa),e.getHSL(is);let a=wi(Oa.h,is.h,t),n=wi(Oa.s,is.s,t),i=wi(Oa.l,is.l,t);return this.setHSL(a,n,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,a=this.g,n=this.b,i=e.elements;return this.r=i[0]*t+i[3]*a+i[6]*n,this.g=i[1]*t+i[4]*a+i[7]*n,this.b=i[2]*t+i[5]*a+i[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var It=new ke;ke.NAMES=ml;var Ef=0;class Nt extends Wa{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=na(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let a=e[t];if(a===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(n&&n.isColor)n.set(a);else if(n&&n.isVector3&&(a&&a.isVector3))n.copy(a);else this[t]=a}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(a.uuid=this.uuid,a.type=this.type,this.name!=="")a.name=this.name;if(this.color&&this.color.isColor)a.color=this.color.getHex();if(this.roughness!==void 0)a.roughness=this.roughness;if(this.metalness!==void 0)a.metalness=this.metalness;if(this.sheen!==void 0)a.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)a.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)a.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)a.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)a.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)a.specular=this.specular.getHex();if(this.specularIntensity!==void 0)a.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)a.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)a.shininess=this.shininess;if(this.clearcoat!==void 0)a.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)a.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)a.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)a.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)a.dispersion=this.dispersion;if(this.iridescence!==void 0)a.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)a.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)a.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)a.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)a.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)a.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)a.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)a.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)a.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)a.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)a.lightMap=this.lightMap.toJSON(e).uuid,a.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)a.aoMap=this.aoMap.toJSON(e).uuid,a.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)a.bumpMap=this.bumpMap.toJSON(e).uuid,a.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)a.normalMap=this.normalMap.toJSON(e).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)a.displacementMap=this.displacementMap.toJSON(e).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)a.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)a.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)a.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)a.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)a.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)a.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(a.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)a.combine=this.combine}if(this.envMapRotation!==void 0)a.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)a.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)a.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)a.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)a.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)a.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)a.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)a.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)a.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)a.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)a.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)a.size=this.size;if(this.shadowSide!==null)a.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)a.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)a.blending=this.blending;if(this.side!==0)a.side=this.side;if(this.vertexColors===!0)a.vertexColors=!0;if(this.opacity<1)a.opacity=this.opacity;if(this.transparent===!0)a.transparent=!0;if(this.blendSrc!==204)a.blendSrc=this.blendSrc;if(this.blendDst!==205)a.blendDst=this.blendDst;if(this.blendEquation!==100)a.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)a.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)a.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)a.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)a.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)a.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)a.depthFunc=this.depthFunc;if(this.depthTest===!1)a.depthTest=this.depthTest;if(this.depthWrite===!1)a.depthWrite=this.depthWrite;if(this.colorWrite===!1)a.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)a.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)a.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)a.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)a.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)a.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)a.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)a.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)a.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)a.rotation=this.rotation;if(this.polygonOffset===!0)a.polygonOffset=!0;if(this.polygonOffsetFactor!==0)a.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)a.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)a.linewidth=this.linewidth;if(this.dashSize!==void 0)a.dashSize=this.dashSize;if(this.gapSize!==void 0)a.gapSize=this.gapSize;if(this.scale!==void 0)a.scale=this.scale;if(this.dithering===!0)a.dithering=!0;if(this.alphaTest>0)a.alphaTest=this.alphaTest;if(this.alphaHash===!0)a.alphaHash=!0;if(this.alphaToCoverage===!0)a.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)a.premultipliedAlpha=!0;if(this.forceSinglePass===!0)a.forceSinglePass=!0;if(this.wireframe===!0)a.wireframe=!0;if(this.wireframeLinewidth>1)a.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")a.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")a.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)a.flatShading=!0;if(this.visible===!1)a.visible=!1;if(this.toneMapped===!1)a.toneMapped=!1;if(this.fog===!1)a.fog=!1;if(Object.keys(this.userData).length>0)a.userData=this.userData;function n(i){let s=[];for(let r in i){let o=i[r];delete o.metadata,s.push(o)}return s}if(t){let i=n(e.textures),s=n(e.images);if(i.length>0)a.textures=i;if(s.length>0)a.images=s}return a}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,a=null;if(t!==null){let n=t.length;a=Array(n);for(let i=0;i!==n;++i)a[i]=t[i].clone()}return this.clippingPlanes=a,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class Tt extends Nt{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var yt=new P,ss=new Ce,Af=0;class xt{constructor(e,t,a=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Af++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=a,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,a){e*=this.itemSize,a*=t.itemSize;for(let n=0,i=this.itemSize;n<i;n++)this.array[e+n]=t.array[a+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,a=this.count;t<a;t++)ss.fromBufferAttribute(this,t),ss.applyMatrix3(e),this.setXY(t,ss.x,ss.y);else if(this.itemSize===3)for(let t=0,a=this.count;t<a;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,a=this.count;t<a;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,a=this.count;t<a;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,a=this.count;t<a;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let a=this.array[e*this.itemSize+t];if(this.normalized)a=aa(a,this.array);return a}setComponent(e,t,a){if(this.normalized)a=tt(a,this.array);return this.array[e*this.itemSize+t]=a,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=aa(t,this.array);return t}setX(e,t){if(this.normalized)t=tt(t,this.array);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=aa(t,this.array);return t}setY(e,t){if(this.normalized)t=tt(t,this.array);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=aa(t,this.array);return t}setZ(e,t){if(this.normalized)t=tt(t,this.array);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=aa(t,this.array);return t}setW(e,t){if(this.normalized)t=tt(t,this.array);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,a){if(e*=this.itemSize,this.normalized)t=tt(t,this.array),a=tt(a,this.array);return this.array[e+0]=t,this.array[e+1]=a,this}setXYZ(e,t,a,n){if(e*=this.itemSize,this.normalized)t=tt(t,this.array),a=tt(a,this.array),n=tt(n,this.array);return this.array[e+0]=t,this.array[e+1]=a,this.array[e+2]=n,this}setXYZW(e,t,a,n,i){if(e*=this.itemSize,this.normalized)t=tt(t,this.array),a=tt(a,this.array),n=tt(n,this.array),i=tt(i,this.array);return this.array[e+0]=t,this.array[e+1]=a,this.array[e+2]=n,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")e.name=this.name;if(this.usage!==35044)e.usage=this.usage;return e}}class qs extends xt{constructor(e,t,a){super(new Uint16Array(e),t,a)}}class Js extends xt{constructor(e,t,a){super(new Uint32Array(e),t,a)}}class Ze extends xt{constructor(e,t,a){super(new Float32Array(e),t,a)}}var Tf=0,Kt=new je,Or=new it,Pn=new P,Gt=new kt,bi=new kt,St=new P;class ht extends Wa{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=na(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((Xo(e))?Js:qs)(e,1);else this.index=e;return this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,a=0){this.groups.push({start:e,count:t,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let a=this.attributes.normal;if(a!==void 0){let i=new Ge().getNormalMatrix(e);a.applyNormalMatrix(i),a.needsUpdate=!0}let n=this.attributes.tangent;if(n!==void 0)n.transformDirection(e),n.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(e){return Kt.makeRotationFromQuaternion(e),this.applyMatrix4(Kt),this}rotateX(e){return Kt.makeRotationX(e),this.applyMatrix4(Kt),this}rotateY(e){return Kt.makeRotationY(e),this.applyMatrix4(Kt),this}rotateZ(e){return Kt.makeRotationZ(e),this.applyMatrix4(Kt),this}translate(e,t,a){return Kt.makeTranslation(e,t,a),this.applyMatrix4(Kt),this}scale(e,t,a){return Kt.makeScale(e,t,a),this.applyMatrix4(Kt),this}lookAt(e){return Or.lookAt(e),Or.updateMatrix(),this.applyMatrix4(Or.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pn).negate(),this.translate(Pn.x,Pn.y,Pn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let a=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];a.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ze(a,3))}else{let a=Math.min(e.length,t.count);for(let n=0;n<a;n++){let i=e[n];t.setXYZ(n,i.x,i.y,i.z||0)}if(e.length>t.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new kt;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let a=0,n=t.length;a<n;a++){let i=t[a];if(Gt.setFromBufferAttribute(i),this.morphTargetsRelative)St.addVectors(this.boundingBox.min,Gt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Gt.max),this.boundingBox.expandByPoint(St);else this.boundingBox.expandByPoint(Gt.min),this.boundingBox.expandByPoint(Gt.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Wt;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let a=this.boundingSphere.center;if(Gt.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];if(bi.setFromBufferAttribute(r),this.morphTargetsRelative)St.addVectors(Gt.min,bi.min),Gt.expandByPoint(St),St.addVectors(Gt.max,bi.max),Gt.expandByPoint(St);else Gt.expandByPoint(bi.min),Gt.expandByPoint(bi.max)}Gt.getCenter(a);let n=0;for(let i=0,s=e.count;i<s;i++)St.fromBufferAttribute(e,i),n=Math.max(n,a.distanceToSquared(St));if(t)for(let i=0,s=t.length;i<s;i++){let r=t[i],o=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++){if(St.fromBufferAttribute(r,c),o)Pn.fromBufferAttribute(e,c),St.add(Pn);n=Math.max(n,a.distanceToSquared(St))}}if(this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:a,normal:n,uv:i}=t;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new xt(new Float32Array(4*a.count),4));let s=this.getAttribute("tangent"),r=[],o=[];for(let A=0;A<a.count;A++)r[A]=new P,o[A]=new P;let c=new P,h=new P,l=new P,d=new Ce,f=new Ce,p=new Ce,x=new P,m=new P;function b(A,I,_){c.fromBufferAttribute(a,A),h.fromBufferAttribute(a,I),l.fromBufferAttribute(a,_),d.fromBufferAttribute(i,A),f.fromBufferAttribute(i,I),p.fromBufferAttribute(i,_),h.sub(c),l.sub(c),f.sub(d),p.sub(d);let S=1/(f.x*p.y-p.x*f.y);if(!isFinite(S))return;x.copy(h).multiplyScalar(p.y).addScaledVector(l,-f.y).multiplyScalar(S),m.copy(l).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(S),r[A].add(x),r[I].add(x),r[_].add(x),o[A].add(m),o[I].add(m),o[_].add(m)}let u=this.groups;if(u.length===0)u=[{start:0,count:e.count}];for(let A=0,I=u.length;A<I;++A){let _=u[A],{start:S,count:R}=_;for(let U=S,F=S+R;U<F;U+=3)b(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let M=new P,y=new P,g=new P,w=new P;function v(A){g.fromBufferAttribute(n,A),w.copy(g);let I=r[A];M.copy(I),M.sub(g.multiplyScalar(g.dot(I))).normalize(),y.crossVectors(w,I);let S=y.dot(o[A])<0?-1:1;s.setXYZW(A,M.x,M.y,M.z,S)}for(let A=0,I=u.length;A<I;++A){let _=u[A],{start:S,count:R}=_;for(let U=S,F=S+R;U<F;U+=3)v(e.getX(U+0)),v(e.getX(U+1)),v(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let a=this.getAttribute("normal");if(a===void 0)a=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",a);else for(let d=0,f=a.count;d<f;d++)a.setXYZ(d,0,0,0);let n=new P,i=new P,s=new P,r=new P,o=new P,c=new P,h=new P,l=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);n.fromBufferAttribute(t,p),i.fromBufferAttribute(t,x),s.fromBufferAttribute(t,m),h.subVectors(s,i),l.subVectors(n,i),h.cross(l),r.fromBufferAttribute(a,p),o.fromBufferAttribute(a,x),c.fromBufferAttribute(a,m),r.add(h),o.add(h),c.add(h),a.setXYZ(p,r.x,r.y,r.z),a.setXYZ(x,o.x,o.y,o.z),a.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)n.fromBufferAttribute(t,d+0),i.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,i),l.subVectors(n,i),h.cross(l),a.setXYZ(d+0,h.x,h.y,h.z),a.setXYZ(d+1,h.x,h.y,h.z),a.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,a=e.count;t<a;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(r,o){let{array:c,itemSize:h,normalized:l}=r,d=new c.constructor(o.length*h),f=0,p=0;for(let x=0,m=o.length;x<m;x++){if(r.isInterleavedBufferAttribute)f=o[x]*r.data.stride+r.offset;else f=o[x]*h;for(let b=0;b<h;b++)d[p++]=c[f++]}return new xt(d,h,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new ht,a=this.index.array,n=this.attributes;for(let r in n){let o=n[r],c=e(o,a);t.setAttribute(r,c)}let i=this.morphAttributes;for(let r in i){let o=[],c=i[r];for(let h=0,l=c.length;h<l;h++){let d=c[h],f=e(d,a);o.push(f)}t.morphAttributes[r]=o}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let r=0,o=s.length;r<o;r++){let c=s[r];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!=="")e.name=this.name;if(Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0){let o=this.parameters;for(let c in o)if(o[c]!==void 0)e[c]=o[c];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let a=this.attributes;for(let o in a){let c=a[o];e.data.attributes[o]=c.toJSON(e.data)}let n={},i=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let l=0,d=c.length;l<d;l++){let f=c[l];h.push(f.toJSON(e.data))}if(h.length>0)n[o]=h,i=!0}if(i)e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;if(s.length>0)e.data.groups=JSON.parse(JSON.stringify(s));let r=this.boundingSphere;if(r!==null)e.data.boundingSphere=r.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let a=e.index;if(a!==null)this.setIndex(a.clone());let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let i=e.morphAttributes;for(let c in i){let h=[],l=i[c];for(let d=0,f=l.length;d<f;d++)h.push(l[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let l=s[c];this.addGroup(l.start,l.count,l.materialIndex)}let r=e.boundingBox;if(r!==null)this.boundingBox=r.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var qc=new je,sn=new $n,rs=new Wt,Jc=new P,os=new P,cs=new P,hs=new P,zr=new P,ls=new P,Kc=new P,ds=new P;class qe extends it{constructor(e=new ht,t=new Tt){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,a=Object.keys(t);if(a.length>0){let n=t[a[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let r=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=i}}}}getVertexPosition(e,t){let a=this.geometry,n=a.attributes.position,i=a.morphAttributes.position,s=a.morphTargetsRelative;t.fromBufferAttribute(n,e);let r=this.morphTargetInfluences;if(i&&r){ls.set(0,0,0);for(let o=0,c=i.length;o<c;o++){let h=r[o],l=i[o];if(h===0)continue;if(zr.fromBufferAttribute(l,e),s)ls.addScaledVector(zr,h);else ls.addScaledVector(zr.sub(t),h)}t.add(ls)}return t}raycast(e,t){let a=this.geometry,n=this.material,i=this.matrixWorld;if(n===void 0)return;if(a.boundingSphere===null)a.computeBoundingSphere();if(rs.copy(a.boundingSphere),rs.applyMatrix4(i),sn.copy(e.ray).recast(e.near),rs.containsPoint(sn.origin)===!1){if(sn.intersectSphere(rs,Jc)===null)return;if(sn.origin.distanceToSquared(Jc)>(e.far-e.near)**2)return}if(qc.copy(i).invert(),sn.copy(e.ray).applyMatrix4(qc),a.boundingBox!==null){if(sn.intersectsBox(a.boundingBox)===!1)return}this._computeIntersections(e,t,sn)}_computeIntersections(e,t,a){let n,i=this.geometry,s=this.material,r=i.index,o=i.attributes.position,c=i.attributes.uv,h=i.attributes.uv1,l=i.attributes.normal,{groups:d,drawRange:f}=i;if(r!==null)if(Array.isArray(s))for(let p=0,x=d.length;p<x;p++){let m=d[p],b=s[m.materialIndex],u=Math.max(m.start,f.start),M=Math.min(r.count,Math.min(m.start+m.count,f.start+f.count));for(let y=u,g=M;y<g;y+=3){let w=r.getX(y),v=r.getX(y+1),A=r.getX(y+2);if(n=fs(this,b,e,a,c,h,l,w,v,A),n)n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,t.push(n)}}else{let p=Math.max(0,f.start),x=Math.min(r.count,f.start+f.count);for(let m=p,b=x;m<b;m+=3){let u=r.getX(m),M=r.getX(m+1),y=r.getX(m+2);if(n=fs(this,s,e,a,c,h,l,u,M,y),n)n.faceIndex=Math.floor(m/3),t.push(n)}}else if(o!==void 0)if(Array.isArray(s))for(let p=0,x=d.length;p<x;p++){let m=d[p],b=s[m.materialIndex],u=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=u,g=M;y<g;y+=3){let w=y,v=y+1,A=y+2;if(n=fs(this,b,e,a,c,h,l,w,v,A),n)n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,t.push(n)}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,b=x;m<b;m+=3){let u=m,M=m+1,y=m+2;if(n=fs(this,s,e,a,c,h,l,u,M,y),n)n.faceIndex=Math.floor(m/3),t.push(n)}}}}function Rf(e,t,a,n,i,s,r,o){let c;if(t.side===1)c=n.intersectTriangle(r,s,i,!0,o);else c=n.intersectTriangle(i,s,r,t.side===0,o);if(c===null)return null;ds.copy(o),ds.applyMatrix4(e.matrixWorld);let h=a.ray.origin.distanceTo(ds);if(h<a.near||h>a.far)return null;return{distance:h,point:ds.clone(),object:e}}function fs(e,t,a,n,i,s,r,o,c,h){e.getVertexPosition(o,os),e.getVertexPosition(c,cs),e.getVertexPosition(h,hs);let l=Rf(e,t,a,n,os,cs,hs,Kc);if(l){let d=new P;if(Ht.getBarycoord(Kc,os,cs,hs,d),i)l.uv=Ht.getInterpolatedAttribute(i,o,c,h,d,new Ce);if(s)l.uv1=Ht.getInterpolatedAttribute(s,o,c,h,d,new Ce);if(r){if(l.normal=Ht.getInterpolatedAttribute(r,o,c,h,d,new P),l.normal.dot(n.direction)>0)l.normal.multiplyScalar(-1)}let f={a:o,b:c,c:h,normal:new P,materialIndex:0};Ht.getNormal(os,cs,hs,f.normal),l.face=f,l.barycoord=d}return l}class Vt extends ht{constructor(e=1,t=1,a=1,n=1,i=1,s=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:a,widthSegments:n,heightSegments:i,depthSegments:s};let r=this;n=Math.floor(n),i=Math.floor(i),s=Math.floor(s);let o=[],c=[],h=[],l=[],d=0,f=0;p("z","y","x",-1,-1,a,t,e,s,i,0),p("z","y","x",1,-1,a,t,-e,s,i,1),p("x","z","y",1,1,e,a,t,n,s,2),p("x","z","y",1,-1,e,a,-t,n,s,3),p("x","y","z",1,-1,e,t,a,n,i,4),p("x","y","z",-1,-1,e,t,-a,n,i,5),this.setIndex(o),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(l,2));function p(x,m,b,u,M,y,g,w,v,A,I){let _=y/v,S=g/A,R=y/2,U=g/2,F=w/2,z=v+1,Y=A+1,H=0,X=0,C=new P;for(let j=0;j<Y;j++){let q=j*S-U;for(let L=0;L<z;L++){let W=L*_-R;C[x]=W*u,C[m]=q*M,C[b]=F,c.push(C.x,C.y,C.z),C[x]=0,C[m]=0,C[b]=w>0?1:-1,h.push(C.x,C.y,C.z),l.push(L/v),l.push(1-j/A),H+=1}}for(let j=0;j<A;j++)for(let q=0;q<v;q++){let L=d+q+z*j,W=d+q+z*(j+1),ie=d+(q+1)+z*(j+1),ae=d+(q+1)+z*j;o.push(L,W,ae),o.push(W,ie,ae),X+=6}r.addGroup(f,X,I),f+=X,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function fn(e){let t={};for(let a in e){t[a]={};for(let n in e[a]){let i=e[a][n];if(i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion))if(i.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[a][n]=null;else t[a][n]=i.clone();else if(Array.isArray(i))t[a][n]=i.slice();else t[a][n]=i}}return t}function Pt(e){let t={};for(let a=0;a<e.length;a++){let n=fn(e[a]);for(let i in n)t[i]=n[i]}return t}function If(e){let t=[];for(let a=0;a<e.length;a++)t.push(e[a].clone());return t}function Yo(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return Ye.workingColorSpace}var gl={clone:fn,merge:Pt},Cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zt extends Nt{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cf,this.fragmentShader=kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fn(e.uniforms),this.uniformsGroups=If(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;if(s&&s.isTexture)t.uniforms[n]={type:"t",value:s.toJSON(e).uuid};else if(s&&s.isColor)t.uniforms[n]={type:"c",value:s.getHex()};else if(s&&s.isVector2)t.uniforms[n]={type:"v2",value:s.toArray()};else if(s&&s.isVector3)t.uniforms[n]={type:"v3",value:s.toArray()};else if(s&&s.isVector4)t.uniforms[n]={type:"v4",value:s.toArray()};else if(s&&s.isMatrix3)t.uniforms[n]={type:"m3",value:s.toArray()};else if(s&&s.isMatrix4)t.uniforms[n]={type:"m4",value:s.toArray()};else t.uniforms[n]={value:s}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let a={};for(let n in this.extensions)if(this.extensions[n]===!0)a[n]=!0;if(Object.keys(a).length>0)t.extensions=a;return t}}class Ks extends it{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var za=new P,Yc=new Ce,Zc=new Ce;class mt extends Ks{constructor(e=50,t=1,a=0.1,n=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=on*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mi*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return on*2*Math.atan(Math.tan(Mi*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,a){za.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(za.x,za.y).multiplyScalar(-e/za.z),za.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),a.set(za.x,za.y).multiplyScalar(-e/za.z)}getViewSize(e,t){return this.getViewBounds(e,Yc,Zc),t.subVectors(Zc,Yc)}setViewOffset(e,t,a,n,i,s){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=n,this.view.width=i,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mi*0.5*this.fov)/this.zoom,a=2*t,n=this.aspect*a,i=-0.5*n,s=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:c}=s;i+=s.offsetX*n/o,t-=s.offsetY*a/c,n*=s.width/o,a*=s.height/c}let r=this.filmOffset;if(r!==0)i+=e*r/this.getFilmWidth();this.projectionMatrix.makePerspective(i,i+n,t,t-a,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var Dn=-90,Fn=1;class Zo extends it{constructor(e,t,a){super();this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new mt(Dn,Fn,e,t);n.layers=this.layers,this.add(n);let i=new mt(Dn,Fn,e,t);i.layers=this.layers,this.add(i);let s=new mt(Dn,Fn,e,t);s.layers=this.layers,this.add(s);let r=new mt(Dn,Fn,e,t);r.layers=this.layers,this.add(r);let o=new mt(Dn,Fn,e,t);o.layers=this.layers,this.add(o);let c=new mt(Dn,Fn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[a,n,i,s,r,o]=t;for(let c of t)this.remove(c);if(e===2000)a.up.set(0,1,0),a.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)a.up.set(0,-1,0),a.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:a,activeMipmapLevel:n}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[i,s,r,o,c,h]=this.children,l=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=a.texture.generateMipmaps;a.texture.generateMipmaps=!1,e.setRenderTarget(a,0,n),e.render(t,i),e.setRenderTarget(a,1,n),e.render(t,s),e.setRenderTarget(a,2,n),e.render(t,r),e.setRenderTarget(a,3,n),e.render(t,o),e.setRenderTarget(a,4,n),e.render(t,c),a.texture.generateMipmaps=x,e.setRenderTarget(a,5,n),e.render(t,h),e.setRenderTarget(l,d,f),e.xr.enabled=p,a.texture.needsPMREMUpdate=!0}}class Ys extends gt{constructor(e=[],t=301,a,n,i,s,r,o,c,h){super(e,t,a,n,i,s,r,o,c,h);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Qo extends ka{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let a={width:e,height:e,depth:1},n=[a,a,a,a,a,a];this.texture=new Ys(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let a={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new Vt(5,5,5),i=new Zt({name:"CubemapFromEquirect",uniforms:fn(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let s=new qe(n,i),r=t.minFilter;if(t.minFilter===1008)t.minFilter=1006;return new Zo(1,10,this).update(e,s),t.minFilter=r,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,a=!0,n=!0){let i=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,a,n);e.setRenderTarget(i)}}class Et extends it{constructor(){super();this.isGroup=!0,this.type="Group"}}var Nf={type:"move"};class Ni{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let a of e.hand.values())this._getHandJoint(t,a)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,a){let n=null,i=null,s=null,r=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,a),b=this._getHandJoint(c,x);if(m!==null)b.matrix.fromArray(m.transform.matrix),b.matrix.decompose(b.position,b.rotation,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=m.radius;b.visible=m!==null}let h=c.joints["index-finger-tip"],l=c.joints["thumb-tip"],d=h.position.distanceTo(l.position),f=0.02,p=0.005;if(c.inputState.pinching&&d>f+p)c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!c.inputState.pinching&&d<=f-p)c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(i=t.getPose(e.gripSpace,a),i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1}}if(r!==null){if(n=t.getPose(e.targetRaySpace,a),n===null&&i!==null)n=i;if(n!==null){if(r.matrix.fromArray(n.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,n.linearVelocity)r.hasLinearVelocity=!0,r.linearVelocity.copy(n.linearVelocity);else r.hasLinearVelocity=!1;if(n.angularVelocity)r.hasAngularVelocity=!0,r.angularVelocity.copy(n.angularVelocity);else r.hasAngularVelocity=!1;this.dispatchEvent(Nf)}}}if(r!==null)r.visible=n!==null;if(o!==null)o.visible=i!==null;if(c!==null)c.visible=s!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let a=new Et;a.matrixAutoUpdate=!1,a.visible=!1,e.joints[t.jointName]=a,e.add(a)}return e.joints[t.jointName]}}class Va extends it{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yt,this.environmentIntensity=1,this.environmentRotation=new Yt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){if(super.copy(e,t),e.background!==null)this.background=e.background.clone();if(e.environment!==null)this.environment=e.environment.clone();if(e.fog!==null)this.fog=e.fog.clone();if(this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null)this.overrideMaterial=e.overrideMaterial.clone();return this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)t.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)t.object.backgroundIntensity=this.backgroundIntensity;if(t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)t.object.environmentIntensity=this.environmentIntensity;return t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ei{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=na()}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,a){e*=this.stride,a*=t.stride;for(let n=0,i=this.stride;n<i;n++)this.array[e+n]=t.array[a+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=na();if(e.arrayBuffers[this.array.buffer._uuid]===void 0)e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),a=new this.constructor(t,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=na();if(e.arrayBuffers[this.array.buffer._uuid]===void 0)e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var Ft=new P;class ja{constructor(e,t,a,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=a,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,a=this.data.count;t<a;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,a=this.count;t<a;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,a=this.count;t<a;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}getComponent(e,t){let a=this.array[e*this.data.stride+this.offset+t];if(this.normalized)a=aa(a,this.array);return a}setComponent(e,t,a){if(this.normalized)a=tt(a,this.array);return this.data.array[e*this.data.stride+this.offset+t]=a,this}setX(e,t){if(this.normalized)t=tt(t,this.array);return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){if(this.normalized)t=tt(t,this.array);return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){if(this.normalized)t=tt(t,this.array);return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){if(this.normalized)t=tt(t,this.array);return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];if(this.normalized)t=aa(t,this.array);return t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];if(this.normalized)t=aa(t,this.array);return t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];if(this.normalized)t=aa(t,this.array);return t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];if(this.normalized)t=aa(t,this.array);return t}setXY(e,t,a){if(e=e*this.data.stride+this.offset,this.normalized)t=tt(t,this.array),a=tt(a,this.array);return this.data.array[e+0]=t,this.data.array[e+1]=a,this}setXYZ(e,t,a,n){if(e=e*this.data.stride+this.offset,this.normalized)t=tt(t,this.array),a=tt(a,this.array),n=tt(n,this.array);return this.data.array[e+0]=t,this.data.array[e+1]=a,this.data.array[e+2]=n,this}setXYZW(e,t,a,n,i){if(e=e*this.data.stride+this.offset,this.normalized)t=tt(t,this.array),a=tt(a,this.array),n=tt(n,this.array),i=tt(i,this.array);return this.data.array[e+0]=t,this.data.array[e+1]=a,this.data.array[e+2]=n,this.data.array[e+3]=i,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let a=0;a<this.count;a++){let n=a*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)t.push(this.data.array[n+i])}return new xt(new this.array.constructor(t),this.itemSize,this.normalized)}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.clone(e);return new ja(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let a=0;a<this.count;a++){let n=a*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)t.push(this.data.array[n+i])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class Pi extends Nt{constructor(e){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Ln,pi=new P,Un=new P,On=new P,zn=new Ce,mi=new Ce,xl=new je,us=new P,gi=new P,bs=new P,Qc=new Ce,jr=new Ce,$c=new Ce;class Zs extends it{constructor(e=new Pi){super();if(this.isSprite=!0,this.type="Sprite",Ln===void 0){Ln=new ht;let t=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),a=new ei(t,5);Ln.setIndex([0,1,2,0,2,3]),Ln.setAttribute("position",new ja(a,3,0,!1)),Ln.setAttribute("uv",new ja(a,2,3,!1))}this.geometry=Ln,this.material=e,this.center=new Ce(0.5,0.5),this.count=1}raycast(e,t){if(e.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(Un.setFromMatrixScale(this.matrixWorld),xl.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),On.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)Un.multiplyScalar(-On.z);let a=this.material.rotation,n,i;if(a!==0)i=Math.cos(a),n=Math.sin(a);let s=this.center;ps(us.set(-0.5,-0.5,0),On,s,Un,n,i),ps(gi.set(0.5,-0.5,0),On,s,Un,n,i),ps(bs.set(0.5,0.5,0),On,s,Un,n,i),Qc.set(0,0),jr.set(1,0),$c.set(1,1);let r=e.ray.intersectTriangle(us,gi,bs,!1,pi);if(r===null){if(ps(gi.set(-0.5,0.5,0),On,s,Un,n,i),jr.set(0,1),r=e.ray.intersectTriangle(us,bs,gi,!1,pi),r===null)return}let o=e.ray.origin.distanceTo(pi);if(o<e.near||o>e.far)return;t.push({distance:o,point:pi.clone(),uv:Ht.getInterpolation(pi,us,gi,bs,Qc,jr,$c,new Ce),face:null,object:this})}copy(e,t){if(super.copy(e,t),e.center!==void 0)this.center.copy(e.center);return this.material=e.material,this}}function ps(e,t,a,n,i,s){if(zn.subVectors(e,a).addScalar(0.5).multiply(n),i!==void 0)mi.x=s*zn.x-i*zn.y,mi.y=i*zn.x+s*zn.y;else mi.copy(zn);e.copy(t),e.x+=mi.x,e.y+=mi.y,e.applyMatrix4(xl)}var eh=new P,th=new $e,ah=new $e,Pf=new P,nh=new je,ms=new P,Br=new Wt,ih=new je,Gr=new $n;class Qs extends qe{constructor(e,t){super(e,t);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;if(this.boundingBox===null)this.boundingBox=new kt;this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let a=0;a<t.count;a++)this.getVertexPosition(a,ms),this.boundingBox.expandByPoint(ms)}computeBoundingSphere(){let e=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new Wt;this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let a=0;a<t.count;a++)this.getVertexPosition(a,ms),this.boundingSphere.expandByPoint(ms)}copy(e,t){if(super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null)this.boundingBox=e.boundingBox.clone();if(e.boundingSphere!==null)this.boundingSphere=e.boundingSphere.clone();return this}raycast(e,t){let a=this.material,n=this.matrixWorld;if(a===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Br.copy(this.boundingSphere),Br.applyMatrix4(n),e.ray.intersectsSphere(Br)===!1)return;if(ih.copy(n).invert(),Gr.copy(e.ray).applyMatrix4(ih),this.boundingBox!==null){if(Gr.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(e,t,Gr)}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){if(this.skeleton=e,t===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld;this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new $e,t=this.geometry.attributes.skinWeight;for(let a=0,n=t.count;a<n;a++){e.fromBufferAttribute(t,a);let i=1/e.manhattanLength();if(i!==1/0)e.multiplyScalar(i);else e.set(1,0,0,0);t.setXYZW(a,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let a=this.skeleton,n=this.geometry;th.fromBufferAttribute(n.attributes.skinIndex,e),ah.fromBufferAttribute(n.attributes.skinWeight,e),eh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let i=0;i<4;i++){let s=ah.getComponent(i);if(s!==0){let r=th.getComponent(i);nh.multiplyMatrices(a.bones[r].matrixWorld,a.boneInverses[r]),t.addScaledVector(Pf.copy(eh).applyMatrix4(nh),s)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Di extends it{constructor(){super();this.isBone=!0,this.type="Bone"}}class $s extends gt{constructor(e=null,t=1,a=1,n,i,s,r,o,c=1003,h=1003,l,d){super(null,s,r,o,c,h,n,i,l,d);this.isDataTexture=!0,this.image={data:e,width:t,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var sh=new je,Df=new je;class Fi{constructor(e=[],t=[]){this.uuid=na(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let a=0,n=this.bones.length;a<n;a++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let a=new je;if(this.bones[e])a.copy(this.bones[e].matrixWorld).invert();this.boneInverses.push(a)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let a=this.bones[e];if(a)a.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let a=this.bones[e];if(a){if(a.parent&&a.parent.isBone)a.matrix.copy(a.parent.matrixWorld).invert(),a.matrix.multiply(a.matrixWorld);else a.matrix.copy(a.matrixWorld);a.matrix.decompose(a.position,a.quaternion,a.scale)}}}update(){let e=this.bones,t=this.boneInverses,a=this.boneMatrices,n=this.boneTexture;for(let i=0,s=e.length;i<s;i++){let r=e[i]?e[i].matrixWorld:Df;sh.multiplyMatrices(r,t[i]),sh.toArray(a,i*16)}if(n!==null)n.needsUpdate=!0}clone(){return new Fi(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let a=new $s(t,e,e,1023,1015);return a.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=a,this}getBoneByName(e){for(let t=0,a=this.bones.length;t<a;t++){let n=this.bones[t];if(n.name===e)return n}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(e,t){this.uuid=e.uuid;for(let a=0,n=e.bones.length;a<n;a++){let i=e.bones[a],s=t[i];if(s===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",i),s=new Di;this.bones.push(s),this.boneInverses.push(new je().fromArray(e.boneInverses[a]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,a=this.boneInverses;for(let n=0,i=t.length;n<i;n++){let s=t[n];e.bones.push(s.uuid);let r=a[n];e.boneInverses.push(r.toArray())}return e}}class cn extends xt{constructor(e,t,a,n=1){super(e,t,a);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var jn=new je,rh=new je,gs=[],oh=new kt,Ff=new je,xi=new qe,yi=new Wt;class ti extends qe{constructor(e,t,a){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new cn(new Float32Array(a*16),16),this.instanceColor=null,this.morphTexture=null,this.count=a,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<a;n++)this.setMatrixAt(n,Ff)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new kt;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let a=0;a<t;a++)this.getMatrixAt(a,jn),oh.copy(e.boundingBox).applyMatrix4(jn),this.boundingBox.union(oh)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Wt;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let a=0;a<t;a++)this.getMatrixAt(a,jn),yi.copy(e.boundingSphere).applyMatrix4(jn),this.boundingSphere.union(yi)}copy(e,t){if(super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null)this.morphTexture=e.morphTexture.clone();if(e.instanceColor!==null)this.instanceColor=e.instanceColor.clone();if(this.count=e.count,e.boundingBox!==null)this.boundingBox=e.boundingBox.clone();if(e.boundingSphere!==null)this.boundingSphere=e.boundingSphere.clone();return this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let a=t.morphTargetInfluences,n=this.morphTexture.source.data.data,i=a.length+1,s=e*i+1;for(let r=0;r<a.length;r++)a[r]=n[s+r]}raycast(e,t){let a=this.matrixWorld,n=this.count;if(xi.geometry=this.geometry,xi.material=this.material,xi.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(yi.copy(this.boundingSphere),yi.applyMatrix4(a),e.ray.intersectsSphere(yi)===!1)return;for(let i=0;i<n;i++){this.getMatrixAt(i,jn),rh.multiplyMatrices(a,jn),xi.matrixWorld=rh,xi.raycast(e,gs);for(let s=0,r=gs.length;s<r;s++){let o=gs[s];o.instanceId=i,o.object=this,t.push(o)}gs.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new cn(new Float32Array(this.instanceMatrix.count*3).fill(1),3);t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let a=t.morphTargetInfluences,n=a.length+1;if(this.morphTexture===null)this.morphTexture=new $s(new Float32Array(n*this.count),n,this.count,1028,1015);let i=this.morphTexture.source.data.data,s=0;for(let c=0;c<a.length;c++)s+=a[c];let r=this.geometry.morphTargetsRelative?1:1-s,o=n*e;i[o]=r,i.set(a,o+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var Hr=new P,Lf=new P,Uf=new Ge;class Sa{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,a,n){return this.normal.set(e,t,a),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,a){let n=Hr.subVectors(a,t).cross(Lf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let a=e.delta(Hr),n=this.normal.dot(a);if(n===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let i=-(e.start.dot(this.normal)+this.constant)/n;if(i<0||i>1)return null;return t.copy(e.start).addScaledVector(a,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return t<0&&a>0||a<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let a=t||Uf.getNormalMatrix(e),n=this.coplanarPoint(Hr).applyMatrix4(e),i=this.normal.applyMatrix3(a).normalize();return this.constant=-n.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var rn=new Wt,Of=new Ce(0.5,0.5),xs=new P;class Li{constructor(e=new Sa,t=new Sa,a=new Sa,n=new Sa,i=new Sa,s=new Sa){this.planes=[e,t,a,n,i,s]}set(e,t,a,n,i,s){let r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(a),r[3].copy(n),r[4].copy(i),r[5].copy(s),this}copy(e){let t=this.planes;for(let a=0;a<6;a++)t[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,t=2000,a=!1){let n=this.planes,i=e.elements,s=i[0],r=i[1],o=i[2],c=i[3],h=i[4],l=i[5],d=i[6],f=i[7],p=i[8],x=i[9],m=i[10],b=i[11],u=i[12],M=i[13],y=i[14],g=i[15];if(n[0].setComponents(c-s,f-h,b-p,g-u).normalize(),n[1].setComponents(c+s,f+h,b+p,g+u).normalize(),n[2].setComponents(c+r,f+l,b+x,g+M).normalize(),n[3].setComponents(c-r,f-l,b-x,g-M).normalize(),a)n[4].setComponents(o,d,m,y).normalize(),n[5].setComponents(c-o,f-d,b-m,g-y).normalize();else if(n[4].setComponents(c-o,f-d,b-m,g-y).normalize(),t===2000)n[5].setComponents(c+o,f+d,b+m,g+y).normalize();else if(t===2001)n[5].setComponents(o,d,m,y).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();rn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();rn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rn)}intersectsSprite(e){rn.center.set(0,0,0);let t=Of.distanceTo(e.center);return rn.radius=0.7071067811865476+t,rn.applyMatrix4(e.matrixWorld),this.intersectsSphere(rn)}intersectsSphere(e){let t=this.planes,a=e.center,n=-e.radius;for(let i=0;i<6;i++)if(t[i].distanceToPoint(a)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let a=0;a<6;a++){let n=t[a];if(xs.x=n.normal.x>0?e.max.x:e.min.x,xs.y=n.normal.y>0?e.max.y:e.min.y,xs.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(xs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let a=0;a<6;a++)if(t[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ui extends Nt{constructor(e){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var Es=new P,As=new P,ch=new je,vi=new $n,ys=new Wt,Wr=new P,hh=new P;class ai extends it{constructor(e=new ht,t=new Ui){super();this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,a=[0];for(let n=1,i=t.count;n<i;n++)Es.fromBufferAttribute(t,n-1),As.fromBufferAttribute(t,n),a[n]=a[n-1],a[n]+=Es.distanceTo(As);e.setAttribute("lineDistance",new Ze(a,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let a=this.geometry,n=this.matrixWorld,i=e.params.Line.threshold,s=a.drawRange;if(a.boundingSphere===null)a.computeBoundingSphere();if(ys.copy(a.boundingSphere),ys.applyMatrix4(n),ys.radius+=i,e.ray.intersectsSphere(ys)===!1)return;ch.copy(n).invert(),vi.copy(e.ray).applyMatrix4(ch);let r=i/((this.scale.x+this.scale.y+this.scale.z)/3),o=r*r,c=this.isLineSegments?2:1,h=a.index,d=a.attributes.position;if(h!==null){let f=Math.max(0,s.start),p=Math.min(h.count,s.start+s.count);for(let x=f,m=p-1;x<m;x+=c){let b=h.getX(x),u=h.getX(x+1),M=vs(this,e,vi,o,b,u,x);if(M)t.push(M)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),b=vs(this,e,vi,o,x,m,p-1);if(b)t.push(b)}}else{let f=Math.max(0,s.start),p=Math.min(d.count,s.start+s.count);for(let x=f,m=p-1;x<m;x+=c){let b=vs(this,e,vi,o,x,x+1,x);if(b)t.push(b)}if(this.isLineLoop){let x=vs(this,e,vi,o,p-1,f,p-1);if(x)t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,a=Object.keys(t);if(a.length>0){let n=t[a[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let r=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=i}}}}}function vs(e,t,a,n,i,s,r){let o=e.geometry.attributes.position;if(Es.fromBufferAttribute(o,i),As.fromBufferAttribute(o,s),a.distanceSqToSegment(Es,As,Wr,hh)>n)return;Wr.applyMatrix4(e.matrixWorld);let h=t.ray.origin.distanceTo(Wr);if(h<t.near||h>t.far)return;return{distance:h,point:hh.clone().applyMatrix4(e.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:e}}var lh=new P,dh=new P;class er extends ai{constructor(e,t){super(e,t);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,a=[];for(let n=0,i=t.count;n<i;n+=2)lh.fromBufferAttribute(t,n),dh.fromBufferAttribute(t,n+1),a[n]=n===0?0:a[n-1],a[n+1]=a[n]+lh.distanceTo(dh);e.setAttribute("lineDistance",new Ze(a,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class tr extends ai{constructor(e,t){super(e,t);this.isLineLoop=!0,this.type="LineLoop"}}class Oi extends Nt{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var fh=new je,Zr=new $n,_s=new Wt,Ms=new P;class ar extends it{constructor(e=new ht,t=new Oi){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let a=this.geometry,n=this.matrixWorld,i=e.params.Points.threshold,s=a.drawRange;if(a.boundingSphere===null)a.computeBoundingSphere();if(_s.copy(a.boundingSphere),_s.applyMatrix4(n),_s.radius+=i,e.ray.intersectsSphere(_s)===!1)return;fh.copy(n).invert(),Zr.copy(e.ray).applyMatrix4(fh);let r=i/((this.scale.x+this.scale.y+this.scale.z)/3),o=r*r,c=a.index,l=a.attributes.position;if(c!==null){let d=Math.max(0,s.start),f=Math.min(c.count,s.start+s.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Ms.fromBufferAttribute(l,m),uh(Ms,m,o,n,e,t,this)}}else{let d=Math.max(0,s.start),f=Math.min(l.count,s.start+s.count);for(let p=d,x=f;p<x;p++)Ms.fromBufferAttribute(l,p),uh(Ms,p,o,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,a=Object.keys(t);if(a.length>0){let n=t[a[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let r=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=i}}}}}function uh(e,t,a,n,i,s,r){let o=Zr.distanceSqToPoint(e);if(o<a){let c=new P;Zr.closestPointToPoint(e,c),c.applyMatrix4(n);let h=i.ray.origin.distanceTo(c);if(h<i.near||h>i.far)return;s.push({distance:h,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class ba extends gt{constructor(e,t,a,n,i,s,r,o,c){super(e,t,a,n,i,s,r,o,c);this.isCanvasTexture=!0,this.needsUpdate=!0}}class nr extends gt{constructor(e,t,a=1014,n,i,s,r=1003,o=1003,c,h=1026,l=1){if(h!==1026&&h!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:l};super(d,n,i,s,r,o,h,a,c);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ki(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);if(this.compareFunction!==null)t.compareFunction=this.compareFunction;return t}}class ir extends gt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class zi extends ht{constructor(e=1,t=1,a=4,n=8,i=1){super();this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:a,radialSegments:n,heightSegments:i},t=Math.max(0,t),a=Math.max(1,Math.floor(a)),n=Math.max(3,Math.floor(n)),i=Math.max(1,Math.floor(i));let s=[],r=[],o=[],c=[],h=t/2,l=Math.PI/2*e,d=t,f=2*l+d,p=a*2+i,x=n+1,m=new P,b=new P;for(let u=0;u<=p;u++){let M=0,y=0,g=0,w=0;if(u<=a){let I=u/a,_=I*Math.PI/2;y=-h-e*Math.cos(_),g=e*Math.sin(_),w=-e*Math.cos(_),M=I*l}else if(u<=a+i){let I=(u-a)/i;y=-h+I*t,g=e,w=0,M=l+I*d}else{let I=(u-a-i)/a,_=I*Math.PI/2;y=h+e*Math.sin(_),g=e*Math.cos(_),w=e*Math.sin(_),M=l+d+I*l}let v=Math.max(0,Math.min(1,M/f)),A=0;if(u===0)A=0.5/n;else if(u===p)A=-0.5/n;for(let I=0;I<=n;I++){let _=I/n,S=_*Math.PI*2,R=Math.sin(S),U=Math.cos(S);b.x=-g*U,b.y=y,b.z=g*R,r.push(b.x,b.y,b.z),m.set(-g*U,w,g*R),m.normalize(),o.push(m.x,m.y,m.z),c.push(_+A,v)}if(u>0){let I=(u-1)*x;for(let _=0;_<n;_++){let S=I+_,R=I+_+1,U=u*x+_,F=u*x+_+1;s.push(S,R,U),s.push(R,F,U)}}}this.setIndex(s),this.setAttribute("position",new Ze(r,3)),this.setAttribute("normal",new Ze(o,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zi(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class un extends ht{constructor(e=1,t=32,a=0,n=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:a,thetaLength:n},t=Math.max(3,t);let i=[],s=[],r=[],o=[],c=new P,h=new Ce;s.push(0,0,0),r.push(0,0,1),o.push(0.5,0.5);for(let l=0,d=3;l<=t;l++,d+=3){let f=a+l/t*n;c.x=e*Math.cos(f),c.y=e*Math.sin(f),s.push(c.x,c.y,c.z),r.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,o.push(h.x,h.y)}for(let l=1;l<=t;l++)i.push(l,l+1,0);this.setIndex(i),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(r,3)),this.setAttribute("uv",new Ze(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new un(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class bn extends ht{constructor(e=1,t=1,a=1,n=32,i=1,s=!1,r=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:a,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:o};let c=this;n=Math.floor(n),i=Math.floor(i);let h=[],l=[],d=[],f=[],p=0,x=[],m=a/2,b=0;if(u(),s===!1){if(e>0)M(!0);if(t>0)M(!1)}this.setIndex(h),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function u(){let y=new P,g=new P,w=0,v=(t-e)/a;for(let A=0;A<=i;A++){let I=[],_=A/i,S=_*(t-e)+e;for(let R=0;R<=n;R++){let U=R/n,F=U*o+r,z=Math.sin(F),Y=Math.cos(F);g.x=S*z,g.y=-_*a+m,g.z=S*Y,l.push(g.x,g.y,g.z),y.set(z,v,Y).normalize(),d.push(y.x,y.y,y.z),f.push(U,1-_),I.push(p++)}x.push(I)}for(let A=0;A<n;A++)for(let I=0;I<i;I++){let _=x[I][A],S=x[I+1][A],R=x[I+1][A+1],U=x[I][A+1];if(e>0||I!==0)h.push(_,S,U),w+=3;if(t>0||I!==i-1)h.push(S,R,U),w+=3}c.addGroup(b,w,0),b+=w}function M(y){let g=p,w=new Ce,v=new P,A=0,I=y===!0?e:t,_=y===!0?1:-1;for(let R=1;R<=n;R++)l.push(0,m*_,0),d.push(0,_,0),f.push(0.5,0.5),p++;let S=p;for(let R=0;R<=n;R++){let F=R/n*o+r,z=Math.cos(F),Y=Math.sin(F);v.x=I*Y,v.y=m*_,v.z=I*z,l.push(v.x,v.y,v.z),d.push(0,_,0),w.x=z*0.5+0.5,w.y=Y*0.5*_+0.5,f.push(w.x,w.y),p++}for(let R=0;R<n;R++){let U=g+R,F=S+R;if(y===!0)h.push(F,F+1,U);else h.push(F+1,F,U);A+=3}c.addGroup(b,A,y===!0?1:2),b+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class $o{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let a=this.getUtoTmapping(e);return this.getPoint(a,t)}getPoints(e=5){let t=[];for(let a=0;a<=e;a++)t.push(this.getPoint(a/e));return t}getSpacedPoints(e=5){let t=[];for(let a=0;a<=e;a++)t.push(this.getPointAt(a/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],a,n=this.getPoint(0),i=0;t.push(0);for(let s=1;s<=e;s++)a=this.getPoint(s/e),i+=a.distanceTo(n),t.push(i),n=a;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let a=this.getLengths(),n=0,i=a.length,s;if(t)s=t;else s=e*a[i-1];let r=0,o=i-1,c;while(r<=o)if(n=Math.floor(r+(o-r)/2),c=a[n]-s,c<0)r=n+1;else if(c>0)o=n-1;else{o=n;break}if(n=o,a[n]===s)return n/(i-1);let h=a[n],d=a[n+1]-h,f=(s-h)/d;return(n+f)/(i-1)}getTangent(e,t){let n=e-0.0001,i=e+0.0001;if(n<0)n=0;if(i>1)i=1;let s=this.getPoint(n),r=this.getPoint(i),o=t||(s.isVector2?new Ce:new P);return o.copy(r).sub(s).normalize(),o}getTangentAt(e,t){let a=this.getUtoTmapping(e);return this.getTangent(a,t)}computeFrenetFrames(e,t=!1){let a=new P,n=[],i=[],s=[],r=new P,o=new je;for(let f=0;f<=e;f++){let p=f/e;n[f]=this.getTangentAt(p,new P)}i[0]=new P,s[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),l=Math.abs(n[0].y),d=Math.abs(n[0].z);if(h<=c)c=h,a.set(1,0,0);if(l<=c)c=l,a.set(0,1,0);if(d<=c)a.set(0,0,1);r.crossVectors(n[0],a).normalize(),i[0].crossVectors(n[0],r),s[0].crossVectors(n[0],i[0]);for(let f=1;f<=e;f++){if(i[f]=i[f-1].clone(),s[f]=s[f-1].clone(),r.crossVectors(n[f-1],n[f]),r.length()>Number.EPSILON){r.normalize();let p=Math.acos(We(n[f-1].dot(n[f]),-1,1));i[f].applyMatrix4(o.makeRotationAxis(r,p))}s[f].crossVectors(n[f],i[f])}if(t===!0){let f=Math.acos(We(i[0].dot(i[e]),-1,1));if(f/=e,n[0].dot(r.crossVectors(i[0],i[e]))>0)f=-f;for(let p=1;p<=e;p++)i[p].applyMatrix4(o.makeRotationAxis(n[p],f*p)),s[p].crossVectors(n[p],i[p])}return{tangents:n,normals:i,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function ec(){let e=0,t=0,a=0,n=0;function i(s,r,o,c){e=s,t=o,a=-3*s+3*r-2*o-c,n=2*s-2*r+o+c}return{initCatmullRom:function(s,r,o,c,h){i(r,o,h*(o-s),h*(c-r))},initNonuniformCatmullRom:function(s,r,o,c,h,l,d){let f=(r-s)/h-(o-s)/(h+l)+(o-r)/l,p=(o-r)/l-(c-r)/(l+d)+(c-o)/d;f*=l,p*=l,i(r,o,f,p)},calc:function(s){let r=s*s,o=r*s;return e+t*s+a*r+n*o}}}var ws=new P,Vr=new ec,Xr=new ec,qr=new ec;class sr extends $o{constructor(e=[],t=!1,a="centripetal",n=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=a,this.tension=n}getPoint(e,t=new P){let a=t,n=this.points,i=n.length,s=(i-(this.closed?0:1))*e,r=Math.floor(s),o=s-r;if(this.closed)r+=r>0?0:(Math.floor(Math.abs(r)/i)+1)*i;else if(o===0&&r===i-1)r=i-2,o=1;let c,h;if(this.closed||r>0)c=n[(r-1)%i];else ws.subVectors(n[0],n[1]).add(n[0]),c=ws;let l=n[r%i],d=n[(r+1)%i];if(this.closed||r+2<i)h=n[(r+2)%i];else ws.subVectors(n[i-1],n[i-2]).add(n[i-1]),h=ws;if(this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?0.5:0.25,p=Math.pow(c.distanceToSquared(l),f),x=Math.pow(l.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);if(x<0.0001)x=1;if(p<0.0001)p=x;if(m<0.0001)m=x;Vr.initNonuniformCatmullRom(c.x,l.x,d.x,h.x,p,x,m),Xr.initNonuniformCatmullRom(c.y,l.y,d.y,h.y,p,x,m),qr.initNonuniformCatmullRom(c.z,l.z,d.z,h.z,p,x,m)}else if(this.curveType==="catmullrom")Vr.initCatmullRom(c.x,l.x,d.x,h.x,this.tension),Xr.initCatmullRom(c.y,l.y,d.y,h.y,this.tension),qr.initCatmullRom(c.z,l.z,d.z,h.z,this.tension);return a.set(Vr.calc(o),Xr.calc(o),qr.calc(o)),a}copy(e){super.copy(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,a=this.points.length;t<a;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){let n=e.points[t];this.points.push(new P().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class ji extends ht{constructor(e=[new Ce(0,-0.5),new Ce(0.5,0),new Ce(0,0.5)],t=12,a=0,n=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:a,phiLength:n},t=Math.floor(t),n=We(n,0,Math.PI*2);let i=[],s=[],r=[],o=[],c=[],h=1/t,l=new P,d=new Ce,f=new P,p=new P,x=new P,m=0,b=0;for(let u=0;u<=e.length-1;u++)switch(u){case 0:m=e[u+1].x-e[u].x,b=e[u+1].y-e[u].y,f.x=b*1,f.y=-m,f.z=b*0,x.copy(f),f.normalize(),o.push(f.x,f.y,f.z);break;case e.length-1:o.push(x.x,x.y,x.z);break;default:m=e[u+1].x-e[u].x,b=e[u+1].y-e[u].y,f.x=b*1,f.y=-m,f.z=b*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),o.push(f.x,f.y,f.z),x.copy(p)}for(let u=0;u<=t;u++){let M=a+u*h*n,y=Math.sin(M),g=Math.cos(M);for(let w=0;w<=e.length-1;w++){l.x=e[w].x*y,l.y=e[w].y,l.z=e[w].x*g,s.push(l.x,l.y,l.z),d.x=u/t,d.y=w/(e.length-1),r.push(d.x,d.y);let v=o[3*w+0]*y,A=o[3*w+1],I=o[3*w+0]*g;c.push(v,A,I)}}for(let u=0;u<t;u++)for(let M=0;M<e.length-1;M++){let y=M+u*e.length,g=y,w=y+e.length,v=y+e.length+1,A=y+1;i.push(g,w,A),i.push(v,A,w)}this.setIndex(i),this.setAttribute("position",new Ze(s,3)),this.setAttribute("uv",new Ze(r,2)),this.setAttribute("normal",new Ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ji(e.points,e.segments,e.phiStart,e.phiLength)}}class pa extends ht{constructor(e=1,t=1,a=1,n=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:a,heightSegments:n};let i=e/2,s=t/2,r=Math.floor(a),o=Math.floor(n),c=r+1,h=o+1,l=e/r,d=t/o,f=[],p=[],x=[],m=[];for(let b=0;b<h;b++){let u=b*d-s;for(let M=0;M<c;M++){let y=M*l-i;p.push(y,-u,0),x.push(0,0,1),m.push(M/r),m.push(1-b/o)}}for(let b=0;b<o;b++)for(let u=0;u<r;u++){let M=u+c*b,y=u+c*(b+1),g=u+1+c*(b+1),w=u+1+c*b;f.push(M,y,w),f.push(y,g,w)}this.setIndex(f),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pa(e.width,e.height,e.widthSegments,e.heightSegments)}}class Bi extends ht{constructor(e=1,t=0.4,a=12,n=48,i=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:a,tubularSegments:n,arc:i},a=Math.floor(a),n=Math.floor(n);let s=[],r=[],o=[],c=[],h=new P,l=new P,d=new P;for(let f=0;f<=a;f++)for(let p=0;p<=n;p++){let x=p/n*i,m=f/a*Math.PI*2;l.x=(e+t*Math.cos(m))*Math.cos(x),l.y=(e+t*Math.cos(m))*Math.sin(x),l.z=t*Math.sin(m),r.push(l.x,l.y,l.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(l,h).normalize(),o.push(d.x,d.y,d.z),c.push(p/n),c.push(f/a)}for(let f=1;f<=a;f++)for(let p=1;p<=n;p++){let x=(n+1)*f+p-1,m=(n+1)*(f-1)+p-1,b=(n+1)*(f-1)+p,u=(n+1)*f+p;s.push(x,m,u),s.push(m,b,u)}this.setIndex(s),this.setAttribute("position",new Ze(r,3)),this.setAttribute("normal",new Ze(o,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class rr extends Nt{constructor(e){super();this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ke(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class ra extends Nt{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class vt extends ra{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return We(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+0.4*t)/(1-0.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class or extends Nt{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class tc extends Nt{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ac extends Nt{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ss(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function zf(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function jf(e){function t(i,s){return e[i]-e[s]}let a=e.length,n=Array(a);for(let i=0;i!==a;++i)n[i]=i;return n.sort(t),n}function bh(e,t,a){let n=e.length,i=new e.constructor(n);for(let s=0,r=0;r!==n;++s){let o=a[s]*t;for(let c=0;c!==t;++c)i[r++]=e[o+c]}return i}function yl(e,t,a,n){let i=1,s=e[0];while(s!==void 0&&s[n]===void 0)s=e[i++];if(s===void 0)return;let r=s[n];if(r===void 0)return;if(Array.isArray(r))do{if(r=s[n],r!==void 0)t.push(s.time),a.push(...r);s=e[i++]}while(s!==void 0);else if(r.toArray!==void 0)do{if(r=s[n],r!==void 0)t.push(s.time),r.toArray(a,a.length);s=e[i++]}while(s!==void 0);else do{if(r=s[n],r!==void 0)t.push(s.time),a.push(r);s=e[i++]}while(s!==void 0)}class Xa{constructor(e,t,a,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(a),this.sampleValues=t,this.valueSize=a,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,a=this._cachedIndex,n=t[a],i=t[a-1];a:{e:{let s;t:{n:if(!(e<n)){for(let r=a+2;;){if(n===void 0){if(e<i)break n;return a=t.length,this._cachedIndex=a,this.copySampleValue_(a-1)}if(a===r)break;if(i=n,n=t[++a],e<n)break e}s=t.length;break t}if(!(e>=i)){let r=t[1];if(e<r)a=2,i=r;for(let o=a-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===o)break;if(n=i,i=t[--a-1],e>=i)break e}s=a,a=0;break t}break a}while(a<s){let r=a+s>>>1;if(e<t[r])s=r;else a=r+1}if(n=t[a],i=t[a-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return a=t.length,this._cachedIndex=a,this.copySampleValue_(a-1)}this._cachedIndex=a,this.intervalChanged_(a,i,n)}return this.interpolate_(a,i,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,a=this.sampleValues,n=this.valueSize,i=e*n;for(let s=0;s!==n;++s)t[s]=a[i+s];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class nc extends Xa{constructor(e,t,a,n){super(e,t,a,n);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,a){let n=this.parameterPositions,i=e-2,s=e+1,r=n[i],o=n[s];if(r===void 0)switch(this.getSettings_().endingStart){case 2401:i=e,r=2*t-a;break;case 2402:i=n.length-2,r=t+n[i]-n[i+1];break;default:i=e,r=a}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:s=e,o=2*a-t;break;case 2402:s=1,o=a+n[1]-n[0];break;default:s=e-1,o=t}let c=(a-t)*0.5,h=this.valueSize;this._weightPrev=c/(t-r),this._weightNext=c/(o-a),this._offsetPrev=i*h,this._offsetNext=s*h}interpolate_(e,t,a,n){let i=this.resultBuffer,s=this.sampleValues,r=this.valueSize,o=e*r,c=o-r,h=this._offsetPrev,l=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(a-t)/(n-t),x=p*p,m=x*p,b=-d*m+2*d*x-d*p,u=(1+d)*m+(-1.5-2*d)*x+(-0.5+d)*p+1,M=(-1-f)*m+(1.5+f)*x+0.5*p,y=f*m-f*x;for(let g=0;g!==r;++g)i[g]=b*s[h+g]+u*s[c+g]+M*s[o+g]+y*s[l+g];return i}}class ic extends Xa{constructor(e,t,a,n){super(e,t,a,n)}interpolate_(e,t,a,n){let i=this.resultBuffer,s=this.sampleValues,r=this.valueSize,o=e*r,c=o-r,h=(a-t)/(n-t),l=1-h;for(let d=0;d!==r;++d)i[d]=s[c+d]*l+s[o+d]*h;return i}}class sc extends Xa{constructor(e,t,a,n){super(e,t,a,n)}interpolate_(e){return this.copySampleValue_(e-1)}}class Xt{constructor(e,t,a,n){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ss(t,this.TimeBufferType),this.values=Ss(a,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,a;if(t.toJSON!==this.toJSON)a=t.toJSON(e);else{a={name:e.name,times:Ss(e.times,Array),values:Ss(e.values,Array)};let n=e.getInterpolation();if(n!==e.DefaultInterpolation)a.interpolation=n}return a.type=e.ValueTypeName,a}InterpolantFactoryMethodDiscrete(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let a="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(a);return console.warn("THREE.KeyframeTrack:",a),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let a=0,n=t.length;a!==n;++a)t[a]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let a=0,n=t.length;a!==n;++a)t[a]*=e}return this}trim(e,t){let a=this.times,n=a.length,i=0,s=n-1;while(i!==n&&a[i]<e)++i;while(s!==-1&&a[s]>t)--s;if(++s,i!==0||s!==n){if(i>=s)s=Math.max(s,1),i=s-1;let r=this.getValueSize();this.times=a.slice(i,s),this.values=this.values.slice(i*r,s*r)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1;let a=this.times,n=this.values,i=a.length;if(i===0)console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1;let s=null;for(let r=0;r!==i;r++){let o=a[r];if(typeof o==="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,o),e=!1;break}if(s!==null&&s>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,o,s),e=!1;break}s=o}if(n!==void 0){if(zf(n))for(let r=0,o=n.length;r!==o;++r){let c=n[r];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,c),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),a=this.getValueSize(),n=this.getInterpolation()===2302,i=e.length-1,s=1;for(let r=1;r<i;++r){let o=!1,c=e[r],h=e[r+1];if(c!==h&&(r!==1||c!==e[0]))if(!n){let l=r*a,d=l-a,f=l+a;for(let p=0;p!==a;++p){let x=t[l+p];if(x!==t[d+p]||x!==t[f+p]){o=!0;break}}}else o=!0;if(o){if(r!==s){e[s]=e[r];let l=r*a,d=s*a;for(let f=0;f!==a;++f)t[d+f]=t[l+f]}++s}}if(i>0){e[s]=e[i];for(let r=i*a,o=s*a,c=0;c!==a;++c)t[o+c]=t[r+c];++s}if(s!==e.length)this.times=e.slice(0,s),this.values=t.slice(0,s*a);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}}Xt.prototype.ValueTypeName="";Xt.prototype.TimeBufferType=Float32Array;Xt.prototype.ValueBufferType=Float32Array;Xt.prototype.DefaultInterpolation=2301;class qa extends Xt{constructor(e,t,a){super(e,t,a)}}qa.prototype.ValueTypeName="bool";qa.prototype.ValueBufferType=Array;qa.prototype.DefaultInterpolation=2300;qa.prototype.InterpolantFactoryMethodLinear=void 0;qa.prototype.InterpolantFactoryMethodSmooth=void 0;class cr extends Xt{constructor(e,t,a,n){super(e,t,a,n)}}cr.prototype.ValueTypeName="color";class Aa extends Xt{constructor(e,t,a,n){super(e,t,a,n)}}Aa.prototype.ValueTypeName="number";class rc extends Xa{constructor(e,t,a,n){super(e,t,a,n)}interpolate_(e,t,a,n){let i=this.resultBuffer,s=this.sampleValues,r=this.valueSize,o=(a-t)/(n-t),c=e*r;for(let h=c+r;c!==h;c+=4)sa.slerpFlat(i,0,s,c-r,s,c,o);return i}}class Na extends Xt{constructor(e,t,a,n){super(e,t,a,n)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}}Na.prototype.ValueTypeName="quaternion";Na.prototype.InterpolantFactoryMethodSmooth=void 0;class Ja extends Xt{constructor(e,t,a){super(e,t,a)}}Ja.prototype.ValueTypeName="string";Ja.prototype.ValueBufferType=Array;Ja.prototype.DefaultInterpolation=2300;Ja.prototype.InterpolantFactoryMethodLinear=void 0;Ja.prototype.InterpolantFactoryMethodSmooth=void 0;class Ta extends Xt{constructor(e,t,a,n){super(e,t,a,n)}}Ta.prototype.ValueTypeName="vector";class hr{constructor(e="",t=-1,a=[],n=2500){if(this.name=e,this.tracks=a,this.duration=t,this.blendMode=n,this.uuid=na(),this.userData={},this.duration<0)this.resetDuration()}static parse(e){let t=[],a=e.tracks,n=1/(e.fps||1);for(let s=0,r=a.length;s!==r;++s)t.push(Gf(a[s]).scale(n));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||"{}"),i}static toJSON(e){let t=[],a=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let i=0,s=a.length;i!==s;++i)t.push(Xt.toJSON(a[i]));return n}static CreateFromMorphTargetSequence(e,t,a,n){let i=t.length,s=[];for(let r=0;r<i;r++){let o=[],c=[];o.push((r+i-1)%i,r,(r+1)%i),c.push(0,1,0);let h=jf(o);if(o=bh(o,1,h),c=bh(c,1,h),!n&&o[0]===0)o.push(i),c.push(c[0]);s.push(new Aa(".morphTargetInfluences["+t[r].name+"]",o,c).scale(1/a))}return new this(e,-1,s)}static findByName(e,t){let a=e;if(!Array.isArray(e)){let n=e;a=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<a.length;n++)if(a[n].name===t)return a[n];return null}static CreateClipsFromMorphTargetSequences(e,t,a){let n={},i=/^([\w-]*?)([\d]+)$/;for(let r=0,o=e.length;r<o;r++){let c=e[r],h=c.name.match(i);if(h&&h.length>1){let l=h[1],d=n[l];if(!d)n[l]=d=[];d.push(c)}}let s=[];for(let r in n)s.push(this.CreateFromMorphTargetSequence(r,n[r],t,a));return s}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let a=function(l,d,f,p,x){if(f.length!==0){let m=[],b=[];if(yl(f,m,b,p),m.length!==0)x.push(new l(d,m,b))}},n=[],i=e.name||"default",s=e.fps||30,r=e.blendMode,o=e.length||-1,c=e.hierarchy||[];for(let l=0;l<c.length;l++){let d=c[l].keys;if(!d||d.length===0)continue;if(d[0].morphTargets){let f={},p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let x=0;x<d[p].morphTargets.length;x++)f[d[p].morphTargets[x]]=-1;for(let x in f){let m=[],b=[];for(let u=0;u!==d[p].morphTargets.length;++u){let M=d[p];m.push(M.time),b.push(M.morphTarget===x?1:0)}n.push(new Aa(".morphTargetInfluence["+x+"]",m,b))}o=f.length*s}else{let f=".bones["+t[l].name+"]";a(Ta,f+".position",d,"pos",n),a(Na,f+".quaternion",d,"rot",n),a(Ta,f+".scale",d,"scl",n)}}if(n.length===0)return null;return new this(i,o,n,r)}resetDuration(){let e=this.tracks,t=0;for(let a=0,n=e.length;a!==n;++a){let i=this.tracks[a];t=Math.max(t,i.times[i.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let a=0;a<this.tracks.length;a++)e.push(this.tracks[a].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Bf(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Aa;case"vector":case"vector2":case"vector3":case"vector4":return Ta;case"color":return cr;case"quaternion":return Na;case"bool":case"boolean":return qa;case"string":return Ja}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function Gf(e){if(e.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Bf(e.type);if(e.times===void 0){let a=[],n=[];yl(e.keys,a,n,"value"),e.times=a,e.values=n}if(t.parse!==void 0)return t.parse(e);else return new t(e.name,e.times,e.values,e.interpolation)}var ha={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};class oc{constructor(e,t,a){let n=this,i=!1,s=0,r=0,o=void 0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=a,this.abortController=new AbortController,this.itemStart=function(h){if(r++,i===!1){if(n.onStart!==void 0)n.onStart(h,s,r)}i=!0},this.itemEnd=function(h){if(s++,n.onProgress!==void 0)n.onProgress(h,s,r);if(s===r){if(i=!1,n.onLoad!==void 0)n.onLoad()}},this.itemError=function(h){if(n.onError!==void 0)n.onError(h)},this.resolveURL=function(h){if(o)return o(h);return h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,l){return c.push(h,l),this},this.removeHandler=function(h){let l=c.indexOf(h);if(l!==-1)c.splice(l,2);return this},this.getHandler=function(h){for(let l=0,d=c.length;l<d;l+=2){let f=c[l],p=c[l+1];if(f.global)f.lastIndex=0;if(f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var vl=new oc;class Pa{constructor(e){this.manager=e!==void 0?e:vl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let a=this;return new Promise(function(n,i){a.load(e,n,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Pa.DEFAULT_MATERIAL_NAME="__DEFAULT";var wa={};class _l extends Error{constructor(e,t){super(e);this.response=t}}class Gi extends Pa{constructor(e){super(e);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,a,n){if(e===void 0)e="";if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let i=ha.get(`file:${e}`);if(i!==void 0)return this.manager.itemStart(e),setTimeout(()=>{if(t)t(i);this.manager.itemEnd(e)},0),i;if(wa[e]!==void 0){wa[e].push({onLoad:t,onProgress:a,onError:n});return}wa[e]=[],wa[e].push({onLoad:t,onProgress:a,onError:n});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),r=this.mimeType,o=this.responseType;fetch(s).then((c)=>{if(c.status===200||c.status===0){if(c.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=wa[e],l=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(b){u();function u(){l.read().then(({done:M,value:y})=>{if(M)b.close();else{x+=y.byteLength;let g=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let w=0,v=h.length;w<v;w++){let A=h[w];if(A.onProgress)A.onProgress(g)}b.enqueue(y),u()}},(M)=>{b.error(M)})}}});return new Response(m)}else throw new _l(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then((c)=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then((h)=>new DOMParser().parseFromString(h,r));case"json":return c.json();default:if(r==="")return c.text();else{let l=/charset="?([^;"\s]*)"?/i.exec(r),d=l&&l[1]?l[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then((p)=>f.decode(p))}}}).then((c)=>{ha.add(`file:${e}`,c);let h=wa[e];delete wa[e];for(let l=0,d=h.length;l<d;l++){let f=h[l];if(f.onLoad)f.onLoad(c)}}).catch((c)=>{let h=wa[e];if(h===void 0)throw this.manager.itemError(e),c;delete wa[e];for(let l=0,d=h.length;l<d;l++){let f=h[l];if(f.onError)f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var Bn=new WeakMap;class cc extends Pa{constructor(e){super(e)}load(e,t,a,n){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let i=this,s=ha.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)i.manager.itemStart(e),setTimeout(function(){if(t)t(s);i.manager.itemEnd(e)},0);else{let l=Bn.get(s);if(l===void 0)l=[],Bn.set(s,l);l.push({onLoad:t,onError:n})}return s}let r=Hn("img");function o(){if(h(),t)t(this);let l=Bn.get(this)||[];for(let d=0;d<l.length;d++){let f=l[d];if(f.onLoad)f.onLoad(this)}Bn.delete(this),i.manager.itemEnd(e)}function c(l){if(h(),n)n(l);ha.remove(`image:${e}`);let d=Bn.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];if(p.onError)p.onError(l)}Bn.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function h(){r.removeEventListener("load",o,!1),r.removeEventListener("error",c,!1)}if(r.addEventListener("load",o,!1),r.addEventListener("error",c,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)r.crossOrigin=this.crossOrigin}return ha.add(`image:${e}`,r),i.manager.itemStart(e),r.src=e,r}}class lr extends Pa{constructor(e){super(e)}load(e,t,a,n){let i=new gt,s=new cc(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(r){if(i.image=r,i.needsUpdate=!0,t!==void 0)t(i)},a,n),i}}class Hi extends it{constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);if(t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0)t.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)t.object.distance=this.distance;if(this.angle!==void 0)t.object.angle=this.angle;if(this.decay!==void 0)t.object.decay=this.decay;if(this.penumbra!==void 0)t.object.penumbra=this.penumbra;if(this.shadow!==void 0)t.object.shadow=this.shadow.toJSON();if(this.target!==void 0)t.object.target=this.target.uuid;return t}}var Jr=new je,ph=new P,mh=new P;class dr{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,a=this.matrix;if(ph.setFromMatrixPosition(e.matrixWorld),t.position.copy(ph),mh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mh),t.updateMatrixWorld(),Jr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jr,t.coordinateSystem,t.reversedDepth),t.reversedDepth)a.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else a.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);a.multiply(Jr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};if(this.intensity!==1)e.intensity=this.intensity;if(this.bias!==0)e.bias=this.bias;if(this.normalBias!==0)e.normalBias=this.normalBias;if(this.radius!==1)e.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)e.mapSize=this.mapSize.toArray();return e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Ml extends dr{constructor(){super(new mt(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,a=on*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;if(a!==t.fov||n!==t.aspect||i!==t.far)t.fov=a,t.aspect=n,t.far=i,t.updateProjectionMatrix();super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class fr extends Hi{constructor(e,t,a=0,n=Math.PI/3,i=0,s=2){super(e,t);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(it.DEFAULT_UP),this.updateMatrix(),this.target=new it,this.distance=a,this.angle=n,this.penumbra=i,this.decay=s,this.map=null,this.shadow=new Ml}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}var gh=new je,_i=new P,Kr=new P;class wl extends dr{constructor(){super(new mt(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new Ce(4,2),this._viewportCount=6,this._viewports=[new $e(2,1,1,1),new $e(0,1,1,1),new $e(3,1,1,1),new $e(1,1,1,1),new $e(3,0,1,1),new $e(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let a=this.camera,n=this.matrix,i=e.distance||a.far;if(i!==a.far)a.far=i,a.updateProjectionMatrix();_i.setFromMatrixPosition(e.matrixWorld),a.position.copy(_i),Kr.copy(a.position),Kr.add(this._cubeDirections[t]),a.up.copy(this._cubeUps[t]),a.lookAt(Kr),a.updateMatrixWorld(),n.makeTranslation(-_i.x,-_i.y,-_i.z),gh.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gh,a.coordinateSystem,a.reversedDepth)}}class ni extends Hi{constructor(e,t,a=0,n=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=a,this.decay=n,this.shadow=new wl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ii extends Ks{constructor(e=-1,t=1,a=1,n=-1,i=0.1,s=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=a,this.bottom=n,this.near=i,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,a,n,i,s){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=n,this.view.width=i,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,n=(this.top+this.bottom)/2,i=a-e,s=a+e,r=n+t,o=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=c*this.view.offsetX,s=i+c*this.view.width,r-=h*this.view.offsetY,o=r-h*this.view.height}this.projectionMatrix.makeOrthographic(i,s,r,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Sl extends dr{constructor(){super(new ii(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Ka extends Hi{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(it.DEFAULT_UP),this.updateMatrix(),this.target=new it,this.shadow=new Sl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ya{static extractUrlBase(e){let t=e.lastIndexOf("/");if(t===-1)return"./";return e.slice(0,t+1)}static resolveURL(e,t){if(typeof e!=="string"||e==="")return"";if(/^https?:\/\//i.test(t)&&/^\//.test(e))t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(e))return e;if(/^data:.*,.*$/i.test(e))return e;if(/^blob:.*$/i.test(e))return e;return t+e}}var Yr=new WeakMap;class ur extends Pa{constructor(e){super(e);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,a,n){if(e===void 0)e="";if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let i=this,s=ha.get(`image-bitmap:${e}`);if(s!==void 0){if(i.manager.itemStart(e),s.then){s.then((c)=>{if(Yr.has(s)===!0){if(n)n(Yr.get(s));i.manager.itemError(e),i.manager.itemEnd(e)}else{if(t)t(c);return i.manager.itemEnd(e),c}});return}return setTimeout(function(){if(t)t(s);i.manager.itemEnd(e)},0),s}let r={};r.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",r.headers=this.requestHeader,r.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,r).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(i.options,{colorSpaceConversion:"none"}))}).then(function(c){if(ha.add(`image-bitmap:${e}`,c),t)t(c);return i.manager.itemEnd(e),c}).catch(function(c){if(n)n(c);Yr.set(o,c),ha.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});ha.add(`image-bitmap:${e}`,o),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class hc extends mt{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}var lc="\\[\\]\\.:\\/",Hf=new RegExp("["+lc+"]","g"),dc="[^"+lc+"]",Wf="[^"+lc.replace("\\.","")+"]",Vf=/((?:WC+[\/:])*)/.source.replace("WC",dc),Xf=/(WCOD+)?/.source.replace("WCOD",Wf),qf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc),Jf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc),Kf=new RegExp("^"+Vf+Xf+qf+Jf+"$"),Yf=["material","materials","bones","map"];class El{constructor(e,t,a){let n=a||et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let a=this._targetGroup.nCachedObjects_,n=this._bindings[a];if(n!==void 0)n.getValue(e,t)}setValue(e,t){let a=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=a.length;n!==i;++n)a[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,a=e.length;t!==a;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,a=e.length;t!==a;++t)e[t].unbind()}}class et{constructor(e,t,a){this.path=t,this.parsedPath=a||et.parseTrackName(t),this.node=et.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,a){if(!(e&&e.isAnimationObjectGroup))return new et(e,t,a);else return new et.Composite(e,t,a)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hf,"")}static parseTrackName(e){let t=Kf.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let a={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=a.nodeName&&a.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let i=a.nodeName.substring(n+1);if(Yf.indexOf(i)!==-1)a.nodeName=a.nodeName.substring(0,n),a.objectName=i}if(a.propertyName===null||a.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return a}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let a=e.skeleton.getBoneByName(t);if(a!==void 0)return a}if(e.children){let a=function(i){for(let s=0;s<i.length;s++){let r=i[s];if(r.name===t||r.uuid===t)return r;let o=a(r.children);if(o)return o}return null},n=a(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let a=this.resolvedProperty;for(let n=0,i=a.length;n!==i;++n)e[t++]=a[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let a=this.resolvedProperty;for(let n=0,i=a.length;n!==i;++n)a[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let a=this.resolvedProperty;for(let n=0,i=a.length;n!==i;++n)a[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let a=this.resolvedProperty;for(let n=0,i=a.length;n!==i;++n)a[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:a,propertyName:n,propertyIndex:i}=t;if(!e)e=et.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(a){let c=t.objectIndex;switch(a){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[a]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[a]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let s=e[n];if(s===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let r=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)r=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)r=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(i!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[i]!==void 0)i=e.morphTargetDictionary[i]}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=i}else if(s.fromArray!==void 0&&s.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=s;else if(Array.isArray(s))o=this.BindingType.EntireArray,this.resolvedProperty=s;else this.propertyName=n;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}et.Composite=El;et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};et.prototype.GetterByBindingType=[et.prototype._getValue_direct,et.prototype._getValue_array,et.prototype._getValue_arrayElement,et.prototype._getValue_toArray];et.prototype.SetterByBindingTypeAndVersioning=[[et.prototype._setValue_direct,et.prototype._setValue_direct_setNeedsUpdate,et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[et.prototype._setValue_array,et.prototype._setValue_array_setNeedsUpdate,et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[et.prototype._setValue_arrayElement,et.prototype._setValue_arrayElement_setNeedsUpdate,et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[et.prototype._setValue_fromArray,et.prototype._setValue_fromArray_setNeedsUpdate,et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zg=new Float32Array(1);function fc(e,t,a,n){let i=Zf(n);switch(a){case 1021:return e*t;case 1028:return e*t/i.components*i.byteLength;case 1029:return e*t/i.components*i.byteLength;case 1030:return e*t*2/i.components*i.byteLength;case 1031:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case 1023:return e*t*4/i.components*i.byteLength;case 1033:return e*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${a} format.`)}function Zf(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function Kl(){let e=null,t=!1,a=null,n=null;function i(s,r){a(s,r),n=e.requestAnimationFrame(i)}return{start:function(){if(t===!0)return;if(a===null)return;n=e.requestAnimationFrame(i),t=!0},stop:function(){e.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){a=s},setContext:function(s){e=s}}}function Qf(e){let t=new WeakMap;function a(o,c){let{array:h,usage:l}=o,d=h.byteLength,f=e.createBuffer();e.bindBuffer(c,f),e.bufferData(c,h,l),o.onUploadCallback();let p;if(h instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=e.HALF_FLOAT;else if(h instanceof Uint16Array)if(o.isFloat16BufferAttribute)p=e.HALF_FLOAT;else p=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=e.SHORT;else if(h instanceof Uint32Array)p=e.UNSIGNED_INT;else if(h instanceof Int32Array)p=e.INT;else if(h instanceof Int8Array)p=e.BYTE;else if(h instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,h){let{array:l,updateRanges:d}=c;if(e.bindBuffer(h,o),d.length===0)e.bufferSubData(h,0,l);else{d.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];if(m.start<=x.start+x.count+1)x.count=Math.max(x.count,m.start+m.count-x.start);else++f,d[f]=m}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];e.bufferSubData(h,m.start*l.BYTES_PER_ELEMENT,l,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){if(o.isInterleavedBufferAttribute)o=o.data;return t.get(o)}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;let c=t.get(o);if(c)e.deleteBuffer(c.buffer),t.delete(o)}function r(o,c){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let l=t.get(o);if(!l||l.version<o.version)t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,a(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:i,remove:s,update:r}}var $f=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,tu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,au=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,su=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ru=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ou=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,cu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,du=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,fu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,uu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,pu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_u=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Mu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,wu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Su=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Eu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Au=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ru=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ku=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Nu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pu=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Du=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Lu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ou=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ju=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Bu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hu=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Vu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Xu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qu=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ju=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ku=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Zu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Qu=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$u=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,eb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ab=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ib=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ob=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,cb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,db=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ub=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,pb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,gb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,xb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_b=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Mb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Eb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ab=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Rb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ib=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Db=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Fb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Lb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ub=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ob=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,jb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Gb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,qb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Kb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Zb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$b=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,np=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ip=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,sp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,rp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,op=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,up=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`;var pp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,gp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,yp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_p=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,wp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ep=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ap=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Tp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ip=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Cp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ve={alphahash_fragment:$f,alphahash_pars_fragment:eu,alphamap_fragment:tu,alphamap_pars_fragment:au,alphatest_fragment:nu,alphatest_pars_fragment:iu,aomap_fragment:su,aomap_pars_fragment:ru,batching_pars_vertex:ou,batching_vertex:cu,begin_vertex:hu,beginnormal_vertex:lu,bsdfs:du,iridescence_fragment:fu,bumpmap_pars_fragment:uu,clipping_planes_fragment:bu,clipping_planes_pars_fragment:pu,clipping_planes_pars_vertex:mu,clipping_planes_vertex:gu,color_fragment:xu,color_pars_fragment:yu,color_pars_vertex:vu,color_vertex:_u,common:Mu,cube_uv_reflection_fragment:wu,defaultnormal_vertex:Su,displacementmap_pars_vertex:Eu,displacementmap_vertex:Au,emissivemap_fragment:Tu,emissivemap_pars_fragment:Ru,colorspace_fragment:Iu,colorspace_pars_fragment:Cu,envmap_fragment:ku,envmap_common_pars_fragment:Nu,envmap_pars_fragment:Pu,envmap_pars_vertex:Du,envmap_physical_pars_fragment:Vu,envmap_vertex:Fu,fog_vertex:Lu,fog_pars_vertex:Uu,fog_fragment:Ou,fog_pars_fragment:zu,gradientmap_pars_fragment:ju,lightmap_pars_fragment:Bu,lights_lambert_fragment:Gu,lights_lambert_pars_fragment:Hu,lights_pars_begin:Wu,lights_toon_fragment:Xu,lights_toon_pars_fragment:qu,lights_phong_fragment:Ju,lights_phong_pars_fragment:Ku,lights_physical_fragment:Yu,lights_physical_pars_fragment:Zu,lights_fragment_begin:Qu,lights_fragment_maps:$u,lights_fragment_end:eb,logdepthbuf_fragment:tb,logdepthbuf_pars_fragment:ab,logdepthbuf_pars_vertex:nb,logdepthbuf_vertex:ib,map_fragment:sb,map_pars_fragment:rb,map_particle_fragment:ob,map_particle_pars_fragment:cb,metalnessmap_fragment:hb,metalnessmap_pars_fragment:lb,morphinstance_vertex:db,morphcolor_vertex:fb,morphnormal_vertex:ub,morphtarget_pars_vertex:bb,morphtarget_vertex:pb,normal_fragment_begin:mb,normal_fragment_maps:gb,normal_pars_fragment:xb,normal_pars_vertex:yb,normal_vertex:vb,normalmap_pars_fragment:_b,clearcoat_normal_fragment_begin:Mb,clearcoat_normal_fragment_maps:wb,clearcoat_pars_fragment:Sb,iridescence_pars_fragment:Eb,opaque_fragment:Ab,packing:Tb,premultiplied_alpha_fragment:Rb,project_vertex:Ib,dithering_fragment:Cb,dithering_pars_fragment:kb,roughnessmap_fragment:Nb,roughnessmap_pars_fragment:Pb,shadowmap_pars_fragment:Db,shadowmap_pars_vertex:Fb,shadowmap_vertex:Lb,shadowmask_pars_fragment:Ub,skinbase_vertex:Ob,skinning_pars_vertex:zb,skinning_vertex:jb,skinnormal_vertex:Bb,specularmap_fragment:Gb,specularmap_pars_fragment:Hb,tonemapping_fragment:Wb,tonemapping_pars_fragment:Vb,transmission_fragment:Xb,transmission_pars_fragment:qb,uv_pars_fragment:Jb,uv_pars_vertex:Kb,uv_vertex:Yb,worldpos_vertex:Zb,background_vert:Qb,background_frag:$b,backgroundCube_vert:ep,backgroundCube_frag:tp,cube_vert:ap,cube_frag:np,depth_vert:ip,depth_frag:sp,distanceRGBA_vert:rp,distanceRGBA_frag:op,equirect_vert:cp,equirect_frag:hp,linedashed_vert:lp,linedashed_frag:dp,meshbasic_vert:fp,meshbasic_frag:up,meshlambert_vert:bp,meshlambert_frag:pp,meshmatcap_vert:mp,meshmatcap_frag:gp,meshnormal_vert:xp,meshnormal_frag:yp,meshphong_vert:vp,meshphong_frag:_p,meshphysical_vert:Mp,meshphysical_frag:wp,meshtoon_vert:Sp,meshtoon_frag:Ep,points_vert:Ap,points_frag:Tp,shadow_vert:Rp,shadow_frag:Ip,sprite_vert:Cp,sprite_frag:kp},be={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Ce(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},ma={basic:{uniforms:Pt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Pt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ke(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Pt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Pt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Pt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new ke(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Pt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Pt([be.points,be.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Pt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Pt([be.common,be.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Pt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Pt([be.sprite,be.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:Pt([be.common,be.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:Pt([be.lights,be.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};ma.physical={uniforms:Pt([ma.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var br={r:0,b:0,g:0},pn=new Yt,Np=new je;function Pp(e,t,a,n,i,s,r){let o=new ke(0),c=s===!0?0:1,h,l,d=null,f=0,p=null;function x(y){let g=y.isScene===!0?y.background:null;if(g&&g.isTexture)g=(y.backgroundBlurriness>0?a:t).get(g);return g}function m(y){let g=!1,w=x(y);if(w===null)u(o,c);else if(w&&w.isColor)u(w,1),g=!0;let v=e.xr.getEnvironmentBlendMode();if(v==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(v==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||g)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function b(y,g){let w=x(g);if(w&&(w.isCubeTexture||w.mapping===Ai)){if(l===void 0)l=new qe(new Vt(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:fn(ma.backgroundCube.uniforms),vertexShader:ma.backgroundCube.vertexShader,fragmentShader:ma.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l);if(pn.copy(g.backgroundRotation),pn.x*=-1,pn.y*=-1,pn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1)pn.y*=-1,pn.z*=-1;if(l.material.uniforms.envMap.value=w,l.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Np.makeRotationFromEuler(pn)),l.material.toneMapped=Ye.getTransfer(w.colorSpace)!==ct,d!==w||f!==w.version||p!==e.toneMapping)l.material.needsUpdate=!0,d=w,f=w.version,p=e.toneMapping;l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)}else if(w&&w.isTexture){if(h===void 0)h=new qe(new pa(2,2),new Zt({name:"BackgroundMaterial",uniforms:fn(ma.background.uniforms),vertexShader:ma.background.vertexShader,fragmentShader:ma.background.fragmentShader,side:Ba,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h);if(h.material.uniforms.t2D.value=w,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.toneMapped=Ye.getTransfer(w.colorSpace)!==ct,w.matrixAutoUpdate===!0)w.updateMatrix();if(h.material.uniforms.uvTransform.value.copy(w.matrix),d!==w||f!==w.version||p!==e.toneMapping)h.material.needsUpdate=!0,d=w,f=w.version,p=e.toneMapping;h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)}}function u(y,g){y.getRGB(br,Yo(e)),n.buffers.color.setClear(br.r,br.g,br.b,g,r)}function M(){if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(h!==void 0)h.geometry.dispose(),h.material.dispose(),h=void 0}return{getClearColor:function(){return o},setClearColor:function(y,g=1){o.set(y),c=g,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,u(o,c)},render:m,addToRenderList:b,dispose:M}}function Dp(e,t){let a=e.getParameter(e.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,r=!1;function o(S,R,U,F,z){let Y=!1,H=d(F,U,R);if(s!==H)s=H,h(s.object);if(Y=p(S,F,U,z),Y)x(S,F,U,z);if(z!==null)t.update(z,e.ELEMENT_ARRAY_BUFFER);if(Y||r){if(r=!1,g(S,R,U,F),z!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(z).buffer)}}function c(){return e.createVertexArray()}function h(S){return e.bindVertexArray(S)}function l(S){return e.deleteVertexArray(S)}function d(S,R,U){let F=U.wireframe===!0,z=n[S.id];if(z===void 0)z={},n[S.id]=z;let Y=z[R.id];if(Y===void 0)Y={},z[R.id]=Y;let H=Y[F];if(H===void 0)H=f(c()),Y[F]=H;return H}function f(S){let R=[],U=[],F=[];for(let z=0;z<a;z++)R[z]=0,U[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:F,object:S,attributes:{},index:null}}function p(S,R,U,F){let z=s.attributes,Y=R.attributes,H=0,X=U.getAttributes();for(let C in X)if(X[C].location>=0){let q=z[C],L=Y[C];if(L===void 0){if(C==="instanceMatrix"&&S.instanceMatrix)L=S.instanceMatrix;if(C==="instanceColor"&&S.instanceColor)L=S.instanceColor}if(q===void 0)return!0;if(q.attribute!==L)return!0;if(L&&q.data!==L.data)return!0;H++}if(s.attributesNum!==H)return!0;if(s.index!==F)return!0;return!1}function x(S,R,U,F){let z={},Y=R.attributes,H=0,X=U.getAttributes();for(let C in X)if(X[C].location>=0){let q=Y[C];if(q===void 0){if(C==="instanceMatrix"&&S.instanceMatrix)q=S.instanceMatrix;if(C==="instanceColor"&&S.instanceColor)q=S.instanceColor}let L={};if(L.attribute=q,q&&q.data)L.data=q.data;z[C]=L,H++}s.attributes=z,s.attributesNum=H,s.index=F}function m(){let S=s.newAttributes;for(let R=0,U=S.length;R<U;R++)S[R]=0}function b(S){u(S,0)}function u(S,R){let U=s.newAttributes,F=s.enabledAttributes,z=s.attributeDivisors;if(U[S]=1,F[S]===0)e.enableVertexAttribArray(S),F[S]=1;if(z[S]!==R)e.vertexAttribDivisor(S,R),z[S]=R}function M(){let S=s.newAttributes,R=s.enabledAttributes;for(let U=0,F=R.length;U<F;U++)if(R[U]!==S[U])e.disableVertexAttribArray(U),R[U]=0}function y(S,R,U,F,z,Y,H){if(H===!0)e.vertexAttribIPointer(S,R,U,z,Y);else e.vertexAttribPointer(S,R,U,F,z,Y)}function g(S,R,U,F){m();let z=F.attributes,Y=U.getAttributes(),H=R.defaultAttributeValues;for(let X in Y){let C=Y[X];if(C.location>=0){let j=z[X];if(j===void 0){if(X==="instanceMatrix"&&S.instanceMatrix)j=S.instanceMatrix;if(X==="instanceColor"&&S.instanceColor)j=S.instanceColor}if(j!==void 0){let q=j.normalized,L=j.itemSize,W=t.get(j);if(W===void 0)continue;let{buffer:ie,type:ae,bytesPerElement:O}=W,J=ae===e.INT||ae===e.UNSIGNED_INT||j.gpuType===no;if(j.isInterleavedBufferAttribute){let ee=j.data,oe=ee.stride,he=j.offset;if(ee.isInstancedInterleavedBuffer){for(let fe=0;fe<C.locationSize;fe++)u(C.location+fe,ee.meshPerAttribute);if(S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=ee.meshPerAttribute*ee.count}else for(let fe=0;fe<C.locationSize;fe++)b(C.location+fe);e.bindBuffer(e.ARRAY_BUFFER,ie);for(let fe=0;fe<C.locationSize;fe++)y(C.location+fe,L/C.locationSize,ae,q,oe*O,(he+L/C.locationSize*fe)*O,J)}else{if(j.isInstancedBufferAttribute){for(let ee=0;ee<C.locationSize;ee++)u(C.location+ee,j.meshPerAttribute);if(S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=j.meshPerAttribute*j.count}else for(let ee=0;ee<C.locationSize;ee++)b(C.location+ee);e.bindBuffer(e.ARRAY_BUFFER,ie);for(let ee=0;ee<C.locationSize;ee++)y(C.location+ee,L/C.locationSize,ae,q,L*O,L/C.locationSize*ee*O,J)}}else if(H!==void 0){let q=H[X];if(q!==void 0)switch(q.length){case 2:e.vertexAttrib2fv(C.location,q);break;case 3:e.vertexAttrib3fv(C.location,q);break;case 4:e.vertexAttrib4fv(C.location,q);break;default:e.vertexAttrib1fv(C.location,q)}}}}M()}function w(){I();for(let S in n){let R=n[S];for(let U in R){let F=R[U];for(let z in F)l(F[z].object),delete F[z];delete R[U]}delete n[S]}}function v(S){if(n[S.id]===void 0)return;let R=n[S.id];for(let U in R){let F=R[U];for(let z in F)l(F[z].object),delete F[z];delete R[U]}delete n[S.id]}function A(S){for(let R in n){let U=n[R];if(U[S.id]===void 0)continue;let F=U[S.id];for(let z in F)l(F[z].object),delete F[z];delete U[S.id]}}function I(){if(_(),r=!0,s===i)return;s=i,h(s.object)}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:_,dispose:w,releaseStatesOfGeometry:v,releaseStatesOfProgram:A,initAttributes:m,enableAttribute:b,disableUnusedAttributes:M}}function Fp(e,t,a){let n;function i(h){n=h}function s(h,l){e.drawArrays(n,h,l),a.update(l,n,1)}function r(h,l,d){if(d===0)return;e.drawArraysInstanced(n,h,l,d),a.update(l,n,d)}function o(h,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,l,0,d);let p=0;for(let x=0;x<d;x++)p+=l[x];a.update(p,n,1)}function c(h,l,d,f){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<h.length;x++)r(h[x],l[x],f[x]);else{p.multiDrawArraysInstancedWEBGL(n,h,0,l,0,f,0,d);let x=0;for(let m=0;m<d;m++)x+=l[m]*f[m];a.update(x,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Lp(e,t,a,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=e.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){if(A!==ua&&n.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(A){let I=A===Ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(A!==Ga&&n.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ha&&!I)return!1;return!0}function c(A){if(A==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";A="mediump"}if(A==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let h=a.precision!==void 0?a.precision:"highp",l=c(h);if(l!==h)console.warn("THREE.WebGLRenderer:",h,"not supported, using",l,"instead."),h=l;let d=a.logarithmicDepthBuffer===!0,f=a.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_TEXTURE_SIZE),b=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),g=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=x>0,v=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:m,maxCubemapSize:b,maxAttributes:u,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:g,vertexTextures:w,maxSamples:v}}function Up(e){let t=this,a=null,n=0,i=!1,s=!1,r=new Sa,o=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||i;return i=f,n=d.length,p},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){a=l(d,f,0)},this.setState=function(d,f,p){let{clippingPlanes:x,clipIntersection:m,clipShadows:b}=d,u=e.get(d);if(!i||x===null||x.length===0||s&&!b)if(s)l(null);else h();else{let M=s?0:n,y=M*4,g=u.clippingState||null;c.value=g,g=l(x,f,y,p);for(let w=0;w!==y;++w)g[w]=a[w];u.clippingState=g,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=M}};function h(){if(c.value!==a)c.value=a,c.needsUpdate=n>0;t.numPlanes=n,t.numIntersection=0}function l(d,f,p,x){let m=d!==null?d.length:0,b=null;if(m!==0){if(b=c.value,x!==!0||b===null){let u=p+m*4,M=f.matrixWorldInverse;if(o.getNormalMatrix(M),b===null||b.length<u)b=new Float32Array(u);for(let y=0,g=p;y!==m;++y,g+=4)r.copy(d[y]).applyMatrix4(M,o),r.normal.toArray(b,g),b[g+3]=r.constant}c.value=b,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,b}}function Op(e){let t=new WeakMap;function a(r,o){if(o===Ds)r.mapping=Jn;else if(o===Fs)r.mapping=hn;return r}function n(r){if(r&&r.isTexture){let o=r.mapping;if(o===Ds||o===Fs)if(t.has(r)){let c=t.get(r).texture;return a(c,r.mapping)}else{let c=r.image;if(c&&c.height>0){let h=new Qo(c.height);return h.fromEquirectangularTexture(e,r),t.set(r,h),r.addEventListener("dispose",i),a(h.texture,r.mapping)}else return null}}return r}function i(r){let o=r.target;o.removeEventListener("dispose",i);let c=t.get(o);if(c!==void 0)t.delete(o),c.dispose()}function s(){t=new WeakMap}return{get:n,dispose:s}}var ri=4,Al=[0.125,0.215,0.35,0.446,0.526,0.582],xn=20,uc=new ii,Tl=new ke,bc=null,pc=0,mc=0,gc=!1,gn=(1+Math.sqrt(5))/2,si=1/gn,Rl=[new P(-gn,si,0),new P(gn,si,0),new P(-si,0,gn),new P(si,0,gn),new P(0,gn,-si),new P(0,gn,si),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],zp=new P;class yn{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,a=0.1,n=100,i={}){let{size:s=256,position:r=zp}=i;bc=this._renderer.getRenderTarget(),pc=this._renderer.getActiveCubeFace(),mc=this._renderer.getActiveMipmapLevel(),gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let o=this._allocateTargets();if(o.depthBuffer=!0,this._sceneToCubeUV(e,a,n,o,r),t>0)this._blur(o,0,0,t);return this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=kl(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Cl(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bc,pc,mc),this._renderer.xr.enabled=gc,e.scissorTest=!1,pr(e,0,0,e.width,e.height)}_fromTexture(e,t){if(e.mapping===Jn||e.mapping===hn)this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);bc=this._renderer.getRenderTarget(),pc=this._renderer.getActiveCubeFace(),mc=this._renderer.getActiveMipmapLevel(),gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let a=t||this._allocateTargets();return this._textureToCubeUV(e,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,a={magFilter:ia,minFilter:ia,generateMipmaps:!1,type:Ri,format:ua,colorSpace:Ut,depthBuffer:!1},n=Il(e,t,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Il(e,t,a);let{_lodMax:i}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jp(i)),this._blurMaterial=Bp(i,e,t)}return n}_compileMaterial(e){let t=new qe(this._lodPlanes[0],e);this._renderer.compile(t,uc)}_sceneToCubeUV(e,t,a,n,i){let o=new mt(90,1,t,a),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],l=this._renderer,{autoClear:d,toneMapping:f}=l;if(l.getClearColor(Tl),l.toneMapping=Ra,l.autoClear=!1,l.state.buffers.depth.getReversed())l.setRenderTarget(n),l.clearDepth(),l.setRenderTarget(null);let x=new Tt({name:"PMREM.Background",side:Lt,depthWrite:!1,depthTest:!1}),m=new qe(new Vt,x),b=!1,u=e.background;if(u){if(u.isColor)x.color.copy(u),e.background=null,b=!0}else x.color.copy(Tl),b=!0;for(let M=0;M<6;M++){let y=M%3;if(y===0)o.up.set(0,c[M],0),o.position.set(i.x,i.y,i.z),o.lookAt(i.x+h[M],i.y,i.z);else if(y===1)o.up.set(0,0,c[M]),o.position.set(i.x,i.y,i.z),o.lookAt(i.x,i.y+h[M],i.z);else o.up.set(0,c[M],0),o.position.set(i.x,i.y,i.z),o.lookAt(i.x,i.y,i.z+h[M]);let g=this._cubeSize;if(pr(n,y*g,M>2?g:0,g,g),l.setRenderTarget(n),b)l.render(m,o);l.render(e,o)}m.geometry.dispose(),m.material.dispose(),l.toneMapping=f,l.autoClear=d,e.background=u}_textureToCubeUV(e,t){let a=this._renderer,n=e.mapping===Jn||e.mapping===hn;if(n){if(this._cubemapMaterial===null)this._cubemapMaterial=kl();this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=Cl();let i=n?this._cubemapMaterial:this._equirectMaterial,s=new qe(this._lodPlanes[0],i),r=i.uniforms;r.envMap.value=e;let o=this._cubeSize;pr(t,0,0,3*o,2*o),a.setRenderTarget(t),a.render(s,uc)}_applyPMREM(e){let t=this._renderer,a=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let i=1;i<n;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),r=Rl[(n-i-1)%Rl.length];this._blur(e,i-1,i,s,r)}t.autoClear=a}_blur(e,t,a,n,i){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,a,n,"latitudinal",i),this._halfBlur(s,e,a,a,n,"longitudinal",i)}_halfBlur(e,t,a,n,i,s,r){let o=this._renderer,c=this._blurMaterial;if(s!=="latitudinal"&&s!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let h=3,l=new qe(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[a]-1,p=isFinite(i)?Math.PI/(2*f):2*Math.PI/(2*xn-1),x=i/p,m=isFinite(i)?1+Math.floor(h*x):xn;if(m>xn)console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xn}`);let b=[],u=0;for(let v=0;v<xn;++v){let A=v/x,I=Math.exp(-A*A/2);if(b.push(I),v===0)u+=I;else if(v<m)u+=2*I}for(let v=0;v<b.length;v++)b[v]=b[v]/u;if(d.envMap.value=e.texture,d.samples.value=m,d.weights.value=b,d.latitudinal.value=s==="latitudinal",r)d.poleAxis.value=r;let{_lodMax:M}=this;d.dTheta.value=p,d.mipInt.value=M-a;let y=this._sizeLods[n],g=3*y*(n>M-ri?n-M+ri:0),w=4*(this._cubeSize-y);pr(t,g,w,3*y,2*y),o.setRenderTarget(t),o.render(l,uc)}}function jp(e){let t=[],a=[],n=[],i=e,s=e-ri+1+Al.length;for(let r=0;r<s;r++){let o=Math.pow(2,i);a.push(o);let c=1/o;if(r>e-ri)c=Al[r-e+ri-1];else if(r===0)c=0;n.push(c);let h=1/(o-2),l=-h,d=1+h,f=[l,l,d,l,d,d,l,l,d,d,l,d],p=6,x=6,m=3,b=2,u=1,M=new Float32Array(m*x*p),y=new Float32Array(b*x*p),g=new Float32Array(u*x*p);for(let v=0;v<p;v++){let A=v%3*2/3-1,I=v>2?0:-1,_=[A,I,0,A+0.6666666666666666,I,0,A+0.6666666666666666,I+1,0,A,I,0,A+0.6666666666666666,I+1,0,A,I+1,0];M.set(_,m*x*v),y.set(f,b*x*v);let S=[v,v,v,v,v,v];g.set(S,u*x*v)}let w=new ht;if(w.setAttribute("position",new xt(M,m)),w.setAttribute("uv",new xt(y,b)),w.setAttribute("faceIndex",new xt(g,u)),t.push(w),i>ri)i--}return{lodPlanes:t,sizeLods:a,sigmas:n}}function Il(e,t,a){let n=new ka(e,t,a);return n.texture.mapping=Ai,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pr(e,t,a,n,i){e.viewport.set(t,a,n,i),e.scissor.set(t,a,n,i)}function Bp(e,t,a){let n=new Float32Array(xn),i=new P(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:xn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:da,depthTest:!1,depthWrite:!1})}function Cl(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:da,depthTest:!1,depthWrite:!1})}function kl(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:da,depthTest:!1,depthWrite:!1})}function vc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Gp(e){let t=new WeakMap,a=null;function n(o){if(o&&o.isTexture){let c=o.mapping,h=c===Ds||c===Fs,l=c===Jn||c===hn;if(h||l){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f){if(a===null)a=new yn(e);return d=h?a.fromEquirectangular(o,d):a.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture}else if(d!==void 0)return d.texture;else{let p=o.image;if(h&&p&&p.height>0||l&&p&&i(p)){if(a===null)a=new yn(e);return d=h?a.fromEquirectangular(o):a.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",s),d.texture}else return null}}}return o}function i(o){let c=0,h=6;for(let l=0;l<h;l++)if(o[l]!==void 0)c++;return c===h}function s(o){let c=o.target;c.removeEventListener("dispose",s);let h=t.get(c);if(h!==void 0)t.delete(c),h.dispose()}function r(){if(t=new WeakMap,a!==null)a.dispose(),a=null}return{get:n,dispose:r}}function Hp(e){let t={};function a(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=e.getExtension(n)}return t[n]=i,i}return{has:function(n){return a(n)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(n){let i=a(n);if(i===null)Wn("THREE.WebGLRenderer: "+n+" extension not supported.");return i}}}function Wp(e,t,a,n){let i={},s=new WeakMap;function r(d){let f=d.target;if(f.index!==null)t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",r),delete i[f.id];let p=s.get(f);if(p)t.remove(p),s.delete(f);if(n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0)delete f._maxInstanceCount;a.memory.geometries--}function o(d,f){if(i[f.id]===!0)return f;return f.addEventListener("dispose",r),i[f.id]=!0,a.memory.geometries++,f}function c(d){let f=d.attributes;for(let p in f)t.update(f[p],e.ARRAY_BUFFER)}function h(d){let f=[],p=d.index,x=d.attributes.position,m=0;if(p!==null){let M=p.array;m=p.version;for(let y=0,g=M.length;y<g;y+=3){let w=M[y+0],v=M[y+1],A=M[y+2];f.push(w,v,v,A,A,w)}}else if(x!==void 0){let M=x.array;m=x.version;for(let y=0,g=M.length/3-1;y<g;y+=3){let w=y+0,v=y+1,A=y+2;f.push(w,v,v,A,A,w)}}else return;let b=new((Xo(f))?Js:qs)(f,1);b.version=m;let u=s.get(d);if(u)t.remove(u);s.set(d,b)}function l(d){let f=s.get(d);if(f){let p=d.index;if(p!==null){if(f.version<p.version)h(d)}}else h(d);return s.get(d)}return{get:o,update:c,getWireframeAttribute:l}}function Vp(e,t,a){let n;function i(f){n=f}let s,r;function o(f){s=f.type,r=f.bytesPerElement}function c(f,p){e.drawElements(n,p,s,f*r),a.update(p,n,1)}function h(f,p,x){if(x===0)return;e.drawElementsInstanced(n,p,s,f*r,x),a.update(p,n,x)}function l(f,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,x);let b=0;for(let u=0;u<x;u++)b+=p[u];a.update(b,n,1)}function d(f,p,x,m){if(x===0)return;let b=t.get("WEBGL_multi_draw");if(b===null)for(let u=0;u<f.length;u++)h(f[u]/r,p[u],m[u]);else{b.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,m,0,x);let u=0;for(let M=0;M<x;M++)u+=p[M]*m[M];a.update(u,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=l,this.renderMultiDrawInstances=d}function Xp(e){let t={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(a.calls++,r){case e.TRIANGLES:a.triangles+=o*(s/3);break;case e.LINES:a.lines+=o*(s/2);break;case e.LINE_STRIP:a.lines+=o*(s-1);break;case e.LINE_LOOP:a.lines+=o*s;break;case e.POINTS:a.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:t,render:a,programs:null,autoReset:!0,reset:i,update:n}}function qp(e,t,a){let n=new WeakMap,i=new $e;function s(r,o,c){let h=r.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=l!==void 0?l.length:0,f=n.get(o);if(f===void 0||f.count!==d){let _=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",_)};if(f!==void 0)f.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,b=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],y=0;if(p===!0)y=1;if(x===!0)y=2;if(m===!0)y=3;let g=o.attributes.position.count*y,w=1;if(g>t.maxTextureSize)w=Math.ceil(g/t.maxTextureSize),g=t.maxTextureSize;let v=new Float32Array(g*w*4*d),A=new Vs(v,g,w,d);A.type=Ha,A.needsUpdate=!0;let I=y*4;for(let S=0;S<d;S++){let R=b[S],U=u[S],F=M[S],z=g*w*4*S;for(let Y=0;Y<R.count;Y++){let H=Y*I;if(p===!0)i.fromBufferAttribute(R,Y),v[z+H+0]=i.x,v[z+H+1]=i.y,v[z+H+2]=i.z,v[z+H+3]=0;if(x===!0)i.fromBufferAttribute(U,Y),v[z+H+4]=i.x,v[z+H+5]=i.y,v[z+H+6]=i.z,v[z+H+7]=0;if(m===!0)i.fromBufferAttribute(F,Y),v[z+H+8]=i.x,v[z+H+9]=i.y,v[z+H+10]=i.z,v[z+H+11]=F.itemSize===4?i.w:1}}f={count:d,texture:A,size:new Ce(g,w)},n.set(o,f),o.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",r.morphTexture,a);else{let p=0;for(let m=0;m<h.length;m++)p+=h[m];let x=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(e,"morphTargetBaseInfluence",x),c.getUniforms().setValue(e,"morphTargetInfluences",h)}c.getUniforms().setValue(e,"morphTargetsTexture",f.texture,a),c.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:s}}function Jp(e,t,a,n){let i=new WeakMap;function s(c){let h=n.render.frame,l=c.geometry,d=t.get(c,l);if(i.get(d)!==h)t.update(d),i.set(d,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",o)===!1)c.addEventListener("dispose",o);if(i.get(c)!==h){if(a.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)a.update(c.instanceColor,e.ARRAY_BUFFER);i.set(c,h)}}if(c.isSkinnedMesh){let f=c.skeleton;if(i.get(f)!==h)f.update(),i.set(f,h)}return d}function r(){i=new WeakMap}function o(c){let h=c.target;if(h.removeEventListener("dispose",o),a.remove(h.instanceMatrix),h.instanceColor!==null)a.remove(h.instanceColor)}return{update:s,dispose:r}}var Yl=new gt,Nl=new nr(1,1),Zl=new Vs,Ql=new Ko,$l=new Ys,Pl=[],Dl=[],Fl=new Float32Array(16),Ll=new Float32Array(9),Ul=new Float32Array(4);function oi(e,t,a){let n=e[0];if(n<=0||n>0)return e;let i=t*a,s=Pl[i];if(s===void 0)s=new Float32Array(i),Pl[i]=s;if(t!==0){n.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=a,e[r].toArray(s,o)}return s}function _t(e,t){if(e.length!==t.length)return!1;for(let a=0,n=e.length;a<n;a++)if(e[a]!==t[a])return!1;return!0}function Mt(e,t){for(let a=0,n=t.length;a<n;a++)e[a]=t[a]}function gr(e,t){let a=Dl[t];if(a===void 0)a=new Int32Array(t),Dl[t]=a;for(let n=0;n!==t;++n)a[n]=e.allocateTextureUnit();return a}function Kp(e,t){let a=this.cache;if(a[0]===t)return;e.uniform1f(this.addr,t),a[0]=t}function Yp(e,t){let a=this.cache;if(t.x!==void 0){if(a[0]!==t.x||a[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),a[0]=t.x,a[1]=t.y}else{if(_t(a,t))return;e.uniform2fv(this.addr,t),Mt(a,t)}}function Zp(e,t){let a=this.cache;if(t.x!==void 0){if(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),a[0]=t.x,a[1]=t.y,a[2]=t.z}else if(t.r!==void 0){if(a[0]!==t.r||a[1]!==t.g||a[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),a[0]=t.r,a[1]=t.g,a[2]=t.b}else{if(_t(a,t))return;e.uniform3fv(this.addr,t),Mt(a,t)}}function Qp(e,t){let a=this.cache;if(t.x!==void 0){if(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z||a[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),a[0]=t.x,a[1]=t.y,a[2]=t.z,a[3]=t.w}else{if(_t(a,t))return;e.uniform4fv(this.addr,t),Mt(a,t)}}function $p(e,t){let a=this.cache,n=t.elements;if(n===void 0){if(_t(a,t))return;e.uniformMatrix2fv(this.addr,!1,t),Mt(a,t)}else{if(_t(a,n))return;Ul.set(n),e.uniformMatrix2fv(this.addr,!1,Ul),Mt(a,n)}}function em(e,t){let a=this.cache,n=t.elements;if(n===void 0){if(_t(a,t))return;e.uniformMatrix3fv(this.addr,!1,t),Mt(a,t)}else{if(_t(a,n))return;Ll.set(n),e.uniformMatrix3fv(this.addr,!1,Ll),Mt(a,n)}}function tm(e,t){let a=this.cache,n=t.elements;if(n===void 0){if(_t(a,t))return;e.uniformMatrix4fv(this.addr,!1,t),Mt(a,t)}else{if(_t(a,n))return;Fl.set(n),e.uniformMatrix4fv(this.addr,!1,Fl),Mt(a,n)}}function am(e,t){let a=this.cache;if(a[0]===t)return;e.uniform1i(this.addr,t),a[0]=t}function nm(e,t){let a=this.cache;if(t.x!==void 0){if(a[0]!==t.x||a[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),a[0]=t.x,a[1]=t.y}else{if(_t(a,t))return;e.uniform2iv(this.addr,t),Mt(a,t)}}function im(e,t){let a=this.cache;if(t.x!==void 0){if(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),a[0]=t.x,a[1]=t.y,a[2]=t.z}else{if(_t(a,t))return;e.uniform3iv(this.addr,t),Mt(a,t)}}function sm(e,t){let a=this.cache;if(t.x!==void 0){if(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z||a[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),a[0]=t.x,a[1]=t.y,a[2]=t.z,a[3]=t.w}else{if(_t(a,t))return;e.uniform4iv(this.addr,t),Mt(a,t)}}function rm(e,t){let a=this.cache;if(a[0]===t)return;e.uniform1ui(this.addr,t),a[0]=t}function om(e,t){let a=this.cache;if(t.x!==void 0){if(a[0]!==t.x||a[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),a[0]=t.x,a[1]=t.y}else{if(_t(a,t))return;e.uniform2uiv(this.addr,t),Mt(a,t)}}function cm(e,t){let a=this.cache;if(t.x!==void 0){if(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),a[0]=t.x,a[1]=t.y,a[2]=t.z}else{if(_t(a,t))return;e.uniform3uiv(this.addr,t),Mt(a,t)}}function hm(e,t){let a=this.cache;if(t.x!==void 0){if(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z||a[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),a[0]=t.x,a[1]=t.y,a[2]=t.z,a[3]=t.w}else{if(_t(a,t))return;e.uniform4uiv(this.addr,t),Mt(a,t)}}function lm(e,t,a){let n=this.cache,i=a.allocateTextureUnit();if(n[0]!==i)e.uniform1i(this.addr,i),n[0]=i;let s;if(this.type===e.SAMPLER_2D_SHADOW)Nl.compareFunction=Bo,s=Nl;else s=Yl;a.setTexture2D(t||s,i)}function dm(e,t,a){let n=this.cache,i=a.allocateTextureUnit();if(n[0]!==i)e.uniform1i(this.addr,i),n[0]=i;a.setTexture3D(t||Ql,i)}function fm(e,t,a){let n=this.cache,i=a.allocateTextureUnit();if(n[0]!==i)e.uniform1i(this.addr,i),n[0]=i;a.setTextureCube(t||$l,i)}function um(e,t,a){let n=this.cache,i=a.allocateTextureUnit();if(n[0]!==i)e.uniform1i(this.addr,i),n[0]=i;a.setTexture2DArray(t||Zl,i)}function bm(e){switch(e){case 5126:return Kp;case 35664:return Yp;case 35665:return Zp;case 35666:return Qp;case 35674:return $p;case 35675:return em;case 35676:return tm;case 5124:case 35670:return am;case 35667:case 35671:return nm;case 35668:case 35672:return im;case 35669:case 35673:return sm;case 5125:return rm;case 36294:return om;case 36295:return cm;case 36296:return hm;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return dm;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return um}}function pm(e,t){e.uniform1fv(this.addr,t)}function mm(e,t){let a=oi(t,this.size,2);e.uniform2fv(this.addr,a)}function gm(e,t){let a=oi(t,this.size,3);e.uniform3fv(this.addr,a)}function xm(e,t){let a=oi(t,this.size,4);e.uniform4fv(this.addr,a)}function ym(e,t){let a=oi(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,a)}function vm(e,t){let a=oi(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,a)}function _m(e,t){let a=oi(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,a)}function Mm(e,t){e.uniform1iv(this.addr,t)}function wm(e,t){e.uniform2iv(this.addr,t)}function Sm(e,t){e.uniform3iv(this.addr,t)}function Em(e,t){e.uniform4iv(this.addr,t)}function Am(e,t){e.uniform1uiv(this.addr,t)}function Tm(e,t){e.uniform2uiv(this.addr,t)}function Rm(e,t){e.uniform3uiv(this.addr,t)}function Im(e,t){e.uniform4uiv(this.addr,t)}function Cm(e,t,a){let n=this.cache,i=t.length,s=gr(a,i);if(!_t(n,s))e.uniform1iv(this.addr,s),Mt(n,s);for(let r=0;r!==i;++r)a.setTexture2D(t[r]||Yl,s[r])}function km(e,t,a){let n=this.cache,i=t.length,s=gr(a,i);if(!_t(n,s))e.uniform1iv(this.addr,s),Mt(n,s);for(let r=0;r!==i;++r)a.setTexture3D(t[r]||Ql,s[r])}function Nm(e,t,a){let n=this.cache,i=t.length,s=gr(a,i);if(!_t(n,s))e.uniform1iv(this.addr,s),Mt(n,s);for(let r=0;r!==i;++r)a.setTextureCube(t[r]||$l,s[r])}function Pm(e,t,a){let n=this.cache,i=t.length,s=gr(a,i);if(!_t(n,s))e.uniform1iv(this.addr,s),Mt(n,s);for(let r=0;r!==i;++r)a.setTexture2DArray(t[r]||Zl,s[r])}function Dm(e){switch(e){case 5126:return pm;case 35664:return mm;case 35665:return gm;case 35666:return xm;case 35674:return ym;case 35675:return vm;case 35676:return _m;case 5124:case 35670:return Mm;case 35667:case 35671:return wm;case 35668:case 35672:return Sm;case 35669:case 35673:return Em;case 5125:return Am;case 36294:return Tm;case 36295:return Rm;case 36296:return Im;case 35678:case 36198:case 36298:case 36306:case 35682:return Cm;case 35679:case 36299:case 36307:return km;case 35680:case 36300:case 36308:case 36293:return Nm;case 36289:case 36303:case 36311:case 36292:return Pm}}class ed{constructor(e,t,a){this.id=e,this.addr=a,this.cache=[],this.type=t.type,this.setValue=bm(t.type)}}class td{constructor(e,t,a){this.id=e,this.addr=a,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dm(t.type)}}class ad{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,a){let n=this.seq;for(let i=0,s=n.length;i!==s;++i){let r=n[i];r.setValue(e,t[r.id],a)}}}var xc=/(\w+)(\])?(\[|\.)?/g;function Ol(e,t){e.seq.push(t),e.map[t.id]=t}function Fm(e,t,a){let n=e.name,i=n.length;xc.lastIndex=0;while(!0){let s=xc.exec(n),r=xc.lastIndex,o=s[1],c=s[2]==="]",h=s[3];if(c)o=o|0;if(h===void 0||h==="["&&r+2===i){Ol(a,h===void 0?new ed(o,e,t):new td(o,e,t));break}else{let d=a.map[o];if(d===void 0)d=new ad(o),Ol(a,d);a=d}}}class Vi{constructor(e,t){this.seq=[],this.map={};let a=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<a;++n){let i=e.getActiveUniform(t,n),s=e.getUniformLocation(t,i.name);Fm(i,s,this)}}setValue(e,t,a,n){let i=this.map[t];if(i!==void 0)i.setValue(e,a,n)}setOptional(e,t,a){let n=t[a];if(n!==void 0)this.setValue(e,a,n)}static upload(e,t,a,n){for(let i=0,s=t.length;i!==s;++i){let r=t[i],o=a[r.id];if(o.needsUpdate!==!1)r.setValue(e,o.value,n)}}static seqWithValue(e,t){let a=[];for(let n=0,i=e.length;n!==i;++n){let s=e[n];if(s.id in t)a.push(s)}return a}}function zl(e,t,a){let n=e.createShader(t);return e.shaderSource(n,a),e.compileShader(n),n}var Lm=37297,Um=0;function Om(e,t){let a=e.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,a.length);for(let r=i;r<s;r++){let o=r+1;n.push(`${o===t?">":" "} ${o}: ${a[r]}`)}return n.join(`
`)}var jl=new Ge;function zm(e){Ye._getMatrix(jl,Ye.workingColorSpace,e);let t=`mat3( ${jl.elements.map((a)=>a.toFixed(4))} )`;switch(Ye.getTransfer(e)){case jo:return[t,"LinearTransferOETF"];case ct:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Bl(e,t,a){let n=e.getShaderParameter(t,e.COMPILE_STATUS),s=(e.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return a.toUpperCase()+`

`+s+`

`+Om(e.getShaderSource(t),o)}else return s}function jm(e,t){let a=zm(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function Bm(e,t){let a;switch(t){case Wh:a="Linear";break;case Vh:a="Reinhard";break;case Xh:a="Cineon";break;case qn:a="ACESFilmic";break;case Jh:a="AgX";break;case Kh:a="Neutral";break;case qh:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),a="Linear"}return"vec3 "+e+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}var mr=new P;function Gm(){Ye.getLuminanceCoefficients(mr);let e=mr.x.toFixed(4),t=mr.y.toFixed(4),a=mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${a} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Hm(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wi).join(`
`)}function Wm(e){let t=[];for(let a in e){let n=e[a];if(n===!1)continue;t.push("#define "+a+" "+n)}return t.join(`
`)}function Vm(e,t){let a={},n=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=e.getActiveAttrib(t,i),r=s.name,o=1;if(s.type===e.FLOAT_MAT2)o=2;if(s.type===e.FLOAT_MAT3)o=3;if(s.type===e.FLOAT_MAT4)o=4;a[r]={type:s.type,location:e.getAttribLocation(t,r),locationSize:o}}return a}function Wi(e){return e!==""}function Gl(e,t){let a=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(e){return e.replace(Xm,Jm)}var qm=new Map;function Jm(e,t){let a=Ve[t];if(a===void 0){let n=qm.get(t);if(n!==void 0)a=Ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw Error("Can not resolve #include <"+t+">")}return yc(a)}var Km=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wl(e){return e.replace(Km,Ym)}function Ym(e,t,a,n){let i="";for(let s=parseInt(t);s<parseInt(a);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Vl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;if(e.precision==="highp")t+=`
#define HIGH_PRECISION`;else if(e.precision==="mediump")t+=`
#define MEDIUM_PRECISION`;else if(e.precision==="lowp")t+=`
#define LOW_PRECISION`;return t}function Zm(e){let t="SHADOWMAP_TYPE_BASIC";if(e.shadowMapType===$r)t="SHADOWMAP_TYPE_PCF";else if(e.shadowMapType===Vn)t="SHADOWMAP_TYPE_PCF_SOFT";else if(e.shadowMapType===la)t="SHADOWMAP_TYPE_VSM";return t}function Qm(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Jn:case hn:t="ENVMAP_TYPE_CUBE";break;case Ai:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $m(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case hn:t="ENVMAP_MODE_REFRACTION";break}return t}function eg(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Bh:t="ENVMAP_BLENDING_MULTIPLY";break;case Gh:t="ENVMAP_BLENDING_MIX";break;case Hh:t="ENVMAP_BLENDING_ADD";break}return t}function tg(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let a=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:n,maxMip:a}}function ag(e,t,a,n){let i=e.getContext(),{defines:s,vertexShader:r,fragmentShader:o}=a,c=Zm(a),h=Qm(a),l=$m(a),d=eg(a),f=tg(a),p=Hm(a),x=Wm(s),m=i.createProgram(),b,u,M=a.glslVersion?"#version "+a.glslVersion+`
`:"";if(a.isRawShaderMaterial){if(b=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x].filter(Wi).join(`
`),b.length>0)b+=`
`;if(u=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x].filter(Wi).join(`
`),u.length>0)u+=`
`}else b=[Vl(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+l:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+c:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Wi).join(`
`),u=[Vl(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+h:"",a.envMap?"#define "+l:"",a.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+c:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==Ra?"#define TONE_MAPPING":"",a.toneMapping!==Ra?Ve.tonemapping_pars_fragment:"",a.toneMapping!==Ra?Bm("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,jm("linearToOutputTexel",a.outputColorSpace),Gm(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(Wi).join(`
`);if(r=yc(r),r=Gl(r,a),r=Hl(r,a),o=yc(o),o=Gl(o,a),o=Hl(o,a),r=Wl(r),o=Wl(o),a.isRawShaderMaterial!==!0)M=`#version 300 es
`,b=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,u=["#define varying in",a.glslVersion===Go?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===Go?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u;let y=M+b+r,g=M+u+o,w=zl(i,i.VERTEX_SHADER,y),v=zl(i,i.FRAGMENT_SHADER,g);if(i.attachShader(m,w),i.attachShader(m,v),a.index0AttributeName!==void 0)i.bindAttribLocation(m,0,a.index0AttributeName);else if(a.morphTargets===!0)i.bindAttribLocation(m,0,"position");i.linkProgram(m);function A(R){if(e.debug.checkShaderErrors){let U=i.getProgramInfoLog(m)||"",F=i.getShaderInfoLog(w)||"",z=i.getShaderInfoLog(v)||"",Y=U.trim(),H=F.trim(),X=z.trim(),C=!0,j=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(C=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(i,m,w,v);else{let q=Bl(i,w,"vertex"),L=Bl(i,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+Y+`
`+q+`
`+L)}else if(Y!=="")console.warn("THREE.WebGLProgram: Program Info Log:",Y);else if(H===""||X==="")j=!1;if(j)R.diagnostics={runnable:C,programLog:Y,vertexShader:{log:H,prefix:b},fragmentShader:{log:X,prefix:u}}}i.deleteShader(w),i.deleteShader(v),I=new Vi(i,m),_=Vm(i,m)}let I;this.getUniforms=function(){if(I===void 0)A(this);return I};let _;this.getAttributes=function(){if(_===void 0)A(this);return _};let S=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(S===!1)S=i.getProgramParameter(m,Lm);return S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=Um++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=v,this}var ng=0;class nd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:a}=e,n=this._getShaderStage(t),i=this._getShaderStage(a),s=this._getShaderCacheForMaterial(e);if(s.has(n)===!1)s.add(n),n.usedTimes++;if(s.has(i)===!1)s.add(i),i.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let a of t)if(a.usedTimes--,a.usedTimes===0)this.shaderCache.delete(a.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,a=t.get(e);if(a===void 0)a=new Set,t.set(e,a);return a}_getShaderStage(e){let t=this.shaderCache,a=t.get(e);if(a===void 0)a=new id(e),t.set(e,a);return a}}class id{constructor(e){this.id=ng++,this.code=e,this.usedTimes=0}}function ig(e,t,a,n,i,s,r){let o=new Xs,c=new nd,h=new Set,l=[],{logarithmicDepthBuffer:d,vertexTextures:f,precision:p}=i,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){if(h.add(_),_===0)return"uv";return`uv${_}`}function b(_,S,R,U,F){let z=U.fog,Y=F.geometry,H=_.isMeshStandardMaterial?U.environment:null,X=(_.isMeshStandardMaterial?a:t).get(_.envMap||H),C=!!X&&X.mapping===Ai?X.image.height:null,j=x[_.type];if(_.precision!==null){if(p=i.getMaxPrecision(_.precision),p!==_.precision)console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead.")}let q=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,L=q!==void 0?q.length:0,W=0;if(Y.morphAttributes.position!==void 0)W=1;if(Y.morphAttributes.normal!==void 0)W=2;if(Y.morphAttributes.color!==void 0)W=3;let ie,ae,O,J;if(j){let at=ma[j];ie=at.vertexShader,ae=at.fragmentShader}else ie=_.vertexShader,ae=_.fragmentShader,c.update(_),O=c.getVertexShaderID(_),J=c.getFragmentShaderID(_);let ee=e.getRenderTarget(),oe=e.state.buffers.depth.getReversed(),he=F.isInstancedMesh===!0,fe=F.isBatchedMesh===!0,He=!!_.map,N=!!_.matcap,Be=!!X,Le=!!_.aoMap,Te=!!_.lightMap,ve=!!_.bumpMap,st=!!_.normalMap,Ae=!!_.displacementMap,De=!!_.emissiveMap,At=!!_.metalnessMap,wt=!!_.roughnessMap,pt=_.anisotropy>0,k=_.clearcoat>0,E=_.dispersion>0,V=_.iridescence>0,te=_.sheen>0,se=_.transmission>0,Q=pt&&!!_.anisotropyMap,_e=k&&!!_.clearcoatMap,de=k&&!!_.clearcoatNormalMap,Ee=k&&!!_.clearcoatRoughnessMap,Ue=V&&!!_.iridescenceMap,le=V&&!!_.iridescenceThicknessMap,ge=te&&!!_.sheenColorMap,Re=te&&!!_.sheenRoughnessMap,Ie=!!_.specularMap,xe=!!_.specularColorMap,Xe=!!_.specularIntensityMap,D=se&&!!_.transmissionMap,pe=se&&!!_.thicknessMap,ue=!!_.gradientMap,Me=!!_.alphaMap,re=_.alphaTest>0,ne=!!_.alphaHash,Se=!!_.extensions,ze=Ra;if(_.toneMapped){if(ee===null||ee.isXRRenderTarget===!0)ze=e.toneMapping}let rt={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:ie,fragmentShader:ae,defines:_.defines,customVertexShaderID:O,customFragmentShaderID:J,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:fe,batchingColor:fe&&F._colorsTexture!==null,instancing:he,instancingColor:he&&F.instanceColor!==null,instancingMorph:he&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Ut,alphaToCoverage:!!_.alphaToCoverage,map:He,matcap:N,envMap:Be,envMapMode:Be&&X.mapping,envMapCubeUVHeight:C,aoMap:Le,lightMap:Te,bumpMap:ve,normalMap:st,displacementMap:f&&Ae,emissiveMap:De,normalMapObjectSpace:st&&_.normalMapType===rl,normalMapTangentSpace:st&&_.normalMapType===sl,metalnessMap:At,roughnessMap:wt,anisotropy:pt,anisotropyMap:Q,clearcoat:k,clearcoatMap:_e,clearcoatNormalMap:de,clearcoatRoughnessMap:Ee,dispersion:E,iridescence:V,iridescenceMap:Ue,iridescenceThicknessMap:le,sheen:te,sheenColorMap:ge,sheenRoughnessMap:Re,specularMap:Ie,specularColorMap:xe,specularIntensityMap:Xe,transmission:se,transmissionMap:D,thicknessMap:pe,gradientMap:ue,opaque:_.transparent===!1&&_.blending===Si&&_.alphaToCoverage===!1,alphaMap:Me,alphaTest:re,alphaHash:ne,combine:_.combine,mapUv:He&&m(_.map.channel),aoMapUv:Le&&m(_.aoMap.channel),lightMapUv:Te&&m(_.lightMap.channel),bumpMapUv:ve&&m(_.bumpMap.channel),normalMapUv:st&&m(_.normalMap.channel),displacementMapUv:Ae&&m(_.displacementMap.channel),emissiveMapUv:De&&m(_.emissiveMap.channel),metalnessMapUv:At&&m(_.metalnessMap.channel),roughnessMapUv:wt&&m(_.roughnessMap.channel),anisotropyMapUv:Q&&m(_.anisotropyMap.channel),clearcoatMapUv:_e&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:de&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:le&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:Re&&m(_.sheenRoughnessMap.channel),specularMapUv:Ie&&m(_.specularMap.channel),specularColorMapUv:xe&&m(_.specularColorMap.channel),specularIntensityMapUv:Xe&&m(_.specularIntensityMap.channel),transmissionMapUv:D&&m(_.transmissionMap.channel),thicknessMapUv:pe&&m(_.thicknessMap.channel),alphaMapUv:Me&&m(_.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(st||pt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Y.attributes.uv&&(He||Me),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:oe,skinning:F.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:W,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:ze,decodeVideoTexture:He&&_.map.isVideoTexture===!0&&Ye.getTransfer(_.map.colorSpace)===ct,decodeVideoTextureEmissive:De&&_.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(_.emissiveMap.colorSpace)===ct,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===dt,flipSided:_.side===Lt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Se&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&_.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return rt.vertexUv1s=h.has(1),rt.vertexUv2s=h.has(2),rt.vertexUv3s=h.has(3),h.clear(),rt}function u(_){let S=[];if(_.shaderID)S.push(_.shaderID);else S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID);if(_.defines!==void 0)for(let R in _.defines)S.push(R),S.push(_.defines[R]);if(_.isRawShaderMaterial===!1)M(S,_),y(S,_),S.push(e.outputColorSpace);return S.push(_.customProgramCacheKey),S.join()}function M(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function y(_,S){if(o.disableAll(),S.supportsVertexTextures)o.enable(0);if(S.instancing)o.enable(1);if(S.instancingColor)o.enable(2);if(S.instancingMorph)o.enable(3);if(S.matcap)o.enable(4);if(S.envMap)o.enable(5);if(S.normalMapObjectSpace)o.enable(6);if(S.normalMapTangentSpace)o.enable(7);if(S.clearcoat)o.enable(8);if(S.iridescence)o.enable(9);if(S.alphaTest)o.enable(10);if(S.vertexColors)o.enable(11);if(S.vertexAlphas)o.enable(12);if(S.vertexUv1s)o.enable(13);if(S.vertexUv2s)o.enable(14);if(S.vertexUv3s)o.enable(15);if(S.vertexTangents)o.enable(16);if(S.anisotropy)o.enable(17);if(S.alphaHash)o.enable(18);if(S.batching)o.enable(19);if(S.dispersion)o.enable(20);if(S.batchingColor)o.enable(21);if(S.gradientMap)o.enable(22);if(_.push(o.mask),o.disableAll(),S.fog)o.enable(0);if(S.useFog)o.enable(1);if(S.flatShading)o.enable(2);if(S.logarithmicDepthBuffer)o.enable(3);if(S.reversedDepthBuffer)o.enable(4);if(S.skinning)o.enable(5);if(S.morphTargets)o.enable(6);if(S.morphNormals)o.enable(7);if(S.morphColors)o.enable(8);if(S.premultipliedAlpha)o.enable(9);if(S.shadowMapEnabled)o.enable(10);if(S.doubleSided)o.enable(11);if(S.flipSided)o.enable(12);if(S.useDepthPacking)o.enable(13);if(S.dithering)o.enable(14);if(S.transmission)o.enable(15);if(S.sheen)o.enable(16);if(S.opaque)o.enable(17);if(S.pointsUvs)o.enable(18);if(S.decodeVideoTexture)o.enable(19);if(S.decodeVideoTextureEmissive)o.enable(20);if(S.alphaToCoverage)o.enable(21);_.push(o.mask)}function g(_){let S=x[_.type],R;if(S){let U=ma[S];R=gl.clone(U.uniforms)}else R=_.uniforms;return R}function w(_,S){let R;for(let U=0,F=l.length;U<F;U++){let z=l[U];if(z.cacheKey===S){R=z,++R.usedTimes;break}}if(R===void 0)R=new ag(e,S,_,s),l.push(R);return R}function v(_){if(--_.usedTimes===0){let S=l.indexOf(_);l[S]=l[l.length-1],l.pop(),_.destroy()}}function A(_){c.remove(_)}function I(){c.dispose()}return{getParameters:b,getProgramCacheKey:u,getUniforms:g,acquireProgram:w,releaseProgram:v,releaseShaderCache:A,programs:l,dispose:I}}function sg(){let e=new WeakMap;function t(r){return e.has(r)}function a(r){let o=e.get(r);if(o===void 0)o={},e.set(r,o);return o}function n(r){e.delete(r)}function i(r,o,c){e.get(r)[o]=c}function s(){e=new WeakMap}return{has:t,get:a,remove:n,update:i,dispose:s}}function rg(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Xl(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function ql(){let e=[],t=0,a=[],n=[],i=[];function s(){t=0,a.length=0,n.length=0,i.length=0}function r(d,f,p,x,m,b){let u=e[t];if(u===void 0)u={id:d.id,object:d,geometry:f,material:p,groupOrder:x,renderOrder:d.renderOrder,z:m,group:b},e[t]=u;else u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=x,u.renderOrder=d.renderOrder,u.z=m,u.group=b;return t++,u}function o(d,f,p,x,m,b){let u=r(d,f,p,x,m,b);if(p.transmission>0)n.push(u);else if(p.transparent===!0)i.push(u);else a.push(u)}function c(d,f,p,x,m,b){let u=r(d,f,p,x,m,b);if(p.transmission>0)n.unshift(u);else if(p.transparent===!0)i.unshift(u);else a.unshift(u)}function h(d,f){if(a.length>1)a.sort(d||rg);if(n.length>1)n.sort(f||Xl);if(i.length>1)i.sort(f||Xl)}function l(){for(let d=t,f=e.length;d<f;d++){let p=e[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:a,transmissive:n,transparent:i,init:s,push:o,unshift:c,finish:l,sort:h}}function og(){let e=new WeakMap;function t(n,i){let s=e.get(n),r;if(s===void 0)r=new ql,e.set(n,[r]);else if(i>=s.length)r=new ql,s.push(r);else r=s[i];return r}function a(){e=new WeakMap}return{get:t,dispose:a}}function cg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let a;switch(t.type){case"DirectionalLight":a={direction:new P,color:new ke};break;case"SpotLight":a={position:new P,direction:new P,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new P,color:new ke,distance:0,decay:0};break;case"HemisphereLight":a={direction:new P,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":a={color:new ke,position:new P,halfWidth:new P,halfHeight:new P};break}return e[t.id]=a,a}}}function hg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let a;switch(t.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=a,a}}}var lg=0;function dg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function fg(e){let t=new cg,a=hg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new P);let i=new P,s=new je,r=new je;function o(h){let l=0,d=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let p=0,x=0,m=0,b=0,u=0,M=0,y=0,g=0,w=0,v=0,A=0;h.sort(dg);for(let _=0,S=h.length;_<S;_++){let R=h[_],{color:U,intensity:F,distance:z}=R,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)l+=U.r*F,d+=U.g*F,f+=U.b*F;else if(R.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(R.sh.coefficients[H],F);A++}else if(R.isDirectionalLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,C=a.get(R);C.shadowIntensity=X.intensity,C.shadowBias=X.bias,C.shadowNormalBias=X.normalBias,C.shadowRadius=X.radius,C.shadowMapSize=X.mapSize,n.directionalShadow[p]=C,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=R.shadow.matrix,M++}n.directional[p]=H,p++}else if(R.isSpotLight){let H=t.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(U).multiplyScalar(F),H.distance=z,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,n.spot[m]=H;let X=R.shadow;if(R.map){if(n.spotLightMap[w]=R.map,w++,X.updateMatrices(R),R.castShadow)v++}if(n.spotLightMatrix[m]=X.matrix,R.castShadow){let C=a.get(R);C.shadowIntensity=X.intensity,C.shadowBias=X.bias,C.shadowNormalBias=X.normalBias,C.shadowRadius=X.radius,C.shadowMapSize=X.mapSize,n.spotShadow[m]=C,n.spotShadowMap[m]=Y,g++}m++}else if(R.isRectAreaLight){let H=t.get(R);H.color.copy(U).multiplyScalar(F),H.halfWidth.set(R.width*0.5,0,0),H.halfHeight.set(0,R.height*0.5,0),n.rectArea[b]=H,b++}else if(R.isPointLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let X=R.shadow,C=a.get(R);C.shadowIntensity=X.intensity,C.shadowBias=X.bias,C.shadowNormalBias=X.normalBias,C.shadowRadius=X.radius,C.shadowMapSize=X.mapSize,C.shadowCameraNear=X.camera.near,C.shadowCameraFar=X.camera.far,n.pointShadow[x]=C,n.pointShadowMap[x]=Y,n.pointShadowMatrix[x]=R.shadow.matrix,y++}n.point[x]=H,x++}else if(R.isHemisphereLight){let H=t.get(R);H.skyColor.copy(R.color).multiplyScalar(F),H.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[u]=H,u++}}if(b>0)if(e.has("OES_texture_float_linear")===!0)n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2;else n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2;n.ambient[0]=l,n.ambient[1]=d,n.ambient[2]=f;let I=n.hash;if(I.directionalLength!==p||I.pointLength!==x||I.spotLength!==m||I.rectAreaLength!==b||I.hemiLength!==u||I.numDirectionalShadows!==M||I.numPointShadows!==y||I.numSpotShadows!==g||I.numSpotMaps!==w||I.numLightProbes!==A)n.directional.length=p,n.spot.length=m,n.rectArea.length=b,n.point.length=x,n.hemi.length=u,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=g+w-v,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=A,I.directionalLength=p,I.pointLength=x,I.spotLength=m,I.rectAreaLength=b,I.hemiLength=u,I.numDirectionalShadows=M,I.numPointShadows=y,I.numSpotShadows=g,I.numSpotMaps=w,I.numLightProbes=A,n.version=lg++}function c(h,l){let d=0,f=0,p=0,x=0,m=0,b=l.matrixWorldInverse;for(let u=0,M=h.length;u<M;u++){let y=h[u];if(y.isDirectionalLight){let g=n.directional[d];g.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(b),d++}else if(y.isSpotLight){let g=n.spot[p];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(b),g.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(b),p++}else if(y.isRectAreaLight){let g=n.rectArea[x];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(b),r.identity(),s.copy(y.matrixWorld),s.premultiply(b),r.extractRotation(s),g.halfWidth.set(y.width*0.5,0,0),g.halfHeight.set(0,y.height*0.5,0),g.halfWidth.applyMatrix4(r),g.halfHeight.applyMatrix4(r),x++}else if(y.isPointLight){let g=n.point[f];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(b),f++}else if(y.isHemisphereLight){let g=n.hemi[m];g.direction.setFromMatrixPosition(y.matrixWorld),g.direction.transformDirection(b),m++}}}return{setup:o,setupView:c,state:n}}function Jl(e){let t=new fg(e),a=[],n=[];function i(l){h.camera=l,a.length=0,n.length=0}function s(l){a.push(l)}function r(l){n.push(l)}function o(){t.setup(a)}function c(l){t.setupView(a,l)}let h={lightsArray:a,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:r}}function ug(e){let t=new WeakMap;function a(i,s=0){let r=t.get(i),o;if(r===void 0)o=new Jl(e),t.set(i,[o]);else if(s>=r.length)o=new Jl(e),r.push(o);else o=r[s];return o}function n(){t=new WeakMap}return{get:a,dispose:n}}var bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function mg(e,t,a){let n=new Li,i=new Ce,s=new Ce,r=new $e,o=new tc({depthPacking:il}),c=new ac,h={},l=a.maxTextureSize,d={[Ba]:Lt,[Lt]:Ba,[dt]:dt},f=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:bg,fragmentShader:pg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new ht;x.setAttribute("position",new xt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let m=new qe(x,f),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$r;let u=this.type;this.render=function(v,A,I){if(b.enabled===!1)return;if(b.autoUpdate===!1&&b.needsUpdate===!1)return;if(v.length===0)return;let _=e.getRenderTarget(),S=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),U=e.state;if(U.setBlending(da),U.buffers.depth.getReversed()===!0)U.buffers.color.setClear(0,0,0,0);else U.buffers.color.setClear(1,1,1,1);U.buffers.depth.setTest(!0),U.setScissorTest(!1);let F=u!==la&&this.type===la,z=u===la&&this.type!==la;for(let Y=0,H=v.length;Y<H;Y++){let X=v[Y],C=X.shadow;if(C===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;i.copy(C.mapSize);let j=C.getFrameExtents();if(i.multiply(j),s.copy(C.mapSize),i.x>l||i.y>l){if(i.x>l)s.x=Math.floor(l/j.x),i.x=s.x*j.x,C.mapSize.x=s.x;if(i.y>l)s.y=Math.floor(l/j.y),i.y=s.y*j.y,C.mapSize.y=s.y}if(C.map===null||F===!0||z===!0){let L=this.type!==la?{minFilter:Ia,magFilter:Ia}:{};if(C.map!==null)C.map.dispose();C.map=new ka(i.x,i.y,L),C.map.texture.name=X.name+".shadowMap",C.camera.updateProjectionMatrix()}e.setRenderTarget(C.map),e.clear();let q=C.getViewportCount();for(let L=0;L<q;L++){let W=C.getViewport(L);r.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),U.viewport(r),C.updateMatrices(X,L),n=C.getFrustum(),g(A,I,C.camera,X,this.type)}if(C.isPointLightShadow!==!0&&this.type===la)M(C,I);C.needsUpdate=!1}u=this.type,b.needsUpdate=!1,e.setRenderTarget(_,S,R)};function M(v,A){let I=t.update(m);if(f.defines.VSM_SAMPLES!==v.blurSamples)f.defines.VSM_SAMPLES=v.blurSamples,p.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0;if(v.mapPass===null)v.mapPass=new ka(i.x,i.y);f.uniforms.shadow_pass.value=v.map.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,e.setRenderTarget(v.mapPass),e.clear(),e.renderBufferDirect(A,null,I,f,m,null),p.uniforms.shadow_pass.value=v.mapPass.texture,p.uniforms.resolution.value=v.mapSize,p.uniforms.radius.value=v.radius,e.setRenderTarget(v.map),e.clear(),e.renderBufferDirect(A,null,I,p,m,null)}function y(v,A,I,_){let S=null,R=I.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(R!==void 0)S=R;else if(S=I.isPointLight===!0?c:o,e.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let U=S.uuid,F=A.uuid,z=h[U];if(z===void 0)z={},h[U]=z;let Y=z[F];if(Y===void 0)Y=S.clone(),z[F]=Y,A.addEventListener("dispose",w);S=Y}if(S.visible=A.visible,S.wireframe=A.wireframe,_===la)S.side=A.shadowSide!==null?A.shadowSide:A.side;else S.side=A.shadowSide!==null?A.shadowSide:d[A.side];if(S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?0.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let U=e.properties.get(S);U.light=I}return S}function g(v,A,I,_,S){if(v.visible===!1)return;if(v.layers.test(A.layers)&&(v.isMesh||v.isLine||v.isPoints)){if((v.castShadow||v.receiveShadow&&S===la)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,v.matrixWorld);let F=t.update(v),z=v.material;if(Array.isArray(z)){let Y=F.groups;for(let H=0,X=Y.length;H<X;H++){let C=Y[H],j=z[C.materialIndex];if(j&&j.visible){let q=y(v,j,_,S);v.onBeforeShadow(e,v,A,I,F,q,C),e.renderBufferDirect(I,null,F,q,v,C),v.onAfterShadow(e,v,A,I,F,q,C)}}}else if(z.visible){let Y=y(v,z,_,S);v.onBeforeShadow(e,v,A,I,F,Y,null),e.renderBufferDirect(I,null,F,Y,v,null),v.onAfterShadow(e,v,A,I,F,Y,null)}}}let U=v.children;for(let F=0,z=U.length;F<z;F++)g(U[F],A,I,_,S)}function w(v){v.target.removeEventListener("dispose",w);for(let I in h){let _=h[I],S=v.target.uuid;if(S in _)_[S].dispose(),delete _[S]}}}var gg={[Ts]:Rs,[Is]:Ns,[Cs]:Ps,[Ei]:ks,[Rs]:Ts,[Ns]:Is,[Ps]:Cs,[ks]:Ei};function xg(e,t){function a(){let D=!1,pe=new $e,ue=null,Me=new $e(0,0,0,0);return{setMask:function(re){if(ue!==re&&!D)e.colorMask(re,re,re,re),ue=re},setLocked:function(re){D=re},setClear:function(re,ne,Se,ze,rt){if(rt===!0)re*=ze,ne*=ze,Se*=ze;if(pe.set(re,ne,Se,ze),Me.equals(pe)===!1)e.clearColor(re,ne,Se,ze),Me.copy(pe)},reset:function(){D=!1,ue=null,Me.set(-1,0,0,0)}}}function n(){let D=!1,pe=!1,ue=null,Me=null,re=null;return{setReversed:function(ne){if(pe!==ne){let Se=t.get("EXT_clip_control");if(ne)Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT);else Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT);pe=ne;let ze=re;re=null,this.setClear(ze)}},getReversed:function(){return pe},setTest:function(ne){if(ne)ee(e.DEPTH_TEST);else oe(e.DEPTH_TEST)},setMask:function(ne){if(ue!==ne&&!D)e.depthMask(ne),ue=ne},setFunc:function(ne){if(pe)ne=gg[ne];if(Me!==ne){switch(ne){case Ts:e.depthFunc(e.NEVER);break;case Rs:e.depthFunc(e.ALWAYS);break;case Is:e.depthFunc(e.LESS);break;case Ei:e.depthFunc(e.LEQUAL);break;case Cs:e.depthFunc(e.EQUAL);break;case ks:e.depthFunc(e.GEQUAL);break;case Ns:e.depthFunc(e.GREATER);break;case Ps:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Me=ne}},setLocked:function(ne){D=ne},setClear:function(ne){if(re!==ne){if(pe)ne=1-ne;e.clearDepth(ne),re=ne}},reset:function(){D=!1,ue=null,Me=null,re=null,pe=!1}}}function i(){let D=!1,pe=null,ue=null,Me=null,re=null,ne=null,Se=null,ze=null,rt=null;return{setTest:function(at){if(!D)if(at)ee(e.STENCIL_TEST);else oe(e.STENCIL_TEST)},setMask:function(at){if(pe!==at&&!D)e.stencilMask(at),pe=at},setFunc:function(at,oa,ca){if(ue!==at||Me!==oa||re!==ca)e.stencilFunc(at,oa,ca),ue=at,Me=oa,re=ca},setOp:function(at,oa,ca){if(ne!==at||Se!==oa||ze!==ca)e.stencilOp(at,oa,ca),ne=at,Se=oa,ze=ca},setLocked:function(at){D=at},setClear:function(at){if(rt!==at)e.clearStencil(at),rt=at},reset:function(){D=!1,pe=null,ue=null,Me=null,re=null,ne=null,Se=null,ze=null,rt=null}}}let s=new a,r=new n,o=new i,c=new WeakMap,h=new WeakMap,l={},d={},f=new WeakMap,p=[],x=null,m=!1,b=null,u=null,M=null,y=null,g=null,w=null,v=null,A=new ke(0,0,0),I=0,_=!1,S=null,R=null,U=null,F=null,z=null,Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,X=0,C=e.getParameter(e.VERSION);if(C.indexOf("WebGL")!==-1)X=parseFloat(/^WebGL (\d)/.exec(C)[1]),H=X>=1;else if(C.indexOf("OpenGL ES")!==-1)X=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),H=X>=2;let j=null,q={},L=e.getParameter(e.SCISSOR_BOX),W=e.getParameter(e.VIEWPORT),ie=new $e().fromArray(L),ae=new $e().fromArray(W);function O(D,pe,ue,Me){let re=new Uint8Array(4),ne=e.createTexture();e.bindTexture(D,ne),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Se=0;Se<ue;Se++)if(D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY)e.texImage3D(pe,0,e.RGBA,1,1,Me,0,e.RGBA,e.UNSIGNED_BYTE,re);else e.texImage2D(pe+Se,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,re);return ne}let J={};J[e.TEXTURE_2D]=O(e.TEXTURE_2D,e.TEXTURE_2D,1),J[e.TEXTURE_CUBE_MAP]=O(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[e.TEXTURE_2D_ARRAY]=O(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),J[e.TEXTURE_3D]=O(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ee(e.DEPTH_TEST),r.setFunc(Ei),ve(!1),st(Qr),ee(e.CULL_FACE),Le(da);function ee(D){if(l[D]!==!0)e.enable(D),l[D]=!0}function oe(D){if(l[D]!==!1)e.disable(D),l[D]=!1}function he(D,pe){if(d[D]!==pe){if(e.bindFramebuffer(D,pe),d[D]=pe,D===e.DRAW_FRAMEBUFFER)d[e.FRAMEBUFFER]=pe;if(D===e.FRAMEBUFFER)d[e.DRAW_FRAMEBUFFER]=pe;return!0}return!1}function fe(D,pe){let ue=p,Me=!1;if(D){if(ue=f.get(pe),ue===void 0)ue=[],f.set(pe,ue);let re=D.textures;if(ue.length!==re.length||ue[0]!==e.COLOR_ATTACHMENT0){for(let ne=0,Se=re.length;ne<Se;ne++)ue[ne]=e.COLOR_ATTACHMENT0+ne;ue.length=re.length,Me=!0}}else if(ue[0]!==e.BACK)ue[0]=e.BACK,Me=!0;if(Me)e.drawBuffers(ue)}function He(D){if(x!==D)return e.useProgram(D),x=D,!0;return!1}let N={[Xn]:e.FUNC_ADD,[Mh]:e.FUNC_SUBTRACT,[wh]:e.FUNC_REVERSE_SUBTRACT};N[Sh]=e.MIN,N[Eh]=e.MAX;let Be={[Ah]:e.ZERO,[Th]:e.ONE,[Rh]:e.SRC_COLOR,[Ch]:e.SRC_ALPHA,[Lh]:e.SRC_ALPHA_SATURATE,[Dh]:e.DST_COLOR,[Nh]:e.DST_ALPHA,[Ih]:e.ONE_MINUS_SRC_COLOR,[kh]:e.ONE_MINUS_SRC_ALPHA,[Fh]:e.ONE_MINUS_DST_COLOR,[Ph]:e.ONE_MINUS_DST_ALPHA,[Uh]:e.CONSTANT_COLOR,[Oh]:e.ONE_MINUS_CONSTANT_COLOR,[zh]:e.CONSTANT_ALPHA,[jh]:e.ONE_MINUS_CONSTANT_ALPHA};function Le(D,pe,ue,Me,re,ne,Se,ze,rt,at){if(D===da){if(m===!0)oe(e.BLEND),m=!1;return}if(m===!1)ee(e.BLEND),m=!0;if(D!==_h){if(D!==b||at!==_){if(u!==Xn||g!==Xn)e.blendEquation(e.FUNC_ADD),u=Xn,g=Xn;if(at)switch(D){case Si:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case eo:e.blendFunc(e.ONE,e.ONE);break;case to:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ao:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Si:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case eo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case to:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ao:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,y=null,w=null,v=null,A.set(0,0,0),I=0,b=D,_=at}return}if(re=re||pe,ne=ne||ue,Se=Se||Me,pe!==u||re!==g)e.blendEquationSeparate(N[pe],N[re]),u=pe,g=re;if(ue!==M||Me!==y||ne!==w||Se!==v)e.blendFuncSeparate(Be[ue],Be[Me],Be[ne],Be[Se]),M=ue,y=Me,w=ne,v=Se;if(ze.equals(A)===!1||rt!==I)e.blendColor(ze.r,ze.g,ze.b,rt),A.copy(ze),I=rt;b=D,_=!1}function Te(D,pe){D.side===dt?oe(e.CULL_FACE):ee(e.CULL_FACE);let ue=D.side===Lt;if(pe)ue=!ue;ve(ue),D.blending===Si&&D.transparent===!1?Le(da):Le(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),s.setMask(D.colorWrite);let Me=D.stencilWrite;if(o.setTest(Me),Me)o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass);De(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ee(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(D){if(S!==D){if(D)e.frontFace(e.CW);else e.frontFace(e.CCW);S=D}}function st(D){if(D!==yh){if(ee(e.CULL_FACE),D!==R)if(D===Qr)e.cullFace(e.BACK);else if(D===vh)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else oe(e.CULL_FACE);R=D}function Ae(D){if(D!==U){if(H)e.lineWidth(D);U=D}}function De(D,pe,ue){if(D){if(ee(e.POLYGON_OFFSET_FILL),F!==pe||z!==ue)e.polygonOffset(pe,ue),F=pe,z=ue}else oe(e.POLYGON_OFFSET_FILL)}function At(D){if(D)ee(e.SCISSOR_TEST);else oe(e.SCISSOR_TEST)}function wt(D){if(D===void 0)D=e.TEXTURE0+Y-1;if(j!==D)e.activeTexture(D),j=D}function pt(D,pe,ue){if(ue===void 0)if(j===null)ue=e.TEXTURE0+Y-1;else ue=j;let Me=q[ue];if(Me===void 0)Me={type:void 0,texture:void 0},q[ue]=Me;if(Me.type!==D||Me.texture!==pe){if(j!==ue)e.activeTexture(ue),j=ue;e.bindTexture(D,pe||J[D]),Me.type=D,Me.texture=pe}}function k(){let D=q[j];if(D!==void 0&&D.type!==void 0)e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0}function E(){try{e.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function V(){try{e.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{e.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{e.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{e.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(){try{e.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(){try{e.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{e.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ue(){try{e.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function le(){try{e.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ge(D){if(ie.equals(D)===!1)e.scissor(D.x,D.y,D.z,D.w),ie.copy(D)}function Re(D){if(ae.equals(D)===!1)e.viewport(D.x,D.y,D.z,D.w),ae.copy(D)}function Ie(D,pe){let ue=h.get(pe);if(ue===void 0)ue=new WeakMap,h.set(pe,ue);let Me=ue.get(D);if(Me===void 0)Me=e.getUniformBlockIndex(pe,D.name),ue.set(D,Me)}function xe(D,pe){let Me=h.get(pe).get(D);if(c.get(pe)!==Me)e.uniformBlockBinding(pe,Me,D.__bindingPointIndex),c.set(pe,Me)}function Xe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),l={},j=null,q={},d={},f=new WeakMap,p=[],x=null,m=!1,b=null,u=null,M=null,y=null,g=null,w=null,v=null,A=new ke(0,0,0),I=0,_=!1,S=null,R=null,U=null,F=null,z=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ee,disable:oe,bindFramebuffer:he,drawBuffers:fe,useProgram:He,setBlending:Le,setMaterial:Te,setFlipSided:ve,setCullFace:st,setLineWidth:Ae,setPolygonOffset:De,setScissorTest:At,activeTexture:wt,bindTexture:pt,unbindTexture:k,compressedTexImage2D:E,compressedTexImage3D:V,texImage2D:Ue,texImage3D:le,updateUBOMapping:Ie,uniformBlockBinding:xe,texStorage2D:de,texStorage3D:Ee,texSubImage2D:te,texSubImage3D:se,compressedTexSubImage2D:Q,compressedTexSubImage3D:_e,scissor:ge,viewport:Re,reset:Xe}}function yg(e,t,a,n,i,s,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ce,l=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(k){}function x(k,E){return p?new OffscreenCanvas(k,E):Hn("canvas")}function m(k,E,V){let te=1,se=pt(k);if(se.width>V||se.height>V)te=V/Math.max(se.width,se.height);if(te<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let Q=Math.floor(te*se.width),_e=Math.floor(te*se.height);if(d===void 0)d=x(Q,_e);let de=E?x(Q,_e):d;return de.width=Q,de.height=_e,de.getContext("2d").drawImage(k,0,0,Q,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Q+"x"+_e+")."),de}else{if("data"in k)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+").");return k}return k}function b(k){return k.generateMipmaps}function u(k){e.generateMipmap(k)}function M(k){if(k.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(k.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function y(k,E,V,te,se=!1){if(k!==null){if(e[k]!==void 0)return e[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Q=E;if(E===e.RED){if(V===e.FLOAT)Q=e.R32F;if(V===e.HALF_FLOAT)Q=e.R16F;if(V===e.UNSIGNED_BYTE)Q=e.R8}if(E===e.RED_INTEGER){if(V===e.UNSIGNED_BYTE)Q=e.R8UI;if(V===e.UNSIGNED_SHORT)Q=e.R16UI;if(V===e.UNSIGNED_INT)Q=e.R32UI;if(V===e.BYTE)Q=e.R8I;if(V===e.SHORT)Q=e.R16I;if(V===e.INT)Q=e.R32I}if(E===e.RG){if(V===e.FLOAT)Q=e.RG32F;if(V===e.HALF_FLOAT)Q=e.RG16F;if(V===e.UNSIGNED_BYTE)Q=e.RG8}if(E===e.RG_INTEGER){if(V===e.UNSIGNED_BYTE)Q=e.RG8UI;if(V===e.UNSIGNED_SHORT)Q=e.RG16UI;if(V===e.UNSIGNED_INT)Q=e.RG32UI;if(V===e.BYTE)Q=e.RG8I;if(V===e.SHORT)Q=e.RG16I;if(V===e.INT)Q=e.RG32I}if(E===e.RGB_INTEGER){if(V===e.UNSIGNED_BYTE)Q=e.RGB8UI;if(V===e.UNSIGNED_SHORT)Q=e.RGB16UI;if(V===e.UNSIGNED_INT)Q=e.RGB32UI;if(V===e.BYTE)Q=e.RGB8I;if(V===e.SHORT)Q=e.RGB16I;if(V===e.INT)Q=e.RGB32I}if(E===e.RGBA_INTEGER){if(V===e.UNSIGNED_BYTE)Q=e.RGBA8UI;if(V===e.UNSIGNED_SHORT)Q=e.RGBA16UI;if(V===e.UNSIGNED_INT)Q=e.RGBA32UI;if(V===e.BYTE)Q=e.RGBA8I;if(V===e.SHORT)Q=e.RGBA16I;if(V===e.INT)Q=e.RGBA32I}if(E===e.RGB){if(V===e.UNSIGNED_INT_5_9_9_9_REV)Q=e.RGB9_E5;if(V===e.UNSIGNED_INT_10F_11F_11F_REV)Q=e.R11F_G11F_B10F}if(E===e.RGBA){let _e=se?jo:Ye.getTransfer(te);if(V===e.FLOAT)Q=e.RGBA32F;if(V===e.HALF_FLOAT)Q=e.RGBA16F;if(V===e.UNSIGNED_BYTE)Q=_e===ct?e.SRGB8_ALPHA8:e.RGBA8;if(V===e.UNSIGNED_SHORT_4_4_4_4)Q=e.RGBA4;if(V===e.UNSIGNED_SHORT_5_5_5_1)Q=e.RGB5_A1}if(Q===e.R16F||Q===e.R32F||Q===e.RG16F||Q===e.RG32F||Q===e.RGBA16F||Q===e.RGBA32F)t.get("EXT_color_buffer_float");return Q}function g(k,E){let V;if(k){if(E===null||E===Yn||E===Zn)V=e.DEPTH24_STENCIL8;else if(E===Ha)V=e.DEPTH32F_STENCIL8;else if(E===Ti)V=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(E===null||E===Yn||E===Zn)V=e.DEPTH_COMPONENT24;else if(E===Ha)V=e.DEPTH_COMPONENT32F;else if(E===Ti)V=e.DEPTH_COMPONENT16;return V}function w(k,E){if(b(k)===!0||k.isFramebufferTexture&&k.minFilter!==Ia&&k.minFilter!==ia)return Math.log2(Math.max(E.width,E.height))+1;else if(k.mipmaps!==void 0&&k.mipmaps.length>0)return k.mipmaps.length;else if(k.isCompressedTexture&&Array.isArray(k.image))return E.mipmaps.length;else return 1}function v(k){let E=k.target;if(E.removeEventListener("dispose",v),I(E),E.isVideoTexture)l.delete(E)}function A(k){let E=k.target;E.removeEventListener("dispose",A),S(E)}function I(k){let E=n.get(k);if(E.__webglInit===void 0)return;let V=k.source,te=f.get(V);if(te){let se=te[E.__cacheKey];if(se.usedTimes--,se.usedTimes===0)_(k);if(Object.keys(te).length===0)f.delete(V)}n.remove(k)}function _(k){let E=n.get(k);e.deleteTexture(E.__webglTexture);let V=k.source,te=f.get(V);delete te[E.__cacheKey],r.memory.textures--}function S(k){let E=n.get(k);if(k.depthTexture)k.depthTexture.dispose(),n.remove(k.depthTexture);if(k.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let se=0;se<E.__webglFramebuffer[te].length;se++)e.deleteFramebuffer(E.__webglFramebuffer[te][se]);else e.deleteFramebuffer(E.__webglFramebuffer[te]);if(E.__webglDepthbuffer)e.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)e.deleteFramebuffer(E.__webglFramebuffer[te]);else e.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer)e.deleteRenderbuffer(E.__webglDepthbuffer);if(E.__webglMultisampledFramebuffer)e.deleteFramebuffer(E.__webglMultisampledFramebuffer);if(E.__webglColorRenderbuffer){for(let te=0;te<E.__webglColorRenderbuffer.length;te++)if(E.__webglColorRenderbuffer[te])e.deleteRenderbuffer(E.__webglColorRenderbuffer[te])}if(E.__webglDepthRenderbuffer)e.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let V=k.textures;for(let te=0,se=V.length;te<se;te++){let Q=n.get(V[te]);if(Q.__webglTexture)e.deleteTexture(Q.__webglTexture),r.memory.textures--;n.remove(V[te])}n.remove(k)}let R=0;function U(){R=0}function F(){let k=R;if(k>=i.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+i.maxTextures);return R+=1,k}function z(k){let E=[];return E.push(k.wrapS),E.push(k.wrapT),E.push(k.wrapR||0),E.push(k.magFilter),E.push(k.minFilter),E.push(k.anisotropy),E.push(k.internalFormat),E.push(k.format),E.push(k.type),E.push(k.generateMipmaps),E.push(k.premultiplyAlpha),E.push(k.flipY),E.push(k.unpackAlignment),E.push(k.colorSpace),E.join()}function Y(k,E){let V=n.get(k);if(k.isVideoTexture)At(k);if(k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&V.__version!==k.version){let te=k.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(V,k,E);return}}else if(k.isExternalTexture)V.__webglTexture=k.sourceTexture?k.sourceTexture:null;a.bindTexture(e.TEXTURE_2D,V.__webglTexture,e.TEXTURE0+E)}function H(k,E){let V=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&V.__version!==k.version){J(V,k,E);return}a.bindTexture(e.TEXTURE_2D_ARRAY,V.__webglTexture,e.TEXTURE0+E)}function X(k,E){let V=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&V.__version!==k.version){J(V,k,E);return}a.bindTexture(e.TEXTURE_3D,V.__webglTexture,e.TEXTURE0+E)}function C(k,E){let V=n.get(k);if(k.version>0&&V.__version!==k.version){ee(V,k,E);return}a.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture,e.TEXTURE0+E)}let j={[fa]:e.REPEAT,[Ls]:e.CLAMP_TO_EDGE,[Us]:e.MIRRORED_REPEAT},q={[Ia]:e.NEAREST,[Os]:e.NEAREST_MIPMAP_NEAREST,[ln]:e.NEAREST_MIPMAP_LINEAR,[ia]:e.LINEAR,[Kn]:e.LINEAR_MIPMAP_NEAREST,[Ca]:e.LINEAR_MIPMAP_LINEAR},L={[ol]:e.NEVER,[ul]:e.ALWAYS,[cl]:e.LESS,[Bo]:e.LEQUAL,[hl]:e.EQUAL,[fl]:e.GEQUAL,[ll]:e.GREATER,[dl]:e.NOTEQUAL};function W(k,E){if(E.type===Ha&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ia||E.magFilter===Kn||E.magFilter===ln||E.magFilter===Ca||E.minFilter===ia||E.minFilter===Kn||E.minFilter===ln||E.minFilter===Ca))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(k,e.TEXTURE_WRAP_S,j[E.wrapS]),e.texParameteri(k,e.TEXTURE_WRAP_T,j[E.wrapT]),k===e.TEXTURE_3D||k===e.TEXTURE_2D_ARRAY)e.texParameteri(k,e.TEXTURE_WRAP_R,j[E.wrapR]);if(e.texParameteri(k,e.TEXTURE_MAG_FILTER,q[E.magFilter]),e.texParameteri(k,e.TEXTURE_MIN_FILTER,q[E.minFilter]),E.compareFunction)e.texParameteri(k,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(k,e.TEXTURE_COMPARE_FUNC,L[E.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ia)return;if(E.minFilter!==ln&&E.minFilter!==Ca)return;if(E.type===Ha&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");e.texParameterf(k,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ie(k,E){let V=!1;if(k.__webglInit===void 0)k.__webglInit=!0,E.addEventListener("dispose",v);let te=E.source,se=f.get(te);if(se===void 0)se={},f.set(te,se);let Q=z(E);if(Q!==k.__cacheKey){if(se[Q]===void 0)se[Q]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,V=!0;se[Q].usedTimes++;let _e=se[k.__cacheKey];if(_e!==void 0){if(se[k.__cacheKey].usedTimes--,_e.usedTimes===0)_(E)}k.__cacheKey=Q,k.__webglTexture=se[Q].texture}return V}function ae(k,E,V){return Math.floor(Math.floor(k/V)/E)}function O(k,E,V,te){let Q=k.updateRanges;if(Q.length===0)a.texSubImage2D(e.TEXTURE_2D,0,0,0,E.width,E.height,V,te,E.data);else{Q.sort((le,ge)=>le.start-ge.start);let _e=0;for(let le=1;le<Q.length;le++){let ge=Q[_e],Re=Q[le],Ie=ge.start+ge.count,xe=ae(Re.start,E.width,4),Xe=ae(ge.start,E.width,4);if(Re.start<=Ie+1&&xe===Xe&&ae(Re.start+Re.count-1,E.width,4)===xe)ge.count=Math.max(ge.count,Re.start+Re.count-ge.start);else++_e,Q[_e]=Re}Q.length=_e+1;let de=e.getParameter(e.UNPACK_ROW_LENGTH),Ee=e.getParameter(e.UNPACK_SKIP_PIXELS),Ue=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,E.width);for(let le=0,ge=Q.length;le<ge;le++){let Re=Q[le],Ie=Math.floor(Re.start/4),xe=Math.ceil(Re.count/4),Xe=Ie%E.width,D=Math.floor(Ie/E.width),pe=xe,ue=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Xe),e.pixelStorei(e.UNPACK_SKIP_ROWS,D),a.texSubImage2D(e.TEXTURE_2D,0,Xe,D,pe,1,V,te,E.data)}k.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,de),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ee),e.pixelStorei(e.UNPACK_SKIP_ROWS,Ue)}}function J(k,E,V){let te=e.TEXTURE_2D;if(E.isDataArrayTexture||E.isCompressedArrayTexture)te=e.TEXTURE_2D_ARRAY;if(E.isData3DTexture)te=e.TEXTURE_3D;let se=ie(k,E),Q=E.source;a.bindTexture(te,k.__webglTexture,e.TEXTURE0+V);let _e=n.get(Q);if(Q.version!==_e.__version||se===!0){a.activeTexture(e.TEXTURE0+V);let de=Ye.getPrimaries(Ye.workingColorSpace),Ee=E.colorSpace===dn?null:Ye.getPrimaries(E.colorSpace),Ue=E.colorSpace===dn||de===Ee?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let le=m(E.image,!1,i.maxTextureSize);le=wt(E,le);let ge=s.convert(E.format,E.colorSpace),Re=s.convert(E.type),Ie=y(E.internalFormat,ge,Re,E.colorSpace,E.isVideoTexture);W(te,E);let xe,Xe=E.mipmaps,D=E.isVideoTexture!==!0,pe=_e.__version===void 0||se===!0,ue=Q.dataReady,Me=w(E,le);if(E.isDepthTexture){if(Ie=g(E.format===Ii,E.type),pe)if(D)a.texStorage2D(e.TEXTURE_2D,1,Ie,le.width,le.height);else a.texImage2D(e.TEXTURE_2D,0,Ie,le.width,le.height,0,ge,Re,null)}else if(E.isDataTexture)if(Xe.length>0){if(D&&pe)a.texStorage2D(e.TEXTURE_2D,Me,Ie,Xe[0].width,Xe[0].height);for(let re=0,ne=Xe.length;re<ne;re++)if(xe=Xe[re],D){if(ue)a.texSubImage2D(e.TEXTURE_2D,re,0,0,xe.width,xe.height,ge,Re,xe.data)}else a.texImage2D(e.TEXTURE_2D,re,Ie,xe.width,xe.height,0,ge,Re,xe.data);E.generateMipmaps=!1}else if(D){if(pe)a.texStorage2D(e.TEXTURE_2D,Me,Ie,le.width,le.height);if(ue)O(E,le,ge,Re)}else a.texImage2D(e.TEXTURE_2D,0,Ie,le.width,le.height,0,ge,Re,le.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){if(D&&pe)a.texStorage3D(e.TEXTURE_2D_ARRAY,Me,Ie,Xe[0].width,Xe[0].height,le.depth);for(let re=0,ne=Xe.length;re<ne;re++)if(xe=Xe[re],E.format!==ua)if(ge!==null)if(D){if(ue)if(E.layerUpdates.size>0){let Se=fc(xe.width,xe.height,E.format,E.type);for(let ze of E.layerUpdates){let rt=xe.data.subarray(ze*Se/xe.data.BYTES_PER_ELEMENT,(ze+1)*Se/xe.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,re,0,0,ze,xe.width,xe.height,1,ge,rt)}E.clearLayerUpdates()}else a.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,re,0,0,0,xe.width,xe.height,le.depth,ge,xe.data)}else a.compressedTexImage3D(e.TEXTURE_2D_ARRAY,re,Ie,xe.width,xe.height,le.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(D){if(ue)a.texSubImage3D(e.TEXTURE_2D_ARRAY,re,0,0,0,xe.width,xe.height,le.depth,ge,Re,xe.data)}else a.texImage3D(e.TEXTURE_2D_ARRAY,re,Ie,xe.width,xe.height,le.depth,0,ge,Re,xe.data)}else{if(D&&pe)a.texStorage2D(e.TEXTURE_2D,Me,Ie,Xe[0].width,Xe[0].height);for(let re=0,ne=Xe.length;re<ne;re++)if(xe=Xe[re],E.format!==ua)if(ge!==null)if(D){if(ue)a.compressedTexSubImage2D(e.TEXTURE_2D,re,0,0,xe.width,xe.height,ge,xe.data)}else a.compressedTexImage2D(e.TEXTURE_2D,re,Ie,xe.width,xe.height,0,xe.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(D){if(ue)a.texSubImage2D(e.TEXTURE_2D,re,0,0,xe.width,xe.height,ge,Re,xe.data)}else a.texImage2D(e.TEXTURE_2D,re,Ie,xe.width,xe.height,0,ge,Re,xe.data)}else if(E.isDataArrayTexture)if(D){if(pe)a.texStorage3D(e.TEXTURE_2D_ARRAY,Me,Ie,le.width,le.height,le.depth);if(ue)if(E.layerUpdates.size>0){let re=fc(le.width,le.height,E.format,E.type);for(let ne of E.layerUpdates){let Se=le.data.subarray(ne*re/le.data.BYTES_PER_ELEMENT,(ne+1)*re/le.data.BYTES_PER_ELEMENT);a.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ne,le.width,le.height,1,ge,Re,Se)}E.clearLayerUpdates()}else a.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,ge,Re,le.data)}else a.texImage3D(e.TEXTURE_2D_ARRAY,0,Ie,le.width,le.height,le.depth,0,ge,Re,le.data);else if(E.isData3DTexture)if(D){if(pe)a.texStorage3D(e.TEXTURE_3D,Me,Ie,le.width,le.height,le.depth);if(ue)a.texSubImage3D(e.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,ge,Re,le.data)}else a.texImage3D(e.TEXTURE_3D,0,Ie,le.width,le.height,le.depth,0,ge,Re,le.data);else if(E.isFramebufferTexture){if(pe)if(D)a.texStorage2D(e.TEXTURE_2D,Me,Ie,le.width,le.height);else{let re=le.width,ne=le.height;for(let Se=0;Se<Me;Se++)a.texImage2D(e.TEXTURE_2D,Se,Ie,re,ne,0,ge,Re,null),re>>=1,ne>>=1}}else if(Xe.length>0){if(D&&pe){let re=pt(Xe[0]);a.texStorage2D(e.TEXTURE_2D,Me,Ie,re.width,re.height)}for(let re=0,ne=Xe.length;re<ne;re++)if(xe=Xe[re],D){if(ue)a.texSubImage2D(e.TEXTURE_2D,re,0,0,ge,Re,xe)}else a.texImage2D(e.TEXTURE_2D,re,Ie,ge,Re,xe);E.generateMipmaps=!1}else if(D){if(pe){let re=pt(le);a.texStorage2D(e.TEXTURE_2D,Me,Ie,re.width,re.height)}if(ue)a.texSubImage2D(e.TEXTURE_2D,0,0,0,ge,Re,le)}else a.texImage2D(e.TEXTURE_2D,0,Ie,ge,Re,le);if(b(E))u(te);if(_e.__version=Q.version,E.onUpdate)E.onUpdate(E)}k.__version=E.version}function ee(k,E,V){if(E.image.length!==6)return;let te=ie(k,E),se=E.source;a.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+V);let Q=n.get(se);if(se.version!==Q.__version||te===!0){a.activeTexture(e.TEXTURE0+V);let _e=Ye.getPrimaries(Ye.workingColorSpace),de=E.colorSpace===dn?null:Ye.getPrimaries(E.colorSpace),Ee=E.colorSpace===dn||_e===de?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Ue=E.isCompressedTexture||E.image[0].isCompressedTexture,le=E.image[0]&&E.image[0].isDataTexture,ge=[];for(let ne=0;ne<6;ne++){if(!Ue&&!le)ge[ne]=m(E.image[ne],!0,i.maxCubemapSize);else ge[ne]=le?E.image[ne].image:E.image[ne];ge[ne]=wt(E,ge[ne])}let Re=ge[0],Ie=s.convert(E.format,E.colorSpace),xe=s.convert(E.type),Xe=y(E.internalFormat,Ie,xe,E.colorSpace),D=E.isVideoTexture!==!0,pe=Q.__version===void 0||te===!0,ue=se.dataReady,Me=w(E,Re);W(e.TEXTURE_CUBE_MAP,E);let re;if(Ue){if(D&&pe)a.texStorage2D(e.TEXTURE_CUBE_MAP,Me,Xe,Re.width,Re.height);for(let ne=0;ne<6;ne++){re=ge[ne].mipmaps;for(let Se=0;Se<re.length;Se++){let ze=re[Se];if(E.format!==ua)if(Ie!==null)if(D){if(ue)a.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Se,0,0,ze.width,ze.height,Ie,ze.data)}else a.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Se,Xe,ze.width,ze.height,0,ze.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(D){if(ue)a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Se,0,0,ze.width,ze.height,Ie,xe,ze.data)}else a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Se,Xe,ze.width,ze.height,0,Ie,xe,ze.data)}}}else{if(re=E.mipmaps,D&&pe){if(re.length>0)Me++;let ne=pt(ge[0]);a.texStorage2D(e.TEXTURE_CUBE_MAP,Me,Xe,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(le){if(D){if(ue)a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ge[ne].width,ge[ne].height,Ie,xe,ge[ne].data)}else a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Xe,ge[ne].width,ge[ne].height,0,Ie,xe,ge[ne].data);for(let Se=0;Se<re.length;Se++){let rt=re[Se].image[ne].image;if(D){if(ue)a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Se+1,0,0,rt.width,rt.height,Ie,xe,rt.data)}else a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Se+1,Xe,rt.width,rt.height,0,Ie,xe,rt.data)}}else{if(D){if(ue)a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ie,xe,ge[ne])}else a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Xe,Ie,xe,ge[ne]);for(let Se=0;Se<re.length;Se++){let ze=re[Se];if(D){if(ue)a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Se+1,0,0,Ie,xe,ze.image[ne])}else a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Se+1,Xe,Ie,xe,ze.image[ne])}}}if(b(E))u(e.TEXTURE_CUBE_MAP);if(Q.__version=se.version,E.onUpdate)E.onUpdate(E)}k.__version=E.version}function oe(k,E,V,te,se,Q){let _e=s.convert(V.format,V.colorSpace),de=s.convert(V.type),Ee=y(V.internalFormat,_e,de,V.colorSpace),Ue=n.get(E),le=n.get(V);if(le.__renderTarget=E,!Ue.__hasExternalTextures){let ge=Math.max(1,E.width>>Q),Re=Math.max(1,E.height>>Q);if(se===e.TEXTURE_3D||se===e.TEXTURE_2D_ARRAY)a.texImage3D(se,Q,Ee,ge,Re,E.depth,0,_e,de,null);else a.texImage2D(se,Q,Ee,ge,Re,0,_e,de,null)}if(a.bindFramebuffer(e.FRAMEBUFFER,k),De(E))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,te,se,le.__webglTexture,0,Ae(E));else if(se===e.TEXTURE_2D||se>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,te,se,le.__webglTexture,Q);a.bindFramebuffer(e.FRAMEBUFFER,null)}function he(k,E,V){if(e.bindRenderbuffer(e.RENDERBUFFER,k),E.depthBuffer){let te=E.depthTexture,se=te&&te.isDepthTexture?te.type:null,Q=g(E.stencilBuffer,se),_e=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=Ae(E);if(De(E))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de,Q,E.width,E.height);else if(V)e.renderbufferStorageMultisample(e.RENDERBUFFER,de,Q,E.width,E.height);else e.renderbufferStorage(e.RENDERBUFFER,Q,E.width,E.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,_e,e.RENDERBUFFER,k)}else{let te=E.textures;for(let se=0;se<te.length;se++){let Q=te[se],_e=s.convert(Q.format,Q.colorSpace),de=s.convert(Q.type),Ee=y(Q.internalFormat,_e,de,Q.colorSpace),Ue=Ae(E);if(V&&De(E)===!1)e.renderbufferStorageMultisample(e.RENDERBUFFER,Ue,Ee,E.width,E.height);else if(De(E))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ue,Ee,E.width,E.height);else e.renderbufferStorage(e.RENDERBUFFER,Ee,E.width,E.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(k,E){if(E&&E.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(e.FRAMEBUFFER,k),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(E.depthTexture);if(te.__renderTarget=E,!te.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0;Y(E.depthTexture,0);let se=te.__webglTexture,Q=Ae(E);if(E.depthTexture.format===zs)if(De(E))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,se,0,Q);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,se,0);else if(E.depthTexture.format===Ii)if(De(E))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,se,0,Q);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,se,0);else throw Error("Unknown depthTexture format")}function He(k){let E=n.get(k),V=k.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==k.depthTexture){let te=k.depthTexture;if(E.__depthDisposeCallback)E.__depthDisposeCallback();if(te){let se=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,te.removeEventListener("dispose",se)};te.addEventListener("dispose",se),E.__depthDisposeCallback=se}E.__boundDepthTexture=te}if(k.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw Error("target.depthTexture not supported in Cube render targets");let te=k.texture.mipmaps;if(te&&te.length>0)fe(E.__webglFramebuffer[0],k);else fe(E.__webglFramebuffer,k)}else if(V){E.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(a.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[te]),E.__webglDepthbuffer[te]===void 0)E.__webglDepthbuffer[te]=e.createRenderbuffer(),he(E.__webglDepthbuffer[te],k,!1);else{let se=k.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[te];e.bindRenderbuffer(e.RENDERBUFFER,Q),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,Q)}}else{let te=k.texture.mipmaps;if(te&&te.length>0)a.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[0]);else a.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer);if(E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=e.createRenderbuffer(),he(E.__webglDepthbuffer,k,!1);else{let se=k.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Q),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,Q)}}a.bindFramebuffer(e.FRAMEBUFFER,null)}function N(k,E,V){let te=n.get(k);if(E!==void 0)oe(te.__webglFramebuffer,k,k.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(V!==void 0)He(k)}function Be(k){let E=k.texture,V=n.get(k),te=n.get(E);k.addEventListener("dispose",A);let se=k.textures,Q=k.isWebGLCubeRenderTarget===!0,_e=se.length>1;if(!_e){if(te.__webglTexture===void 0)te.__webglTexture=e.createTexture();te.__version=E.version,r.memory.textures++}if(Q){V.__webglFramebuffer=[];for(let de=0;de<6;de++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[de]=[];for(let Ee=0;Ee<E.mipmaps.length;Ee++)V.__webglFramebuffer[de][Ee]=e.createFramebuffer()}else V.__webglFramebuffer[de]=e.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let de=0;de<E.mipmaps.length;de++)V.__webglFramebuffer[de]=e.createFramebuffer()}else V.__webglFramebuffer=e.createFramebuffer();if(_e)for(let de=0,Ee=se.length;de<Ee;de++){let Ue=n.get(se[de]);if(Ue.__webglTexture===void 0)Ue.__webglTexture=e.createTexture(),r.memory.textures++}if(k.samples>0&&De(k)===!1){V.__webglMultisampledFramebuffer=e.createFramebuffer(),V.__webglColorRenderbuffer=[],a.bindFramebuffer(e.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let de=0;de<se.length;de++){let Ee=se[de];V.__webglColorRenderbuffer[de]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,V.__webglColorRenderbuffer[de]);let Ue=s.convert(Ee.format,Ee.colorSpace),le=s.convert(Ee.type),ge=y(Ee.internalFormat,Ue,le,Ee.colorSpace,k.isXRRenderTarget===!0),Re=Ae(k);e.renderbufferStorageMultisample(e.RENDERBUFFER,Re,ge,k.width,k.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,V.__webglColorRenderbuffer[de])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),k.depthBuffer)V.__webglDepthRenderbuffer=e.createRenderbuffer(),he(V.__webglDepthRenderbuffer,k,!0);a.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Q){a.bindTexture(e.TEXTURE_CUBE_MAP,te.__webglTexture),W(e.TEXTURE_CUBE_MAP,E);for(let de=0;de<6;de++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ee=0;Ee<E.mipmaps.length;Ee++)oe(V.__webglFramebuffer[de][Ee],k,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ee);else oe(V.__webglFramebuffer[de],k,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);if(b(E))u(e.TEXTURE_CUBE_MAP);a.unbindTexture()}else if(_e){for(let de=0,Ee=se.length;de<Ee;de++){let Ue=se[de],le=n.get(Ue),ge=e.TEXTURE_2D;if(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)ge=k.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(a.bindTexture(ge,le.__webglTexture),W(ge,Ue),oe(V.__webglFramebuffer,k,Ue,e.COLOR_ATTACHMENT0+de,ge,0),b(Ue))u(ge)}a.unbindTexture()}else{let de=e.TEXTURE_2D;if(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)de=k.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(a.bindTexture(de,te.__webglTexture),W(de,E),E.mipmaps&&E.mipmaps.length>0)for(let Ee=0;Ee<E.mipmaps.length;Ee++)oe(V.__webglFramebuffer[Ee],k,E,e.COLOR_ATTACHMENT0,de,Ee);else oe(V.__webglFramebuffer,k,E,e.COLOR_ATTACHMENT0,de,0);if(b(E))u(de);a.unbindTexture()}if(k.depthBuffer)He(k)}function Le(k){let E=k.textures;for(let V=0,te=E.length;V<te;V++){let se=E[V];if(b(se)){let Q=M(k),_e=n.get(se).__webglTexture;a.bindTexture(Q,_e),u(Q),a.unbindTexture()}}}let Te=[],ve=[];function st(k){if(k.samples>0){if(De(k)===!1){let{textures:E,width:V,height:te}=k,se=e.COLOR_BUFFER_BIT,Q=k.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_e=n.get(k),de=E.length>1;if(de)for(let Ue=0;Ue<E.length;Ue++)a.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.RENDERBUFFER,null),a.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.TEXTURE_2D,null,0);a.bindFramebuffer(e.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);let Ee=k.texture.mipmaps;if(Ee&&Ee.length>0)a.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]);else a.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Ue=0;Ue<E.length;Ue++){if(k.resolveDepthBuffer){if(k.depthBuffer)se|=e.DEPTH_BUFFER_BIT;if(k.stencilBuffer&&k.resolveStencilBuffer)se|=e.STENCIL_BUFFER_BIT}if(de){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,_e.__webglColorRenderbuffer[Ue]);let le=n.get(E[Ue]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,le,0)}if(e.blitFramebuffer(0,0,V,te,0,0,V,te,se,e.NEAREST),c===!0){if(Te.length=0,ve.length=0,Te.push(e.COLOR_ATTACHMENT0+Ue),k.depthBuffer&&k.resolveDepthBuffer===!1)Te.push(Q),ve.push(Q),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ve);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te)}}if(a.bindFramebuffer(e.READ_FRAMEBUFFER,null),a.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),de)for(let Ue=0;Ue<E.length;Ue++){a.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.RENDERBUFFER,_e.__webglColorRenderbuffer[Ue]);let le=n.get(E[Ue]).__webglTexture;a.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.TEXTURE_2D,le,0)}a.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&c){let E=k.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[E])}}}function Ae(k){return Math.min(i.maxSamples,k.samples)}function De(k){let E=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function At(k){let E=r.render.frame;if(l.get(k)!==E)l.set(k,E),k.update()}function wt(k,E){let{colorSpace:V,format:te,type:se}=k;if(k.isCompressedTexture===!0||k.isVideoTexture===!0)return E;if(V!==Ut&&V!==dn)if(Ye.getTransfer(V)===ct){if(te!==ua||se!==Ga)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",V);return E}function pt(k){if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement)h.width=k.naturalWidth||k.width,h.height=k.naturalHeight||k.height;else if(typeof VideoFrame<"u"&&k instanceof VideoFrame)h.width=k.displayWidth,h.height=k.displayHeight;else h.width=k.width,h.height=k.height;return h}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=Y,this.setTexture2DArray=H,this.setTexture3D=X,this.setTextureCube=C,this.rebindTextures=N,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=De}function vg(e,t){function a(n,i=dn){let s,r=Ye.getTransfer(i);if(n===Ga)return e.UNSIGNED_BYTE;if(n===io)return e.UNSIGNED_SHORT_4_4_4_4;if(n===so)return e.UNSIGNED_SHORT_5_5_5_1;if(n===Qh)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===$h)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yh)return e.BYTE;if(n===Zh)return e.SHORT;if(n===Ti)return e.UNSIGNED_SHORT;if(n===no)return e.INT;if(n===Yn)return e.UNSIGNED_INT;if(n===Ha)return e.FLOAT;if(n===Ri)return e.HALF_FLOAT;if(n===el)return e.ALPHA;if(n===tl)return e.RGB;if(n===ua)return e.RGBA;if(n===zs)return e.DEPTH_COMPONENT;if(n===Ii)return e.DEPTH_STENCIL;if(n===al)return e.RED;if(n===ro)return e.RED_INTEGER;if(n===nl)return e.RG;if(n===oo)return e.RG_INTEGER;if(n===co)return e.RGBA_INTEGER;if(n===js||n===Bs||n===Gs||n===Hs)if(r===ct)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===js)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===js)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ho||n===lo||n===fo||n===uo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ho)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bo||n===po||n===mo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===bo||n===po)return r===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===mo)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===go||n===xo||n===yo||n===vo||n===_o||n===Mo||n===wo||n===So||n===Eo||n===Ao||n===To||n===Ro||n===Io||n===Co)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===go)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xo)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yo)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vo)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_o)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mo)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wo)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===So)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Eo)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ao)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===To)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ro)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Io)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Co)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ko||n===No||n===Po)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ko)return r===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===No)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Po)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Do||n===Fo||n===Lo||n===Uo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Do)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Fo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(n===Zn)return e.UNSIGNED_INT_24_8;return e[n]!==void 0?e[n]:null}return{convert:a}}var _g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class sd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let a=new ir(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=a}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,a=new Zt({vertexShader:_g,fragmentShader:Mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new pa(20,20),a)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rd extends Wa{constructor(e,t){super();let a=this,n=null,i=1,s=null,r="local-floor",o=1,c=null,h=null,l=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new sd,b={},u=t.getContextAttributes(),M=null,y=null,g=[],w=[],v=new Ce,A=null,I=new mt;I.viewport=new $e;let _=new mt;_.viewport=new $e;let S=[I,_],R=new hc,U=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let J=g[O];if(J===void 0)J=new Ni,g[O]=J;return J.getTargetRaySpace()},this.getControllerGrip=function(O){let J=g[O];if(J===void 0)J=new Ni,g[O]=J;return J.getGripSpace()},this.getHand=function(O){let J=g[O];if(J===void 0)J=new Ni,g[O]=J;return J.getHandSpace()};function z(O){let J=w.indexOf(O.inputSource);if(J===-1)return;let ee=g[J];if(ee!==void 0)ee.update(O.inputSource,O.frame,c||s),ee.dispatchEvent({type:O.type,data:O.inputSource})}function Y(){n.removeEventListener("select",z),n.removeEventListener("selectstart",z),n.removeEventListener("selectend",z),n.removeEventListener("squeeze",z),n.removeEventListener("squeezestart",z),n.removeEventListener("squeezeend",z),n.removeEventListener("end",Y),n.removeEventListener("inputsourceschange",H);for(let O=0;O<g.length;O++){let J=w[O];if(J===null)continue;w[O]=null,g[O].disconnect(J)}U=null,F=null,m.reset();for(let O in b)delete b[O];e.setRenderTarget(M),f=null,d=null,l=null,n=null,y=null,ae.stop(),a.isPresenting=!1,e.setPixelRatio(A),e.setSize(v.width,v.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){if(i=O,a.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){if(r=O,a.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){if(l===null&&x)l=new XRWebGLBinding(n,t);return l},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(O){if(n=O,n!==null){if(M=e.getRenderTarget(),n.addEventListener("select",z),n.addEventListener("selectstart",z),n.addEventListener("selectend",z),n.addEventListener("squeeze",z),n.addEventListener("squeezestart",z),n.addEventListener("squeezeend",z),n.addEventListener("end",Y),n.addEventListener("inputsourceschange",H),u.xrCompatible!==!0)await t.makeXRCompatible();if(A=e.getPixelRatio(),e.getSize(v),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ee={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(n,t,ee),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ka(f.framebufferWidth,f.framebufferHeight,{format:ua,type:Ga,colorSpace:e.outputColorSpace,stencilBuffer:u.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ee=null,oe=null,he=null;if(u.depth)he=u.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=u.stencil?Ii:zs,oe=u.stencil?Zn:Yn;let fe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:i};l=this.getBinding(),d=l.createProjectionLayer(fe),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ka(d.textureWidth,d.textureHeight,{format:ua,type:Ga,depthTexture:new nr(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:u.stencil,colorSpace:e.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),c=null,s=await n.requestReferenceSpace(r),ae.setContext(n),ae.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(O){for(let J=0;J<O.removed.length;J++){let ee=O.removed[J],oe=w.indexOf(ee);if(oe>=0)w[oe]=null,g[oe].disconnect(ee)}for(let J=0;J<O.added.length;J++){let ee=O.added[J],oe=w.indexOf(ee);if(oe===-1){for(let fe=0;fe<g.length;fe++)if(fe>=w.length){w.push(ee),oe=fe;break}else if(w[fe]===null){w[fe]=ee,oe=fe;break}if(oe===-1)break}let he=g[oe];if(he)he.connect(ee)}}let X=new P,C=new P;function j(O,J,ee){X.setFromMatrixPosition(J.matrixWorld),C.setFromMatrixPosition(ee.matrixWorld);let oe=X.distanceTo(C),he=J.projectionMatrix.elements,fe=ee.projectionMatrix.elements,He=he[14]/(he[10]-1),N=he[14]/(he[10]+1),Be=(he[9]+1)/he[5],Le=(he[9]-1)/he[5],Te=(he[8]-1)/he[0],ve=(fe[8]+1)/fe[0],st=He*Te,Ae=He*ve,De=oe/(-Te+ve),At=De*-Te;if(J.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(At),O.translateZ(De),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),he[10]===-1)O.projectionMatrix.copy(J.projectionMatrix),O.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let wt=He+De,pt=N+De,k=st-At,E=Ae+(oe-At),V=Be*N/pt*wt,te=Le*N/pt*wt;O.projectionMatrix.makePerspective(k,E,V,te,wt,pt),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function q(O,J){if(J===null)O.matrixWorld.copy(O.matrix);else O.matrixWorld.multiplyMatrices(J.matrixWorld,O.matrix);O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(n===null)return;let{near:J,far:ee}=O;if(m.texture!==null){if(m.depthNear>0)J=m.depthNear;if(m.depthFar>0)ee=m.depthFar}if(R.near=_.near=I.near=J,R.far=_.far=I.far=ee,U!==R.near||F!==R.far)n.updateRenderState({depthNear:R.near,depthFar:R.far}),U=R.near,F=R.far;R.layers.mask=O.layers.mask|6,I.layers.mask=R.layers.mask&3,_.layers.mask=R.layers.mask&5;let oe=O.parent,he=R.cameras;q(R,oe);for(let fe=0;fe<he.length;fe++)q(he[fe],oe);if(he.length===2)j(R,I,_);else R.projectionMatrix.copy(I.projectionMatrix);L(O,R,oe)};function L(O,J,ee){if(ee===null)O.matrix.copy(J.matrixWorld);else O.matrix.copy(ee.matrixWorld),O.matrix.invert(),O.matrix.multiply(J.matrixWorld);if(O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(J.projectionMatrix),O.projectionMatrixInverse.copy(J.projectionMatrixInverse),O.isPerspectiveCamera)O.fov=on*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1}this.getCamera=function(){return R},this.getFoveation=function(){if(d===null&&f===null)return;return o},this.setFoveation=function(O){if(o=O,d!==null)d.fixedFoveation=O;if(f!==null&&f.fixedFoveation!==void 0)f.fixedFoveation=O},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(O){return b[O]};let W=null;function ie(O,J){if(h=J.getViewerPose(c||s),p=J,h!==null){let ee=h.views;if(f!==null)e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y);let oe=!1;if(ee.length!==R.cameras.length)R.cameras.length=0,oe=!0;for(let N=0;N<ee.length;N++){let Be=ee[N],Le=null;if(f!==null)Le=f.getViewport(Be);else{let ve=l.getViewSubImage(d,Be);if(Le=ve.viewport,N===0)e.setRenderTargetTextures(y,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(y)}let Te=S[N];if(Te===void 0)Te=new mt,Te.layers.enable(N),Te.viewport=new $e,S[N]=Te;if(Te.matrix.fromArray(Be.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(Be.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(Le.x,Le.y,Le.width,Le.height),N===0)R.matrix.copy(Te.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale);if(oe===!0)R.cameras.push(Te)}let he=n.enabledFeatures;if(he&&he.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){l=a.getBinding();let N=l.getDepthInformation(ee[0]);if(N&&N.isValid&&N.texture)m.init(N,n.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),l=a.getBinding();for(let N=0;N<ee.length;N++){let Be=ee[N].camera;if(Be){let Le=b[Be];if(!Le)Le=new ir,b[Be]=Le;let Te=l.getCameraImage(Be);Le.sourceTexture=Te}}}}for(let ee=0;ee<g.length;ee++){let oe=w[ee],he=g[ee];if(oe!==null&&he!==void 0)he.update(oe,J,c||s)}if(W)W(O,J);if(J.detectedPlanes)a.dispatchEvent({type:"planesdetected",data:J});p=null}let ae=new Kl;ae.setAnimationLoop(ie),this.setAnimationLoop=function(O){W=O},this.dispose=function(){}}}var mn=new Yt,wg=new je;function Sg(e,t){function a(b,u){if(b.matrixAutoUpdate===!0)b.updateMatrix();u.value.copy(b.matrix)}function n(b,u){if(u.color.getRGB(b.fogColor.value,Yo(e)),u.isFog)b.fogNear.value=u.near,b.fogFar.value=u.far;else if(u.isFogExp2)b.fogDensity.value=u.density}function i(b,u,M,y,g){if(u.isMeshBasicMaterial)s(b,u);else if(u.isMeshLambertMaterial)s(b,u);else if(u.isMeshToonMaterial)s(b,u),d(b,u);else if(u.isMeshPhongMaterial)s(b,u),l(b,u);else if(u.isMeshStandardMaterial){if(s(b,u),f(b,u),u.isMeshPhysicalMaterial)p(b,u,g)}else if(u.isMeshMatcapMaterial)s(b,u),x(b,u);else if(u.isMeshDepthMaterial)s(b,u);else if(u.isMeshDistanceMaterial)s(b,u),m(b,u);else if(u.isMeshNormalMaterial)s(b,u);else if(u.isLineBasicMaterial){if(r(b,u),u.isLineDashedMaterial)o(b,u)}else if(u.isPointsMaterial)c(b,u,M,y);else if(u.isSpriteMaterial)h(b,u);else if(u.isShadowMaterial)b.color.value.copy(u.color),b.opacity.value=u.opacity;else if(u.isShaderMaterial)u.uniformsNeedUpdate=!1}function s(b,u){if(b.opacity.value=u.opacity,u.color)b.diffuse.value.copy(u.color);if(u.emissive)b.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity);if(u.map)b.map.value=u.map,a(u.map,b.mapTransform);if(u.alphaMap)b.alphaMap.value=u.alphaMap,a(u.alphaMap,b.alphaMapTransform);if(u.bumpMap){if(b.bumpMap.value=u.bumpMap,a(u.bumpMap,b.bumpMapTransform),b.bumpScale.value=u.bumpScale,u.side===Lt)b.bumpScale.value*=-1}if(u.normalMap){if(b.normalMap.value=u.normalMap,a(u.normalMap,b.normalMapTransform),b.normalScale.value.copy(u.normalScale),u.side===Lt)b.normalScale.value.negate()}if(u.displacementMap)b.displacementMap.value=u.displacementMap,a(u.displacementMap,b.displacementMapTransform),b.displacementScale.value=u.displacementScale,b.displacementBias.value=u.displacementBias;if(u.emissiveMap)b.emissiveMap.value=u.emissiveMap,a(u.emissiveMap,b.emissiveMapTransform);if(u.specularMap)b.specularMap.value=u.specularMap,a(u.specularMap,b.specularMapTransform);if(u.alphaTest>0)b.alphaTest.value=u.alphaTest;let M=t.get(u),{envMap:y,envMapRotation:g}=M;if(y){if(b.envMap.value=y,mn.copy(g),mn.x*=-1,mn.y*=-1,mn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1)mn.y*=-1,mn.z*=-1;b.envMapRotation.value.setFromMatrix4(wg.makeRotationFromEuler(mn)),b.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,b.reflectivity.value=u.reflectivity,b.ior.value=u.ior,b.refractionRatio.value=u.refractionRatio}if(u.lightMap)b.lightMap.value=u.lightMap,b.lightMapIntensity.value=u.lightMapIntensity,a(u.lightMap,b.lightMapTransform);if(u.aoMap)b.aoMap.value=u.aoMap,b.aoMapIntensity.value=u.aoMapIntensity,a(u.aoMap,b.aoMapTransform)}function r(b,u){if(b.diffuse.value.copy(u.color),b.opacity.value=u.opacity,u.map)b.map.value=u.map,a(u.map,b.mapTransform)}function o(b,u){b.dashSize.value=u.dashSize,b.totalSize.value=u.dashSize+u.gapSize,b.scale.value=u.scale}function c(b,u,M,y){if(b.diffuse.value.copy(u.color),b.opacity.value=u.opacity,b.size.value=u.size*M,b.scale.value=y*0.5,u.map)b.map.value=u.map,a(u.map,b.uvTransform);if(u.alphaMap)b.alphaMap.value=u.alphaMap,a(u.alphaMap,b.alphaMapTransform);if(u.alphaTest>0)b.alphaTest.value=u.alphaTest}function h(b,u){if(b.diffuse.value.copy(u.color),b.opacity.value=u.opacity,b.rotation.value=u.rotation,u.map)b.map.value=u.map,a(u.map,b.mapTransform);if(u.alphaMap)b.alphaMap.value=u.alphaMap,a(u.alphaMap,b.alphaMapTransform);if(u.alphaTest>0)b.alphaTest.value=u.alphaTest}function l(b,u){b.specular.value.copy(u.specular),b.shininess.value=Math.max(u.shininess,0.0001)}function d(b,u){if(u.gradientMap)b.gradientMap.value=u.gradientMap}function f(b,u){if(b.metalness.value=u.metalness,u.metalnessMap)b.metalnessMap.value=u.metalnessMap,a(u.metalnessMap,b.metalnessMapTransform);if(b.roughness.value=u.roughness,u.roughnessMap)b.roughnessMap.value=u.roughnessMap,a(u.roughnessMap,b.roughnessMapTransform);if(u.envMap)b.envMapIntensity.value=u.envMapIntensity}function p(b,u,M){if(b.ior.value=u.ior,u.sheen>0){if(b.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),b.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap)b.sheenColorMap.value=u.sheenColorMap,a(u.sheenColorMap,b.sheenColorMapTransform);if(u.sheenRoughnessMap)b.sheenRoughnessMap.value=u.sheenRoughnessMap,a(u.sheenRoughnessMap,b.sheenRoughnessMapTransform)}if(u.clearcoat>0){if(b.clearcoat.value=u.clearcoat,b.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap)b.clearcoatMap.value=u.clearcoatMap,a(u.clearcoatMap,b.clearcoatMapTransform);if(u.clearcoatRoughnessMap)b.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,a(u.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform);if(u.clearcoatNormalMap){if(b.clearcoatNormalMap.value=u.clearcoatNormalMap,a(u.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Lt)b.clearcoatNormalScale.value.negate()}}if(u.dispersion>0)b.dispersion.value=u.dispersion;if(u.iridescence>0){if(b.iridescence.value=u.iridescence,b.iridescenceIOR.value=u.iridescenceIOR,b.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],b.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap)b.iridescenceMap.value=u.iridescenceMap,a(u.iridescenceMap,b.iridescenceMapTransform);if(u.iridescenceThicknessMap)b.iridescenceThicknessMap.value=u.iridescenceThicknessMap,a(u.iridescenceThicknessMap,b.iridescenceThicknessMapTransform)}if(u.transmission>0){if(b.transmission.value=u.transmission,b.transmissionSamplerMap.value=M.texture,b.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap)b.transmissionMap.value=u.transmissionMap,a(u.transmissionMap,b.transmissionMapTransform);if(b.thickness.value=u.thickness,u.thicknessMap)b.thicknessMap.value=u.thicknessMap,a(u.thicknessMap,b.thicknessMapTransform);b.attenuationDistance.value=u.attenuationDistance,b.attenuationColor.value.copy(u.attenuationColor)}if(u.anisotropy>0){if(b.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap)b.anisotropyMap.value=u.anisotropyMap,a(u.anisotropyMap,b.anisotropyMapTransform)}if(b.specularIntensity.value=u.specularIntensity,b.specularColor.value.copy(u.specularColor),u.specularColorMap)b.specularColorMap.value=u.specularColorMap,a(u.specularColorMap,b.specularColorMapTransform);if(u.specularIntensityMap)b.specularIntensityMap.value=u.specularIntensityMap,a(u.specularIntensityMap,b.specularIntensityMapTransform)}function x(b,u){if(u.matcap)b.matcap.value=u.matcap}function m(b,u){let M=t.get(u).light;b.referencePosition.value.setFromMatrixPosition(M.matrixWorld),b.nearDistance.value=M.shadow.camera.near,b.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Eg(e,t,a,n){let i={},s={},r=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){let g=y.program;n.uniformBlockBinding(M,g)}function h(M,y){let g=i[M.id];if(g===void 0)x(M),g=l(M),i[M.id]=g,M.addEventListener("dispose",b);let w=y.program;n.updateUBOMapping(M,w);let v=t.render.frame;if(s[M.id]!==v)f(M),s[M.id]=v}function l(M){let y=d();M.__bindingPointIndex=y;let g=e.createBuffer(),{__size:w,usage:v}=M;return e.bindBuffer(e.UNIFORM_BUFFER,g),e.bufferData(e.UNIFORM_BUFFER,w,v),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,y,g),g}function d(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let y=i[M.id],{uniforms:g,__cache:w}=M;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let v=0,A=g.length;v<A;v++){let I=Array.isArray(g[v])?g[v]:[g[v]];for(let _=0,S=I.length;_<S;_++){let R=I[_];if(p(R,v,_,w)===!0){let U=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],z=0;for(let Y=0;Y<F.length;Y++){let H=F[Y],X=m(H);if(typeof H==="number"||typeof H==="boolean")R.__data[0]=H,e.bufferSubData(e.UNIFORM_BUFFER,U+z,R.__data);else if(H.isMatrix3)R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0;else H.toArray(R.__data,z),z+=X.storage/Float32Array.BYTES_PER_ELEMENT}e.bufferSubData(e.UNIFORM_BUFFER,U,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(M,y,g,w){let v=M.value,A=y+"_"+g;if(w[A]===void 0){if(typeof v==="number"||typeof v==="boolean")w[A]=v;else w[A]=v.clone();return!0}else{let I=w[A];if(typeof v==="number"||typeof v==="boolean"){if(I!==v)return w[A]=v,!0}else if(I.equals(v)===!1)return I.copy(v),!0}return!1}function x(M){let y=M.uniforms,g=0,w=16;for(let A=0,I=y.length;A<I;A++){let _=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,R=_.length;S<R;S++){let U=_[S],F=Array.isArray(U.value)?U.value:[U.value];for(let z=0,Y=F.length;z<Y;z++){let H=F[z],X=m(H),C=g%w,j=C%X.boundary,q=C+j;if(g+=j,q!==0&&w-q<X.storage)g+=w-q;U.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=g,g+=X.storage}}}let v=g%w;if(v>0)g+=w-v;return M.__size=g,M.__cache={},this}function m(M){let y={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")y.boundary=4,y.storage=4;else if(M.isVector2)y.boundary=8,y.storage=8;else if(M.isVector3||M.isColor)y.boundary=16,y.storage=12;else if(M.isVector4)y.boundary=16,y.storage=16;else if(M.isMatrix3)y.boundary=48,y.storage=48;else if(M.isMatrix4)y.boundary=64,y.storage=64;else if(M.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M);return y}function b(M){let y=M.target;y.removeEventListener("dispose",b);let g=r.indexOf(y.__bindingPointIndex);r.splice(g,1),e.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function u(){for(let M in i)e.deleteBuffer(i[M]);r=[],i={},s={}}return{bind:c,update:h,dispose:u}}class Xi{constructor(e={}){let{canvas:t=bl(),context:a=null,depth:n=!0,stencil:i=!1,alpha:s=!1,antialias:r=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=a.getContextAttributes().alpha}else f=s;let p=new Uint32Array(4),x=new Int32Array(4),m=null,b=null,u=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ra,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,g=!1;this._outputColorSpace=Ct;let w=0,v=0,A=null,I=-1,_=null,S=new $e,R=new $e,U=null,F=new ke(0),z=0,{width:Y,height:H}=t,X=1,C=null,j=null,q=new $e(0,0,Y,H),L=new $e(0,0,Y,H),W=!1,ie=new Li,ae=!1,O=!1,J=new je,ee=new P,oe=new $e,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function He(){return A===null?X:1}let N=a;function Be(T,B){return t.getContext(T,B)}try{let T={alpha:!0,depth:n,stencil:i,antialias:r,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:l};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${xh}`);if(t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",Me,!1),N===null){if(N=Be("webgl2",T),N===null)if(Be("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Le,Te,ve,st,Ae,De,At,wt,pt,k,E,V,te,se,Q,_e,de,Ee,Ue,le,ge,Re,Ie,xe;function Xe(){if(Le=new Hp(N),Le.init(),Re=new vg(N,Le),Te=new Lp(N,Le,e,Re),ve=new xg(N,Le),Te.reversedDepthBuffer&&d)ve.buffers.depth.setReversed(!0);st=new Xp(N),Ae=new sg,De=new yg(N,Le,ve,Ae,Te,Re,st),At=new Op(y),wt=new Gp(y),pt=new Qf(N),Ie=new Dp(N,pt),k=new Wp(N,pt,st,Ie),E=new Jp(N,k,pt,st),Ue=new qp(N,Te,De),_e=new Up(Ae),V=new ig(y,At,wt,Le,Te,Ie,_e),te=new Sg(y,Ae),se=new og,Q=new ug(Le),Ee=new Pp(y,At,wt,ve,E,f,o),de=new mg(y,E,Te),xe=new Eg(N,st,Te,ve),le=new Fp(N,Le,st),ge=new Vp(N,Le,st),st.programs=V.programs,y.capabilities=Te,y.extensions=Le,y.properties=Ae,y.renderLists=se,y.shadowMap=de,y.state=ve,y.info=st}Xe();let D=new rd(y,N);this.xr=D,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=Le.get("WEBGL_lose_context");if(T)T.loseContext()},this.forceContextRestore=function(){let T=Le.get("WEBGL_lose_context");if(T)T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){if(T===void 0)return;X=T,this.setSize(Y,H,!1)},this.getSize=function(T){return T.set(Y,H)},this.setSize=function(T,B,K=!0){if(D.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(Y=T,H=B,t.width=Math.floor(T*X),t.height=Math.floor(B*X),K===!0)t.style.width=T+"px",t.style.height=B+"px";this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(Y*X,H*X).floor()},this.setDrawingBufferSize=function(T,B,K){Y=T,H=B,X=K,t.width=Math.floor(T*K),t.height=Math.floor(B*K),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(S)},this.getViewport=function(T){return T.copy(q)},this.setViewport=function(T,B,K,Z){if(T.isVector4)q.set(T.x,T.y,T.z,T.w);else q.set(T,B,K,Z);ve.viewport(S.copy(q).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy(L)},this.setScissor=function(T,B,K,Z){if(T.isVector4)L.set(T.x,T.y,T.z,T.w);else L.set(T,B,K,Z);ve.scissor(R.copy(L).multiplyScalar(X).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(T){ve.setScissorTest(W=T)},this.setOpaqueSort=function(T){C=T},this.setTransparentSort=function(T){j=T},this.getClearColor=function(T){return T.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,K=!0){let Z=0;if(T){let G=!1;if(A!==null){let ce=A.texture.format;G=ce===co||ce===oo||ce===ro}if(G){let ce=A.texture.type,me=ce===Ga||ce===Yn||ce===Ti||ce===Zn||ce===io||ce===so,we=Ee.getClearColor(),ye=Ee.getClearAlpha(),{r:Fe,g:Oe,b:Ne}=we;if(me)p[0]=Fe,p[1]=Oe,p[2]=Ne,p[3]=ye,N.clearBufferuiv(N.COLOR,0,p);else x[0]=Fe,x[1]=Oe,x[2]=Ne,x[3]=ye,N.clearBufferiv(N.COLOR,0,x)}else Z|=N.COLOR_BUFFER_BIT}if(B)Z|=N.DEPTH_BUFFER_BIT;if(K)Z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);N.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ee.dispose(),se.dispose(),Q.dispose(),Ae.dispose(),At.dispose(),wt.dispose(),E.dispose(),Ie.dispose(),xe.dispose(),V.dispose(),D.dispose(),D.removeEventListener("sessionstart",oa),D.removeEventListener("sessionend",ca),en.stop()};function pe(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),g=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),g=!1;let T=st.autoReset,B=de.enabled,K=de.autoUpdate,Z=de.needsUpdate,G=de.type;Xe(),st.autoReset=T,de.enabled=B,de.autoUpdate=K,de.needsUpdate=Z,de.type=G}function Me(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function re(T){let B=T.target;B.removeEventListener("dispose",re),ne(B)}function ne(T){Se(T),Ae.remove(T)}function Se(T){let B=Ae.get(T).programs;if(B!==void 0){if(B.forEach(function(K){V.releaseProgram(K)}),T.isShaderMaterial)V.releaseShaderCache(T)}}this.renderBufferDirect=function(T,B,K,Z,G,ce){if(B===null)B=he;let me=G.isMesh&&G.matrixWorld.determinant()<0,we=Xd(T,B,K,Z,G);ve.setMaterial(Z,me);let ye=K.index,Fe=1;if(Z.wireframe===!0){if(ye=k.getWireframeAttribute(K),ye===void 0)return;Fe=2}let Oe=K.drawRange,Ne=K.attributes.position,Ke=Oe.start*Fe,nt=(Oe.start+Oe.count)*Fe;if(ce!==null)Ke=Math.max(Ke,ce.start*Fe),nt=Math.min(nt,(ce.start+ce.count)*Fe);if(ye!==null)Ke=Math.max(Ke,0),nt=Math.min(nt,ye.count);else if(Ne!==void 0&&Ne!==null)Ke=Math.max(Ke,0),nt=Math.min(nt,Ne.count);let bt=nt-Ke;if(bt<0||bt===1/0)return;Ie.setup(G,Z,we,K,ye);let lt,ot=le;if(ye!==null)lt=pt.get(ye),ot=ge,ot.setIndex(lt);if(G.isMesh)if(Z.wireframe===!0)ve.setLineWidth(Z.wireframeLinewidth*He()),ot.setMode(N.LINES);else ot.setMode(N.TRIANGLES);else if(G.isLine){let Pe=Z.linewidth;if(Pe===void 0)Pe=1;if(ve.setLineWidth(Pe*He()),G.isLineSegments)ot.setMode(N.LINES);else if(G.isLineLoop)ot.setMode(N.LINE_LOOP);else ot.setMode(N.LINE_STRIP)}else if(G.isPoints)ot.setMode(N.POINTS);else if(G.isSprite)ot.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Wn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(!Le.get("WEBGL_multi_draw")){let{_multiDrawStarts:Pe,_multiDrawCounts:ft,_multiDrawCount:Qe}=G,zt=ye?pt.get(ye).bytesPerElement:1,wn=Ae.get(Z).currentProgram.getUniforms();for(let jt=0;jt<Qe;jt++)wn.setValue(N,"_gl_DrawID",jt),ot.render(Pe[jt]/zt,ft[jt])}else ot.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)ot.renderInstances(Ke,bt,G.count);else if(K.isInstancedBufferGeometry){let Pe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ft=Math.min(K.instanceCount,Pe);ot.renderInstances(Ke,bt,ft)}else ot.render(Ke,bt)};function ze(T,B,K){if(T.transparent===!0&&T.side===dt&&T.forceSinglePass===!1)T.side=Lt,T.needsUpdate=!0,Yi(T,B,K),T.side=Ba,T.needsUpdate=!0,Yi(T,B,K),T.side=dt;else Yi(T,B,K)}this.compile=function(T,B,K=null){if(K===null)K=T;if(b=Q.get(K),b.init(B),M.push(b),K.traverseVisible(function(G){if(G.isLight&&G.layers.test(B.layers)){if(b.pushLight(G),G.castShadow)b.pushShadow(G)}}),T!==K)T.traverseVisible(function(G){if(G.isLight&&G.layers.test(B.layers)){if(b.pushLight(G),G.castShadow)b.pushShadow(G)}});b.setupLights();let Z=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ce=G.material;if(ce)if(Array.isArray(ce))for(let me=0;me<ce.length;me++){let we=ce[me];ze(we,K,G),Z.add(we)}else ze(ce,K,G),Z.add(ce)}),b=M.pop(),Z},this.compileAsync=function(T,B,K=null){let Z=this.compile(T,B,K);return new Promise((G)=>{function ce(){if(Z.forEach(function(me){if(Ae.get(me).currentProgram.isReady())Z.delete(me)}),Z.size===0){G(T);return}setTimeout(ce,10)}if(Le.get("KHR_parallel_shader_compile")!==null)ce();else setTimeout(ce,10)})};let rt=null;function at(T){if(rt)rt(T)}function oa(){en.stop()}function ca(){en.start()}let en=new Kl;if(en.setAnimationLoop(at),typeof self<"u")en.setContext(self);this.setAnimationLoop=function(T){rt=T,D.setAnimationLoop(T),T===null?en.stop():en.start()},D.addEventListener("sessionstart",oa),D.addEventListener("sessionend",ca),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;if(T.matrixWorldAutoUpdate===!0)T.updateMatrixWorld();if(B.parent===null&&B.matrixWorldAutoUpdate===!0)B.updateMatrixWorld();if(D.enabled===!0&&D.isPresenting===!0){if(D.cameraAutoUpdate===!0)D.updateCamera(B);B=D.getCamera()}if(T.isScene===!0)T.onBeforeRender(y,T,B,A);if(b=Q.get(T,M.length),b.init(B),M.push(b),J.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),ie.setFromProjectionMatrix(J,Ho,B.reversedDepth),O=this.localClippingEnabled,ae=_e.init(this.clippingPlanes,O),m=se.get(T,u.length),m.init(),u.push(m),D.enabled===!0&&D.isPresenting===!0){let ce=y.xr.getDepthSensingMesh();if(ce!==null)xr(ce,B,-1/0,y.sortObjects)}if(xr(T,B,0,y.sortObjects),m.finish(),y.sortObjects===!0)m.sort(C,j);if(fe=D.enabled===!1||D.isPresenting===!1||D.hasDepthSensing()===!1,fe)Ee.addToRenderList(m,T);if(this.info.render.frame++,ae===!0)_e.beginShadows();let K=b.state.shadowsArray;if(de.render(K,T,B),ae===!0)_e.endShadows();if(this.info.autoReset===!0)this.info.reset();let Z=m.opaque,G=m.transmissive;if(b.setupLights(),B.isArrayCamera){let ce=B.cameras;if(G.length>0)for(let me=0,we=ce.length;me<we;me++){let ye=ce[me];Cc(Z,G,T,ye)}if(fe)Ee.render(T);for(let me=0,we=ce.length;me<we;me++){let ye=ce[me];Ic(m,T,ye,ye.viewport)}}else{if(G.length>0)Cc(Z,G,T,B);if(fe)Ee.render(T);Ic(m,T,B)}if(A!==null&&v===0)De.updateMultisampleRenderTarget(A),De.updateRenderTargetMipmap(A);if(T.isScene===!0)T.onAfterRender(y,T,B);if(Ie.resetDefaultState(),I=-1,_=null,M.pop(),M.length>0){if(b=M[M.length-1],ae===!0)_e.setGlobalState(y.clippingPlanes,b.state.camera)}else b=null;if(u.pop(),u.length>0)m=u[u.length-1];else m=null};function xr(T,B,K,Z){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD){if(T.autoUpdate===!0)T.update(B)}else if(T.isLight){if(b.pushLight(T),T.castShadow)b.pushShadow(T)}else if(T.isSprite){if(!T.frustumCulled||ie.intersectsSprite(T)){if(Z)oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(J);let me=E.update(T),we=T.material;if(we.visible)m.push(T,me,we,K,oe.z,null)}}else if(T.isMesh||T.isLine||T.isPoints){if(!T.frustumCulled||ie.intersectsObject(T)){let me=E.update(T),we=T.material;if(Z){if(T.boundingSphere!==void 0){if(T.boundingSphere===null)T.computeBoundingSphere();oe.copy(T.boundingSphere.center)}else{if(me.boundingSphere===null)me.computeBoundingSphere();oe.copy(me.boundingSphere.center)}oe.applyMatrix4(T.matrixWorld).applyMatrix4(J)}if(Array.isArray(we)){let ye=me.groups;for(let Fe=0,Oe=ye.length;Fe<Oe;Fe++){let Ne=ye[Fe],Ke=we[Ne.materialIndex];if(Ke&&Ke.visible)m.push(T,me,Ke,K,oe.z,Ne)}}else if(we.visible)m.push(T,me,we,K,oe.z,null)}}}let ce=T.children;for(let me=0,we=ce.length;me<we;me++)xr(ce[me],B,K,Z)}function Ic(T,B,K,Z){let{opaque:G,transmissive:ce,transparent:me}=T;if(b.setupLightsView(K),ae===!0)_e.setGlobalState(y.clippingPlanes,K);if(Z)ve.viewport(S.copy(Z));if(G.length>0)Ki(G,B,K);if(ce.length>0)Ki(ce,B,K);if(me.length>0)Ki(me,B,K);ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Cc(T,B,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Z.id]===void 0)b.state.transmissionRenderTarget[Z.id]=new ka(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?Ri:Ga,minFilter:Ca,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace});let ce=b.state.transmissionRenderTarget[Z.id],me=Z.viewport||S;ce.setSize(me.z*y.transmissionResolutionScale,me.w*y.transmissionResolutionScale);let we=y.getRenderTarget(),ye=y.getActiveCubeFace(),Fe=y.getActiveMipmapLevel();if(y.setRenderTarget(ce),y.getClearColor(F),z=y.getClearAlpha(),z<1)y.setClearColor(16777215,0.5);if(y.clear(),fe)Ee.render(K);let Oe=y.toneMapping;y.toneMapping=Ra;let Ne=Z.viewport;if(Z.viewport!==void 0)Z.viewport=void 0;if(b.setupLightsView(Z),ae===!0)_e.setGlobalState(y.clippingPlanes,Z);if(Ki(T,K,Z),De.updateMultisampleRenderTarget(ce),De.updateRenderTargetMipmap(ce),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let nt=0,bt=B.length;nt<bt;nt++){let lt=B[nt],{object:ot,geometry:Pe,material:ft,group:Qe}=lt;if(ft.side===dt&&ot.layers.test(Z.layers)){let zt=ft.side;ft.side=Lt,ft.needsUpdate=!0,kc(ot,K,Z,Pe,ft,Qe),ft.side=zt,ft.needsUpdate=!0,Ke=!0}}if(Ke===!0)De.updateMultisampleRenderTarget(ce),De.updateRenderTargetMipmap(ce)}if(y.setRenderTarget(we,ye,Fe),y.setClearColor(F,z),Ne!==void 0)Z.viewport=Ne;y.toneMapping=Oe}function Ki(T,B,K){let Z=B.isScene===!0?B.overrideMaterial:null;for(let G=0,ce=T.length;G<ce;G++){let me=T[G],{object:we,geometry:ye,group:Fe,material:Oe}=me;if(Oe.allowOverride===!0&&Z!==null)Oe=Z;if(we.layers.test(K.layers))kc(we,B,K,ye,Oe,Fe)}}function kc(T,B,K,Z,G,ce){if(T.onBeforeRender(y,B,K,Z,G,ce),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(y,B,K,Z,T,ce),G.transparent===!0&&G.side===dt&&G.forceSinglePass===!1)G.side=Lt,G.needsUpdate=!0,y.renderBufferDirect(K,B,Z,G,T,ce),G.side=Ba,G.needsUpdate=!0,y.renderBufferDirect(K,B,Z,G,T,ce),G.side=dt;else y.renderBufferDirect(K,B,Z,G,T,ce);T.onAfterRender(y,B,K,Z,G,ce)}function Yi(T,B,K){if(B.isScene!==!0)B=he;let Z=Ae.get(T),G=b.state.lights,ce=b.state.shadowsArray,me=G.state.version,we=V.getParameters(T,G.state,ce,B,K),ye=V.getProgramCacheKey(we),Fe=Z.programs;if(Z.environment=T.isMeshStandardMaterial?B.environment:null,Z.fog=B.fog,Z.envMap=(T.isMeshStandardMaterial?wt:At).get(T.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Fe===void 0)T.addEventListener("dispose",re),Fe=new Map,Z.programs=Fe;let Oe=Fe.get(ye);if(Oe!==void 0){if(Z.currentProgram===Oe&&Z.lightsStateVersion===me)return Pc(T,we),Oe}else we.uniforms=V.getUniforms(T),T.onBeforeCompile(we,y),Oe=V.acquireProgram(we,ye),Fe.set(ye,Oe),Z.uniforms=we.uniforms;let Ne=Z.uniforms;if(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)Ne.clippingPlanes=_e.uniform;if(Pc(T,we),Z.needsLights=Jd(T),Z.lightsStateVersion=me,Z.needsLights)Ne.ambientLightColor.value=G.state.ambient,Ne.lightProbe.value=G.state.probe,Ne.directionalLights.value=G.state.directional,Ne.directionalLightShadows.value=G.state.directionalShadow,Ne.spotLights.value=G.state.spot,Ne.spotLightShadows.value=G.state.spotShadow,Ne.rectAreaLights.value=G.state.rectArea,Ne.ltc_1.value=G.state.rectAreaLTC1,Ne.ltc_2.value=G.state.rectAreaLTC2,Ne.pointLights.value=G.state.point,Ne.pointLightShadows.value=G.state.pointShadow,Ne.hemisphereLights.value=G.state.hemi,Ne.directionalShadowMap.value=G.state.directionalShadowMap,Ne.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ne.spotShadowMap.value=G.state.spotShadowMap,Ne.spotLightMatrix.value=G.state.spotLightMatrix,Ne.spotLightMap.value=G.state.spotLightMap,Ne.pointShadowMap.value=G.state.pointShadowMap,Ne.pointShadowMatrix.value=G.state.pointShadowMatrix;return Z.currentProgram=Oe,Z.uniformsList=null,Oe}function Nc(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Vi.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Pc(T,B){let K=Ae.get(T);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function Xd(T,B,K,Z,G){if(B.isScene!==!0)B=he;De.resetTextureUnits();let ce=B.fog,me=Z.isMeshStandardMaterial?B.environment:null,we=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ut,ye=(Z.isMeshStandardMaterial?wt:At).get(Z.envMap||me),Fe=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Oe=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ne=!!K.morphAttributes.position,Ke=!!K.morphAttributes.normal,nt=!!K.morphAttributes.color,bt=Ra;if(Z.toneMapped){if(A===null||A.isXRRenderTarget===!0)bt=y.toneMapping}let lt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ot=lt!==void 0?lt.length:0,Pe=Ae.get(Z),ft=b.state.lights;if(ae===!0){if(O===!0||T!==_){let Dt=T===_&&Z.id===I;_e.setState(Z,T,Dt)}}let Qe=!1;if(Z.version===Pe.__version){if(Pe.needsLights&&Pe.lightsStateVersion!==ft.state.version)Qe=!0;else if(Pe.outputColorSpace!==we)Qe=!0;else if(G.isBatchedMesh&&Pe.batching===!1)Qe=!0;else if(!G.isBatchedMesh&&Pe.batching===!0)Qe=!0;else if(G.isBatchedMesh&&Pe.batchingColor===!0&&G.colorTexture===null)Qe=!0;else if(G.isBatchedMesh&&Pe.batchingColor===!1&&G.colorTexture!==null)Qe=!0;else if(G.isInstancedMesh&&Pe.instancing===!1)Qe=!0;else if(!G.isInstancedMesh&&Pe.instancing===!0)Qe=!0;else if(G.isSkinnedMesh&&Pe.skinning===!1)Qe=!0;else if(!G.isSkinnedMesh&&Pe.skinning===!0)Qe=!0;else if(G.isInstancedMesh&&Pe.instancingColor===!0&&G.instanceColor===null)Qe=!0;else if(G.isInstancedMesh&&Pe.instancingColor===!1&&G.instanceColor!==null)Qe=!0;else if(G.isInstancedMesh&&Pe.instancingMorph===!0&&G.morphTexture===null)Qe=!0;else if(G.isInstancedMesh&&Pe.instancingMorph===!1&&G.morphTexture!==null)Qe=!0;else if(Pe.envMap!==ye)Qe=!0;else if(Z.fog===!0&&Pe.fog!==ce)Qe=!0;else if(Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==_e.numPlanes||Pe.numIntersection!==_e.numIntersection))Qe=!0;else if(Pe.vertexAlphas!==Fe)Qe=!0;else if(Pe.vertexTangents!==Oe)Qe=!0;else if(Pe.morphTargets!==Ne)Qe=!0;else if(Pe.morphNormals!==Ke)Qe=!0;else if(Pe.morphColors!==nt)Qe=!0;else if(Pe.toneMapping!==bt)Qe=!0;else if(Pe.morphTargetsCount!==ot)Qe=!0}else Qe=!0,Pe.__version=Z.version;let zt=Pe.currentProgram;if(Qe===!0)zt=Yi(Z,B,G);let wn=!1,jt=!1,li=!1,ut=zt.getUniforms(),qt=Pe.uniforms;if(ve.useProgram(zt.program))wn=!0,jt=!0,li=!0;if(Z.id!==I)I=Z.id,jt=!0;if(wn||_!==T){if(ve.buffers.depth.getReversed()&&T.reversedDepth!==!0)T._reversedDepth=!0,T.updateProjectionMatrix();ut.setValue(N,"projectionMatrix",T.projectionMatrix),ut.setValue(N,"viewMatrix",T.matrixWorldInverse);let Ot=ut.map.cameraPosition;if(Ot!==void 0)Ot.setValue(N,ee.setFromMatrixPosition(T.matrixWorld));if(Te.logarithmicDepthBuffer)ut.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2));if(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)ut.setValue(N,"isOrthographic",T.isOrthographicCamera===!0);if(_!==T)_=T,jt=!0,li=!0}if(G.isSkinnedMesh){ut.setOptional(N,G,"bindMatrix"),ut.setOptional(N,G,"bindMatrixInverse");let Dt=G.skeleton;if(Dt){if(Dt.boneTexture===null)Dt.computeBoneTexture();ut.setValue(N,"boneTexture",Dt.boneTexture,De)}}if(G.isBatchedMesh){if(ut.setOptional(N,G,"batchingTexture"),ut.setValue(N,"batchingTexture",G._matricesTexture,De),ut.setOptional(N,G,"batchingIdTexture"),ut.setValue(N,"batchingIdTexture",G._indirectTexture,De),ut.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null)ut.setValue(N,"batchingColorTexture",G._colorsTexture,De)}let Jt=K.morphAttributes;if(Jt.position!==void 0||Jt.normal!==void 0||Jt.color!==void 0)Ue.update(G,K,zt);if(jt||Pe.receiveShadow!==G.receiveShadow)Pe.receiveShadow=G.receiveShadow,ut.setValue(N,"receiveShadow",G.receiveShadow);if(Z.isMeshGouraudMaterial&&Z.envMap!==null)qt.envMap.value=ye,qt.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1;if(Z.isMeshStandardMaterial&&Z.envMap===null&&B.environment!==null)qt.envMapIntensity.value=B.environmentIntensity;if(jt){if(ut.setValue(N,"toneMappingExposure",y.toneMappingExposure),Pe.needsLights)qd(qt,li);if(ce&&Z.fog===!0)te.refreshFogUniforms(qt,ce);te.refreshMaterialUniforms(qt,Z,X,H,b.state.transmissionRenderTarget[T.id]),Vi.upload(N,Nc(Pe),qt,De)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0)Vi.upload(N,Nc(Pe),qt,De),Z.uniformsNeedUpdate=!1;if(Z.isSpriteMaterial)ut.setValue(N,"center",G.center);if(ut.setValue(N,"modelViewMatrix",G.modelViewMatrix),ut.setValue(N,"normalMatrix",G.normalMatrix),ut.setValue(N,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Dt=Z.uniformsGroups;for(let Ot=0,yr=Dt.length;Ot<yr;Ot++){let tn=Dt[Ot];xe.update(tn,zt),xe.bind(tn,zt)}}return zt}function qd(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Jd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,B,K){let Z=Ae.get(T);if(Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1)Z.__useRenderToTexture=!1;Ae.get(T.texture).__webglTexture=B,Ae.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:K,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let K=Ae.get(T);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0};let Kd=N.createFramebuffer();this.setRenderTarget=function(T,B=0,K=0){A=T,w=B,v=K;let Z=!0,G=null,ce=!1,me=!1;if(T){let ye=Ae.get(T);if(ye.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(N.FRAMEBUFFER,null),Z=!1;else if(ye.__webglFramebuffer===void 0)De.setupRenderTarget(T);else if(ye.__hasExternalTextures)De.rebindTextures(T,Ae.get(T.texture).__webglTexture,Ae.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ne=T.depthTexture;if(ye.__boundDepthTexture!==Ne){if(Ne!==null&&Ae.has(Ne)&&(T.width!==Ne.image.width||T.height!==Ne.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(T)}}let Fe=T.texture;if(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)me=!0;let Oe=Ae.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget){if(Array.isArray(Oe[B]))G=Oe[B][K];else G=Oe[B];ce=!0}else if(T.samples>0&&De.useMultisampledRTT(T)===!1)G=Ae.get(T).__webglMultisampledFramebuffer;else if(Array.isArray(Oe))G=Oe[K];else G=Oe;S.copy(T.viewport),R.copy(T.scissor),U=T.scissorTest}else S.copy(q).multiplyScalar(X).floor(),R.copy(L).multiplyScalar(X).floor(),U=W;if(K!==0)G=Kd;if(ve.bindFramebuffer(N.FRAMEBUFFER,G)&&Z)ve.drawBuffers(T,G);if(ve.viewport(S),ve.scissor(R),ve.setScissorTest(U),ce){let ye=Ae.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,ye.__webglTexture,K)}else if(me){let ye=B;for(let Fe=0;Fe<T.textures.length;Fe++){let Oe=Ae.get(T.textures[Fe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Fe,Oe.__webglTexture,K,ye)}}else if(T!==null&&K!==0){let ye=Ae.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ye.__webglTexture,K)}I=-1},this.readRenderTargetPixels=function(T,B,K,Z,G,ce,me,we=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ae.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0)ye=ye[me];if(ye){ve.bindFramebuffer(N.FRAMEBUFFER,ye);try{let Fe=T.textures[we],{format:Oe,type:Ne}=Fe;if(!Te.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(B>=0&&B<=T.width-Z&&(K>=0&&K<=T.height-G)){if(T.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+we);N.readPixels(B,K,Z,G,Re.convert(Oe),Re.convert(Ne),ce)}}finally{let Fe=A!==null?Ae.get(A).__webglFramebuffer:null;ve.bindFramebuffer(N.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(T,B,K,Z,G,ce,me,we=0){if(!(T&&T.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ae.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0)ye=ye[me];if(ye)if(B>=0&&B<=T.width-Z&&(K>=0&&K<=T.height-G)){ve.bindFramebuffer(N.FRAMEBUFFER,ye);let Fe=T.textures[we],{format:Oe,type:Ne}=Fe;if(!Te.textureFormatReadable(Oe))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(Ne))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=N.createBuffer();if(N.bindBuffer(N.PIXEL_PACK_BUFFER,Ke),N.bufferData(N.PIXEL_PACK_BUFFER,ce.byteLength,N.STREAM_READ),T.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+we);N.readPixels(B,K,Z,G,Re.convert(Oe),Re.convert(Ne),0);let nt=A!==null?Ae.get(A).__webglFramebuffer:null;ve.bindFramebuffer(N.FRAMEBUFFER,nt);let bt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await pl(N,bt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ke),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ce),N.deleteBuffer(Ke),N.deleteSync(bt),ce}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,K=0){let Z=Math.pow(2,-K),G=Math.floor(T.image.width*Z),ce=Math.floor(T.image.height*Z),me=B!==null?B.x:0,we=B!==null?B.y:0;De.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,K,0,0,me,we,G,ce),ve.unbindTexture()};let Yd=N.createFramebuffer(),Zd=N.createFramebuffer();if(this.copyTextureToTexture=function(T,B,K=null,Z=null,G=0,ce=null){if(ce===null)if(G!==0)Wn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=G,G=0;else ce=0;let me,we,ye,Fe,Oe,Ne,Ke,nt,bt,lt=T.isCompressedTexture?T.mipmaps[ce]:T.image;if(K!==null)me=K.max.x-K.min.x,we=K.max.y-K.min.y,ye=K.isBox3?K.max.z-K.min.z:1,Fe=K.min.x,Oe=K.min.y,Ne=K.isBox3?K.min.z:0;else{let Jt=Math.pow(2,-G);if(me=Math.floor(lt.width*Jt),we=Math.floor(lt.height*Jt),T.isDataArrayTexture)ye=lt.depth;else if(T.isData3DTexture)ye=Math.floor(lt.depth*Jt);else ye=1;Fe=0,Oe=0,Ne=0}if(Z!==null)Ke=Z.x,nt=Z.y,bt=Z.z;else Ke=0,nt=0,bt=0;let ot=Re.convert(B.format),Pe=Re.convert(B.type),ft;if(B.isData3DTexture)De.setTexture3D(B,0),ft=N.TEXTURE_3D;else if(B.isDataArrayTexture||B.isCompressedArrayTexture)De.setTexture2DArray(B,0),ft=N.TEXTURE_2D_ARRAY;else De.setTexture2D(B,0),ft=N.TEXTURE_2D;N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);let Qe=N.getParameter(N.UNPACK_ROW_LENGTH),zt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),wn=N.getParameter(N.UNPACK_SKIP_PIXELS),jt=N.getParameter(N.UNPACK_SKIP_ROWS),li=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,lt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,lt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Fe),N.pixelStorei(N.UNPACK_SKIP_ROWS,Oe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ne);let ut=T.isDataArrayTexture||T.isData3DTexture,qt=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let Jt=Ae.get(T),Dt=Ae.get(B),Ot=Ae.get(Jt.__renderTarget),yr=Ae.get(Dt.__renderTarget);ve.bindFramebuffer(N.READ_FRAMEBUFFER,Ot.__webglFramebuffer),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,yr.__webglFramebuffer);for(let tn=0;tn<ye;tn++){if(ut)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ae.get(T).__webglTexture,G,Ne+tn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ae.get(B).__webglTexture,ce,bt+tn);N.blitFramebuffer(Fe,Oe,me,we,Ke,nt,me,we,N.DEPTH_BUFFER_BIT,N.NEAREST)}ve.bindFramebuffer(N.READ_FRAMEBUFFER,null),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||Ae.has(T)){let Jt=Ae.get(T),Dt=Ae.get(B);ve.bindFramebuffer(N.READ_FRAMEBUFFER,Yd),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,Zd);for(let Ot=0;Ot<ye;Ot++){if(ut)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Jt.__webglTexture,G,Ne+Ot);else N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Jt.__webglTexture,G);if(qt)N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Dt.__webglTexture,ce,bt+Ot);else N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Dt.__webglTexture,ce);if(G!==0)N.blitFramebuffer(Fe,Oe,me,we,Ke,nt,me,we,N.COLOR_BUFFER_BIT,N.NEAREST);else if(qt)N.copyTexSubImage3D(ft,ce,Ke,nt,bt+Ot,Fe,Oe,me,we);else N.copyTexSubImage2D(ft,ce,Ke,nt,Fe,Oe,me,we)}ve.bindFramebuffer(N.READ_FRAMEBUFFER,null),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(qt)if(T.isDataTexture||T.isData3DTexture)N.texSubImage3D(ft,ce,Ke,nt,bt,me,we,ye,ot,Pe,lt.data);else if(B.isCompressedArrayTexture)N.compressedTexSubImage3D(ft,ce,Ke,nt,bt,me,we,ye,ot,lt.data);else N.texSubImage3D(ft,ce,Ke,nt,bt,me,we,ye,ot,Pe,lt);else if(T.isDataTexture)N.texSubImage2D(N.TEXTURE_2D,ce,Ke,nt,me,we,ot,Pe,lt.data);else if(T.isCompressedTexture)N.compressedTexSubImage2D(N.TEXTURE_2D,ce,Ke,nt,lt.width,lt.height,ot,lt.data);else N.texSubImage2D(N.TEXTURE_2D,ce,Ke,nt,me,we,ot,Pe,lt);if(N.pixelStorei(N.UNPACK_ROW_LENGTH,Qe),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,zt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,wn),N.pixelStorei(N.UNPACK_SKIP_ROWS,jt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,li),ce===0&&B.generateMipmaps)N.generateMipmap(ft);ve.unbindTexture()},this.initRenderTarget=function(T){if(Ae.get(T).__webglFramebuffer===void 0)De.setupRenderTarget(T)},this.initTexture=function(T){if(T.isCubeTexture)De.setTextureCube(T,0);else if(T.isData3DTexture)De.setTexture3D(T,0);else if(T.isDataArrayTexture||T.isCompressedArrayTexture)De.setTexture2DArray(T,0);else De.setTexture2D(T,0);ve.unbindTexture()},this.resetState=function(){w=0,v=0,A=null,ve.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ho}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}}function _c(e,t){if(t===zo)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===Qn||t===Ci){let a=e.getIndex();if(a===null){let r=[],o=e.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)r.push(c);e.setIndex(r),a=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}let n=a.count-2,i=[];if(t===Qn)for(let r=1;r<=n;r++)i.push(a.getX(0)),i.push(a.getX(r)),i.push(a.getX(r+1));else for(let r=0;r<n;r++)if(r%2===0)i.push(a.getX(r)),i.push(a.getX(r+1)),i.push(a.getX(r+2));else i.push(a.getX(r+2)),i.push(a.getX(r+1)),i.push(a.getX(r));if(i.length/3!==n)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=e.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}class Tc extends Pa{constructor(e){super(e);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new pd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Id(t)})}load(e,t,a,n){let i=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=Ya.extractUrlBase(e);s=Ya.resolveURL(c,this.path)}else s=Ya.extractUrlBase(e);this.manager.itemStart(e);let r=function(c){if(n)n(c);else console.error(c);i.manager.itemError(e),i.manager.itemEnd(e)},o=new Gi(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{i.parse(c,s,function(h){t(h),i.manager.itemEnd(e)},r)}catch(h){r(h)}},a,r)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){if(this.pluginCallbacks.indexOf(e)===-1)this.pluginCallbacks.push(e);return this}unregister(e){if(this.pluginCallbacks.indexOf(e)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1);return this}parse(e,t,a,n){let i,s={},r={},o=new TextDecoder;if(typeof e==="string")i=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===Cd){try{s[Je.KHR_BINARY_GLTF]=new kd(e)}catch(l){if(n)n(l);return}i=JSON.parse(s[Je.KHR_BINARY_GLTF].content)}else i=JSON.parse(o.decode(e));else i=e;if(i.asset===void 0||i.asset.version[0]<2){if(n)n(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ld(i,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let l=this.pluginCallbacks[h](c);if(!l.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");r[l.name]=l,s[l.name]=!0}if(i.extensionsUsed)for(let h=0;h<i.extensionsUsed.length;++h){let l=i.extensionsUsed[h],d=i.extensionsRequired||[];switch(l){case Je.KHR_MATERIALS_UNLIT:s[l]=new ud;break;case Je.KHR_DRACO_MESH_COMPRESSION:s[l]=new Nd(i,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:s[l]=new Pd;break;case Je.KHR_MESH_QUANTIZATION:s[l]=new Dd;break;default:if(d.indexOf(l)>=0&&r[l]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+l+'".')}}c.setExtensions(s),c.setPlugins(r),c.parse(a,n)}parseAsync(e,t){let a=this;return new Promise(function(n,i){a.parse(e,t,n,i)})}}function Ag(){let e={};return{get:function(t){return e[t]},add:function(t,a){e[t]=a},remove:function(t){delete e[t]},removeAll:function(){e={}}}}var Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class fd{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let a=0,n=t.length;a<n;a++){let i=t[a];if(i.extensions&&i.extensions[this.name]&&i.extensions[this.name].light!==void 0)e._addNodeRef(this.cache,i.extensions[this.name].light)}}_loadLight(e){let t=this.parser,a="light:"+e,n=t.cache.get(a);if(n)return n;let i=t.json,o=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],c,h=new ke(16777215);if(o.color!==void 0)h.setRGB(o.color[0],o.color[1],o.color[2],Ut);let l=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new Ka(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ni(h),c.distance=l;break;case"spot":c=new fr(h),c.distance=l,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}if(c.position.set(0,0,0),ga(c,o),o.intensity!==void 0)c.intensity=o.intensity;return c.name=t.createUniqueName(o.name||"light_"+e),n=Promise.resolve(c),t.cache.add(a,n),n}getDependency(e,t){if(e!=="light")return;return this._loadLight(t)}createNodeAttachment(e){let t=this,a=this.parser,i=a.json.nodes[e],r=(i.extensions&&i.extensions[this.name]||{}).light;if(r===void 0)return null;return this._loadLight(r).then(function(o){return a._getNodeRef(t.cache,r,o)})}}class ud{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return Tt}extendParams(e,t,a){let n=[];e.color=new ke(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let s=i.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],Ut),e.opacity=s[3]}if(i.baseColorTexture!==void 0)n.push(a.assignTexture(e,"map",i.baseColorTexture,Ct))}return Promise.all(n)}}class bd{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=n.extensions[this.name].emissiveStrength;if(i!==void 0)t.emissiveIntensity=i;return Promise.resolve()}}class pd{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let a=this.parser.json.materials[e];if(!a.extensions||!a.extensions[this.name])return null;return vt}extendMaterialParams(e,t){let a=this.parser,n=a.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[],s=n.extensions[this.name];if(s.clearcoatFactor!==void 0)t.clearcoat=s.clearcoatFactor;if(s.clearcoatTexture!==void 0)i.push(a.assignTexture(t,"clearcoatMap",s.clearcoatTexture));if(s.clearcoatRoughnessFactor!==void 0)t.clearcoatRoughness=s.clearcoatRoughnessFactor;if(s.clearcoatRoughnessTexture!==void 0)i.push(a.assignTexture(t,"clearcoatRoughnessMap",s.clearcoatRoughnessTexture));if(s.clearcoatNormalTexture!==void 0){if(i.push(a.assignTexture(t,"clearcoatNormalMap",s.clearcoatNormalTexture)),s.clearcoatNormalTexture.scale!==void 0){let r=s.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ce(r,r)}}return Promise.all(i)}}class md{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){let a=this.parser.json.materials[e];if(!a.extensions||!a.extensions[this.name])return null;return vt}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=n.extensions[this.name];return t.dispersion=i.dispersion!==void 0?i.dispersion:0,Promise.resolve()}}class gd{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let a=this.parser.json.materials[e];if(!a.extensions||!a.extensions[this.name])return null;return vt}extendMaterialParams(e,t){let a=this.parser,n=a.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[],s=n.extensions[this.name];if(s.iridescenceFactor!==void 0)t.iridescence=s.iridescenceFactor;if(s.iridescenceTexture!==void 0)i.push(a.assignTexture(t,"iridescenceMap",s.iridescenceTexture));if(s.iridescenceIor!==void 0)t.iridescenceIOR=s.iridescenceIor;if(t.iridescenceThicknessRange===void 0)t.iridescenceThicknessRange=[100,400];if(s.iridescenceThicknessMinimum!==void 0)t.iridescenceThicknessRange[0]=s.iridescenceThicknessMinimum;if(s.iridescenceThicknessMaximum!==void 0)t.iridescenceThicknessRange[1]=s.iridescenceThicknessMaximum;if(s.iridescenceThicknessTexture!==void 0)i.push(a.assignTexture(t,"iridescenceThicknessMap",s.iridescenceThicknessTexture));return Promise.all(i)}}class xd{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){let a=this.parser.json.materials[e];if(!a.extensions||!a.extensions[this.name])return null;return vt}extendMaterialParams(e,t){let a=this.parser,n=a.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[];t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1;let s=n.extensions[this.name];if(s.sheenColorFactor!==void 0){let r=s.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Ut)}if(s.sheenRoughnessFactor!==void 0)t.sheenRoughness=s.sheenRoughnessFactor;if(s.sheenColorTexture!==void 0)i.push(a.assignTexture(t,"sheenColorMap",s.sheenColorTexture,Ct));if(s.sheenRoughnessTexture!==void 0)i.push(a.assignTexture(t,"sheenRoughnessMap",s.sheenRoughnessTexture));return Promise.all(i)}}class yd{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let a=this.parser.json.materials[e];if(!a.extensions||!a.extensions[this.name])return null;return vt}extendMaterialParams(e,t){let a=this.parser,n=a.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[],s=n.extensions[this.name];if(s.transmissionFactor!==void 0)t.transmission=s.transmissionFactor;if(s.transmissionTexture!==void 0)i.push(a.assignTexture(t,"transmissionMap",s.transmissionTexture));return Promise.all(i)}}class vd{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){let a=this.parser.json.materials[e];if(!a.extensions||!a.extensions[this.name])return null;return vt}extendMaterialParams(e,t){let a=this.parser,n=a.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[],s=n.extensions[this.name];if(t.thickness=s.thicknessFactor!==void 0?s.thicknessFactor:0,s.thicknessTexture!==void 0)i.push(a.assignTexture(t,"thicknessMap",s.thicknessTexture));t.attenuationDistance=s.attenuationDistance||1/0;let r=s.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(r[0],r[1],r[2],Ut),Promise.all(i)}}class _d{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){let a=this.parser.json.materials[e];if(!a.extensions||!a.extensions[this.name])return null;return vt}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=n.extensions[this.name];return t.ior=i.ior!==void 0?i.ior:1.5,Promise.resolve()}}class Md{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){let a=this.parser.json.materials[e];if(!a.extensions||!a.extensions[this.name])return null;return vt}extendMaterialParams(e,t){let a=this.parser,n=a.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[],s=n.extensions[this.name];if(t.specularIntensity=s.specularFactor!==void 0?s.specularFactor:1,s.specularTexture!==void 0)i.push(a.assignTexture(t,"specularIntensityMap",s.specularTexture));let r=s.specularColorFactor||[1,1,1];if(t.specularColor=new ke().setRGB(r[0],r[1],r[2],Ut),s.specularColorTexture!==void 0)i.push(a.assignTexture(t,"specularColorMap",s.specularColorTexture,Ct));return Promise.all(i)}}class wd{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){let a=this.parser.json.materials[e];if(!a.extensions||!a.extensions[this.name])return null;return vt}extendMaterialParams(e,t){let a=this.parser,n=a.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[],s=n.extensions[this.name];if(t.bumpScale=s.bumpFactor!==void 0?s.bumpFactor:1,s.bumpTexture!==void 0)i.push(a.assignTexture(t,"bumpMap",s.bumpTexture));return Promise.all(i)}}class Sd{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let a=this.parser.json.materials[e];if(!a.extensions||!a.extensions[this.name])return null;return vt}extendMaterialParams(e,t){let a=this.parser,n=a.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[],s=n.extensions[this.name];if(s.anisotropyStrength!==void 0)t.anisotropy=s.anisotropyStrength;if(s.anisotropyRotation!==void 0)t.anisotropyRotation=s.anisotropyRotation;if(s.anisotropyTexture!==void 0)i.push(a.assignTexture(t,"anisotropyMap",s.anisotropyTexture));return Promise.all(i)}}class Ed{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,a=t.json,n=a.textures[e];if(!n.extensions||!n.extensions[this.name])return null;let i=n.extensions[this.name],s=t.options.ktx2Loader;if(!s)if(a.extensionsRequired&&a.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return t.loadTextureImage(e,i.source,s)}}class Ad{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,a=this.parser,n=a.json,i=n.textures[e];if(!i.extensions||!i.extensions[t])return null;let s=i.extensions[t],r=n.images[s.source],o=a.textureLoader;if(r.uri){let c=a.options.manager.getHandler(r.uri);if(c!==null)o=c}return a.loadTextureImage(e,s.source,o)}}class Td{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,a=this.parser,n=a.json,i=n.textures[e];if(!i.extensions||!i.extensions[t])return null;let s=i.extensions[t],r=n.images[s.source],o=a.textureLoader;if(r.uri){let c=a.options.manager.getHandler(r.uri);if(c!==null)o=c}return a.loadTextureImage(e,s.source,o)}}class Rd{constructor(e){this.name=Je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,a=t.bufferViews[e];if(a.extensions&&a.extensions[this.name]){let n=a.extensions[this.name],i=this.parser.getDependency("buffer",n.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported)if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return i.then(function(r){let o=n.byteOffset||0,c=n.byteLength||0,{count:h,byteStride:l}=n,d=new Uint8Array(r,o,c);if(s.decodeGltfBufferAsync)return s.decodeGltfBufferAsync(h,l,d,n.mode,n.filter).then(function(f){return f.buffer});else return s.ready.then(function(){let f=new ArrayBuffer(h*l);return s.decodeGltfBuffer(new Uint8Array(f),h,l,d,n.mode,n.filter),f})})}else return null}}class Id{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,a=t.nodes[e];if(!a.extensions||!a.extensions[this.name]||a.mesh===void 0)return null;let n=t.meshes[a.mesh];for(let c of n.primitives)if(c.mode!==Qt.TRIANGLES&&c.mode!==Qt.TRIANGLE_STRIP&&c.mode!==Qt.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=a.extensions[this.name].attributes,r=[],o={};for(let c in s)r.push(this.parser.getDependency("accessor",s[c]).then((h)=>(o[c]=h,o[c])));if(r.length<1)return null;return r.push(this.parser.createNodeMesh(e)),Promise.all(r).then((c)=>{let h=c.pop(),l=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of l){let x=new je,m=new P,b=new sa,u=new P(1,1,1),M=new ti(p.geometry,p.material,d);for(let y=0;y<d;y++){if(o.TRANSLATION)m.fromBufferAttribute(o.TRANSLATION,y);if(o.ROTATION)b.fromBufferAttribute(o.ROTATION,y);if(o.SCALE)u.fromBufferAttribute(o.SCALE,y);M.setMatrixAt(y,x.compose(m,b,u))}for(let y in o)if(y==="_COLOR_0"){let g=o[y];M.instanceColor=new cn(g.array,g.itemSize,g.normalized)}else if(y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE")p.geometry.setAttribute(y,o[y]);it.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),f.push(M)}if(h.isGroup)return h.clear(),h.add(...f),h;return f[0]})}}var Cd="glTF",qi=12,cd={JSON:1313821514,BIN:5130562};class kd{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,qi),a=new TextDecoder;if(this.header={magic:a.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Cd)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let n=this.header.length-qi,i=new DataView(e,qi),s=0;while(s<n){let r=i.getUint32(s,!0);s+=4;let o=i.getUint32(s,!0);if(s+=4,o===cd.JSON){let c=new Uint8Array(e,qi+s,r);this.content=a.decode(c)}else if(o===cd.BIN){let c=qi+s;this.body=e.slice(c,c+r)}s+=r}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class Nd{constructor(e,t){if(!t)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let a=this.json,n=this.dracoLoader,i=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,r={},o={},c={};for(let h in s){let l=Ec[h]||h.toLowerCase();r[l]=s[h]}for(let h in e.attributes){let l=Ec[h]||h.toLowerCase();if(s[h]!==void 0){let d=a.accessors[e.attributes[h]],f=ci[d.componentType];c[l]=f.name,o[l]=d.normalized===!0}}return t.getDependency("bufferView",i).then(function(h){return new Promise(function(l,d){n.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],m=o[p];if(m!==void 0)x.normalized=m}l(f)},r,c,Ut,d)})})}}class Pd{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0)e.channel=t.texCoord;if(t.offset!==void 0)e.offset.fromArray(t.offset);if(t.rotation!==void 0)e.rotation=t.rotation;if(t.scale!==void 0)e.repeat.fromArray(t.scale);return e.needsUpdate=!0,e}}class Dd{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}}class Rc extends Xa{constructor(e,t,a,n){super(e,t,a,n)}copySampleValue_(e){let t=this.resultBuffer,a=this.sampleValues,n=this.valueSize,i=e*n*3+n;for(let s=0;s!==n;s++)t[s]=a[i+s];return t}interpolate_(e,t,a,n){let i=this.resultBuffer,s=this.sampleValues,r=this.valueSize,o=r*2,c=r*3,h=n-t,l=(a-t)/h,d=l*l,f=d*l,p=e*c,x=p-c,m=-2*f+3*d,b=f-d,u=1-m,M=b-d+l;for(let y=0;y!==r;y++){let g=s[x+y+r],w=s[x+y+o]*h,v=s[p+y+r],A=s[p+y]*h;i[y]=u*g+M*w+m*v+b*A}return i}}var Tg=new sa;class Fd extends Rc{interpolate_(e,t,a,n){let i=super.interpolate_(e,t,a,n);return Tg.fromArray(i).normalize().toArray(i),i}}var Qt={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ci={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},hd={9728:Ia,9729:ia,9984:Os,9985:Kn,9986:ln,9987:Ca},ld={33071:Ls,33648:Us,10497:fa},Mc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ec={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Za={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Rg={CUBICSPLINE:void 0,LINEAR:Ws,STEP:Oo},wc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ig(e){if(e.DefaultMaterial===void 0)e.DefaultMaterial=new ra({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ba});return e.DefaultMaterial}function vn(e,t,a){for(let n in a.extensions)if(e[n]===void 0)t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=a.extensions[n]}function ga(e,t){if(t.extras!==void 0)if(typeof t.extras==="object")Object.assign(e.userData,t.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras)}function Cg(e,t,a){let n=!1,i=!1,s=!1;for(let h=0,l=t.length;h<l;h++){let d=t[h];if(d.POSITION!==void 0)n=!0;if(d.NORMAL!==void 0)i=!0;if(d.COLOR_0!==void 0)s=!0;if(n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(e);let r=[],o=[],c=[];for(let h=0,l=t.length;h<l;h++){let d=t[h];if(n){let f=d.POSITION!==void 0?a.getDependency("accessor",d.POSITION):e.attributes.position;r.push(f)}if(i){let f=d.NORMAL!==void 0?a.getDependency("accessor",d.NORMAL):e.attributes.normal;o.push(f)}if(s){let f=d.COLOR_0!==void 0?a.getDependency("accessor",d.COLOR_0):e.attributes.color;c.push(f)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c)]).then(function(h){let l=h[0],d=h[1],f=h[2];if(n)e.morphAttributes.position=l;if(i)e.morphAttributes.normal=d;if(s)e.morphAttributes.color=f;return e.morphTargetsRelative=!0,e})}function kg(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let a=0,n=t.weights.length;a<n;a++)e.morphTargetInfluences[a]=t.weights[a];if(t.extras&&Array.isArray(t.extras.targetNames)){let a=t.extras.targetNames;if(e.morphTargetInfluences.length===a.length){e.morphTargetDictionary={};for(let n=0,i=a.length;n<i;n++)e.morphTargetDictionary[a[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ng(e){let t,a=e.extensions&&e.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(a)t="draco:"+a.bufferView+":"+a.indices+":"+Sc(a.attributes);else t=e.indices+":"+Sc(e.attributes)+":"+e.mode;if(e.targets!==void 0)for(let n=0,i=e.targets.length;n<i;n++)t+=":"+Sc(e.targets[n]);return t}function Sc(e){let t="",a=Object.keys(e).sort();for(let n=0,i=a.length;n<i;n++)t+=a[n]+":"+e[a[n]]+";";return t}function Ac(e){switch(e){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Pg(e){if(e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0)return"image/webp";if(e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var Dg=new je;class Ld{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ag,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let a=!1,n=-1,i=!1,s=-1;if(typeof navigator<"u"){let r=navigator.userAgent;a=/^((?!chrome|android).)*safari/i.test(r)===!0;let o=r.match(/Version\/(\d+)/);n=a&&o?parseInt(o[1],10):-1,i=r.indexOf("Firefox")>-1,s=i?r.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||a&&n<17||i&&s<98)this.textureLoader=new lr(this.options.manager);else this.textureLoader=new ur(this.options.manager);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Gi(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let a=this,n=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([a.getDependencies("scene"),a.getDependencies("animation"),a.getDependencies("camera")])}).then(function(s){let r={scene:s[0][n.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:n.asset,parser:a,userData:{}};return vn(i,r,n),ga(r,n),Promise.all(a._invokeAll(function(o){return o.afterRoot&&o.afterRoot(r)})).then(function(){for(let o of r.scenes)o.updateMatrixWorld();e(r)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],a=this.json.meshes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n].joints;for(let r=0,o=s.length;r<o;r++)e[s[r]].isBone=!0}for(let n=0,i=e.length;n<i;n++){let s=e[n];if(s.mesh!==void 0){if(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0)a[s.mesh].isSkinnedMesh=!0}if(s.camera!==void 0)this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){if(t===void 0)return;if(e.refs[t]===void 0)e.refs[t]=e.uses[t]=0;e.refs[t]++}_getNodeRef(e,t,a){if(e.refs[t]<=1)return a;let n=a.clone(),i=(s,r)=>{let o=this.associations.get(s);if(o!=null)this.associations.set(r,o);for(let[c,h]of s.children.entries())i(h,r.children[c])};return i(a,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let a=0;a<t.length;a++){let n=e(t[a]);if(n)return n}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let a=[];for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)a.push(i)}return a}getDependency(e,t){let a=e+":"+t,n=this.cache.get(a);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(i){return i.loadNode&&i.loadNode(t)});break;case"mesh":n=this._invokeOne(function(i){return i.loadMesh&&i.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(i){return i.loadBufferView&&i.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(i){return i.loadMaterial&&i.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(i){return i.loadTexture&&i.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(i){return i.loadAnimation&&i.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(i){return i!=this&&i.getDependency&&i.getDependency(e,t)}),!n)throw Error("Unknown type: "+e);break}this.cache.add(a,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){let a=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(i,s){return a.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],a=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);let n=this.options;return new Promise(function(i,s){a.load(Ya.resolveURL(t.uri,n.path),i,void 0,function(){s(Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(a){let n=t.byteLength||0,i=t.byteOffset||0;return a.slice(i,i+n)})}loadAccessor(e){let t=this,a=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){let s=Mc[n.type],r=ci[n.componentType],o=n.normalized===!0,c=new r(n.count*s);return Promise.resolve(new xt(c,s,o))}let i=[];if(n.bufferView!==void 0)i.push(this.getDependency("bufferView",n.bufferView));else i.push(null);if(n.sparse!==void 0)i.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),i.push(this.getDependency("bufferView",n.sparse.values.bufferView));return Promise.all(i).then(function(s){let r=s[0],o=Mc[n.type],c=ci[n.componentType],h=c.BYTES_PER_ELEMENT,l=h*o,d=n.byteOffset||0,f=n.bufferView!==void 0?a.bufferViews[n.bufferView].byteStride:void 0,p=n.normalized===!0,x,m;if(f&&f!==l){let b=Math.floor(d/f),u="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+b+":"+n.count,M=t.cache.get(u);if(!M)x=new c(r,b*f,n.count*f/h),M=new ei(x,f/h),t.cache.add(u,M);m=new ja(M,o,d%f/h,p)}else{if(r===null)x=new c(n.count*o);else x=new c(r,d,n.count*o);m=new xt(x,o,p)}if(n.sparse!==void 0){let b=Mc.SCALAR,u=ci[n.sparse.indices.componentType],M=n.sparse.indices.byteOffset||0,y=n.sparse.values.byteOffset||0,g=new u(s[1],M,n.sparse.count*b),w=new c(s[2],y,n.sparse.count*o);if(r!==null)m=new xt(m.array.slice(),m.itemSize,m.normalized);m.normalized=!1;for(let v=0,A=g.length;v<A;v++){let I=g[v];if(m.setX(I,w[v*o]),o>=2)m.setY(I,w[v*o+1]);if(o>=3)m.setZ(I,w[v*o+2]);if(o>=4)m.setW(I,w[v*o+3]);if(o>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,a=this.options,i=t.textures[e].source,s=t.images[i],r=this.textureLoader;if(s.uri){let o=a.manager.getHandler(s.uri);if(o!==null)r=o}return this.loadTextureImage(e,i,r)}loadTextureImage(e,t,a){let n=this,i=this.json,s=i.textures[e],r=i.images[t],o=(r.uri||r.bufferView)+":"+s.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(t,a).then(function(h){if(h.flipY=!1,h.name=s.name||r.name||"",h.name===""&&typeof r.uri==="string"&&r.uri.startsWith("data:image/")===!1)h.name=r.uri;let d=(i.samplers||{})[s.sampler]||{};return h.magFilter=hd[d.magFilter]||ia,h.minFilter=hd[d.minFilter]||Ca,h.wrapS=ld[d.wrapS]||fa,h.wrapT=ld[d.wrapT]||fa,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ia&&h.minFilter!==ia,n.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(e,t){let a=this,n=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then((l)=>l.clone());let s=n.images[e],r=self.URL||self.webkitURL,o=s.uri||"",c=!1;if(s.bufferView!==void 0)o=a.getDependency("bufferView",s.bufferView).then(function(l){c=!0;let d=new Blob([l],{type:s.mimeType});return o=r.createObjectURL(d),o});else if(s.uri===void 0)throw Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(o).then(function(l){return new Promise(function(d,f){let p=d;if(t.isImageBitmapLoader===!0)p=function(x){let m=new gt(x);m.needsUpdate=!0,d(m)};t.load(Ya.resolveURL(l,i.path),p,void 0,f)})}).then(function(l){if(c===!0)r.revokeObjectURL(o);return ga(l,s),l.userData.mimeType=s.mimeType||Pg(s.uri),l}).catch(function(l){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),l});return this.sourceCache[e]=h,h}assignTexture(e,t,a,n){let i=this;return this.getDependency("texture",a.index).then(function(s){if(!s)return null;if(a.texCoord!==void 0&&a.texCoord>0)s=s.clone(),s.channel=a.texCoord;if(i.extensions[Je.KHR_TEXTURE_TRANSFORM]){let r=a.extensions!==void 0?a.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(r){let o=i.associations.get(s);s=i.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(s,r),i.associations.set(s,o)}}if(n!==void 0)s.colorSpace=n;return e[t]=s,s})}assignFinalMaterial(e){let{geometry:t,material:a}=e,n=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let r="PointsMaterial:"+a.uuid,o=this.cache.get(r);if(!o)o=new Oi,Nt.prototype.copy.call(o,a),o.color.copy(a.color),o.map=a.map,o.sizeAttenuation=!1,this.cache.add(r,o);a=o}else if(e.isLine){let r="LineBasicMaterial:"+a.uuid,o=this.cache.get(r);if(!o)o=new Ui,Nt.prototype.copy.call(o,a),o.color.copy(a.color),o.map=a.map,this.cache.add(r,o);a=o}if(n||i||s){let r="ClonedMaterial:"+a.uuid+":";if(n)r+="derivative-tangents:";if(i)r+="vertex-colors:";if(s)r+="flat-shading:";let o=this.cache.get(r);if(!o){if(o=a.clone(),i)o.vertexColors=!0;if(s)o.flatShading=!0;if(n){if(o.normalScale)o.normalScale.y*=-1;if(o.clearcoatNormalScale)o.clearcoatNormalScale.y*=-1}this.cache.add(r,o),this.associations.set(o,this.associations.get(a))}a=o}e.material=a}getMaterialType(){return ra}loadMaterial(e){let t=this,a=this.json,n=this.extensions,i=a.materials[e],s,r={},o=i.extensions||{},c=[];if(o[Je.KHR_MATERIALS_UNLIT]){let l=n[Je.KHR_MATERIALS_UNLIT];s=l.getMaterialType(),c.push(l.extendParams(r,i,t))}else{let l=i.pbrMetallicRoughness||{};if(r.color=new ke(1,1,1),r.opacity=1,Array.isArray(l.baseColorFactor)){let d=l.baseColorFactor;r.color.setRGB(d[0],d[1],d[2],Ut),r.opacity=d[3]}if(l.baseColorTexture!==void 0)c.push(t.assignTexture(r,"map",l.baseColorTexture,Ct));if(r.metalness=l.metallicFactor!==void 0?l.metallicFactor:1,r.roughness=l.roughnessFactor!==void 0?l.roughnessFactor:1,l.metallicRoughnessTexture!==void 0)c.push(t.assignTexture(r,"metalnessMap",l.metallicRoughnessTexture)),c.push(t.assignTexture(r,"roughnessMap",l.metallicRoughnessTexture));s=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,r)})))}if(i.doubleSided===!0)r.side=dt;let h=i.alphaMode||wc.OPAQUE;if(h===wc.BLEND)r.transparent=!0,r.depthWrite=!1;else if(r.transparent=!1,h===wc.MASK)r.alphaTest=i.alphaCutoff!==void 0?i.alphaCutoff:0.5;if(i.normalTexture!==void 0&&s!==Tt){if(c.push(t.assignTexture(r,"normalMap",i.normalTexture)),r.normalScale=new Ce(1,1),i.normalTexture.scale!==void 0){let l=i.normalTexture.scale;r.normalScale.set(l,l)}}if(i.occlusionTexture!==void 0&&s!==Tt){if(c.push(t.assignTexture(r,"aoMap",i.occlusionTexture)),i.occlusionTexture.strength!==void 0)r.aoMapIntensity=i.occlusionTexture.strength}if(i.emissiveFactor!==void 0&&s!==Tt){let l=i.emissiveFactor;r.emissive=new ke().setRGB(l[0],l[1],l[2],Ut)}if(i.emissiveTexture!==void 0&&s!==Tt)c.push(t.assignTexture(r,"emissiveMap",i.emissiveTexture,Ct));return Promise.all(c).then(function(){let l=new s(r);if(i.name)l.name=i.name;if(ga(l,i),t.associations.set(l,{materials:e}),i.extensions)vn(n,l,i);return l})}createUniqueName(e){let t=et.sanitizeNodeName(e||"");if(t in this.nodeNamesUsed)return t+"_"+ ++this.nodeNamesUsed[t];else return this.nodeNamesUsed[t]=0,t}loadGeometries(e){let t=this,a=this.extensions,n=this.primitiveCache;function i(r){return a[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(r,t).then(function(o){return dd(o,r,t)})}let s=[];for(let r=0,o=e.length;r<o;r++){let c=e[r],h=Ng(c),l=n[h];if(l)s.push(l.promise);else{let d;if(c.extensions&&c.extensions[Je.KHR_DRACO_MESH_COMPRESSION])d=i(c);else d=dd(new ht,c,t);n[h]={primitive:c,promise:d},s.push(d)}}return Promise.all(s)}loadMesh(e){let t=this,a=this.json,n=this.extensions,i=a.meshes[e],s=i.primitives,r=[];for(let o=0,c=s.length;o<c;o++){let h=s[o].material===void 0?Ig(this.cache):this.getDependency("material",s[o].material);r.push(h)}return r.push(t.loadGeometries(s)),Promise.all(r).then(function(o){let c=o.slice(0,o.length-1),h=o[o.length-1],l=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],m=s[f],b,u=c[f];if(m.mode===Qt.TRIANGLES||m.mode===Qt.TRIANGLE_STRIP||m.mode===Qt.TRIANGLE_FAN||m.mode===void 0){if(b=i.isSkinnedMesh===!0?new Qs(x,u):new qe(x,u),b.isSkinnedMesh===!0)b.normalizeSkinWeights();if(m.mode===Qt.TRIANGLE_STRIP)b.geometry=_c(b.geometry,Ci);else if(m.mode===Qt.TRIANGLE_FAN)b.geometry=_c(b.geometry,Qn)}else if(m.mode===Qt.LINES)b=new er(x,u);else if(m.mode===Qt.LINE_STRIP)b=new ai(x,u);else if(m.mode===Qt.LINE_LOOP)b=new tr(x,u);else if(m.mode===Qt.POINTS)b=new ar(x,u);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);if(Object.keys(b.geometry.morphAttributes).length>0)kg(b,i);if(b.name=t.createUniqueName(i.name||"mesh_"+e),ga(b,i),m.extensions)vn(n,b,m);t.assignFinalMaterial(b),l.push(b)}for(let f=0,p=l.length;f<p;f++)t.associations.set(l[f],{meshes:e,primitives:f});if(l.length===1){if(i.extensions)vn(n,l[0],i);return l[0]}let d=new Et;if(i.extensions)vn(n,d,i);t.associations.set(d,{meshes:e});for(let f=0,p=l.length;f<p;f++)d.add(l[f]);return d})}loadCamera(e){let t,a=this.json.cameras[e],n=a[a.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(a.type==="perspective")t=new mt(Vo.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2000000);else if(a.type==="orthographic")t=new ii(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar);if(a.name)t.name=this.createUniqueName(a.name);return ga(t,a),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],a=[];for(let n=0,i=t.joints.length;n<i;n++)a.push(this._loadNodeShallow(t.joints[n]));if(t.inverseBindMatrices!==void 0)a.push(this.getDependency("accessor",t.inverseBindMatrices));else a.push(null);return Promise.all(a).then(function(n){let i=n.pop(),s=n,r=[],o=[];for(let c=0,h=s.length;c<h;c++){let l=s[c];if(l){r.push(l);let d=new je;if(i!==null)d.fromArray(i.array,c*16);o.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Fi(r,o)})}loadAnimation(e){let t=this.json,a=this,n=t.animations[e],i=n.name?n.name:"animation_"+e,s=[],r=[],o=[],c=[],h=[];for(let l=0,d=n.channels.length;l<d;l++){let f=n.channels[l],p=n.samplers[f.sampler],x=f.target,m=x.node,b=n.parameters!==void 0?n.parameters[p.input]:p.input,u=n.parameters!==void 0?n.parameters[p.output]:p.output;if(x.node===void 0)continue;s.push(this.getDependency("node",m)),r.push(this.getDependency("accessor",b)),o.push(this.getDependency("accessor",u)),c.push(p),h.push(x)}return Promise.all([Promise.all(s),Promise.all(r),Promise.all(o),Promise.all(c),Promise.all(h)]).then(function(l){let d=l[0],f=l[1],p=l[2],x=l[3],m=l[4],b=[];for(let M=0,y=d.length;M<y;M++){let g=d[M],w=f[M],v=p[M],A=x[M],I=m[M];if(g===void 0)continue;if(g.updateMatrix)g.updateMatrix();let _=a._createAnimationTracks(g,w,v,A,I);if(_)for(let S=0;S<_.length;S++)b.push(_[S])}let u=new hr(i,void 0,b);return ga(u,n),u})}createNodeMesh(e){let t=this.json,a=this,n=t.nodes[e];if(n.mesh===void 0)return null;return a.getDependency("mesh",n.mesh).then(function(i){let s=a._getNodeRef(a.meshCache,n.mesh,i);if(n.weights!==void 0)s.traverse(function(r){if(!r.isMesh)return;for(let o=0,c=n.weights.length;o<c;o++)r.morphTargetInfluences[o]=n.weights[o]});return s})}loadNode(e){let t=this.json,a=this,n=t.nodes[e],i=a._loadNodeShallow(e),s=[],r=n.children||[];for(let c=0,h=r.length;c<h;c++)s.push(a.getDependency("node",r[c]));let o=n.skin===void 0?Promise.resolve(null):a.getDependency("skin",n.skin);return Promise.all([i,Promise.all(s),o]).then(function(c){let h=c[0],l=c[1],d=c[2];if(d!==null)h.traverse(function(f){if(!f.isSkinnedMesh)return;f.bind(d,Dg)});for(let f=0,p=l.length;f<p;f++)h.add(l[f]);return h})}_loadNodeShallow(e){let t=this.json,a=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],s=i.name?n.createUniqueName(i.name):"",r=[],o=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});if(o)r.push(o);if(i.camera!==void 0)r.push(n.getDependency("camera",i.camera).then(function(c){return n._getNodeRef(n.cameraCache,i.camera,c)}));return n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){r.push(c)}),this.nodeCache[e]=Promise.all(r).then(function(c){let h;if(i.isBone===!0)h=new Di;else if(c.length>1)h=new Et;else if(c.length===1)h=c[0];else h=new it;if(h!==c[0])for(let l=0,d=c.length;l<d;l++)h.add(c[l]);if(i.name)h.userData.name=i.name,h.name=s;if(ga(h,i),i.extensions)vn(a,h,i);if(i.matrix!==void 0){let l=new je;l.fromArray(i.matrix),h.applyMatrix4(l)}else{if(i.translation!==void 0)h.position.fromArray(i.translation);if(i.rotation!==void 0)h.quaternion.fromArray(i.rotation);if(i.scale!==void 0)h.scale.fromArray(i.scale)}if(!n.associations.has(h))n.associations.set(h,{});else if(i.mesh!==void 0&&n.meshCache.refs[i.mesh]>1){let l=n.associations.get(h);n.associations.set(h,{...l})}return n.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,a=this.json.scenes[e],n=this,i=new Et;if(a.name)i.name=n.createUniqueName(a.name);if(ga(i,a),a.extensions)vn(t,i,a);let s=a.nodes||[],r=[];for(let o=0,c=s.length;o<c;o++)r.push(n.getDependency("node",s[o]));return Promise.all(r).then(function(o){for(let h=0,l=o.length;h<l;h++)i.add(o[h]);let c=(h)=>{let l=new Map;for(let[d,f]of n.associations)if(d instanceof Nt||d instanceof gt)l.set(d,f);return h.traverse((d)=>{let f=n.associations.get(d);if(f!=null)l.set(d,f)}),l};return n.associations=c(i),i})}_createAnimationTracks(e,t,a,n,i){let s=[],r=e.name?e.name:e.uuid,o=[];if(Za[i.path]===Za.weights)e.traverse(function(d){if(d.morphTargetInfluences)o.push(d.name?d.name:d.uuid)});else o.push(r);let c;switch(Za[i.path]){case Za.weights:c=Aa;break;case Za.rotation:c=Na;break;case Za.translation:case Za.scale:c=Ta;break;default:switch(a.itemSize){case 1:c=Aa;break;case 2:case 3:default:c=Ta;break}break}let h=n.interpolation!==void 0?Rg[n.interpolation]:Ws,l=this._getArrayFromAccessor(a);for(let d=0,f=o.length;d<f;d++){let p=new c(o[d]+"."+Za[i.path],t.array,l,h);if(n.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(p);s.push(p)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let a=Ac(t.constructor),n=new Float32Array(t.length);for(let i=0,s=t.length;i<s;i++)n[i]=t[i]*a;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(a){return new(this instanceof Na?Fd:Rc)(this.times,this.values,this.getValueSize()/3,a)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Fg(e,t,a){let n=t.attributes,i=new kt;if(n.POSITION!==void 0){let o=a.json.accessors[n.POSITION],{min:c,max:h}=o;if(c!==void 0&&h!==void 0){if(i.set(new P(c[0],c[1],c[2]),new P(h[0],h[1],h[2])),o.normalized){let l=Ac(ci[o.componentType]);i.min.multiplyScalar(l),i.max.multiplyScalar(l)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=t.targets;if(s!==void 0){let o=new P,c=new P;for(let h=0,l=s.length;h<l;h++){let d=s[h];if(d.POSITION!==void 0){let f=a.json.accessors[d.POSITION],{min:p,max:x}=f;if(p!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(x[2]))),f.normalized){let m=Ac(ci[f.componentType]);c.multiplyScalar(m)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}e.boundingBox=i;let r=new Wt;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=r}function dd(e,t,a){let n=t.attributes,i=[];function s(r,o){return a.getDependency("accessor",r).then(function(c){e.setAttribute(o,c)})}for(let r in n){let o=Ec[r]||r.toLowerCase();if(o in e.attributes)continue;i.push(s(n[r],o))}if(t.indices!==void 0&&!e.index){let r=a.getDependency("accessor",t.indices).then(function(o){e.setIndex(o)});i.push(r)}if(Ye.workingColorSpace!==Ut&&"COLOR_0"in n)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ye.workingColorSpace}" not supported.`);return ga(e,t),Fg(e,t,a),Promise.all(i).then(function(){return t.targets!==void 0?Cg(e,t.targets,a):e})}class Ji extends Va{constructor(){super();let e=new Vt;e.deleteAttribute("uv");let t=new ra({side:Lt}),a=new ra,n=new ni(16777215,900,28,2);n.position.set(0.418,16.199,0.3),this.add(n);let i=new qe(e,t);i.position.set(-0.757,13.219,0.717),i.scale.set(31.713,28.305,28.591),this.add(i);let s=new ti(e,a,6),r=new it;r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-0.195,0),r.scale.set(2.328,7.905,4.651),r.updateMatrix(),s.setMatrixAt(0,r.matrix),r.position.set(-5.607,-0.754,-0.758),r.rotation.set(0,0.994,0),r.scale.set(1.97,1.534,3.955),r.updateMatrix(),s.setMatrixAt(1,r.matrix),r.position.set(6.167,0.857,7.803),r.rotation.set(0,0.561,0),r.scale.set(3.927,6.285,3.687),r.updateMatrix(),s.setMatrixAt(2,r.matrix),r.position.set(-2.017,0.018,6.124),r.rotation.set(0,0.333,0),r.scale.set(2.002,4.566,2.064),r.updateMatrix(),s.setMatrixAt(3,r.matrix),r.position.set(2.291,-0.756,-2.621),r.rotation.set(0,-0.286,0),r.scale.set(1.546,1.552,1.496),r.updateMatrix(),s.setMatrixAt(4,r.matrix),r.position.set(-2.193,-0.369,-5.547),r.rotation.set(0,0.516,0),r.scale.set(3.875,3.487,2.986),r.updateMatrix(),s.setMatrixAt(5,r.matrix),this.add(s);let o=new qe(e,hi(50));o.position.set(-16.116,14.37,8.208),o.scale.set(0.1,2.428,2.739),this.add(o);let c=new qe(e,hi(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(0.1,2.425,2.751),this.add(c);let h=new qe(e,hi(17));h.position.set(14.904,12.198,-1.832),h.scale.set(0.15,4.265,6.331),this.add(h);let l=new qe(e,hi(43));l.position.set(-0.462,8.89,14.52),l.scale.set(4.38,5.441,0.088),this.add(l);let d=new qe(e,hi(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,0.1),this.add(d);let f=new qe(e,hi(100));f.position.set(0,20,0),f.scale.set(1,0.1,1),this.add(f)}dispose(){let e=new Set;this.traverse((t)=>{if(t.isMesh)e.add(t.geometry),e.add(t.material)});for(let t of e)t.dispose()}}function hi(e){return new or({color:0,emissive:16777215,emissiveIntensity:e})}var K0=function(){var e="b9H79Tebbbe9ok9Geueu9Geub9Gbb9Gruuuuuuueu9Gvuuuuueu9Gduueu9Gluuuueu9Gvuuuuub9Gouuuuuub9Gluuuub9GiuuueuiE8AdilveoveovrrwrrrDDoDrbqqbelve9Weiiviebeoweuecj:Gdkr:PlCo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9mW4W2be8A9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWVbd8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9c9V919U9KbiE9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949wWV79P9V9UblY9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWVbv8E9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWV9c9V919U9Kbo8A9TW79O9V9Wt9FW9U9J9V9KW69U9KW949wWV79P9V9UbrE9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JWbwa9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JW9c9V919U9KbDL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9p9JtbqK9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9r919HtbkL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVT949WbxY9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVJ9V29VVbmE9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OWbza9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OW9ttV9P9WbHa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbOK9TW79O9V9Wt9F79W9Ht9P9H29t9VVt9sW9T9H9WbAl79IV9RbXDwebcekdKYq:Nf8Adbk;wadhud9:8Jjjjjbc;qw9Rgr8KjjjjbcbhwdnaeTmbabcbyd;i:I:cjbaoaocb9iEgDc:GeV86bbarc;adfcbcjdz:xjjjb8AdnaiTmbarc;adfadalz:wjjjb8Akarc;abfalfcbcbcjdal9RalcFe0Ez:xjjjb8Aarc;abfarc;adfalz:wjjjb8Aar9cb83iUar9cb83i8War9cb83iyar9cb83iaar9cb83iKar9cb83izar9cb83iwar9cb83ibcj;abal9Uc;WFbGcjdalca0Ehqdnaicd6mbavcd9imbaDTmbadcefhkaqci2gxal2hmarc;alfclfhParc;qlfceVhsarc;qofclVhzcbhHincdhOcbhAdnavci6mbar9cb83i;Ooar9cb83i;Goar9cb83i;yoar9cb83i;qoadaHfgoybbhCcbhXincbhwcbhQdninaoalfhLaoybbgKaC7aQVhQawcP0meaLhoaKhCawcefgwaXfai6mbkkcbhCarc;qofhwincwhYcwh8AdnaQaC93gocFeGgEcs0mbclh8AaEci0mbcdcbaEEh8Akdnaocw4cFeGgEcs0mbclhYaEci0mbcdcbaEEhYkaYa8AfhEawydbh3cwhYcwh8Adnaocz4cFeGg5cs0mbclh8Aa5ci0mbcdcba5Eh8AkaEa3fhEdnaocFFFFb0mbclhYaocFFF8F0mbcbcdaocjjjw6EhYkawaEa8AfaYfBdbawclfhwaCcefgCcw9hmbkaLhoaKhCaXczfgXai6mbkcbhocehwazhQinawaoaQydbarc;qofaocdtfydb6EhoaQclfhQawcefgwcw9hmbkaoclthAcihOkcbhEarc;qlfcbcjdz:xjjjb8AarcbBd;ilar9cb83i;aladh8Eaqh8Fakh3inarc;qlfadaEaEcb9h9Ral2falz:wjjjb8Aaia8Faia8F6EhadnaqaiaE9RaEaqfai6EgKcsfc9WGgoaK9nmbarc;qofaKfcbaoaK9Rz:xjjjb8AkadaEal2fhhcbhginagaAVcl4hXarc;alfagcdtfh8JaHh8Kcbh8Lina8LaHfhwdndndndndndndnagPlbedibkaKTmvahawfhoarc;qlfawfRbbhQarc;qofhwaahCinawaoRbbgYaQ9RgQcetaQcKtc8F91786bbawcefhwaoalfhoaYhQaEaCcufgC9hmbxvkkaKTmla8Kc9:Ghoa8LcitcwGh8Aarc;qlfawceVfRbbcwtarc;qlfawc9:GfRbbVhQarc;qofhwaahCinawa3aofRbbcwta8EaofRbbVgYaQ9RgQcetaQcztc8F917cFFiGa8A486bbaoalfhoawcefhwaYhQaEaCcufgC9hmbxlkkasa8Kc98GgQfhoa3aQfhYarc;qlfawc98GgQfRbbhCcwhwinaoRbbawtaCVhCaocefhoawcwfgwca9hmbxdkkaKTmdxekaKTmea8Lcith5ahaQfh8AcbhLina8ARbbhQcwhoaYhwinawRbbaotaQVhQawcefhwaocwfgoca9hmbkarc;qofaLfaQaC7aX93a5486bbaYalfhYa8Aalfh8AaQhCaLcefgLaK9hmbkka8Jydbh8AcbhLarc;qofhoincdhQcbhwinaQaoawfRbbcb9hfhQawcefgwcz9hmbkclhCcbhwinaCaoawfRbbcd0fhCawcefgwcz9hmbkcwhYcbhwinaYaoawfRbbcP0fhYawcefgwcz9hmbkaQaCaQaC6EgwaYawaY6Egwczawcz6Ea8Afh8AaoczfhoaLczfgLaK6mbka8Ja8ABdbka8Kcefh8Ka8Lcefg8Lcl9hmbkagcefggaO9hmbka8Eamfh8Ea8Faxfh8Fa3amfh3aEaxfgEai6mbkcbhocehwaPhQinawaoaQydbarc;alfaocdtfydb6EhoaQclfhQaOawcefgw9hmbkaraHcd4faAcdVaoaocdSE86bbaHclfgHal6mbkkabaefhgabcefhoalcd4g8McbaDEhkadcefh8Narc;abfceVhecbhmdndninaiam9nmearc;qofcbcjdz:xjjjb8Aagao9Rak6mdadamal2gwfhxcbhHa8Nawfhzaocbakz:xjjjbg8Fakfh3aqaiam9Ramaqfai6Egscsfgocl4cifcd4hOaoc9WGg8JThPindndndndndndndndndndnaDTmbaraHcd4fRbbgQciGPlbedlbkasTmdaxaHfhoarc;abfaHfRbbhQarc;qofhwashCinawaoRbbgYaQ9RgQcetaQcKtc8F91786bbawcefhwaoalfhoaYhQaCcufgCmbxikkasTmiaHcitcwGh8Aarc;abfaHceVfRbbcwtarc;abfaHc9:GgofRbbVhQaxaofhoarc;qofhwashCinawao8VbbgYaQ9RgQcetaQcztc8F917cFFiGa8A486bbawcefhwaoalfhoaYhQaCcufgCmbxikkaeaHc98Gg8Afhoaza8AfhYarc;abfa8AfRbbhCcwhwinaoRbbawtaCVhCaocefhoawcwfgwca9hmbkasTmdaQcl4hKaHcitcKGhEaxa8Afh8AcbhLina8ARbbhQcwhoaYhwinawRbbaotaQVhQawcefhwaocwfgoca9hmbkarc;qofaLfaQaC7aK93aE486bbaYalfhYa8Aalfh8AaQhCaLcefgLas9hmbkkaDmbcbhoxlka8JTmbcbhodninarc;qofaofgwcwf8Pibaw8Pib:e9qTmeaoczfgoa8J9pmdxbkkdnavmbcehoxikcbh8AaOhLaOhKinarc;qofa8Afgocwf8Pibhyao8Pibh8PcdhQcbhwinaQaoawfRbbcb9hfhQawcefgwcz9hmbkclhCcbhwinaCaoawfRbbcd0fhCawcefgwcz9hmbkcwhYcbhwinaYaoawfRbbcP0fhYawcefgwcz9hmbkaQaCaQaC6EgoaYaoaY6Egoczaocz6EaKfhKaocucbaya8P:e9cb9sEgwaoaw6EaLfhLa8Aczfg8Aa8J9pmdxbkka8FaHcd4fgoaoRbbcdaHcetcoGtV86bbxikdnaLas6mbaKas6mba8FaHcd4fgoaoRbbciaHcetcoGtV86bbaga39Ras6mra3arc;qofasz:wjjjbasfh3xikaLaK9phoka8FaHcd4fgwawRbbaoaHcetcoGtV86bbkaga39RaO6mla3cbaOz:xjjjbgaaOfhKdndna8JmbaPhoxekdnagaK9RcK9pmbaPhoxekaocdtc:q:G:cjbfcj:G:cjbaDEg3ydxghcetc;:FFFeGhAcuhEcuahtcu7cFeGh8Ecbh8Karc;qofhQinarc;qofa8KfhXczh8AdndndnahPDbeeeeeeedekcucbaXcwf8PibaX8Pib:e9cb9sEh8AxekcbhoaAh8Aina8Aa8EaQaofRbb9nfh8Aaocefgocz9hmbkkcih5cbhYinczhwdndndna3aYcdtfydbgLPDbeeeeeeedekcucbaXcwf8PibaX8Pib:e9cb9sEhwxekaLcetc;:FFFeGhwcuaLtcu7cFeGhCcbhoinawaCaQaofRbb9nfhwaocefgocz9hmbkkdndnawa8A6mbaLaE9hmeawa8A9hmea3a5cdtfydbcwSmekaYh5awh8AkaYcefgYci9hmbkaaa8Kco4fgoaoRbba5a8Kci4coGtV86bbdndndna3a5cdtfydbgEPDdbbbbbbbebkdncwaE9Tg5TmbcuaEtcu7hwdndnaEceSmbcbh8LaQhXinaXhoa5hYcbhCinaoRbbg8AawcFeGgLa8AaL6EaCaEtVhCaocefhoaYcufgYmbkaKaC86bbaXa5fhXaKcefhKa8La5fg8Lcz6mbxdkkcbh8LaQhXinaXhoa5hYcbhCinaoRbbg8AawcFeGgLa8AaL6EaCcetVhCaocefhoaYcufgYmbkaKaC:T9cFe:d9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:9ca188bbaXa5fhXaKcefhKa8La5fg8Lcz6mbkkcbhoinaKaQaofRbbgC86bbaKaCawcFeG9pfhKaocefgocz9hmbxikkdnaEceSmbinaKcb86bbaKcefhKxbkkinaKcb86bbaKcefhKxbkkaKaX8Pbw83bwaKaX8Pbb83bbaKczfhKka8Kczfg8Ka8J9pgomeaQczfhQagaK9RcK9pmbkkaoTmlaKh3aKTmlkaHcefgHal9hmbkarc;abfaxascufal2falz:wjjjb8Aasamfhma3hoa3mbkcbhwxdkdnagao9RakalfgwcKcaaDEgQawaQ0EgC9pmbcbhwxdkdnawaQ9pmbaocbaCaw9Rgwz:xjjjbawfhokaoarc;adfalz:wjjjbalfhodnaDTmbaoara8Mz:wjjjba8Mfhokaoab9Rhwxekcbhwkarc;qwf8Kjjjjbawk5babaeadaialcdcbyd;i:I:cjbz:bjjjbk9reduaecd4gdaefgicaaica0Ecj;abae9Uc;WFbGcjdaeca0Egicl4cifcd4aifae2adfabaifcufai9U2fcefkmbcbabBd;i:I:cjbk;HPeLu8Jjjjjbc;ae9Rgl8Kjjjjbcbhvdnaeaici9UgocHf6mbabcbyd;m:I:cjbgrc;GeV86bbalc;abfcFecjez:xjjjb8Aal9cu83iUal9cu83i8Wal9cu83iyal9cu83iaal9cu83iKal9cu83izal9cu83iwal9cu83ibabaefc9WfhwabcefgDaofhednaiTmbcmcsarcb9kgqEhkcbhxcbhmcbhPcbhscbhzindnaeaw9nmbcbhvxikazcufhvadaPcdtfgHydbhOaHcwfydbhAaHclfydbhCcbhXdndndninalc;abfavcsGcitfgoydlhQdndndnaoydbgoaO9hmbaQaCSmekdnaoaC9hmbaQaA9hmbaXcefhXxekaoaA9hmeaQaO9hmeaXcdfhXkaXc870mdascufhvaHaXcdtgAcxGgoyd:4:G:cjbcdtfydbhQaHaoyd:0:G:cjbcdtfydbhCaHaoyd:W:G:cjbcdtfydbhOcbhodnindnalavcsGcdtfydbaQ9hmbaohXxdkcuhXavcufhvaocefgocz9hmbkkaxaQaxSgvaXce9iaXak9oVgoGfhxdndndncbcsavEaXaoEgvcs9hmbarce9imbaQaQamaQcefamSgvEgmcefSmecmcsavEhvkaDavaAc;WeGV86bbavcs9hmeaQam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaQhmxvkcPhvaDaAcPV86bbaQhmkavTmiavak9omicdhocehXazhAxlkavcufhvaXclfgXc;ab9hmbkkdnaHcecdcbaAaxSEaCaxSEcdtgvyd:W:G:cjbcdtfydbgOTaHavyd:0:G:cjbcdtfydbgCceSGaHavyd:4:G:cjbcdtfydbgQcdSGaxcb9hGaqGgLce9hmbal9cu83iUal9cu83i8Wal9cu83iyal9cu83iaal9cu83iKal9cu83izal9cu83iwal9cu83ibcbhxkcbhXascufgvhodnindnalaocsGcdtfydbaC9hmbaXhAxdkcuhAaocufhoaXcefgXcz9hmbkkcbhodnindnalavcsGcdtfydbaQ9hmbaohXxdkcuhXavcufhvaocefgocz9hmbkkaxaOaxSgKfhHdndnaAcm0mbaAcefhAxekcbcsaCaHSgvEhAaHavfhHkdndnaXcm0mbaXcefhXxekcbcsaQaHSgvEhXaHavfhHkc9:cuaKEhYcbhvaXaAcltVg8AcFeGhodndndninavc;q:G:cjbfRbbaoSmeavcefgvcz9hmbxdkkaLaOax9havcm0VVmbaDavc;WeV86bbxekaDaY86bbaea8A86bbaecefhekdnaKmbaOam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaOhmkdnaAcs9hmbaCam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaChmkdnaXcs9hmbaQam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaQhmkalascdtfaOBdbascefcsGhvdndnaAPzbeeeeeeeeeeeeeebekalavcdtfaCBdbascdfcsGhvkdndnaXPzbeeeeeeeeeeeeeebekalavcdtfaQBdbavcefcsGhvkcihoalc;abfazcitfgXaOBdlaXaCBdbazcefcsGhAcdhXavhsaHhxxekcdhoalascdtfaQBdbcehXascefcsGhsazhAkalc;abfaAcitfgvaCBdlavaQBdbalc;abfazaXfcsGcitfgvaQBdlavaOBdbaDcefhDazaofcsGhzaPcifgPai6mbkkdnaeaw9nmbcbhvxekcbhvinaeavfavc;q:G:cjbfRbb86bbavcefgvcz9hmbkaeab9Ravfhvkalc;aef8KjjjjbavkZeeucbhddninadcefgdc8F0meaeceadt0mbkkadcrfcFeGcr9Uci2cdfabci9U2cHfkmbcbabBd;m:I:cjbk:zderu8Jjjjjbcz9Rhlcbhvdnaeaicvf6mbabcbRb;m:I:cjbc;qeV86bbal9cb83iwabcefhvabaefc98fhodnaiTmbcbhecbhrcbhwindnavao6mbcbskadawcdtfydbgDalcwfaraDae9Rgeaec8F91ge7ae9Rc507grcdtfgqydb9Rgec8E91c9:Gaecdt7arVheinavcbcjeaecje6EaecFbGV86bbavcefhvaecr4gembkaqaDBdbaDheawcefgwai9hmbkkdnavao9nmbcbskavcbBbbavab9RclfhvkavkBeeucbhddninadcefgdc8F0meaeceadt0mbkkabadcwfcFeGcr9U2cvfk:dvli99dui99ludnaeTmbcuadcetcuftcu7:Zhvdndncuaicuftcu7:ZgoJbbbZMgr:lJbbb9p9DTmbar:Ohwxekcjjjj94hwkcbhicbhDinalclfIdbgrJbbbbJbbjZalIdbgq:lar:lMalcwfIdbgk:lMgr:varJbbbb9BEgrNhxaqarNhralcxfIdbhqdndnakJbbbb9GTmbaxhkxekJbbjZar:l:tgkak:maxJbbbb9GEhkJbbjZax:l:tgxax:marJbbbb9GEhrkdndnaqJbbj:;aqJbbj:;9GEgxJbbjZaxJbbjZ9FEavNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohmxekcjjjj94hmkdndnakJbbj:;akJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;akJbbbb9GEMgq:lJbbb9p9DTmbaq:OhPxekcjjjj94hPkdndnarJbbj:;arJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;arJbbbb9GEMgr:lJbbb9p9DTmbar:Ohsxekcjjjj94hskdndnadcl9hmbabaDfgzas86bbazcifam86bbazcdfaw86bbazcefaP86bbxekabaifgzas87ebazcofam87ebazclfaw87ebazcdfaP87ebkaicwfhiaDclfhDalczfhlaecufgembkkk;hlld99eud99eudnaeTmbdndncuaicuftcu7:ZgvJbbbZMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikaic;8FiGhrinabcofcicdalclfIdb:lalIdb:l9EgialcwfIdb:lalaicdtfIdb:l9EEgialcxfIdb:lalaicdtfIdb:l9EEgiarV87ebdndnJbbj:;JbbjZalaicdtfIdbJbbbb9DEgoalaicd7cdtfIdbJ;Zl:1ZNNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabcdfaq87ebdndnalaicefciGcdtfIdbJ;Zl:1ZNaoNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabaq87ebdndnaoalaicufciGcdtfIdbJ;Zl:1ZNNgoJbbj:;aoJbbj:;9GEgwJbbjZawJbbjZ9FEavNJbbbZJbbb:;aoJbbbb9GEMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikabclfai87ebabcwfhbalczfhlaecufgembkkk;uvdDue998Jjjjjbcjd9Rgo8Kjjjjbdndndnadcd4grTmbc:CucbavEhwaohdarhDinadawBdbadclfhdaDcufgDmbkavcd9hmbaeTmbarcdthqcbhkalhxinaohdaxhDarhwinadadydbgmaDydbcL4cFeGc:cufgPamaP9kEBdbaDclfhDadclfhdawcufgwmbkaxaqfhxakcefgkae9hmbxdkkaeTmekarcdthxavce9hhqcbhkindndndnaqmbarTmdc:CuhwalhdarhDinawadydbcL4cFeGc:cufgmawam9kEhwadclfhdaDcufgDmbxdkkdndndndnavPleddbdkarTmlaohdalhDarhwinadcbaDydbcL4cFeGgmc:cufgPaPam0EBdbadclfhdaDclfhDawcufgwmbxikkarTmicbhdarhDindnaladfIdbgsJbbbb9Bmbaoadfas:8cL4cFeGgwc8Aawc8A0Ec:cufBdbkadclfhdaDcufgDmbxdkkarTmdkc:CuhwkcbhdarhminawhDdnavceSmbaoadfydbhDkdndnaladfIdbgscjjj;8iaDai9RcefgPcLt9R::NJbbbZJbbb:;asJbbbb9GEMgs:lJbbb9p9DTmbas:OhDxekcjjjj94hDkabadfaDcFFFiaDcFFFi9iEcFFFrGaPcKtVBdbadclfhdamcufgmmbkkabaxfhbalaxfhlakcefgkae9hmbkkaocjdf8Kjjjjbk:Olveue99iue99iudnaeTmbceaicufthvcuaitcu7:Zhocbhradcl9hhwcbhDindndnalcwfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohixekcjjjj94hikdndnalIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkadai9Rcd9TgkaifhidndnalclfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkadai9Rcd9ThddndnalcxfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohxxekcjjjj94hxkadaifhiaxce91avVhxdndnawmbabaDfgmai86bbamcifax86bbamcdfad86bbamcefak86bbxekabarfgmai87ebamcofax87ebamclfad87ebamcdfak87ebkarcwfhraDclfhDalczfhlaecufgembkkk;mqdQui998Jjjjjbc:qd9Rgv8Kjjjjbavc:Sefcbc;Kbz:xjjjb8AdnadTmbaiTmbdndnabaeSmbaehoxekavcuadcdtgradcFFFFi0Ecbyd;q:I:cjbHjjjjbbgoBd:SeavceBd:mdaoaearz:wjjjb8AkavcbBd:Oeav9cb83i:Geavc:Gefaoadaiavc:Sefz:pjjjbavyd:Gehwadci9UgDcbyd;q:I:cjbHjjjjbbheavc:Sefavyd:mdgqcdtfaeBdbavaqcefgrBd:mdaecbaDz:xjjjbhkavc:SefarcdtfcuaicdtaicFFFFi0Ecbyd;q:I:cjbHjjjjbbgxBdbavaqcdfgmBd:mdalc;ebfhPawheaxhrinaralIdbaPaeydbgscwascw6EcdtfIdbMUdbaeclfhearclfhraicufgimbkavc:SefamcdtfcuaDcdtadcFFFF970Ecbyd;q:I:cjbHjjjjbbgmBdbdnadci6mbaoheamhraDhiinaraxaeydbcdtfIdbaxaeclfydbcdtfIdbMaxaecwfydbcdtfIdbMUdbaecxfhearclfhraicufgimbkkaqcifhzalc;ebfhHavc;qbfhOavheavyd:KehAavyd:OehCcbhscbhrcbhXcehQinaehLaoarcx2fgKydbhPaKclfydbhdabaXcx2fgecwfaKcwfydbgYBdbaeclfadBdbaeaPBdbakarfce86bbaOaYBdwaOadBdlaOaPBdbamarcdtfcbBdbcih8AdnasTmbaLhiinaOa8AcdtfaiydbgeBdba8AaeaY9haeaP9haead9hGGfh8AaiclfhiascufgsmbkkaXcefhXcbhsinaCaAaKascdtfydbcdtgifydbcdtfgYheawaifgdydbgPhidnaPTmbdninaeydbarSmeaeclfheaicufgiTmdxbkkaeaYaPcdtfc98fydbBdbadadydbcufBdbkascefgsci9hmbkdndndna8ATmbcuhrJbbbbhEcbhdavyd:KehYavyd:OehKindnawaOadcdtfydbcdtgsfydbgeTmbaxasfgiIdbh3aialcuadadcs0EcdtfclfIdbaHaecwaecw6EcdtfIdbMg5Udba5a3:th5aecdthiaKaYasfydbcdtfheinamaeydbgscdtfgPa5aPIdbMg3Udba3aEaEa39DgPEhEasaraPEhraeclfheaic98fgimbkkadcefgda8A9hmbkarcu9hmekaQaD9pmeindnakaQfRbbmbaQhrxdkaDaQcefgQ9hmbxdkka8Acza8Acz6EhsaOheaLhOarcu9hmekkazTmbaqcdtavc:Seffcwfheinaeydbcbyd;u:I:cjbH:bjjjbbaec98fheazcufgzmbkkavc:qdf8Kjjjjbk:0leoucuaicdtgvaicFFFFi0Egocbyd;q:I:cjbHjjjjbbhralalyd9GgwcdtfarBdbalawcefBd9GabarBdbaocbyd;q:I:cjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdlcuadcdtadcFFFFi0Ecbyd;q:I:cjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdwabydbcbavz:xjjjb8AabydbhraehladhvinaralydbcdtfgoaoydbcefBdbalclfhlavcufgvmbkcbhvabydlglhoarhwaihDinaoavBdbaoclfhoawydbavfhvawclfhwaDcufgDmbkadci9Uhqdnadcd9nmbabydwhocbhvinaecwfydbhwaeclfydbhDalaeydbcdtfgbabydbgbcefBdbaoabcdtfavBdbalaDcdtfgDaDydbgDcefBdbaoaDcdtfavBdbalawcdtfgwawydbgwcefBdbaoawcdtfavBdbaecxfheaqavcefgv9hmbkkinalalydbarydb9RBdbarclfhralclfhlaicufgimbkkQbabaeadaic;G:G:cjbz:ojjjbkQbabaeadaic;i:H:cjbz:ojjjbk9DeeuabcFeaicdtz:xjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk:3vioud9:du8Jjjjjbc;Wa9Rgl8Kjjjjbcbhvalcxfcbc;Kbz:xjjjb8AalcuadcitgoadcFFFFe0Ecbyd;q:I:cjbHjjjjbbgrBdxalceBd2araeadaicezNjjjbalcuaoadcjjjjoGEcbyd;q:I:cjbHjjjjbbgwBdzadcdthednadTmbabhiinaiavBdbaiclfhiadavcefgv9hmbkkawaefhDalabBdwalawBdl9cbhqindnadTmbaq9cq9:hkarhvaDhiadheinaiav8Pibak1:NcFrG87ebavcwfhvaicdfhiaecufgembkkalclfaq:NceGcdtfydbhxalclfaq9ce98gq:NceGcdtfydbhmalc;Wbfcbcjaz:xjjjb8AaDhvadhidnadTmbinalc;Wbfav8VebcdtfgeaeydbcefBdbavcdfhvaicufgimbkkcbhvcbhiinalc;WbfavfgeydbhoaeaiBdbaoaifhiavclfgvcja9hmbkadhvdndnadTmbinalc;WbfaDamydbgicetf8VebcdtfgeaeydbgecefBdbaxaecdtfaiBdbamclfhmavcufgvmbkaq9cv9smdcbhvinabawydbcdtfavBdbawclfhwadavcefgv9hmbxdkkaq9cv9smekkcwhvcbhiinalcxfavfc98fydbcbyd;u:I:cjbH:bjjjbbaiceGheclhvcehiaeTmbkalc;Waf8Kjjjjbk:Awliuo99iud9:cbhv8Jjjjjbca9Rgocbyd:4:I:cjbBdKaocb8Pd:W:I:cjb83izaocbyd;e:I:cjbBdwaocb8Pd:8:I:cjb83ibaicd4hrdndnadmbJFFuFhwJFFuuhDJFFuuhqJFFuFhkJFFuuhxJFFuFhmxekarcdthPaehsincbhiinaoczfaifgzasaifIdbgwazIdbgDaDaw9EEUdbaoaifgzawazIdbgDaDaw9DEUdbaiclfgicx9hmbkasaPfhsavcefgvad9hmbkaoIdKhDaoIdwhwaoIdChqaoIdlhkaoIdzhxaoIdbhmkdnadTmbJbbbbJbFu9hJbbbbamax:tgmamJbbbb9DEgmakaq:tgkakam9DEgkawaD:tgwawak9DEgw:vawJbbbb9BEhwdnalmbarcdthoindndnaeclfIdbaq:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:S9cC:ghHdndnaeIdbax:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikaHai:S:ehHdndnaecwfIdbaD:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabaHai:T9cy:g:e83ibaeaofheabcwfhbadcufgdmbxdkkarcdthoindndnaeIdbax:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cv9:9c;j:KM;j:KM;j:Kd:dhOdndnaeclfIdbaq:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cq9:9cM;j:KM;j:KM;jl:daO:ehOdndnaecwfIdbaD:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabaOai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cC9:9c:KM;j:KM;j:KMD:d:e83ibaeaofheabcwfhbadcufgdmbkkk9teiucbcbyd;y:I:cjbgeabcifc98GfgbBd;y:I:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;y:I:cjbgeabcrfc94GfgbBd;y:I:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;y:I:cjbge9Rcifc98GaefgbBd;y:I:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk;Sddbcj:Gdk;idbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbbbbbbbbbbbbbbbbebbbdbbbbbbbebbbbbbbbbbbbbbbb4:h9w9N94:P:gW:j9O:ye9Pbbbbbb:l29hZ;69:9kZ;N;76Z;rg97Z;z;o9xZ8J;B85Z;:;u9yZ;b;k9HZ:2;Z9DZ9e:l9mZ59A8KZ:r;T3Z:A:zYZ79OHZ;j4::8::Y:D9V8:bbbb9s:49:Z8R:hBZ9M9M;M8:L;z;o8:;8:PG89q;x:J878R:hQ8::M:B;e87bbbbbbjZbbjZbbjZ:E;V;N8::Y:DsZ9i;H;68:xd;R8:;h0838:;W:NoZbbbb:WV9O8:uf888:9i;H;68:9c9G;L89;n;m9m89;D8Ko8:bbbbf:8tZ9m836ZS:2AZL;zPZZ818EZ9e:lxZ;U98F8:819E;68:FFuuFFuuFFuuFFuFFFuFFFuFbc;i:IdkCebbbebbbebbbdbbb9G:rbb",t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=="object")return{supported:!1};var a,n=WebAssembly.instantiate(i(e),{}).then(function(p){a=p.instance,a.exports.__wasm_call_ctors(),a.exports.meshopt_encodeVertexVersion(1),a.exports.meshopt_encodeIndexVersion(1)});function i(p){var x=new Uint8Array(p.length);for(var m=0;m<p.length;++m){var b=p.charCodeAt(m);x[m]=b>96?b-97:b>64?b-39:b+4}var u=0;for(var m=0;m<p.length;++m)x[u++]=x[m]<60?t[x[m]]:(x[m]-60)*64+x[++m];return x.buffer.slice(0,u)}function s(p){if(!p)throw Error("Assertion failed")}function r(p){return new Uint8Array(p.buffer,p.byteOffset,p.byteLength)}function o(p,x,m,b){var u=a.exports.sbrk,M=u(x.length*4),y=u(m*4),g=new Uint8Array(a.exports.memory.buffer),w=r(x);if(g.set(w,M),b)b(M,M,x.length,m);var v=p(y,M,x.length,m);g=new Uint8Array(a.exports.memory.buffer);var A=new Uint32Array(m);new Uint8Array(A.buffer).set(g.subarray(y,y+m*4)),w.set(g.subarray(M,M+x.length*4)),u(M-u(0));for(var I=0;I<x.length;++I)x[I]=A[x[I]];return[A,v]}function c(p,x,m,b){var u=a.exports.sbrk,M=u(m*4),y=u(m*b),g=new Uint8Array(a.exports.memory.buffer);g.set(r(x),y),p(M,y,m,b),g=new Uint8Array(a.exports.memory.buffer);var w=new Uint32Array(m);return new Uint8Array(w.buffer).set(g.subarray(M,M+m*4)),u(M-u(0)),w}function h(p,x,m,b,u,M,y){var g=a.exports.sbrk,w=g(x),v=g(b*u),A=new Uint8Array(a.exports.memory.buffer);A.set(r(m),v);var I=p(w,x,v,b,u,M,y),_=new Uint8Array(I);return _.set(A.subarray(w,w+I)),g(w-g(0)),_}function l(p){var x=0;for(var m=0;m<p.length;++m){var b=p[m];x=x<b?b:x}return x}function d(p,x){if(s(x==2||x==4),x==4)return new Uint32Array(p.buffer,p.byteOffset,p.byteLength/4);else{var m=new Uint16Array(p.buffer,p.byteOffset,p.byteLength/2);return new Uint32Array(m)}}function f(p,x,m,b,u,M,y){var g=a.exports.sbrk,w=g(m*b),v=g(m*M),A=new Uint8Array(a.exports.memory.buffer);A.set(r(x),v),p(w,m,b,u,v,y);var I=new Uint8Array(m*b);return I.set(A.subarray(w,w+m*b)),g(w-g(0)),I}return{ready:n,supported:!0,reorderMesh:function(p,x,m){s(p instanceof Uint32Array||p instanceof Int32Array),s(!x||p.length%3==0);var b=x?m?a.exports.meshopt_optimizeVertexCacheStrip:a.exports.meshopt_optimizeVertexCache:void 0;return o(a.exports.meshopt_optimizeVertexFetchRemap,p,l(p)+1,b)},reorderPoints:function(p,x){return s(p instanceof Float32Array),s(p.length%x==0),s(x>=3),c(a.exports.meshopt_spatialSortRemap,p,p.length/x,x*4)},encodeVertexBuffer:function(p,x,m){s(m>0&&m<=256),s(m%4==0);var b=a.exports.meshopt_encodeVertexBufferBound(x,m);return h(a.exports.meshopt_encodeVertexBuffer,b,p,x,m)},encodeVertexBufferLevel:function(p,x,m,b,u){s(m>0&&m<=256),s(m%4==0),s(b>=0&&b<=3),s(u===void 0||u==0||u==1);var M=a.exports.meshopt_encodeVertexBufferBound(x,m);return h(a.exports.meshopt_encodeVertexBufferLevel,M,p,x,m,b,u===void 0?-1:u)},encodeIndexBuffer:function(p,x,m){s(m==2||m==4),s(x%3==0);var b=d(p,m),u=a.exports.meshopt_encodeIndexBufferBound(x,l(b)+1);return h(a.exports.meshopt_encodeIndexBuffer,u,b,x,4)},encodeIndexSequence:function(p,x,m){s(m==2||m==4);var b=d(p,m),u=a.exports.meshopt_encodeIndexSequenceBound(x,l(b)+1);return h(a.exports.meshopt_encodeIndexSequence,u,b,x,4)},encodeGltfBuffer:function(p,x,m,b,u){var M={ATTRIBUTES:this.encodeVertexBufferLevel,TRIANGLES:this.encodeIndexBuffer,INDICES:this.encodeIndexSequence};return s(M[b]),M[b](p,x,m,2,u===void 0?0:u)},encodeFilterOct:function(p,x,m,b){return s(m==4||m==8),s(b>=2&&b<=16),f(a.exports.meshopt_encodeFilterOct,p,x,m,b,16)},encodeFilterQuat:function(p,x,m,b){return s(m==8),s(b>=4&&b<=16),f(a.exports.meshopt_encodeFilterQuat,p,x,m,b,16)},encodeFilterExp:function(p,x,m,b,u){s(m>0&&m%4==0),s(b>=1&&b<=24);var M={Separate:0,SharedVector:1,SharedComponent:2,Clamped:3};return s(!u||u in M),f(a.exports.meshopt_encodeFilterExp,p,x,m,b,m,u?M[u]:1)},encodeFilterColor:function(p,x,m,b){return s(m==4||m==8),s(b>=2&&b<=16),f(a.exports.meshopt_encodeFilterColor,p,x,m,b,16)}}}();var Ud=function(){var e="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",a=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=="object")return{supported:!1};var i=WebAssembly.validate(a)?o(t):o(e),s,r=WebAssembly.instantiate(i,{}).then(function(u){s=u.instance,s.exports.__wasm_call_ctors()});function o(u){var M=new Uint8Array(u.length);for(var y=0;y<u.length;++y){var g=u.charCodeAt(y);M[y]=g>96?g-97:g>64?g-39:g+4}var w=0;for(var y=0;y<u.length;++y)M[w++]=M[y]<60?n[M[y]]:(M[y]-60)*64+M[++y];return M.buffer.slice(0,w)}function c(u,M,y,g,w,v,A){var I=u.exports.sbrk,_=g+3&-4,S=I(_*w),R=I(v.length),U=new Uint8Array(u.exports.memory.buffer);U.set(v,R);var F=M(S,g,w,R,v.length);if(F==0&&A)A(S,_,w);if(y.set(U.subarray(S,S+g*w)),I(S-I(0)),F!=0)throw Error("Malformed buffer data: "+F)}var h={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},l={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],f=0;function p(u){var M={object:new Worker(u),pending:0,requests:{}};return M.object.onmessage=function(y){var g=y.data;M.pending-=g.count,M.requests[g.id][g.action](g.value),delete M.requests[g.id]},M}function x(u){var M="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+b.name+";"+c.toString()+b.toString(),y=new Blob([M],{type:"text/javascript"}),g=URL.createObjectURL(y);for(var w=d.length;w<u;++w)d[w]=p(g);for(var w=u;w<d.length;++w)d[w].object.postMessage({});d.length=u,URL.revokeObjectURL(g)}function m(u,M,y,g,w){var v=d[0];for(var A=1;A<d.length;++A)if(d[A].pending<v.pending)v=d[A];return new Promise(function(I,_){var S=new Uint8Array(y),R=++f;v.pending+=u,v.requests[R]={resolve:I,reject:_},v.object.postMessage({id:R,count:u,size:M,source:S,mode:g,filter:w},[S.buffer])})}function b(u){var M=u.data;self.ready.then(function(y){if(!M.id)return self.close();try{var g=new Uint8Array(M.count*M.size);c(y,y.exports[M.mode],g,M.count,M.size,M.source,y.exports[M.filter]),self.postMessage({id:M.id,count:M.count,action:"resolve",value:g},[g.buffer])}catch(w){self.postMessage({id:M.id,count:M.count,action:"reject",value:w})}})}return{ready:r,supported:!0,useWorkers:function(u){x(u)},decodeVertexBuffer:function(u,M,y,g,w){c(s,s.exports.meshopt_decodeVertexBuffer,u,M,y,g,s.exports[h[w]])},decodeIndexBuffer:function(u,M,y,g){c(s,s.exports.meshopt_decodeIndexBuffer,u,M,y,g)},decodeIndexSequence:function(u,M,y,g){c(s,s.exports.meshopt_decodeIndexSequence,u,M,y,g)},decodeGltfBuffer:function(u,M,y,g,w,v){c(s,s.exports[l[w]],u,M,y,g,s.exports[h[v]])},decodeGltfBufferAsync:function(u,M,y,g,w){if(d.length>0)return m(u,M,y,l[g],h[w]);return r.then(function(){var v=new Uint8Array(u*M);return c(s,s.exports[l[g]],v,u,M,y,s.exports[h[w]]),v})}}}();var Q0=function(){var e="b9H79Tebbbe;veC9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999GDuuuuuuuuueu9Gkuuuuuuuu99uub9Gluuuueu9Gluuuub9Giuuueui3EdilvorlwDiqkrxmPszdHObAAbeAlve9Weiiviebeoweuecj:Gdkr:Sdmo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbmQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bPX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbsP9TW79O9V9Wt9FVW9TW79Obza9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbA59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9WbCl79IV9RbXDwebcekdKYq:p:1dElbzOk:Q:tekYue99iuQ99eui99Due99xue9:w998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:xjjjb8AdnabaeSmbabaeadcdtz:wjjjb8AkdnamcdGTmbalcrfci4cbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd;y:L:cjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:xjjjbhQdnadTmbaecufhLcbhKindndnaQabaKcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaXcdtfaABdbaCaXBdbaXhHaXcefhXkaYaHBdbaKcefgKad9hmbkkaQcbyd;C:L:cjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd;y:L:cjbHjjjjbbhKasc:Cefasyd;8egecdtfaKBdbasaKBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd;y:L:cjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egOcdtfaHBdbasaOcefBd;8ea3cbyd;y:L:cjbHjjjjbbhXasc:Cefasyd;8egOcdtfaXBdbasaOcefBd;8eaHaXaialavazasc:Cefz:djjjbalcbyd;y:L:cjbHjjjjbbh5asc:Cefasyd;8egOcdtfa5BdbasaOcefBd;8ea3cbyd;y:L:cjbHjjjjbbhOasc:Cefasyd;8egAcdtfaOBdbasaAcefBd;8ea3cbyd;y:L:cjbHjjjjbbhAasc:Cefasyd;8egCcdtfaABdbasaCcefBd;8eaOcFeaez:xjjjbh8EaAcFeaez:xjjjbh8FdnalTmbindnaKa8AgAcefg8AcdtfydbgCaKaAcdtgefydbgOSmbaCaO9RhYaEaOcitfhaa8Faefhha8EaefhLcbhCindndnaaaCcitfydbgQaA9hmbaLaABdbahaABdbxekdnaKaQcdtggfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheinaeydbaASmdaecwfheaOcufgOmbkka8FagfgeaAaQaeydbcuSEBdbaLaQaAaLydbcuSEBdbkaCcefgCaY9hmbkka8Aal9hmbkaHhOaXhAa8EhQa8FhCcbheindndnaeaOydbgL9hmbdnaeaAydbgL9hmbaQydbhLdnaCydbgYcu9hmbaLcu9hmba5aefcb86bbxikdnaYcuSmbaLcuSmbaeaYSmbaHaYcdtfydbaHaLcdtfydb9hmba5aefcd86bbxika5aefhadnaeaYSmbaeaLSmbaace86bbxikaacv86bbxdkdnaeaXaLcdtgYfydb9hmbdnaCydbgacuSmbaeaaSmbaQydbggcuSmbaeagSmba8FaYfydbghcuSmbahaLSmba8EaYfydbgYcuSmbaYaLSmbaHaacdtfydbgLaHaYcdtfydb9hmbaLaHagcdtfydbgYSmbaYaHahcdtfydb9hmba5aefcd86bbxika5aefcv86bbxdka5aefcv86bbxeka5aefa5aLfRbb86bbkaOclfhOaAclfhAaQclfhQaCclfhCalaecefge9hmbkdnamcaGTmbcbh8Jindndna5a8Jfg8KRbbg8Lc9:fPlbeebekdndndnaHa8Jcdtfydbgea8J9hmbcbhYcbh8MaqTmednazTmbcbh8Ma8JheinaqazaecdtgefydbfRbbce4a8MVceGh8MaXaefydbgea8J9hmbxikkcbh8Ma8JheinaqaefRbbce4a8MVceGh8MaXaecdtfydbgea8J9hmbxdkka5aefRbbhexeka8JheindnaKaecdtg8AfgeclfydbgOaeydbgeSmbaOae9RhgaEaecitfhhaHa8AfhacbhLinahaLcitfydbgQhednindnaKaecdtgCfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheaaydbhAdninaHaeydbcdtfydbaASmeaecwfheaOcufgOTmdxbkkcbhexdkaXaCfydbgeaQ9hmbkcehekaYaeVhYaLcefgLag9hmbkkaXa8Afydbgea8J9hmbka8LclciaYceGEa8MEheka8Kae86bbka8Jcefg8Jal9hmbkkdnaqTmbdndnazTmbazheaHhOalhAindnaqaeydbfRbbceGTmba5aOydbfcv86bbkaeclfheaOclfhOaAcufgAmbxdkkaqheaHhOalhAindnaeRbbceGTmba5aOydbfcv86bbkaecefheaOclfhOaAcufgAmbkkaHhealhAa5hOindna5aeydbfRbbcv9hmbaOcv86bbkaeclfheaOcefhOaAcufgAmbkkamceGTmba5healhOindndnaeRbbcufPlbeebekaecv86bbkaecefheaOcufgOmbkkcbh8Ncualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbh8Kasc:Cefasyd;8egecdtfa8KBdbasaecefBd;8eascbBd:qeas9cb83i1ea8Kaialavazasc1efz:ejjjbhydndnaDmbcbh8PcbhaxekcbhaawhecbhOindnaeIdbJbbbb9ETmbasaacdtfaOBdbaacefhakaeclfheaDaOcefgO9hmbkcuaaal2gecdtaecFFFFi0Ecbyd;y:L:cjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealTmbdnaambcbhaxekarcd4hgdnazTmbaacdthhcbhLa8PhYinaoazaLcdtfydbag2cdtfhQasheaYhOaahAinaOaQaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaOclfhOaAcufgAmbkaYahfhYaLcefgLal9hmbxdkkaacdthhcbhLa8PhYinaoaLag2cdtfhQasheaYhOaahAinaOaQaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaOclfhOaAcufgAmbkaYahfhYaLcefgLal9hmbkkcualc8S2gOalc;D;O;f8U0EgCcbyd;y:L:cjbHjjjjbbheasc:Cefasyd;8egAcdtfaeBdbasaAcefBd;8eaecbaOz:xjjjbhIcbh8RcbhgdnaaTmbcbh8NaCcbyd;y:L:cjbHjjjjbbhgasc:Cefasyd;8egecdtfagBdbasaecefBd;8eagcbaOz:xjjjb8Acuaaal2gecltgOaecFFFFb0Ecbyd;y:L:cjbHjjjjbbh8Rasc:Cefasyd;8egecdtfa8RBdbasaecefBd;8ea8RcbaOz:xjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd;y:L:cjbHjjjjbbh8Nasc:Cefasyd;8egOcdtfa8NBdbasaOcefBd;8ea8Ncbaez:xjjjb8AkdnadTmbcbhQabhOina8KaOclfydbgLcx2fgeIdba8KaOydbgYcx2fgAIdbg8S:tgRa8KaOcwfydbghcx2fgCIdlaAIdlg8U:tg8VNaeIdla8U:tg8WaCIdba8S:tg8XN:tg8Ya8YNa8WaCIdwaAIdwg8Z:tg80NaeIdwa8Z:tg8Wa8VN:tg81a81Na8Wa8XNaRa80N:tg80a80NMMg8V:rhBa8Yh8Xa80h8Wa81hRdna8VJbbbb9EgATmba8YaB:vh8Xa80aB:vh8Wa81aB:vhRkaIaHaYcdtfydbgCc8S2fgeaRaB:rg8VaRNNg83aeIdbMUdbaea8Wa8Va8WNgUNg85aeIdlMUdlaea8Xa8Va8XNg86Ng87aeIdwMUdwaeaRaUNgUaeIdxMUdxaea86aRNg88aeIdzMUdzaea8Wa86Ng89aeIdCMUdCaeaRa8Va8Xa8ZNaRa8SNa8Ua8WNMM:mg8:Ng86NgRaeIdKMUdKaea8Wa86Ng8WaeId3MUd3aea8Xa86Ng8XaeIdaMUdaaea86a8:Ng86aeId8KMUd8Kaea8VaeIdyMUdyaIaHaLcdtfydbgLc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdyaIaHahcdtfydbgYc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdydna8NTmbdnaATmba8YaB:vh8Ya80aB:vh80a81aB:vh81ka8NaCcltfgeaBJbbbZNgRa80Ng8VaeIdlMUdlaeaRa8YNg8WaeIdwMUdwaeaRa81Ng8XaeIdbMUdbaeaRa8S:ma81Na8Ua80N:ta8Za8YN:tNgRaeIdxMUdxa8NaLcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxa8NaYcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxkaOcxfhOaQcifgQad6mbkkdnalTmbJq;x8J88J;n;m;m89J:v:;;w8ZamczGEamc;abGEh80cbhOaHhCazhQaIhea8KhAindnaOaCydb9hmbaOhLdnazTmbaQydbhLka80hRdnaqTmbJbbjZa80aqaLfRbbclGEhRkaecxfgLaLIdbJbbbbMUdbaeczfgLaLIdbJbbbbMUdbaecCfgLaLIdbJbbbbMUdbaeaRaecyfgLIdbg8YNgRaeIdbMUdbaeclfgYaRaYIdbMUdbaecwfgYaRaYIdbMUdbaecKfgYaYIdbaAIdbg8WaRN:tUdbaAcwfIdbh8Vaec3fgYaYIdbaRaAclfIdbg8XN:tUdbaecafgYaYIdbaRa8VN:tUdbaec8KfgYIdbh81aLa8YaRMUdbaYa81aRa8Va8VNa8Wa8WNa8Xa8XNMMNMUdbkaCclfhCaQclfhQaec8SfheaAcxfhAalaOcefgO9hmbkkdnadTmbcbh8AabhLinaba8AcdtfhYcbheindna5aLaefydbgCfRbbgOTmba5aYaec:G:G:cjbfydbcdtfydbgQfRbbcFeGgATmbdnaOclSghmbaOci6mbaAclSmbaAcd0mekdnaOcd0mba8EaCcdtfydbaQ9hmekdnaAcd0mba8FaQcdtfydbaC9hmekdndnahmbaAcl9hmekaOciSmeaAciSmekJbbbZJbbbZJbbacaAcdSEaOcdSEhUdna8KaYaec:K:G:cjbfydbcdtfydbcx2fgOIdwa8KaCcx2fgAIdwg86:tg8Sa8KaQcx2fghIdwa86:tg8Xa8XNahIdbaAIdbg8U:tg80a80NahIdlaAIdlg8Z:tg8Va8VNMMg81Na8Xa8Sa8XNaOIdba8U:tg83a80Na8VaOIdla8Z:tg85NMMg8WN:tg8Ya8YNa83a81Na80a8WN:tgRaRNa85a81Na8Va8WN:tg8Wa8WNMMgBJbbbb9ETmba8YaB:rgB:vh8Ya8WaB:vh8WaRaB:vhRkaUa81:rNgBa8Ya86NaRa8UNa8Za8WNMM:mg81Ng87a81Nh88a80a85Na8Va83N:tg81a81Na8Va8SNa8Xa85N:tg8Va8VNa8Xa83Na80a8SN:tg8Xa8XNMMg83:rh80a8Ya87Nh85a8Wa87Nh89aRa87Nh87a8WaBa8YNg8SNh8:a8SaRNhZaRaBa8WNgnNhca8Ya8SNh8Ya8WanNh8WaRaBaRNNh8Sdna83Jbbbb9ETmba81a80:vh81a8Xa80:vh8Xa8Va80:vh8VkaIaHaCcdtfydbc8S2fgOaOIdba8Sa8VaUa80:rNgRa8VNNMg80MUdbaOa8Wa8XaRa8XNg8SNMg83aOIdlMUdlaOa8Ya81aRa81Ng8WNMg8YaOIdwMUdwaOaca8Va8SNMg8SaOIdxMUdxaOaZa8Wa8VNMgUaOIdzMUdzaOa8:a8Xa8WNMg8WaOIdCMUdCaOa87a8VaRa81a86Na8Va8UNa8Za8XNMMg86:mNgRNMg8VaOIdKMUdKaOa89a8XaRNMg8XaOId3MUd3aOa85a81aRNMg81aOIdaMUdaaOa88a86aRN:tgRaOId8KMUd8KaOaBaOIdyMUdyaIaHaQcdtfydbc8S2fgOa80aOIdbMUdbaOa83aOIdlMUdlaOa8YaOIdwMUdwaOa8SaOIdxMUdxaOaUaOIdzMUdzaOa8WaOIdCMUdCaOa8VaOIdKMUdKaOa8XaOId3MUd3aOa81aOIdaMUdaaOaRaOId8KMUd8KaOaBaOIdyMUdykaeclfgecx9hmbkaLcxfhLa8Acifg8Aad6mbkkdnamcjeGTmbalTmbcbh9cindnaKa9cgecdtgOfydbghaKaecefg9ccdtfydbg8M9pmba8Kaecx2fhDaIaHaOfydbgCc8S2fh8AindnaHaEahcitfgeydbgLcdtfydbg8JaC0mbaeydlh8LcuhAaLheindnaKaecdtgYfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheindnaHaeydbcdtfydbaC9hmbaAcu9hhQaLhAaQmbaeclfydbhAkaecwfheaOcufgOmbkkaXaYfydbgeaL9hmbkaAaLSmbaAcuSmba8KaLcx2fgeIdbaDIdbg81:tgRa8Ka8Lcx2fgOIdlaDIdlg80:tg8XNaeIdla80:tg8VaOIdba81:tg8YN:tg86a8KaAcx2fgAIdba81:tg8Za8VNaAIdla80:tg83aRN:tg8SNa8VaOIdwaDIdwgB:tg8UNaeIdwaB:tg8Wa8XN:tg85a83a8WNaAIdwaB:tg87a8VN:tgUNa8Wa8YNaRa8UN:tg88a87aRNa8Za8WN:tg89NMMa86a86Na85a85Na88a88NMM:rJ:A:z9z:;Na8Sa8SNaUaUNa89a89NMM:rN9Gmbdna8Ua8Wa8WNaRaRNa8Va8VNMMg8SNa8Wa8Ua8WNa8YaRNa8Va8XNMMg86N:tg8Ua8UNa8Ya8SNaRa86N:tg8Ya8YNa8Xa8SNa8Va86N:tg86a86NMMg8XJbbbb9ETmba8Ua8X:rg8X:vh8Ua86a8X:vh86a8Ya8X:vh8Yka8S:rg8Xa8UaBNa8Ya81Na80a86NMM:mgUNg85aUNhUa8Ua85Nh88a86a85Nh89a8Ya85Nh8:a86a8Xa8UNg85NhZa85a8YNhna8Ya8Xa86NgcNhJa8Ua85Nh8Ua86acNh86a8Ya8Xa8YNNh85dna87a8SNa8Wa87a8WNa8ZaRNa8Va83NMMg8YN:tg8Wa8WNa8Za8SNaRa8YN:tgRaRNa83a8SNa8Va8YN:tg8Va8VNMMg8YJbbbb9ETmba8Wa8Y:rg8Y:vh8Wa8Va8Y:vh8VaRa8Y:vhRka8Aa8AIdba85aRa8XaRNNMg8SMUdba8Aa86a8Va8Xa8VNg8ZNMg86a8AIdlMUdla8Aa8Ua8Wa8Xa8WNg8YNMg8Ua8AIdwMUdwa8AaJaRa8ZNMg8Za8AIdxMUdxa8Aana8YaRNMg83a8AIdzMUdza8AaZa8Va8YNMg85a8AIdCMUdCa8Aa8:aRa8Xa8WaBNaRa81Na80a8VNMMg81:mNg8YNMgRa8AIdKMUdKa8Aa89a8Va8YNMg8Va8AId3MUd3a8Aa88a8Wa8YNMg8Wa8AIdaMUdaa8AaUa81a8YN:tg8Ya8AId8KMUd8Ka8Aa8Xa8XMg8Xa8AIdyMUdyaIa8Jc8S2fgea8SaeIdbMUdbaea86aeIdlMUdlaea8UaeIdwMUdwaea8ZaeIdxMUdxaea83aeIdzMUdzaea85aeIdCMUdCaeaRaeIdKMUdKaea8VaeId3MUd3aea8WaeIdaMUdaaea8YaeId8KMUd8Kaea8XaeIdyMUdykahcefgha8M9hmbkka9cal9hmbkkdnadTmbaaTmbcbhYinJbbbbh80a8KabaYcdtfgeclfydbgLcx2fgOIdwa8Kaeydbghcx2fgAIdwg8Z:tg8Va8VNaOIdbaAIdbg83:tg8Wa8WNaOIdlaAIdlg85:tg8Xa8XNMMg8Sa8Kaecwfydbg8Acx2fgeIdwa8Z:tg8YNa8Va8YNa8WaeIdba83:tg81Na8XaeIdla85:tgBNMMgRa8VN:tJbbbbJbbjZa8Sa8Ya8YNa81a81NaBaBNMMg8UNaRaRN:tg86:va86Jbbbb9BEg86Nh88a8Ua8VNaRa8YN:ta86Nh89a8SaBNaRa8XN:ta86Nh8:a8Ua8XNaRaBN:ta86NhZa8Sa81NaRa8WN:ta86Nhna8Ua8WNaRa81N:ta86Nhca8WaBNa8Xa81N:tgRaRNa8Xa8YNa8VaBN:tgRaRNa8Va81Na8Wa8YN:tgRaRNMM:rJbbbZNhRa8Pahaa2g8JcdtfhOa8Pa8Aaa2g8McdtfhAa8PaLaa2gDcdtfhCa8Z:mhJa85:mh9ea83:mhTascjdfheaahQJbbbbhBJbbbbh86Jbbbbh8SJbbbbh8UJbbbbh8ZJbbbbh83Jbbbbh85Jbbbbh87JbbbbhUinaecwfaRa89aCIdbaOIdbg8Y:tg8XNa88aAIdba8Y:tg81NMg8VNUdbaeclfaRaZa8XNa8:a81NMg8WNUdbaeaRaca8XNana81NMg8XNUdbaecxfaRaJa8VNa9ea8WNa8YaTa8XNMMMg8YNUdbaRa8Va8WNNa8ZMh8ZaRa8Va8XNNa8UMh8UaRa8Wa8XNNa8SMh8SaRa8Ya8YNNaUMhUaRa8Va8YNNa87Mh87aRa8Wa8YNNa85Mh85aRa8Xa8YNNa83Mh83aRa8Va8VNNa86Mh86aRa8Wa8WNNaBMhBaRa8Xa8XNNa80Mh80aOclfhOaCclfhCaAclfhAaeczfheaQcufgQmbkagahc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyagaLc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Ac8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdya8Ra8JcltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8RaDcltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8Ra8McltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbkaYcifgYad6mbkkcbhAdndnamcwGgSmbJbbbbh86cbh9hcbh9icbh6xekcbh9ha3cbyd;y:L:cjbHjjjjbbh6asc:Cefasyd;8egecdtfa6BdbasaecefBd;8ecua6alabadaHz:fjjjbgCcltaCcjjjjiGEcbyd;y:L:cjbHjjjjbbh9iasc:Cefasyd;8egecdtfa9iBdbasaecefBd;8ea9iaCa6a8Kalz:gjjjbJFFuuh86aCTmba9iheaChOinaeIdbgRa86a86aR9EEh86aeclfheaOcufgOmbkaCh9hkdnalTmbaKclfheaKydbhCa5hOalhQcbhAincbaeydbgLaC9RaORbbcpeGEaAfhAaOcefhOaeclfheaLhCaQcufgQmbkaAce4hAkcuadaA9Rcifg9kcx2a9kc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ecua9kcdta9kcFFFFi0Ecbyd;y:L:cjbHjjjjbbh9masc:Cefasyd;8egecdtfa9mBdbasaecefBd;8ea3cbyd;y:L:cjbHjjjjbbh9nasc:Cefasyd;8egecdtfa9nBdbasaecefBd;8ealcbyd;y:L:cjbHjjjjbbh9oasc:Cefasyd;8egecdtfa9oBdbasaecefBd;8eaxaxNayJbbjZamclGEg9pa9pN:vh87JbbbbhUdnadak9nmbdna9kci6mbamcjdGh9qaaclth9ra0cwfh9sJbbbbh85JbbbbhUinascNefabadalaHz:cjjjbabh8Acbh3cbh9tinaba9tcdtfh8McbheindnaHa8AaefydbgAcdtghfydbgCaHa8Maec:W:G:cjbfydbcdtfydbgOcdtg8JfydbgQSmba5aOfRbbgYco2a5aAfRbbgLfRb;a:G:cjbg8LaLco2aYfgDRb;a:G:cjbg9cVcFeGTmbdnaQaC9nmbaDRb;W:G:cjbcFeGmekdnaLcufcFeGce0mbaYTmba8EahfydbaO9hmekdnaLTmbaYcufcFeGce0mba8Fa8JfydbaA9hmeka0a3cx2fgCaOaAa9ccFeGgQEBdlaCaAaOaQEBdbaCaQa8LGcb9hBdwa3cefh3kaeclfgecx9hmbkdna9tcifg9tad9pmba8Acxfh8Aa3cifa9k9nmekka3TmdcbhDinaIaHa0aDcx2fghydbgLcdtgCfydbg8Jc8S2fgeIdwa8KahydlgYcx2fgOIdwg8WNaeIdzaOIdbg8XNaeIdaMgRaRMMa8WNaeIdlaOIdlg8YNaeIdCa8WNaeId3MgRaRMMa8YNaeIdba8XNaeIdxa8YNaeIdKMgRaRMMa8XNaeId8KMMM:lhRJbbbbJbbjZaeIdyg8V:va8VJbbbb9BEh8Vdndnahydwg8MmbJFFuuhBxekJbbbbJbbjZaIaHaYcdtfydbc8S2fgeIdyg81:va81Jbbbb9BEaeIdwa8KaLcx2fgOIdwg81NaeIdzaOIdbg80NaeIdaMgBaBMMa81NaeIdlaOIdlgBNaeIdCa81NaeId3Mg81a81MMaBNaeIdba80NaeIdxaBNaeIdKMg81a81MMa80NaeId8KMMM:lNhBka8VaRNh80dnaaTmbagaLc8S2fgAIdwa8WNaAIdza8XNaAIdaMgRaRMMa8WNaAIdla8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaYaa2gQcdtfhOa8RaLaa2g8AcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEh8Sdndna8MmbJbbbbhRxekagaYc8S2fgAIdwa8KaLcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8AcdtfhOa8RaQcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEhRka80a8SMh80aBaRMhBdndndna5aLfRbbc9:fPibeedkdna8Fa8Ea8EaCfydbaYSEaXaCfydbgQcdtfydbgCcu9hmbaXaYcdtfydbhCkagaQc8S2fgAIdwa8KaCcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaCaa2g8AcdtfhOa8RaQaa2g8JcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEh8Sdndna8MmbJbbbbhRxekagaCc8S2fgAIdwa8KaQcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8JcdtfhOa8Ra8AcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEhRka80a8SMh80aBaRMhBxdkaXaCfydbgCaLSmbaHaYcdtfydbh8Aindndna8EaCcdtgQfydbgecuSmbaHaecdtfydba8ASmekdna8FaQfydbgecuSmbaHaecdtfydba8ASmekaYhekagaCc8S2fgAIdwa8Kaecx2fgOIdwg8WNaAIdzaOIdbg8XNaAIdaMgRaRMMa8WNaAIdlaOIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Paeaa2cdtfhOa8RaCaa2cltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbka80aR:lgRa81aRa819DEaRa9qEMh80aXaQfydbgCaL9hmbkkdna5aYfRbbgeciSmbaecl9hmeka8MTmbaXaYcdtfydbgCaYSmbindndna8EaCcdtgQfydbgecuSmbaHaecdtfydba8JSmekdna8FaQfydbgecuSmbaHaecdtfydba8JSmekaLhekagaCc8S2fgAIdwa8Kaecx2fgOIdwg8WNaAIdzaOIdbg8XNaAIdaMgRaRMMa8WNaAIdlaOIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Paeaa2cdtfhOa8RaCaa2cltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaBaR:lgRa81aRa819DEaRa9qEMhBaXaQfydbgCaY9hmbkkahaBa80aBa809DgeEUdwahaLaYaea8Mcb9hGgeEBdlahaYaLaeEBdbaDcefgDa39hmbkascjdfcbcj;qbz:xjjjb8Aa9shea3hOinascjdfaeydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbcefBdbaecxfheaOcufgOmbkcbhecbhOinascjdfaefgAydbhCaAaOBdbaCaOfhOaeclfgecj;qb9hmbkcbhea9shOinascjdfaOydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbgAcefBdba9maAcdtfaeBdbaOcxfhOa3aecefge9hmbkadak9RgAci9Uh9udnalTmbcbhea9nhOinaOaeBdbaOclfhOalaecefge9hmbkkcbh9va9ocbalz:xjjjbh9caAcO9Uh9wa9uce4h9tcbh8Lcbh8Mdnina0a9ma8Mcdtfydbcx2fg8JIdwgRa879Emea8La9u9pmeJFFuuh8Vdna9ta39pmba0a9ma9tcdtfydbcx2fIdwJbb;aZNh8VkdnaRa8V9ETmbaRaU9ETmba8La9w0mdkdna9caHa8JydlgDcdtg9xfg8AydbgAfg9yRbba9caHa8Jydbghcdtg9zfydbgefg9ARbbVmba5ahfRbbh9BdndnaKaecdtfgOclfydbgCaOydbgOSmbaCaO9RhCa8KaAcx2fhLa8Kaecx2fhYaEaOcitfheindna9naeydbcdtfydbgOaASmba9naeclfydbcdtfydbgQaASmbaOaQSmba8KaQcx2fgQIdba8KaOcx2fgOIdbg8W:tgRaYIdlaOIdlg8X:tg80NaQIdla8X:tg8VaYIdba8W:tgBN:tg8YaRaLIdla8X:tg8SNa8VaLIdba8W:tg8UN:tg8XNa8VaYIdwaOIdwg81:tg8ZNaQIdwa81:tg8Wa80N:tg80a8VaLIdwa81:tg83Na8Wa8SN:tg8VNa8WaBNaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmikaecwfheaCcufgCmbkkdndna9Bc99fcFeGce0mba9na9zfaDBdbaXa9zfydbgeahSmeina8AydbhAdndna8EaecdtgOfydbgecuSmbaHaecdtfydbaASmekdna8FaOfydbgecuSmbaHaecdtfydbaASmekaDheka9naOfaeBdbaXaOfydbgeah9hmbxdkkdndna9BcFeGcdSmbaDhexekdna8Fa8Ea8Ea9zfydbaDSEaXa9zfydbghcdtfydbgecu9hmbaXa9xfydbheka9na9zfaDBdbka9nahcdtfaeBdbka9Ace86bba9yce86bba8JIdwgRaUaUaR9DEhUa9vcefh9vcecda9BcFeGceSEa8Lfh8Lxeka9tcefh9tka8Mcefg8Ma39hmbkka9vTmddnalTmbcbhLcbhhindna9nahcdtgefydbgAahSmbaHaAcdtfydbh8AdnahaHaefydb9hg8JmbaIa8Ac8S2fgeaIahc8S2fgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxaeaOIdzaeIdzMUdzaeaOIdCaeIdCMUdCaeaOIdKaeIdKMUdKaeaOId3aeId3MUd3aeaOIdaaeIdaMUdaaeaOId8KaeId8KMUd8KaeaOIdyaeIdyMUdya8NTmba8Na8Acltfgea8NahcltfgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxkaaTmbagaAc8S2fgeagahc8S2g8MfgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxaeaOIdzaeIdzMUdzaeaOIdCaeIdCMUdCaeaOIdKaeIdKMUdKaeaOId3aeId3MUd3aeaOIdaaeIdaMUdaaeaOId8KaeId8KMUd8KaeaOIdyaeIdyMUdya9raA2hYa8RhOaahCinaOaYfgeaOaLfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8JmbJbbbbJbbjZaIa8MfgeIdygR:vaRJbbbb9BEaeIdwa8Ka8Acx2fgOIdwgRNaeIdzaOIdbg8VNaeIdaMg8Wa8WMMaRNaeIdlaOIdlg8WNaeIdCaRNaeId3MgRaRMMa8WNaeIdba8VNaeIdxa8WNaeIdKMgRaRMMa8VNaeId8KMMM:lNgRa85a85aR9DEh85kaLa9rfhLahcefghal9hmbkcbhOa8EheindnaeydbgAcuSmbdnaOa9naAcdtgCfydbgA9hmbcuhAa8EaCfydbgCcuSmba9naCcdtfydbhAkaeaABdbkaeclfhealaOcefgO9hmbkcbhOa8FheindnaeydbgAcuSmbdnaOa9naAcdtgCfydbgA9hmbcuhAa8FaCfydbgCcuSmba9naCcdtfydbhAkaeaABdbkaeclfhealaOcefgO9hmbkka85aUaaEh85cbhOabhecbhAindnaHa9naeydbcdtfydbgLcdtfydbgCaHa9naeclfydbcdtfydbgYcdtfydbgQSmbaCaHa9naecwfydbcdtfydbg8AcdtfydbghSmbaQahSmbabaOcdtfgCaLBdbaCcwfa8ABdbaCclfaYBdbaOcifhOkaecxfheaAcifgAad6mbkdndnaSmbaOhdxekdnaOak0mbaOhdxekdna86a859FmbaOhdxekJFFuuh86cbhdabhecbhAindna9ia6aeydbgCcdtfydbcdtfIdbgRa859ETmbaeclf8Pdbh9CabadcdtfgQaCBdbaQclfa9C83dbaRa86a86aR9EEh86adcifhdkaecxfheaAcifgAaO6mbkkadak0mbxdkkascNefabadalaHz:cjjjbkdndnadak0mbadhYxekdnaSmbadhYxekdna86a879FmbadhYxekcehQina86Jbb;aZNgRa87aRa879DEh8WJbbbbhRdna9hTmba9ihea9hhOinaeIdbg8VaRa8Va8W9FEaRa8VaR9EEhRaeclfheaOcufgOmbkkJFFuuh86cbhYabhecbhOindna9ia6aeydbgAcdtfydbcdtfIdbg8Va8W9ETmbaeclf8Pdbh9CabaYcdtfgCaABdbaCclfa9C83dba8Va86a86a8V9EEh86aYcifhYkaecxfheaOcifgOad6mbkdnaQaYad9hVceGmbadhYxdkaRaUaUaR9DEhUaYak9nmecbhQaYhda86a879FmbkkdnamcjjjjdGTmba9ocbalz:xjjjbh8AdnaYTmbabheaYhOina8AaeydbgAfce86bba8AaHaAcdtfydbfce86bbaeclfheaOcufgOmbkkascNefabaYalaHz:cjjjbdndnalTmbcbhCindna8AaCfRbbTmbdna5aCfRbbPlbeebekdnaHaCcdtgLfydbgeaCSmba8KaCcx2fgOa8Kaecx2fgeydwBdwaOae8Pdb83dbxekaIaCc8S2fgQIdygnanJL:3;rUNgRMh87aQIdwgxaRMh8SaQIdlg9DaRMh8UaQIdbg9EaRMh81aQIdag9FaRa8KaCcx2fg8JIdwg88N:th8ZaQId3g9GaRa8JIdlg89N:th83aQIdKg9Ha8JIdbg8:aRN:th80JbbbbhZaQIdCg9IJbbbbMh85aQIdzg9JJbbbbMhBaQIdxg9KJbbbbMh86dndnaaTmbaChAinJbbbba87agaAc8S2fgOIdygR:vaRJbbbb9BEhRa8RaAaa2cltfheaOIdaa87Na8ZMh8ZaOId3a87Na83Mh83aOIdKa87Na80Mh80aOIdCa87Na85Mh85aOIdza87NaBMhBaOIdxa87Na86Mh86aOIdwa87Na8SMh8SaOIdla87Na8UMh8UaOIdba87Na81Mh81aahOina8ZaecwfIdbg8VaecxfIdbg8YNaRN:th8Za83aeclfIdbg8Wa8YNaRN:th83a85a8Wa8VNaRN:th85a81aeIdbg8Xa8XNaRN:th81a80a8Xa8YNaRN:th80aBa8Xa8VNaRN:thBa86a8Xa8WNaRN:th86a8Sa8Va8VNaRN:th8Sa8Ua8Wa8WNaRN:th8UaeczfheaOcufgOmbkaXaAcdtfydbgAaC9hmbka8NTmba8NaCcltfgeIdxhTaeIdwhcaeIdlhJaeIdbhRxekJbbbbhTJbbbbhcJbbbbhJJbbbbhRkaBa81:vg8Wa80Na8Z:ta85aBa86a81:vg8VN:tg8Za8Ua86a8VN:tg8Y:vg8Xa8Va80Na83:tg8UN:th83acaRa8WN:taJaRa8VN:tg86a8XN:tg85a8SaBa8WN:ta8Za8XN:tgB:vg8S:mh8Za86a8Y:vgc:mhJdnJbbbbaRaRa81:vg9eN:ta86acN:ta85a8SN:tg86:la87J:983:g81NgR9ETmba8Za83NaJa8UNa9ea80NaT:tMMa86:vhZka81:laR9ETmba8Y:laR9ETmbaB:laR9ETmba9e:maZNa8W:ma8ZaZNa83aB:vMgBNa8V:maJaZNa8X:maBNa8Ua8Y:vMMg85Na80:ma81:vMMMh87aKaLfgeclfydbgOaeydbge9RhhaEaecitfhLJbbbbhRdnaOaeSg8MmbJbbbbhRaLheahhAina8Kaeclfydbcx2fgOIdwa88:tg8Va8VNaOIdba8::tg8Va8VNaOIdla89:tg8Va8VNMMg8Va8Kaeydbcx2fgOIdwa88:tg8Wa8WNaOIdba8::tg8Wa8WNaOIdla89:tg8Wa8WNMMg8WaRaRa8W9DEgRaRa8V9DEhRaecwfheaAcufgAmbkaR:rgRaRNhRkaBa88:tg8Va8VNa87a8::tg8Va8VNa85a89:tg8Va8VNMMaR9EmbaQId8KhZdna8Mmbina8KaLclfydbcx2fgeIdba8KaLydbcx2fgOIdbg8W:tgRa89aOIdlg8X:tg80NaeIdla8X:tg8Va8:a8W:tg86N:tg8YaRa85a8X:tg8SNa8Va87a8W:tg8UN:tg8XNa8Va88aOIdwg81:tg8ZNaeIdwa81:tg8Wa80N:tg80a8VaBa81:tg83Na8Wa8SN:tg8VNa8Wa86NaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmdaLcwfhLahcufghmbkkJbbbbJbbjZan:vanJbbbb9BEgRaxaBNa9Ja87Na9FMg8Va8VMMaBNa9Da85Na9IaBNa9GMg8Va8VMMa85Na9Ea87Na9Ka85Na9HMg8Va8VMMa87NaZMMM:lNaRaxa88Na9Ja8:Na9FMg8Va8VMMa88Na9Da89Na9Ia88Na9GMg8Va8VMMa89Na9Ea8:Na9Ka89Na9HMg8Va8VMMa8:NaZMMM:lNJbb;aZNJ:983:g81M9Emba8JaBUdwa8Ja85Udla8Ja87UdbkaCcefgCal9hmbkdnaambcbhaxdkcbhQindna8AaQfRbbTmbaHaQcdtgefydbaQ9hmba5aQfhhaXaefh8Ja8KaQcx2fhAa8PaQaa2cdtfh8McbhEincuhCdnahRbbc99fcFeGce0mbaQhCa8JydbgeaQSmba8PaEcdtgOfhLa8MaOfIdbhRaQhCinaChOcuhCdnaLaeaa2cdtfIdbaR9CmbaOcuSmbaOhCagaec8S2fIdyagaOc8S2fIdy9ETmbaehCkaXaecdtfydbgeaQ9hmbkka8PaEcdtfhLa8RaEcltfhKaQheinaLaeaa2cdtfJbbbbJbbjZagaeaCaCcuSEgOc8S2fIdygR:vaRJbbbb9BEaKaOaa2cltfgOIdwaAIdwNaOIdbaAIdbNaOIdlaAIdlNMMaOIdxMNUdbaXaecdtfydbgeaQ9hmbkaEcefgEaa9hmbkkaQcefgQal9hmbxdkkaambcbhakaiavaoarawaaala8Ka8Pazasayasc1efa5a8Aaqz:hjjjbkdnamcjjjjlGTmbazmbaYTmbabhecbhLina5aeydbgAfRbbc3thQaecwfgXydbhHcjjjj94hCdna8EaAcdtgEfydbaeclfgKydbgOSmbcjjjj94cba8FaOcdtfydbaASEhCkaeaQaCVaAVBdba5aOfRbbc3thacjjjj94hCcjjjj94hQdna8EaOcdtfydbaHSmbcjjjj94cba8FaHcdtfydbaOSEhQkaKaaaQVaOVBdba5aHfRbbc3thOdna8EaHcdtfydbaASmbcjjjj94cba8FaEfydbaHSEhCkaXaOaCVaHVBdbaecxfheaLcifgLaY6mbkkdnazTmbaYTmbaYheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPa9paU:rNUdbkdnasyd;8egHTmbaHcdtasc:Ceffc98fheinaeydbcbyd;C:L:cjbH:bjjjbbaec98fheaHcufgHmbkkascj;sbf8KjjjjbaYk;Yieouabydlhvabydbclfcbaicdtz:xjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd;y:L:cjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:xjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd;C:L:cjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkabclfhbawclfhwaiaDcefgD9hmbkkk;:odvuv998Jjjjjbca9Rgocbyd1:G:cjbBdKaocb8Pdj:G:cjb83izaocbydN:G:cjbBdwaocb8Pd:m:G:cjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:WlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvyd:G:G:cjbcdtfydbcdtfydbhodnalawavfydbcdtfydbgqabaqcdtfgkydbgvSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnaoabaocdtfgkydbgvSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnaxabavfgDydbgvSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhkabhvcbhoindndnaoalydbgq9hmbdnaoavydbgq9hmbavakBdbakcefhkxdkavabaqcdtfydbBdbxekavabaqcdtfydbBdbkalclfhlavclfhvaeaocefgo9hmbkakk;jiilud99euabcbaecltz:xjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakaqakIdlMUdlakaDakIdwMUdwakakIdxJbbjZMUdxaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhkaehrinakcxfgoIdbhDaocbBdbakakIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbakclfgoaDaoIdbNUdbakcwfgoaDaoIdbNUdbakczfhkarcufgrmbkkdnalTmbinavadydbcltfgkaicwfIdbakIdw:tgDaDNaiIdbakIdb:tgDaDNaiclfIdbakIdl:tgDaDNMMgDakIdxgqaqaD9DEUdxadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhkinabakIdbUdbakczfhkabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbcvSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbcvSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbcvSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbcvSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:vgoque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:xjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd;y:L:cjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufgOavaO9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkdnas:ZgCaL:taY:Ygwaz:Y:tg8ANak:ZgEaO:Zg3:tNaEaL:tawaP:Y:tg5Na3aC:tNMg8EJbbbb9BmbaCaE:ta5a8Aa3aL:tNNNa8E:vawMhwkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdnawJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhOcdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkaqcuavcdtavcFFFFi0Ecbyd;y:L:cjbHjjjjbbgYBdCaqciBd2aqamcbyd;y:L:cjbHjjjjbbgzBdKaqclBd2dnalTmbaPcuf:YhwdnaoTmbcbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxdkkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaqcuaYavazaialz:mjjjbgXc8S2gvaXc;D;O;f8U0Ecbyd;y:L:cjbHjjjjbbgiBd3aqcvBd2aicbavz:xjjjbhOdnadTmbcbhraehiinaxaiclfydbgocx2fgvIdbaxaiydbgPcx2fgHIdbg3:tgCaxaicwfydbgYcx2fgAIdlaHIdlg8A:tgwNavIdla8A:tgEaAIdba3:tg8EN:tgLaLNaEaAIdwaHIdwg5:tg8FNavIdwa5:tgEawN:tgwawNaEa8ENaCa8FN:tgCaCNMMg8E:rhEJbbnnJbbjZazaPcdtfydbgvazaocdtfydbgASavazaYcdtfydbgoSGgHEh8Fdna8EJbbbb9ETmbaLaE:vhLaCaE:vhCawaE:vhwkaOavc8S2fgvavIdbawa8FaE:rNgEawNNg8FMUdbavaCaEaCNgaNghavIdlMUdlavaLaEaLNg8ENggavIdwMUdwavawaaNgaavIdxMUdxava8EawNg8JavIdzMUdzavaCa8ENg8EavIdCMUdCavawaEaLa5Nawa3Na8AaCNMM:mg8ANg3NgwavIdKMUdKavaCa3NgCavId3MUd3avaLa3NgLavIdaMUdaava3a8ANg3avId8KMUd8KavaEavIdyMUdydnaHmbaOaAc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdyaOaoc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdykaicxfhiarcifgrad6mbkkcbhAaqcuaXcdtgvaXcFFFFi0Egicbyd;y:L:cjbHjjjjbbgHBdaaqcoBd2aqaicbyd;y:L:cjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:xjjjbhPdnalTmbazhHinJbbbbJbbjZaOaHydbgrc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaParcdtgvfgrydbcuSmbaiavfIdbaw9ETmekaraABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkdndnaXmbJbbbbhwxekJbbbbhwinaiIdbgCawawaC9DEhwaiclfhiaXcufgXmbkaw:rhwkakcd4akfhOcehiinaigvcethiavaO6mbkcbhOaqcuavcdtgiavcFFFFi0Ecbyd;y:L:cjbHjjjjbbgHBdyaHcFeaiz:xjjjbhXdnadTmbavcufhrcbhkcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaPavcdtfydbhAdndnaPaOcdtfydbgvaPaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabakcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavakBdbakcefhkkaxcifgxad6mbkakci2hOkcwhvaDTmekaDawUdbkavcdthvaqcxfc98fhiinaiavfydbcbyd;C:L:cjbH:bjjjbbavc98fgvmbkaqc;Wbf8KjjjjbaOk:0iewuabcFeaecdtz:xjjjbhbdnalmbcbskaecufhvdndnaiTmbcbhocbhrindndndnabaiarcdtgwfydbgDcm4aD7c:v;t;h;Ev2gecs4ae7avGgqcdtfgkydbgxcuSmbceheinaiaxcdtgxfydbaDSmdaqaefhxaecefheabaxavGgqcdtfgkydbgxcu9hmbkkakarBdbaoheaocefhoxekadaxfydbhekadawfaeBdbarcefgral9hmbxdkkcbhocbhDindnabaDcm4aD7c:v;t;h;Ev2gecs4ae7avGgqcdtfgkydbgxcuSmbaxaDSmbceheinabaqaefavGgqcdtfgkydbgxcuSmeaecefheaxaD9hmbkkdndnaxcu9hmbakaDBdbaoheaocefhoxekadaxcdtfydbhekadaDcdtfaeBdbaDcefgDal9hmbkkaok:3ldrue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:xjjjb8AdnabaeSmbabaeadcdtz:wjjjb8AkarcualcdtalcFFFFi0EgDcbyd;y:L:cjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbhkarcxfaryd2gxcdtfakBdbaraxcefgmBd2akaialavcbcbz:ejjjb8AarcxfamcdtfaDcbyd;y:L:cjbHjjjjbbgiBdbaraxcdfgvBd2arcxfavcdtfcuaialaeadaqz:fjjjbgecltaecjjjjiGEcbyd;y:L:cjbHjjjjbbgqBdbaqaeaiakalz:gjjjbaxcifhkdnadTmbaoaoNhocbhwabhlcbheindnaqaialydbgvcdtfydbcdtfIdbao9ETmbalclf8PdbhPabawcdtfgDavBdbaDclfaP83dbawcifhwkalcxfhlaecifgead6mbkkdnakTmbaxcdtarcxffcwfhlinalydbcbyd;C:L:cjbH:bjjjbbalc98fhlakcufgkmbkkarc;Wbf8Kjjjjbawk;lOoDud99oue99vuv998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:xjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd;y:L:cjbHjjjjbbgxBdzawcdBd2adcd4adfhecehiinaigmcethiamae6mbkcbhPawcuamcdtgsamcFFFFi0Ecbyd;y:L:cjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohixekcjjjj94hikamcufhAc:bwhCcbhXadhQcbhLinaiaCcufgeaiae9iEaPcefaiaP9kEhDdndnadTmbaDcuf:YhOaqhiaxheadhKindndnaiIdbaONJbbbZMgY:lJbbb9p9DTmbaY:Oh8Axekcjjjj94h8Aka8AcCth8AdndnaiclfIdbaONJbbbZMgY:lJbbb9p9DTmbaY:OhExekcjjjj94hEkaEcqta8AVh8AdndnaicwfIdbaONJbbbZMgY:lJbbb9p9DTmbaY:OhExekcjjjj94hEkaea8AaEVBdbaicxfhiaeclfheaKcufgKmbkazcFeasz:xjjjbh3cbh5cbh8Eindna3axa8Ecdtfydbg8Acm4a8A7c:v;t;h;Ev2gics4ai7aAGgKcdtfgEydbgecuSmbaea8ASmbcehiina3aKaifaAGgKcdtfgEydbgecuSmeaicefhiaea8A9hmbkkaEa8ABdba5aecuSfh5a8Ecefg8Ead9hmbxdkkazcFeasz:xjjjb8Acbh5kdnaQ:ZgYaH:taD:YgOaC:Y:tg8FNaX:Zgaa5:Zgh:tNaaaH:taOaP:Y:tggNahaY:tNMg8JJbbbb9BmbaYaa:taga8FahaH:tNNNa8J:vaOMhOkaPaDa5ar0geEhPaXa5aeEhXdna5arSmbaDaCaeEgCaP9Rcd9imbdndnaLcl0mbdnaOJbbbZMgO:lJbbb9p9DTmbaO:Ohixdkcjjjj94hixekaPaCfcd9Thika5aQaeEhQaLcefgLcs9hmekkdndnaXmbcihicbhDxekawakcbyd;y:L:cjbHjjjjbbg8ABdKawclBd2aPcuf:YhYdnadTmbaqhiaxheadhKindndnaiIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:OhExekcjjjj94hEkaEcCthEdndnaiclfIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:Oh3xekcjjjj94h3ka3cqtaEVhEdndnaicwfIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:Oh3xekcjjjj94h3kaeaEa3VBdbaicxfhiaeclfheaKcufgKmbkkawcuazama8Aaxadz:mjjjbgDc32giaDc;j:KM;jb0Ecbyd;y:L:cjbHjjjjbbgeBd3awcvBd2aecbaiz:xjjjbh3avcd4hxdnadTmbdnalTmbaxcdth8Ea8AhEaqhealhKadhAina3aEydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaKIdbaiIdxMUdxaiaKclfIdbaiIdzMUdzaiaKcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaEclfhEaecxfheaKa8EfhKaAcufgAmbxdkka8AhKaqheadhEina3aKydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKaKclfhKaecxfheaEcufgEmbkkdnaDTmba3hiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgKaOaKIdbNUdbaicwfgKaOaKIdbNUdbaicxfgKaOaKIdbNUdbaiczfgKaOaKIdbNUdbaicCfgKaOaKIdbNUdbaic3fhiaecufgembkkcbhEawcuaDcdtgCaDcFFFFi0Egicbyd;y:L:cjbHjjjjbbgeBdaawcoBd2awaicbyd;y:L:cjbHjjjjbbg8EBd8KaecFeaCz:xjjjbh5dnadTmbaoJbbjZJbbjZaY:vaPceSENgOaONhYaxcdthxalheinaYaecN:H:cjbalEgKIdwa3a8AydbgAc32fgiIdC:tgOaONaKIdbaiIdx:tgOaONaKIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna5aAcdtgifgKydbcuSmba8EaifIdbaO9ETmekaKaEBdba8EaifaOUdbka8Aclfh8AaqcxfhqaeaxfheadaEcefgE9hmbkkaba5aCz:wjjjb8Acrhikaicdthiawcxfc98fheinaeaifydbcbyd;C:L:cjbH:bjjjbbaic98fgimbkkawc;Wbf8KjjjjbaDk:Pdidui99ducbhi8Jjjjjbca9Rglcbyd1:G:cjbBdKalcb8Pdj:G:cjb83izalcbydN:G:cjbBdwalcb8Pd:m:G:cjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk:H8Modui99lud99Aus998Jjjjjbcji9RgD8KjjjjbcbhqaDcxfcbc;Kbz:xjjjb8AaDcbBdwaD9cb83ibaDcbyd;i:L:cjbBd1eaDcb8Pd;a:L:cjb83ijeaDcbyd;u:L:cjbBd94aDcb8Pd;m:L:cjb83i9WdndnavmbJbbjFhkJbbjFhxJbbjFhmxekaocd4cdthPalhsincbhzinaDcjefazfgHasazfIdbgkaHIdbgxaxak9EEUdbaDc;WbfazfgHakaHIdbgxaxak9DEUdbazclfgzcx9hmbkasaPfhsaqcefgqav9hmbkaDId94aDId1e:thmaDIdtaDId:ee:thxaDId9WaDIdje:thkkJbbbbhOdnar:YgAJq;x8J88MaA:vJbbbbakakJbbbb9DEgkaxaxak9DEgkamamak9DENgxJbbbb9Bmbarc9:f:Yax:vhOkaDcCfhCaDcxfcxfhXcbhzinaDazfaDcjefazfIdbgkaxaDc;WbfazfIdbak:t:tJbbb:;NMUdbazclfgzcx9hmbkcbhQaDarar2gLar2gzcbyd;y:L:cjbHjjjjbbgHBdxaDceBd2aHcbazz:xjjjbgKcbcbadaialaoaraOaDawz:rjjjbcdhYaDcuaLcdtaLcFFFFi0Eg8Acbyd;y:L:cjbHjjjjbbgEBdzaDcdBd2aDcjefcbarz:xjjjb8Acbh3dnaLTmbdnarcb9kmbaKhzaEhHaLhsincbh3aHcbcuazaDcjefarz:AjjjbEBdbazarfhzaHclfhHascufgsmbxdkkaKhPcbh3cbhvindndnaKavar2faDcjefarz:AjjjbTmbcbhHaPhzarhsinazaHazRbbgqfgHcbaqE86bbazcefhzascufgsmbkaEavcdtfa3BdbaHa3fh3xekaEavcdtfcuBdbkaParfhPavcefgvaL9hmbkkdnabTmbaDcua3cotgza3cFFF8F0Ecbyd;y:L:cjbHjjjjbbgQBdCcihYaDciBd2aQcbazz:xjjjb8AaXhCkdnawceGmbaCa8Acbyd;y:L:cjbHjjjjbbg5BdbaDaYcefgzBd2aDcxfazcdtfaLcbyd;y:L:cjbHjjjjbbgzBdbaDaYcdfgYBd2azcbaLz:xjjjbh8EarcufhXdnarci9imbarc9:fhCararcef2aKfcefh8Aceh8Fina8Far2hPa8AhvcehqindnaEaqaPfcdtfydbcuSmbavhzaChHinazazRbbgscuasE86bbazcefhzaHcufgHmbkkavarfhvaqcefgqaX9hmbka8AaLfh8Aa8Fcefg8FaX9hmbkkarce9imbcbh8Acbhqcbhvina8EaqfhscbhzindnasazfgHRbbmbaHce86bba5a8AcdtfaqazfBdba8Acefh8Akarazcefgz9hmbkaqarfhqavcefgvar9hmbka8ATmbaKcefhaaKc9:fhharc9:fhgarci9ih8Jina8Ea5a8Acufg8Acdtfydbgvfcb86bbavar2hPdna8JmbaEavcdtfydbcuSmbaKaPfhHaghqindnaHcefgzRbbgscFe9hmbaHRbbmbcbhskazas86bbazhHaqcufgqmbkaharavcef2fhzaXhsindnazRbbgHcFe9hmbazcefRbbmbcbhHkazaH86bbazcufhzascufgsce9kmbkkaaaPfh8Kavavar9Ug8Lar29Rh8FcbhCindnaCceScuaCEa8Ffgzce9imbazaX9ombcuaCciSaCcdSEa8LfgHce9imbaHaX9ombaEaHar2azfg8McdtfydbcuSmba8Jmbaaa8Mar2fhzcbhqa8KhsaghvinazazRbbgHcbaHaHcFeSEasRbbEgP86bbascefhsazcefhzaPaH7aqVhqavcufgvmbkaqcFeGTmba8Ea8MfgzRbbmbazce86bba5a8Acdtfa8MBdba8Acefh8AkaCcefgCcl9hmbka8AmbkkdnaQTmbaKaEaQadaialaoaraOaDawz:rjjjba3TmbJbbjZaO:vhkawcjjjjlGhPdnawcdGTmbJbbnnaOaON:vh8NakJbbbZNhyaQhzinazczfgsIdbg8PazcCfIdbgx:vhmazcxfgqIdbgIax:vhAazcwfgvIdbg8Rax:vh8SakazydbgHcFrG:ZNhRakaHcq4cFrG:ZNh8UakaHcC4cFrG:ZNh8VdnaxJ:p;c;188Ng8WazcKfIdbMg8X:laxJ:983:g81Ngx9ETmba8Wazc3fIdbMazc8KfIdbg8Ya8Ya8X:vg8YN:tg8Z:lax9ETmba8WazcafIdbMazcyfIdbg8Wa8Wa8X:vg80N:tazc8SfIdba8Wa8YN:tg8Wa8Wa8Z:vg8WN:tg81:lax9ETmba8PJ:p;c;188NazcUfIdb:ta80a8RJ:p;c;188Nazc8WfIdb:tg8PN:ta8WaIJ:p;c;188Nazc80fIdb:ta8Ya8PN:tgIN:ta81:vgxam:tg8Ra8RNa8Pa8X:va8YaIa8Z:va8WaxN:tg8XN:ta80axN:tg8Wa8S:tg8Ya8YNa8XaA:tg8Ya8YNMMa8N9DTmbaxaRaxaR9EEgxakaRMgmaxam9DEhma8Xa8Ua8Xa8U9EEgxaka8UMgAaxaA9DEhAa8Wa8Va8Wa8V9EEgxaka8VMg8Saxa8S9DEh8SkdnaPTmbayaRMhmaya8UMhAaya8VMh8SkasamUdbaqaAUdbava8SUdbazc;abfhza3cufg3mbxdkkdnaPTmbakJbbbZNhxaQhzinazczfaxakazydbgHcFrG:ZNMUdbazcxfaxakaHcq4cFrG:ZNMUdbazcwfaxakaHcC4cFrG:ZNMUdbazc;abfhza3cufg3mbxdkkaQcCfhzinazc98fgHaHIdbazIdbgk:vUdbazc94fgHaHIdbak:vUdbazctfgHaHIdbak:vUdbazc;abfhza3cufg3mbkkcbhsdndnarcd9imbarcufh3aEarcdtfhadnabmbaKcefg8Mararcefgz2fh8JaKazfhba8MaLfh8Ecbhscbh8Kina8Kar2h8La8Mheabh8Aa8Eh8Fa8Jh5cbhXindnaEaXa8LfgqcdtgzfgHclfydbaHydbGaaazfgzydbGazclfydbGcuSmbclcbaKaqar2fgzarfRbbEazRbbcb9hVczcbazaLfgzRbbEVc;abcbazarfRbbEVhPaehza8AhHa8Fhqa5hva3hQindnaPclcbaHRbbEazRbbcb9hVczcbaqRbbEVc;abcbavRbbEVgPcetVgCTmbaCcFeSmbasaCRb;W;p:cjbfhskazcefhzaHcefhHaqcefhqavcefhvaQcufgQmbkkaearfhea8Aarfh8Aa8Farfh8Fa5arfh5aXcefgXa39hmbka8MaLfh8MabaLfhba8EaLfh8Ea8JaLfh8Ja8Kcefg8Ka39hmbxdkkJbbjZaO:vgkakJk;x8J88NNh8RawcdGh8EaDIdwhkaDIdlhxaDIdbhmcbhscbhPinaPar2h8KcbhvindnaEava8KfgqcdtgzfgHclfydbaHydbGaaazfgzydbGazclfydbGcuSmbcbh8AclcbaKaqar2fgYarfRbbEaYRbbcb9hVczcbaYaLfg8JRbbEVc;abcba8JarfRbbEVh8Lindna8LclcbaYa8Ag8Mcefg8AfgzarfRbbEazRbbcb9hVczcba8Ja8AfgzRbbEVc;abcbazarfRbbEVg8LcetVgCTmbaCcFeSmbcbhqdndndnaCRb;W;n:cjbcufPdebdka8ETmeaCcC2gz8Ve;W:L:cjbcltaz8Ve;Y:L:cjbcsGVh8FaKa8Mfh5cxhzaDcjefhHinaHaQaEa8Faz4gqce4ceGavfaqcd4ceGaPfar2fgXcdtfydbcotfa5aqceGfaXar2fRbbcotfcnfBdbaHclfhHazc98fgzc989hmbkaDydjegzIdyaDyd:megHIdyMaDyd:eegqIdyaDyd1egXIdyMMg8XaqIdwaXIdwMJbbbZNgANazIdUaHIdUMaqIdUaXIdUMMg8WMg8Sa8SMazIdaaHIdaMaqIdaaXIdaMMg8YaqIdzaXIdzMJbbbZNg8SNMa8SNazId8SaHId8SMaqId8SaXId8SMMgRa8SNazId80aHId80MaqId80aXId80MMg8UMg8Sa8SMazId3aHId3MaqId3aXId3MMg8VaqIdxaXIdxMJbbbZNg8SNMa8SNazId8KaHId8KMaqId8KaXId8KMMg8Za8SNazId8WaHId8WMaqId8WaXId8WMMg80Mg8Sa8SMazIdKaHIdKMaqIdKaXIdKMMgyaANMaANazId88aHId88MaqId88aXId88MMg8PMMM:lgIa8RazIdCaHIdCMaqIdCaXIdCMMN9Ea8XazIdwaHIdwMJbbbZNgANa8WMg8Sa8SMa8YazIdzaHIdzMJbbbZNg8SNMa8SNaRa8SNa8UMg8Sa8SMa8VazIdxaHIdxMJbbbZNg8SNMa8SNa8Za8SNa80Mg8Sa8SMayaANMaANa8PMMM:laIJ;d;1UZN9DGhqxekaKa8Mfh8FcbhzcrhHindnaCaz4ceGTmba8FazceGfazce4ceGavfazcd4aPfar2fgqar2fRbbgXcFeSmbaQaEaqcdtfydbcotfaXcotfc9efRbbaH4ceGTmbcbhqxdkaHcufhHcehqazcefgzcw9hmbkkaCcC2aqcq2fgH8Ve;W:L:cjbgzTmbaHc;Y:L:cjbfhqaKa8MfhCabasc8K2fhHindnasae9pmbaHaQaEazcD4ceGavfazcq4ceGaPfar2fgXcdtfydbcotfaCazcw4ceGfaXar2fRbbcotfgXc9ifIdbamMUdbaHclfaXc9mfIdbaxMUdbaHcwfaXc9qfIdbakMUdbaHcxfamaQaEazcv4ceGavfazco4ceGaPfar2fgXcdtfydbcotfaCazcl4ceGfaXar2fRbbcotfgXc9ifIdbMUdbaHczfaxaXc9mfIdbMUdbaHcCfakaXc9qfIdbMUdbaHcKfamaQaEazce4ceGavfazcd4ceGaPfar2fgXcdtfydbcotfaCazceGfaXar2fRbbcotfgzc9ifIdbMUdbaHc3faxazc9mfIdbMUdbaHcafakazc9qfIdbMUdbkaHc8KfhHascefhsaq8Vebhzaqcdfhqazmbkka8Aa39hmbkkavcefgva39hmbkaPcefgPa39hmbkaDyd2gYTmekaYcdtaDcxffc98fhzinazydbcbyd;C:L:cjbH:bjjjbbazc98fhzaYcufgYmbkkaDcjif8Kjjjjbask;Kxmiue99due99euz99eui99eud99dud99oudnalTmbaocd4hkaqcdGhxarc99fhqarcethmawawMhPcbhsindndnawavaiascdtfgoclfydbak2cdtfgzIdwgHavaoydbak2cdtfgOIdwgA:tgCaCNazIdbgXaOIdbgQ:tgLaLNazIdlgKaOIdlgY:tg8Aa8ANMMgEavaocwfydbak2cdtfgoIdwg3aA:tg5a5NaoIdbg8EaQ:tg8Fa8FNaoIdlgaaY:tghahNMMggaEag9EEgEa3aH:tgHaHNa8EaX:tgHaHNaaaK:tgHaHNMMgHaEaH9EE:rNgHaHMgH:lJbbb9p9DTmbaH:Ohoxekcjjjj94hokdnaLahNa8Aa8FN:tgHaHNa8Aa5NaCahN:tgXaXNaCa8FNaLa5N:tgKaKNMMg3Jbbbb9BmbJbbjZhEdnaoceaoce9kEgoamaoam9iEg8Jcd9imbJbbjZa8J:Z:vhEkarcb9imbaAaDIdw:th8KaYaDIdl:th8LaQaDIdb:th8Ma8Jcba8Jcb9kEh8NdnadTmbaHJbbjZa3:rgA:vgQNg3aAa8Jcefa8Jcdf2:Y:vgANh8EaKaQNgKaANhyaXaQNgXaXaANNh8PcbhIina8Jcba8Jcb9kEcefh8RaEaI:ZNgQaCNa8KMhgaQa8ANa8LMh8SaQaLNa8MMhRcbhzindndnaPaEaz:ZNgQahNa8SMgYNgH:lJbbb9p9DTmbaH:OhOxekcjjjj94hOkaOce91goaqaoaq6Eh8UdndnaPaQa5NagMgHNga:lJbbb9p9DTmbaa:Oh8Vxekcjjjj94h8Vka8Ua8Vce91goaqaoaq6Eg8Wcefar2fcefgoar2h8XdndnaPaQa8FNaRMgQNga:lJbbb9p9DTmbaa:Oh8Yxekcjjjj94h8Ykadaeaocdtfydbcotfaba8Yce91goaqaoaq6Eg8Zfa8XfcefRbbcotfgocnfa8Ucqta8ZcCtVa8WVBdbaoc9efg8Ua8URbbcea8YceGaOcetcdGVa8VcdtclGVtV86bbaoc9ifgOaQaANaOIdbMUdbaoc9mfgOaYaANaOIdbMUdbaoc9qfgOaHaANaOIdbMUdbaoc9ufgOaAaOIdbMUdbdnaxTmbaoc9yfgOa8PaOIdbMUdbaoc9CfgOaKayNaOIdbMUdbaoc9GfgOa3a8ENaOIdbMUdbaoc9KfgOaXayNaOIdbMUdbaoc9OfgOaXa8ENaOIdbMUdbaoc2fgOaKa8ENaOIdbMUdbaoc9WfgOaXaAa3aHNaXaQNaKaYNMMgY:mNgQNaOIdbMUdbaoctfgOaKaQNaOIdbMUdbaoc94fgOa3aQNaOIdbMUdbaoc98fgoaoIdbaYaQN:tUdbka8Razcefgz9hmbka8Jcufh8JaIa8NShoaIcefhIaoTmbxdkkcbh8Vina8Jcba8Jcb9kEcefh8UaEa8V:ZNgAaCNa8KMhYaAa8ANa8LMhHaAaLNa8MMhXcbhoindndnaPaEao:ZNgAahNaHMNgQ:lJbbb9p9DTmbaQ:Ohzxekcjjjj94hzkazce91gzaqazaq6EhzdndnaPaAa5NaYMNgQ:lJbbb9p9DTmbaQ:OhOxekcjjjj94hOkazaOce91gOaqaOaq6Ecefar2fcefar2hzdndnaPaAa8FNaXMNgA:lJbbb9p9DTmbaA:OhOxekcjjjj94hOkabaOce91gOaqaOaq6Efazfcefce86bba8Uaocefgo9hmbka8Jcufh8Ja8Va8NShoa8Vcefh8VaoTmbkkascifgsal6mbkkk:Nvezu8Jjjjjbcjd9Rgb8Kjjjjbcbheabcbcjdz:xjjjbhdc:W:H:cjbhbinabRbbgicC2glabcqf8Veb87e;4:L:cjbalabcdfgv8Peb83e;W:L:cjbaiabcefRbb86b;W;n:cjbadaifce86bbalavabcxfceaetc:F:d;avGEgi8Peb83e;6:L:cjbalai8Vew87e:c:M:cjbabcQfhbaecefgecK9hmbkcbhoinc;Y:L:cjbhrcbhvindnadavfgwRbbce9hmbavcC2c;W:L:cjbfhDcbhbcehqavc;W;n:cjbfhkinabcitc:G:H:cjbfhlcbhbcbheinaeavab4ceGalabfRbbtVheabcefgbcw9hmbkdnadaecFeGgxfgmRbbmbaxcC2c;W:L:cjbfhPcbhbcehsindnaDabcq2gif8VebgbTmbaraifheaPaifhiinaialabcl4csGfRbbcltalabcw4csGfRbbcwtValabcsGfRbbV87ebaicdfhiae8VebhbaecdfheabmbkkcehbasceGhecbhsaembkamce86bbaxakRbb86b;W;n:cjbkcehbaqceGhlcbhqalmbkawcd86bbkarcCfhravcefgvcjd9hmbkaocefgoci9hmbkcbhic;W:L:cjbhvincuhlavhbinalcefhlab8Vebheabcdfhbaembkaial86b;W;p:cjbavcCfhvaicefgicjd9hmbkadcjdf8Kjjjjbk9DeeuabcFeaicdtz:xjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Bidqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:xjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd;y:L:cjbHjjjjbbgvBdxavcFeaoz:xjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkalydxcbyd;C:L:cjbH:bjjjbbalc;Wbf8Kjjjjbk9teiucbcbyd;G:L:cjbgeabcifc98GfgbBd;G:L:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;G:L:cjbgeabcrfc94GfgbBd;G:L:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;G:L:cjbge9Rcifc98GaefgbBd;G:L:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk6eiucbhidnadTmbdninabRbbglaeRbbgv9hmeaecefheabcefhbadcufgdmbxdkkalav9Rhikaikk;0vdbcj:Gdk;yvFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeeebebbeebbebbebbbeeebbbbebbbbbbbbbbbbbbbbbbbeeeeeeebebbbeeebbeebbbbbebbbbbebebbbbbbbbbbbbbbbdiorbelvlbodveribbbbbbbbbbbbbbbbbbbbbbebbbbbbbbbbbbbbbbbbbbbibbbbbbbbbbbbbbbbbbbbbobbbbbbbbbbbbbbbbbbbbbrbaebbbbbbbbbbbbbbbbbbsd8We8YbbbbbbbhiaebbbbbbQe8Ke9cebbbbbbbbbbbbbbbbLb8KebbbbbbbbbbbbbbbbbbKbbbbbbbbbbbbbbbbbbbbbYeJbilbbbbbbbbbbbbbbbbEe80e8WlbbbbbbzlAbbbbbbb5eJdnibbbbbbai8Kbbbbbbb8Ee9ce8Ylcibbbb8Yebbbbbbbb8FdOlAdbbbbbb80e8Ylbbbbbb88eTi8KiJv8Jlbbbbbbbbbbbb89e9td8Kv9qibbbbndlvaibbbbZd8Li8KvbbbbbbJdTibbbbbb9Pe81b9GvoiBvbbbbbbbbbbbb9Re9JbvoWibbbbvibbbbbbbb9VeWi9Gvbbbbbb8WvBbbbbbbb9:b9ceBvbbbbbbbbbbbbbbbbubWibbbbbbbbbbbbbbbbbb;Wd9hvSrbbbbbbWl9NvbbbbbbFbbbbbbbbbbbbbbbbbbbbbFFuuFFuuFFuuFFuFFFuFFFuFbc;y:Ldkxebbbdbbb;W:Obb",t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=="object")return{supported:!1};var a,n=WebAssembly.instantiate(i(e),{}).then(function(g){a=g.instance,a.exports.__wasm_call_ctors()});function i(g){var w=new Uint8Array(g.length);for(var v=0;v<g.length;++v){var A=g.charCodeAt(v);w[v]=A>96?A-97:A>64?A-39:A+4}var I=0;for(var v=0;v<g.length;++v)w[I++]=w[v]<60?t[w[v]]:(w[v]-60)*64+w[++v];return w.buffer.slice(0,I)}function s(g){if(!g)throw Error("Assertion failed")}function r(g){return new Uint8Array(g.buffer,g.byteOffset,g.byteLength)}function o(g,w,v,A){var I=a.exports.sbrk,_=I(v*4),S=I(v*A*4),R=new Uint8Array(a.exports.memory.buffer);R.set(r(w),S),g(_,S,v,A*4),R=new Uint8Array(a.exports.memory.buffer);var U=new Uint32Array(v);return new Uint8Array(U.buffer).set(R.subarray(_,_+v*4)),I(_-I(0)),U}function c(g,w,v){var A=a.exports.sbrk,I=A(w.length*4),_=A(v*4),S=new Uint8Array(a.exports.memory.buffer),R=r(w);S.set(R,I);var U=g(_,I,w.length,v);S=new Uint8Array(a.exports.memory.buffer);var F=new Uint32Array(v);new Uint8Array(F.buffer).set(S.subarray(_,_+v*4)),A(I-A(0));for(var z=0;z<w.length;++z)w[z]=F[w[z]];return[F,U]}function h(g){var w=0;for(var v=0;v<g.length;++v){var A=g[v];w=w<A?A:w}return w}function l(g,w,v,A,I,_,S,R,U){var F=a.exports.sbrk,z=F(4),Y=F(v*4),H=F(I*_),X=F(v*4),C=new Uint8Array(a.exports.memory.buffer);C.set(r(A),H),C.set(r(w),X);var j=g(Y,X,v,H,I,_,S,R,U,z);C=new Uint8Array(a.exports.memory.buffer);var q=new Uint32Array(j);r(q).set(C.subarray(Y,Y+j*4));var L=new Float32Array(1);return r(L).set(C.subarray(z,z+4)),F(z-F(0)),[q,L[0]]}function d(g,w,v,A,I,_,S,R,U,F,z,Y,H){var X=a.exports.sbrk,C=X(4),j=X(v*4),q=X(I*_),L=X(I*R),W=X(U.length*4),ie=X(v*4),ae=F?X(I):0,O=new Uint8Array(a.exports.memory.buffer);if(O.set(r(A),q),O.set(r(S),L),O.set(r(U),W),O.set(r(w),ie),F)O.set(r(F),ae);var J=g(j,ie,v,q,I,_,L,R,W,U.length,ae,z,Y,H,C);O=new Uint8Array(a.exports.memory.buffer);var ee=new Uint32Array(J);r(ee).set(O.subarray(j,j+J*4));var oe=new Float32Array(1);return r(oe).set(O.subarray(C,C+4)),X(C-X(0)),[ee,oe[0]]}function f(g,w,v,A,I,_,S,R,U,F,z,Y,H){var X=a.exports.sbrk,C=X(4),j=X(I*_),q=X(I*R),L=X(U.length*4),W=X(v*4),ie=F?X(I):0,ae=new Uint8Array(a.exports.memory.buffer);if(ae.set(r(A),j),ae.set(r(S),q),ae.set(r(U),L),ae.set(r(w),W),F)ae.set(r(F),ie);var O=g(W,v,j,I,_,q,R,L,U.length,ie,z,Y,H,C);ae=new Uint8Array(a.exports.memory.buffer),r(w).set(ae.subarray(W,W+O*4)),r(A).set(ae.subarray(j,j+I*_)),r(S).set(ae.subarray(q,q+I*R));var J=new Float32Array(1);return r(J).set(ae.subarray(C,C+4)),X(C-X(0)),[O,J[0]]}function p(g,w,v,A){var I=a.exports.sbrk,_=I(v*A),S=new Uint8Array(a.exports.memory.buffer);S.set(r(w),_);var R=g(_,v,A);return I(_-I(0)),R}function x(g,w,v,A,I,_,S,R){var U=a.exports.sbrk,F=U(R*4),z=U(v*A),Y=I?U(v*_):0,H=new Uint8Array(a.exports.memory.buffer);if(H.set(r(w),z),I)H.set(r(I),Y);var X=g(F,z,v,A,Y,_,S,R);H=new Uint8Array(a.exports.memory.buffer);var C=new Uint32Array(X);return r(C).set(H.subarray(F,F+X*4)),U(F-U(0)),C}function m(g,w,v,A,I,_,S,R,U){var F=a.exports.sbrk,z=F(4),Y=F(v*4),H=F(I*_),X=F(v*4),C=S?F(I):0,j=new Uint8Array(a.exports.memory.buffer);if(j.set(r(A),H),j.set(r(w),X),S)j.set(r(S),C);var q=g(Y,X,v,H,I,_,C,R,U,z);j=new Uint8Array(a.exports.memory.buffer);var L=new Uint32Array(q);r(L).set(j.subarray(Y,Y+q*4));var W=new Float32Array(1);return r(W).set(j.subarray(z,z+4)),F(z-F(0)),[L,W[0]]}function b(g,w,v,A,I,_,S){var R=a.exports.sbrk,U=R(v*4),F=R(I*_),z=R(v*4),Y=new Uint8Array(a.exports.memory.buffer);Y.set(r(A),F),Y.set(r(w),z);var H=g(U,z,v,F,I,_,S);Y=new Uint8Array(a.exports.memory.buffer);var X=new Uint32Array(H);return r(X).set(Y.subarray(U,U+H*4)),R(U-R(0)),X}function u(g,w,v,A,I,_){var S=a.exports.sbrk,R=S(v.byteLength),U=S(w.byteLength),F=new Uint8Array(a.exports.memory.buffer);F.set(r(v),R),F.set(r(w),U);var z=v.byteLength/A,Y=g(0,0,U,w.length,R,z,A,I,_),H=S(Y*9*4),X=g(H,Y,U,w.length,R,z,A,I,_);s(X<=Y),F=new Uint8Array(a.exports.memory.buffer);var C=new Float32Array(X*9);return r(C).set(F.subarray(H,H+C.byteLength)),S(R-S(0)),C}var M={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,RegularizeLight:64,PreserveFolds:128,ErrorClamped:256,_InternalDebug:1073741824},y={Shell:1,Solve:2,Thicken:0,_InternalDebug:1073741824};return{ready:n,supported:!0,compactMesh:function(g){s(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),s(g.length%3==0);var w=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g),v=c(a.exports.meshopt_optimizeVertexFetchRemap,w,h(g)+1);if(g!==w)for(var A=0;A<w.length;++A)g[A]=w[A];return v},generatePositionRemap:function(g,w){return s(g instanceof Float32Array),s(g.length%w==0),s(w>=3),o(a.exports.meshopt_generatePositionRemap,g,g.length/w,w)},simplify:function(g,w,v,A,I,_){s(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),s(g.length%3==0),s(w instanceof Float32Array),s(w.length%v==0),s(v>=3),s(A>=0&&A<=g.length),s(A%3==0),s(I>=0);var S=0;for(var R=0;R<(_?_.length:0);++R)s(_[R]in M),S|=M[_[R]];var U=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g),F=l(a.exports.meshopt_simplify,U,g.length,w,w.length/v,v*4,A,I,S);return F[0]=g instanceof Uint32Array?F[0]:new g.constructor(F[0]),F},simplifyWithAttributes:function(g,w,v,A,I,_,S,R,U,F){s(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),s(g.length%3==0),s(w instanceof Float32Array),s(w.length%v==0),s(v>=3),s(A instanceof Float32Array),s(A.length==I*(w.length/v)),s(I>=0),s(S==null||S instanceof Uint8Array),s(S==null||S.length==w.length/v),s(R>=0&&R<=g.length),s(R%3==0),s(U>=0),s(Array.isArray(_)),s(I>=_.length),s(_.length<=32);for(var z=0;z<_.length;++z)s(_[z]>=0);var Y=0;for(var z=0;z<(F?F.length:0);++z)s(F[z]in M),Y|=M[F[z]];var H=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g),X=d(a.exports.meshopt_simplifyWithAttributes,H,g.length,w,w.length/v,v*4,A,I*4,new Float32Array(_),S,R,U,Y);return X[0]=g instanceof Uint32Array?X[0]:new g.constructor(X[0]),X},simplifyWithUpdate:function(g,w,v,A,I,_,S,R,U,F){s(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),s(g.length%3==0),s(w instanceof Float32Array),s(w.length%v==0),s(v>=3),s(A instanceof Float32Array),s(A.length==I*(w.length/v)),s(I>=0),s(S==null||S instanceof Uint8Array),s(S==null||S.length==w.length/v),s(R>=0&&R<=g.length),s(R%3==0),s(U>=0),s(Array.isArray(_)),s(I>=_.length),s(_.length<=32);for(var z=0;z<_.length;++z)s(_[z]>=0);var Y=0;for(var z=0;z<(F?F.length:0);++z)s(F[z]in M),Y|=M[F[z]];var H=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g),X=f(a.exports.meshopt_simplifyWithUpdate,H,g.length,w,w.length/v,v*4,A,I*4,new Float32Array(_),S,R,U,Y);if(g!==H)for(var z=0;z<X[0];++z)g[z]=H[z];return X},getScale:function(g,w){return s(g instanceof Float32Array),s(g.length%w==0),s(w>=3),p(a.exports.meshopt_simplifyScale,g,g.length/w,w*4)},simplifyPoints:function(g,w,v,A,I,_){if(s(g instanceof Float32Array),s(g.length%w==0),s(w>=3),s(v>=0&&v<=g.length/w),A)return s(A instanceof Float32Array),s(A.length%I==0),s(I>=3),s(g.length/w==A.length/I),x(a.exports.meshopt_simplifyPoints,g,g.length/w,w*4,A,I*4,_||0,v);else return x(a.exports.meshopt_simplifyPoints,g,g.length/w,w*4,void 0,0,0,v)},simplifySloppy:function(g,w,v,A,I,_){s(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),s(g.length%3==0),s(w instanceof Float32Array),s(w.length%v==0),s(v>=3),s(A==null||A instanceof Uint8Array),s(A==null||A.length==w.length/v),s(I>=0&&I<=g.length),s(I%3==0),s(_>=0);var S=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g),R=m(a.exports.meshopt_simplifySloppy,S,g.length,w,w.length/v,v*4,A,I,_);return R[0]=g instanceof Uint32Array?R[0]:new g.constructor(R[0]),R},simplifyPrune:function(g,w,v,A){s(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),s(g.length%3==0),s(w instanceof Float32Array),s(w.length%v==0),s(v>=3),s(A>=0);var I=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g),_=b(a.exports.meshopt_simplifyPrune,I,g.length,w,w.length/v,v*4,A);return _=g instanceof Uint32Array?_:new g.constructor(_),_},remesh:function(g,w,v,A,I){s(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),s(g.length%3==0),s(w instanceof Float32Array),s(w.length%v==0),s(v>=3),s(A>=4&&A<=256);var _=0;for(var S=0;S<(I?I.length:0);++S)s(I[S]in y),_|=y[I[S]];var R=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g);return u(a.exports.meshopt_remesh,R,w,v*4,A,_)}}}();var ev=function(){var e="b9H79Tebbbe:neP9Geueu9Geub9Gbb9Giuuueu9Gmuuuuuuuuuuu9999eu9Gouuuuuueu9Gruuuuuuub9Gxuuuuuuuuuuuueu9Gxuuuuuuuuuuu99eu9GPuuuuuuuuuuuuu99b9Gouuuuuub9Gwuuuuuuuub9Gvuuuuub9GluuuubiQXdilvorwDqokoqxmbiibeilve9Weiiviebeoweuecj:Gdkr;Zeqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9I919P29K9nW79O2Wt79c9V919U9KbeY9TW79O9V9Wt9F9I919P29K9nW79O2Wt7S2W94bd39TW79O9V9Wt9F9I919P29K9nW79O2Wt79t9W9Ht9P9H2bo39TW79O9V9Wt9F9J9V9T9W91tWJ2917tWV9c9V919U9K7bw39TW79O9V9Wt9F9J9V9T9W91tW9nW79O2Wt9c9V919U9K7bkE9TW79O9V9Wt9F9J9V9T9W91tW9t9W9OWVW9c9V919U9K7bxL9TW79O9V9Wt9F9V9Wt9P9T9P96W9nW79O2WtbPl79IV9RbsDwebcekdOAq;W:leXdbkIbabaec9:fgefcufae9Ugeabci9Uadfcufad9Ugbaeab0Ek:88JDPue99eux99due99euo99iu8Jjjjjbc:WD9Rgm8KjjjjbdndnalmbcbhPxekamc:Cwfcbc;Kbz:rjjjb8AcuaocdtgsaocFFFFi0Ehzcbyd;0:G:cjbhHdndnalcb9imbaoal9nmbamazaHHjjjjbbgHBd:CwamceBd;8wamazcbyd;0:G:cjbHjjjjbbgOBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;0:G:cjbHjjjjbbgABd:KwamciBd;8waihzalhsinaHazydbcdtfcbBdbazclfhzascufgsmbkaihzalhsinaHazydbcdtfgCaCydbcefBdbazclfhzascufgsmbkaihzalhCcbhXindnaHazydbcdtgQfgsydbcb9imbaOaQfaXBdbasasydbgQcjjjj94VBdbaQaXfhXkazclfhzaCcufgCmbkalci9UhLdnalci6mbcbhzaihsinascwfydbhCasclfydbhXaOasydbcdtfgQaQydbgQcefBdbaAaQcdtfazBdbaOaXcdtfgXaXydbgXcefBdbaAaXcdtfazBdbaOaCcdtfgCaCydbgCcefBdbaAaCcdtfazBdbascxfhsaLazcefgz9hmbkkaihzalhsindnaHazydbcdtgCfgXydbgQcu9kmbaXaQcFFFFrGgQBdbaOaCfgCaCydbaQ9RBdbkazclfhzascufgsmbxdkkamazaHHjjjjbbgHBd:CwamceBd;8wamazcbyd;0:G:cjbHjjjjbbgOBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;0:G:cjbHjjjjbbgABd:KwamciBd;8waHcbasz:rjjjbhXaihzalhsinaXazydbcdtfgCaCydbcefBdbazclfhzascufgsmbkalci9UhLdnaoTmbcbhzaOhsaXhCaohQinasazBdbasclfhsaCydbazfhzaCclfhCaQcufgQmbkkdnalci6mbcbhzaihsinascwfydbhCasclfydbhQaOasydbcdtfgKaKydbgKcefBdbaAaKcdtfazBdbaOaQcdtfgQaQydbgQcefBdbaAaQcdtfazBdbaOaCcdtfgCaCydbgCcefBdbaAaCcdtfazBdbascxfhsaLazcefgz9hmbkkaoTmbcbhzaohsinaOazfgCaCydbaXazfydb9RBdbazclfhzascufgsmbkkamaLcbyd;0:G:cjbHjjjjbbgzBd:OwamclBd;8wazcbaLz:rjjjbhYamcuaLcK2alcjjjjd0Ecbyd;0:G:cjbHjjjjbbg8ABd:SwamcvBd;8wJbbbbhEdnalci6g3mbarcd4hKaihsa8AhzaLhrJbbbbh5inavasclfydbaK2cdtfgCIdlh8EavasydbaK2cdtfgXIdlhEavascwfydbaK2cdtfgQIdlh8FaCIdwhaaXIdwhhaQIdwhgazaCIdbg8JaXIdbg8KMaQIdbg8LMJbbnn:vUdbazclfaXIdlaCIdlMaQIdlMJbbnn:vUdbaQIdwh8MaCIdwh8NaXIdwhyazcxfa8EaE:tg8Eagah:tggNaaah:tgaa8FaE:tghN:tgEJbbbbJbbjZa8Ja8K:tg8FahNa8Ea8La8K:tg8KN:tghahNaEaENaaa8KNa8FagN:tgEaENMMg8K:rg8E:va8KJbbbb9BEg8KNUdbazczfaEa8KNUdbazcCfaha8KNUdbazcwfa8Maya8NMMJbbnn:vUdba5a8EMh5ascxfhsazcKfhzarcufgrmbka5aL:Z:vJbbbZNhEkamcuaLcdtalcFFFF970Ecbyd;0:G:cjbHjjjjbbgCBd:WwamcoBd;8waq:Zhhdna3mbcbhzaChsinasazBdbasclfhsaLazcefgz9hmbkkaEahNhhamcuaLcltalcFFFFd0Ecbyd;0:G:cjbHjjjjbbg8PBd:0wamcrBd;8wcba8Pa8AaCaLcbz:djjjb8AJFFuuh8MJFFuuh8NJFFuuhydnalci6mbJFFuuhya8AhzaLhsJFFuuh8NJFFuuh8MinazcwfIdbgEa8Ma8MaE9EEh8MazclfIdbgEa8Na8NaE9EEh8NazIdbgEayayaE9EEhyazcKfhzascufgsmbkkah:rhEamaocetgzcuaocu9kEcbyd;0:G:cjbHjjjjbbgCBd:4wdndnaoal9nmbaihzalhsinaCazydbcetfcFFi87ebazclfhzascufgsmbxdkkaCcFeazz:rjjjb8AkaEJbbbZNh8JcuhIdnalci6mbcbhsJFFuuhEa8AhzcuhIinazcwfIdba8M:tghahNazIdbay:tghahNazclfIdba8N:tghahNMM:rghaEaIcuSahaE9DVgXEhEasaIaXEhIazcKfhzaLascefgs9hmbkkamczfcbcjwz:rjjjb8Aam9cb83iwam9cb83ibaxa8JNh8RJbbjZak:th8Lcbh8SJbbbbhRJbbbbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8Ycbh8ZcbhPinJbbbbhEdna8STmbJbbjZa8S:Z:vhEkJbbbbhhdna8Ya8YNa8Wa8WNa8Xa8XNMMg8KJbbbb9BmbJbbjZa8K:r:vhhka8VaENh8Ka8UaENh5aRaENh8EaIhLdndndndndna8SaPVTmbamydwg80Tmea8YahNh8Fa8XahNhaa8WahNhgaeamydbcdtfh81cbh3JFFuuhEcvhQcuhLindnaHa81a3cdtfydbcdtgzfydbgvTmbaAaOazfydbcdtfhsindndnaCaiasydbgKcx2fgzclfydbgrcetf8Vebcs4aCazydbgXcetf8Vebcs4faCazcwfydbglcetf8Vebcs4fgombcbhzxekcehzaHaXcdtfydbgXceSmbcehzaHarcdtfydbgrceSmbcehzaHalcdtfydbglceSmbdnarcdSaXcdSfalcdSfcd6mbaocefhzxekaocdfhzkdnazaQ9kmba8AaKcK2fgXIdwa8K:tghahNaXIdba8E:tghahNaXIdla5:tghahNMM:ra8J:va8LNJbbjZMJ9VO:d86JbbjZaXIdCa8FNaXIdxagNaaaXIdzNMMakN:tghahJ9VO:d869DENghaEazaQ6ahaE9DVgXEhEaKaLaXEhLazaQaXEhQkasclfhsavcufgvmbkka3cefg3a809hmbkkaLcu9hmekama8KUd:ODama5Ud:KDama8EUd:GDamcuBd:qDamcFFF;7rBdjDa8Pcba8AaYamc:GDfamc:qDfamcjDfz:ejjjbamyd:qDhLdndnaxJbbbb9ETmba8SaD6mbaLcuSmeceh3amIdjDa8R9EmixdkaLcu9hmekdna8STmbabaPcltfgHam8Piw83dwaHam8Pib83dbaPcefhPkc3hHinamc:CwfaHfydbcbyd;4:G:cjbH:bjjjbbaHc98fgHc989hmbxvkkcbh3a8Saq9pmbamydwaCaiaLcx2fgzydbcetf8Vebcs4aCazcwfydbcetf8Vebcs4faCazclfydbcetf8Vebcs4ffaw9nmekcbhzcbhsdna8ZTmbcbhsamczfhXinamczfascdtfaXydbgQBdbaXclfhXasaYaQfRbbTfhsa8Zcufg8ZmbkkamydwhlamydbhXam9cu83i:GDam9cu83i:ODam9cu83i:qDam9cu83i:yDinamcjDfazfcFFF;7rBdbazclfgzcz9hmbkasc;8easclfc:bd6Eg8Zcdth80dnalTmbaeaXcdtfhocbhrindnaHaoarcdtfydbcdtgzfydbgvTmbaAaOazfydbcdtfhscuhQcuhzinaHaiasydbgKcx2fgXclfydbcdtfydbaHaXydbcdtfydbfaHaXcwfydbcdtfydbfgXazaXaz6gXEhzaKaQaXEhQasclfhsavcufgvmbkaQcuSmba8AaQcK2fgsIdwa8M:tgEaENasIdbay:tgEaENasIdla8N:tgEaENMM:rhEcbhsindndnazamc:qDfasfgvydbgX6mbazaX9hmeaEamcjDfasfIdb9FTmekavazBdbamc:GDfasfaQBdbamcjDfasfaEUdbxdkasclfgscz9hmbkkarcefgral9hmbkkamczfa80fhQcbhzcbhsindnamc:GDfazfydbgXcuSmbaQascdtfaXBdbascefhskazclfgzcz9hmbkasa8Zfg8ZTmbJFFuuhhcuhKamczfhza8ZhvcuhQina8AazydbgXcK2fgsIdwa8M:tgEaENasIdbay:tgEaENasIdla8N:tgEaENMM:rhEdndnaHaiaXcx2fgsclfydbcdtfydbaHasydbcdtfydbfaHascwfydbcdtfydbfgsaQ6mbasaQ9hmeaEah9DTmekaEhhashQaXhKkazclfhzavcufgvmbkaKcuSmbaKhLkdnamaiaLcx2fgrydbarclfydbarcwfydbaCabaeadaPawaqa3z:fjjjbTmbaPcefhPJbbbbhRJbbbbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8YkcbhXinaAaOaraXcdtfydbcdtgsfydbcdtfgKhzaHasfgvydbgQhsdnaQTmbdninazydbaLSmeazclfhzascufgsTmdxbkkazaKaQcdtfc98fydbBdbavavydbcufBdbkaXcefgXci9hmbka8AaLcK2fgzIdbhEazIdlhhazIdwh8KazIdxh5azIdzh8EazIdCh8FaYaLfce86bba8Ya8FMh8Ya8Xa8EMh8Xa8Wa5Mh8Wa8Va8KMh8Va8UahMh8UaRaEMhRamydxh8Sxbkkamc:WDf8KjjjjbaPkjoivuv99lu8Jjjjjbca9Rgo8Kjjjjbdndnalcw0mbaiydbhraeabcitfgwalcdtciVBdlawarBdbdnalcd6mbaiclfhralcufhDawcxfhwinarydbhqawcuBdbawc98faqBdbawcwfhwarclfhraDcufgDmbkkalabfhwxekcbhqaocbBdKao9cb83izaocbBdwao9cb83ibJbbjZhkJbbjZhxinadaiaqcdtfydbcK2fhDcbhwinaoczfawfgraDawfIdbgmarIdbgP:tgsaxNaPMgPUdbaoawfgrasamaP:tNarIdbMUdbawclfgwcx9hmbkJbbjZakJbbjZMgk:vhxaqcefgqal9hmbkcbhradcbcecdaoIdlgmaoIdwgP9GEgwaoIdbgsaP9GEawasam9GEgzcdtgwfhHaoczfawfIdbhmaihwalhDinaiarcdtfgqydbhOaqawydbgABdbawaOBdbawclfhwaraHaAcK2fIdbam9DfhraDcufgDmbkdndnarcv6mbavc8X9kmbaralc98f6mekaiydbhraeabcitfgwalcdtciVBdlawarBdbaiclfhralcufhDawcxfhwinarydbhqawcuBdbawc98faqBdbawcwfhwarclfhraDcufgDmbkalabfhwxekaeabcitfgwamUdbawawydlc98GazVBdlabcefaeadaiaravcefgqz:djjjbhDawawydlciGaDabcu7fcdtVBdlaDaeadaiarcdtfalar9Raqz:djjjbhwkaocaf8Kjjjjbawk;Oddvue99dninabaecitfgrydlgwcd4gDTmednawciGgqci9hmbcihqdnawcl6mbabaecitfhbcbheawhqcehkindnaiabydbgDfRbbmbcbhkadaDcK2fgwIdwalIdw:tgxaxNawIdbalIdb:tgxaxNawIdlalIdl:tgxaxNMM:rgxaoIdb9DTmbaoaxUdbavaDBdbarydlhqkabcwfhbaecefgeaqcd46mbkakceGTmikaraqciGBdlskdnabcbaDalaqcdtfIdbarIdb:tgxJbbbb9FEgwaD7aecefgDfgecitfydlabawaDfgDcitfydlVci0mbaraqBdlkabaDadaialavaoz:ejjjbax:laoIdb9Fmbkkkjlevudndnabydwgxaladcetfgm8Vebcs4alaecetfgP8Vebgscs4falaicetfgz8Vebcs4ffaD0mbakmbcbhDabydxaq6mekavawcltfgxab8Pdw83dwaxab8Pdb83dbabydbhDdnabydwgwTmbaoaDcdtfhxawhsinalaxydbcetfcFFi87ebaxclfhxascufgsmbkkabaDawfBdbabydxhxab9cb83dwababydlaxci2fBdlaP8VebhscehDcbhxkdnascztcz91cu9kmbabaxcefBdwaPax87ebaoabydbcdtfaxcdtfaeBdbkdnam8Uebcu9kmbababydwgxcefBdwamax87ebaoabydbcdtfaxcdtfadBdbkdnaz8Uebcu9kmbababydwgxcefBdwazax87ebaoabydbcdtfaxcdtfaiBdbkarabydlfabydxci2faPRbb86bbarabydlfabydxci2fcefamRbb86bbarabydlfabydxci2fcdfazRbb86bbababydxcefBdxaDk:mPrHue99eue99eue99iu8Jjjjjbc;W;Gb9Rgx8KjjjjbdndnalmbcbhmxekcbhPaxc:m;Gbfcbc;Kbz:rjjjb8Aaxcualci9UgscltascjjjjiGEcbyd;0:G:cjbHjjjjbbgzBd:m9GaxceBd;S9GaxcuascK2gHcKfalcpFFFe0Ecbyd;0:G:cjbHjjjjbbgOBd:q9GaxcdBd;S9Gdnalci6gAmbarcd4hCascdthXaOhQazhLinavaiaPcx2fgrydwaC2cdtfhKavarydlaC2cdtfhYavarydbaC2cdtfh8AcbhraLhEinaQarfgma8Aarfg3Idbg5aYarfg8EIdbg8Fa5a8F9DEg5UdbamaKarfgaIdbg8Fa5a8Fa59DEg8FUdbamcxfgma3Idbg5a8EIdbgha5ah9EEg5UdbamaaIdbgha5aha59EEg5UdbaEa8Fa5MJbbbZNUdbaEaXfhEarclfgrcx9hmbkaQcKfhQaLclfhLaPcefgPas9hmbkkaOaHfgr9cb83dbar9cb83dzar9cb83dwaxcuascx2gralc:bjjjl0Ecbyd;0:G:cjbHjjjjbbgHBdN9GaxciBd;S9GascdthgazarfhvaxcwVhPaxclVhCaHh8Jazh8KcbhLinaxcbcj;Gbz:rjjjbhEaLas2cdthadnaAmba8Khrash3inaEarydbgmc8F91cjjjj94Vam7gmcQ4cx2fg8Ea8EydwcefBdwaEamcd4cFrGcx2fg8Ea8EydbcefBdbaEamcx4cFrGcx2fgmamydlcefBdlarclfhra3cufg3mbkkazaafh8AaHaafhXcbhmcbh3cbh8EcbhainaEamfgrydbhQara3BdbarcwfgKydbhYaKaaBdbarclfgrydbhKara8EBdbaQa3fh3aYaafhaaKa8Efh8Eamcxfgmcj;Gb9hmbkdnaAmbcbhravhminamarBdbamclfhmasarcefgr9hmbkavhrashminaEa8Aarydbg3cdtfydbg8Ec8F91a8E7cd4cFrGcx2fg8Ea8Eydbg8EcefBdbaXa8Ecdtfa3Bdbarclfhramcufgmmbka8JhrashminaCa8Aarydbg3cdtfydbg8Ec8F91a8E7cx4cFrGcx2fg8Ea8Eydbg8EcefBdbava8Ecdtfa3BdbarclfhramcufgmmbkavhrashminaPa8Aarydbg3cdtfydbg8Ec8F91cjjjj94Va8E7cQ4cx2fg8Ea8Eydbg8EcefBdbaXa8Ecdtfa3Bdbarclfhramcufgmmbkka8Jagfh8Ja8Kagfh8KaLcefgLci9hmbkaEaocetgrcuaocu9kEcbyd;0:G:cjbHjjjjbbgKBd:y9GaEclBd;S9Gdndnaoal9nmbaihralhminaKarydbcetfcFFi87ebarclfhramcufgmmbxdkkaKcFearz:rjjjb8Akcbh8EaEascbyd;0:G:cjbHjjjjbbg8ABd:C9GaOaHaHascdtfaHascitfa8AascbazaKaiawaDaqakz:hjjjbdndnalci6mba8Ahrashmina8EarRbbfh8EarcefhramcufgmmbkaE9cb83iwaE9cb83ibalawc9:fgrfcufar9UgrasaDfcufaD9Ugmaram0EhYcbhmcbhra8Ehaincbh3dnarTmba8AarfRbbceSh3kamaEaiaHydbcx2fgQydbaQclfydbaQcwfydbaKabaeadamawaqa3a3ce7a8EaY9nVaaamfaY6VGz:fjjjbfhmaHclfhHaaa8AarfRbb9Rhaasarcefgr9hmbkaEydxTmeabamcltfgraE8Piw83dwaraE8Pib83dbamcefhmxekaE9cb83iwaE9cb83ibcbhmkczhrinaEc:m;Gbfarfydbcbyd;4:G:cjbH:bjjjbbarc98fgrc989hmbkkaxc;W;Gbf8Kjjjjbamk:wKDQue99iue99iul9:euw99iu8Jjjjjbc;qb9RgP8Kjjjjbaxhsaxhzdndnavax0gHmbdnavTmbcbhOaehzavhAinawaDazydbcx2fgCcwfydbcetfgX8VebhQawaCclfydbcetfgL8VebhKawaCydbcetfgC8VebhYaXce87ebaLce87ebaCce87ebaOaKcs4aYcs4faQcs4ffhOazclfhzaAcufgAmbkaehzavhAinawaDazydbcx2fgCcwfydbcetfcFFi87ebawaCclfydbcetfcFFi87ebawaCydbcetfcFFi87ebazclfhzaAcufgAmbkcehzaqhsaOaq0mekalce86bbalcefcbavcufz:rjjjb8AxekaPaiBdxaPadBdwaPaeBdlavakaqci9Ug8Aaka8Aak6EaHEgK9RhEaxaK9Rh3aKcufh5aKceth8EaKcdtgCc98fh8FavcitgOaC9Rarfc98fhaascufhhavcufhgaraOfh8JJbbjZas:Y:vh8KcbazceakaxSEg8Lcdtg8M9Rh8NJFFuuhycuh8PcbhIcbh8RinaPclfa8RcdtfydbhQaPcb8Pd:y:G:cjbg8S83i9iaPcb8Pd:q:G:cjbgR83inaPcb8Pd1:G:cjbg8U83iUaPcb8Pdj:G:cjbg8V83i8WaPa8S83iyaPaR83iaaPa8U83iKaPa8V83izaQavcdtgYfh8WcbhXinabaQaXcdtgLfydbcK2fhAcbhzinaPc8WfazfgCaAazfgOIdbg8XaCIdbg8Ya8Xa8Y9DEUdbaCczfgCaOcxfIdbg8XaCIdbg8Ya8Xa8Y9EEUdbazclfgzcx9hmbkaba8WaXcu7cdtfydbcK2fhAcbhzaPIdUh8ZaPId9ih80aPId80h81aPId9ehBaPId8Wh83aPIdnhUinaPczfazfgCaAazfgOIdbg8XaCIdbg8Ya8Xa8Y9DEUdbaCczfgCaOcxfIdbg8XaCIdbg8Ya8Xa8Y9EEUdbazclfgzcx9hmbkaraLfgza80a8Z:tg8XaUa83:tg8YNa8YaBa81:tg8ZNa8Za8XNMMUdbazaYfaPIdyaPIdK:tg8XaPIdaaPIdz:tg8YNa8YaPId8KaPIdC:tg8ZNa8Za8XNMMUdbaXcefgXav9hmbkcbh85dnaHmbcbhAaQhza8JhCavhXinawaDazydbcx2fgOcwfydbcetfgL8Vebh8WawaOclfydbcetfg858Vebh86awaOydbcetfgO8Vebh87aLce87eba85ce87ebaOce87ebaCaAa86cs4a87cs4fa8Wcs4ffgABdbazclfhzaCclfhCaXcufgXmbkavhCinawaDaQydbcx2fgzcwfydbcetfcFFi87ebawazclfydbcetfcFFi87ebawazydbcetfcFFi87ebaQclfhQaCcufgCmbka8Jh85kdndndndndndndndndndndnava8E6mba8Eax9nmeavavaK9UgzaK29Raza320mda5aE9pmqa85Th87ceh8WaEhQxwka5ag9pmDa8Eax9nmixokavaK6mea5aE9pmwcehQaEhXa85Tmixlka5ag6mlxrka5ag9pmokcbhQaghXa85mekJFFuuh8XcbhLa5hzindnazcefgCaK6mbaQavaC9RgOaK6GmbarazcdtfIdbg8YaC:YNaravaz9RcdtfaYfc94fIdbg8ZaO:YNMg80a8X9Embdndna8KaOahf:YNg81:lJbbb9p9DTmba81:OhAxekcjjjj94hAka8ZasaA2aO9R:YNh8Zdndna8Kazasf:YNg81:lJbbb9p9DTmba81:OhOxekcjjjj94hOkamasaO2aC9R:Ya8YNa8ZMNa80Mg8Ya8Xa8Ya8X9DgOEh8XaCaLaOEhLkaza8LfgzaX6mbxlkkJFFuuh8XcbhLaEhCaahAa8FhOaKhzindnazaK6mbaQaCaK6GmbaraOfIdbg8Yaz:YNaAIdbg8ZaC:YNMg80a8X9Embdndna8Ka85aOfydbgYahf:YNg81:lJbbb9p9DTmba81:Oh8Wxekcjjjj94h8Wkamasa8W2aY9R:Yg81a8YNa8Za81NMNa80Mg8Ya8Xa8Ya8X9DgYEh8XazaLaYEhLkaCa8L9RhCaAa8NfhAaOa8MfhOaza8LfgzcufaX6mbxikka85Th87cbh8WaghQkJFFuuh8XcbhLaEhCaahAa8FhOaKhzindnazazaK9UgXaK29RaXa320mbdna8WTmbaCaCaK9UgXaK29RaXa320mekaraOfIdbg8Yaz:YNaAIdbg8ZaC:YNMg80a8X9EmbazhXaChYdna87mba85aOfydbgXhYkdndna8KaYahf:YNg81:lJbbb9p9DTmba81:Oh86xekcjjjj94h86ka8Zasa862aY9R:YNh8Zdndna8KaXahf:YNg81:lJbbb9p9DTmba81:OhYxekcjjjj94hYkamasaY2aX9R:Ya8YNa8ZMNa80Mg8Ya8Xa8Ya8X9DgXEh8XazaLaXEhLkaCa8L9RhCaAa8NfhAaOa8MfhOaza8LfgzcufaQ6mbkkaLTmba8Xay9DTmba8XhyaLhIa8Rh8Pka8Rcefg8Rci9hmbkdndnaoc8X9kmba8Pcb9omeka8Acufh85cbhYindndndnavaY9RaxaYaxfav0Eg8WTmbcbhAaeaYcdtfgzhCa8WhXinawaDaCydbcx2fgOcwfydbcetfgQ8VebhbawaOclfydbcetfgL8VebhrawaOydbcetfgO8VebhKaQce87ebaLce87ebaOce87ebaAarcs4aKcs4fabcs4ffhAaCclfhCaXcufgXmbka8WhOinawaDazydbcx2fgCcwfydbcetfcFFi87ebawaCclfydbcetfcFFi87ebawaCydbcetfcFFi87ebazclfhzaOcufgOmbkaAaq0mekalaYfgzce86bbazcefcba8Wcufz:rjjjb8AxekalaYfgzce86bbazcefcba85z:rjjjb8Aa8Ah8Wka8WaYfgYav9pmdxbkkaravcdtg8WfhLdnaITmbaPclfa8PcdtfydbhzaIhCinaLazydbfcb86bbazclfhzaCcufgCmbkkdnavaI9nmbaPclfa8PcdtfydbaIcdtfhzavaI9RhCinaLazydbfce86bbazclfhzaCcufgCmbkkcbhYindnaYa8PSmbcbhzaraPclfaYcdtfydbgKa8Wz:qjjjbhCavhXaIhOinaKaOazaLaCydbgQfRbbgAEcdtfaQBdbaCclfhCaOaAfhOazaA9RcefhzaXcufgXmbkkaYcefgYci9hmbkabaeadaialaIaocefgCarawaDaqakaxamz:hjjjbabaeaIcdtgzfadazfaiazfalaIfavaI9RaCarawaDaqakaxamz:hjjjbkaPc;qbf8Kjjjjbk:Seeru8Jjjjjbc:q;ab9Rgo8Kjjjjbaoc:q8WfcFecjzz:rjjjb8AcbhrdnadTmbaehwadhDinaoarcdtfawydbgqBdbaoc:q8WfaqcFiGcdtfgkydbhxakaqBdbawclfhwaraxaq9hfhraDcufgDmbkkabaeadaoaraiavz:jjjjbaoc:q;abf8Kjjjjbk;Sqloud99euD998Jjjjjbc:W;ab9Rgr8KjjjjbdndnadTmbaocd4hwcbhDcbhqindnavaeclfydbaw2cdtfgkIdbavaeydbaw2cdtfgxIdbgm:tgPavaecwfydbaw2cdtfgsIdlaxIdlgz:tgHNakIdlaz:tgOasIdbam:tgAN:tgCaCNaOasIdwaxIdwgX:tgQNakIdwaX:tgOaHN:tgHaHNaOaANaPaQN:tgPaPNMMgOJbbbb9Bmbarc8WfaDcltfgkaCaO:rgO:vgCUdwakaPaO:vgPUdlakaHaO:vgHUdbakaCaXNaHamNazaPNMM:mUdxaDcefhDkaecxfheaqcifgqad6mbkab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbaDTmearcbBd8Sar9cb83iKar9cb83izarczfavalaoarc8Sfcbcraiz:kjjjbarIdKhQarIdChLarIdzhKar9cb83iwar9cb83ibararc8WfaDczarc8Sfcbcicbz:kjjjbJbbbbhmdnarIdwgzazNarIdbgHaHNarIdlgXaXNMMgCJbbbb9BmbJbbjZaC:r:vhmkazamNhCaXamNhXaHamNhHJbbjZhmarc8WfheaDhvinaecwfIdbaCNaeIdbaHNaXaeclfIdbNMMgzamazam9DEhmaeczfheavcufgvmbkabaQUdwabaLUdlabaKUdbabarId3UdxdndnamJ;n;m;m899FmbJbbbbhzarc8WfheinaecxfIdbaQaecwfIdbgPNaKaeIdbgONaLaeclfIdbgANMMMaCaPNaHaONaXaANMM:vgPazaPaz9EEhzaeczfheaDcufgDmbkabaCUd8KabaXUdaabaHUd3abaQaCazN:tUdKabaLaXazN:tUdCabaKaHazN:tUdzabJbbjZamamN:t:rgmUdydndnaCJbbj:;aCJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aCJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohexekcjjjj94hekabae86b8UdndnaXJbbj:;aXJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aXJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohvxekcjjjj94hvkabav86bRdndnaHJbbj:;aHJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aHJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohwxekcjjjj94hwkabaw86b8SdndnaecKtcK91:YJbb;:9c:vaC:t:lavcKtcK91:YJbb;:9c:vaX:t:lawcKtcK91:YJbb;:9c:vaH:t:lamMMMJbb;:9cNJbbjZMgm:lJbbb9p9DTmbam:Ohexekcjjjj94hekaecFbaecFb9iEhexekabcjjj;8iBdycFbhekabae86b8Vxekab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbkarc:W;abf8Kjjjjbk;7woDuo99eue99euv998Jjjjjbcje9Rgw8Kjjjjbawc;abfcbaocdtgDz:rjjjb8Aawc;GbfcbaDz:rjjjb8AawcafhDawhqaohkinaqcFFF97BdbaDcFFF;7rBdbaqclfhqaDclfhDakcufgkmbkavcd4hxaicd4hmdnadTmbaocx2hPcbhsinashzdnarTmbarascdtfydbhzkaeazam2cdtfgDIdwhHaDIdlhOaDIdbhAalazax2cdtfIdbhCcbhDawcafhqawc;Gbfhvawhkawc;abfhiinaCaDc:O:G:cjbfIdbaHNaDc:G:G:cjbfIdbaANaDc:K:G:cjbfIdbaONMMgXMhQazhLdnaXaC:tgXaqIdbgK9DgYmbavydbhLkavaLBdbazhLdnaQakIdbg8A9EmbaiydbhLa8AhQkaiaLBdbakaQUdbaqaXaKaYEUdbaiclfhiakclfhkavclfhvaqclfhqaPaDcxfgD9hmbkascefgsad9hmbkkJbbbbhQcbhLawc;GbfhDawc;abfhqcbhkinalaqydbgvax2cdtfIdbalaDydbgiax2cdtfIdbaeavam2cdtfgvIdwaeaiam2cdtfgiIdw:tgCaCNavIdbaiIdb:tgCaCNavIdlaiIdl:tgCaCNMM:rMMgCaQaCaQ9EgvEhQakaLavEhLaqclfhqaDclfhDaoakcefgk9hmbkJbbbbhCdnaeawc;abfaLcdtgqfydbgkam2cdtfgDIdwaeawc;Gbfaqfydbgvam2cdtfgqIdwgH:tgXaXNaDIdbaqIdbgA:tg8Aa8ANaDIdlaqIdlgE:tgOaONMMgKJbbbb9ETmbaK:rgCalakax2cdtfIdbMalavax2cdtfIdb:taCaCM:vhCkaQJbbbZNhKaXaCNaHMhHaOaCNaEMhOa8AaCNaAMhAdnadTmbcbhqarhkinaqhDdnarTmbakydbhDkdnalaDax2cdtfIdbg3aeaDam2cdtfgDIdwaH:tgQaQNaDIdbaA:tgCaCNaDIdlaO:tgXaXNMMg5:rgEMg8EaK9ETmbJbbbbh8Adna5Jbbbb9ETmba8EaK:taEaEM:vh8Aka8AaQNaHMhHa8AaXNaOMhOa8AaCNaAMhAa3aKaEMMJbbbZNhKkakclfhkadaqcefgq9hmbkkabaKUdxabaHUdwabaOUdlabaAUdbawcjef8Kjjjjbk:reevu8Jjjjjbcj8W9Rgr8Kjjjjbaici2hwcbhDdnaiTmbarhiawhqinaiaeadRbbgkcdtfydbBdbaDakcefgkaDak0EhDaiclfhiadcefhdaqcufgqmbkkabarawaeaDalaoz:jjjjbarcj8Wf8Kjjjjbk:Eeeeu8Jjjjjbca9Rgo8Kjjjjbab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbdnadTmbaocbBd3ao9cb83iwao9cb83ibaoaeadaialaoc3falEavcbalEcrcbz:kjjjbabao8Pib83dbabao8Piw83dwkaocaf8Kjjjjbk::meQu8Jjjjjbcjz9Rgv8KjjjjbcbhoavcjPfcbaez:rjjjb8Aavcjxfcbaez:rjjjb8AdnaiTmbadhoaihrinavcjxfaoRbbfgwawRbbcef86bbavcjxfaocefRbbfgwawRbbcef86bbavcjxfaocdfRbbfgwawRbbcef86bbaocifhoarcufgrmbkcbhDcjehoadhqcehkindndnalTmbcbhxcuhmaqhrakhwcuhPinawcufamaoavcjPfarcefRbbgsfRbb9RcFeGgzci6aoavcjPfarRbbgHfRbb9RcFeGgOci6faoavcjPfarcdfRbbgAfRbb9RcFeGgCci6fgXcOtaOcFr7azaCf9RcwtVavcjxfaAfRbbgzavcjxfaHfRbbgHavcjxfasfRbbgsaHas6Egsazas6EcFe7VgsaP9kgzEhmaXcd6gHaxcefgOal9iVce9hmdasaPazEhPaxaOaHEhxarcifhrawai6hsawcefhwasmbxdkkcuhmaqhrakhwcuhxinawcufamaoavcjPfarcefRbbfRbb9RcFeGci6aoavcjPfarRbbfRbb9RcFeGci6faoavcjPfarcdfRbbfRbb9RcFeGci6fgPax9kgsEhmaPce0meaPaxasEhxarcifhrawai6hPawcefhwaPmbkkadamci2fgrcdfRbbhwarcefRbbhxarRbbhPadaDci2fgrcifaramaD9Rci2zNjjjb8AaPavcjPffaocefgo86bbaPavcjxffgmamRbbcuf86bbaxavcjPffao86bbaxavcjxffgmamRbbcuf86bbarcdfaw86bbarcefax86bbaraP86bbawavcjPffao86bbawavcjxffgrarRbbcuf86bbaqcifhqakcefhkaDcefgDai9hmbkcbhzdnalcb9mmbcbhsavcjPfcbaez:rjjjb8Aadcvfhlinadasci2fgxcefgDRbbhoaxcdfgqRbbhrdndnavcjPfaxRbbgmfRbbmbavcjPfarfRbbhwdndndnavcjPfaofRbbTmbawcFeGTmexikawcFeGmdascefgAai9pmdasc980mdascifhQcbhLarcFeGhCamcFeGhXalhwcbhKcbhYinawcufRbbhPawRbbhOcehkdndnawc9:fRbbgHao9hmbaPcFeGamSmekdnaPcFeGao9hmbaOcFeGamSmekaHamSaOcFeGaoSGhkkceh8AaYceGhYdndnaHar9hmbaPcFeGaoSmekdnaPcFeGar9hmbaOcFeGaoSmekaHaoSaOcFeGarSGh8AkakaYVhYaLaHcFeGgHaXSaPcFeGgPaCSGaPaXSaOcFeGgPaCSGVaHaCSaPaXSGVVhLa8AaKceGVhKdnaAcefgPai9pmbawcifhwaAaQ6hHaPhAaHmekkaYTmeaKmekarhwaohPaohHarhOamhrxdkdnaYTaLVceGTmbaYaKTVaLVceGmekamhwarhParhHamhOaohrxekaohwamhPamhHaohOkavcjPfarfce86bbavcjPfawfce86bbaxaH86bbaqar86bbaDaO86bbavcjPfaPfce86bbalcifhlascefgsai9hmbkkavcFeaecetz:rjjjbhwaici2hrindnawadRbbgmcetfgx8Uebgocu9kmbaxaz87ebawcjlfazcdtfabamcdtfydbBdbazhoazcefhzkadao86bbadcefhdarcufgrmbkazcdthokabavcjlfaoz:qjjjb8Aavcjzf8KjjjjbkObabaiaeadcbz:njjjbk9teiucbcbyd;8:G:cjbgeabcifc98GfgbBd;8:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;8:G:cjbgeabcrfc94GfgbBd;8:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;8:G:cjbge9Rcifc98GaefgbBd;8:G:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk:3qeludndnadch6mbadTmeabaead;8qbbabskabaeSmbdnaeadabfgi9Rcbadcet9R0mbadTmeabaead;8qbbabskaeab7ciGhldndndnabae9pmbdnalTmbadhvabhixikdnabciGmbadhvabhixdkadTmiabaeRbb86bbadcufhvdnabcefgiciGmbaecefhexdkavTmiabaeRbe86beadc9:fhvdnabcdfgiciGmbaecdfhexdkavTmiabaeRbd86bdadc99fhvdnabcifgiciGmbaecifhexdkavTmiabaeRbi86biabclfhiaeclfheadc98fhvxekdnalmbdnaiciGTmbadTmlabadcufgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc9:fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc99fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc98fgdfaeadfRbb86bbkadcl6mbdnadc98fgocxGcxSmbaocd4cefciGhiaec98fhlabc98fhvinavadfaladfydbBdbadc98fhdaicufgimbkkaocx6mbaec9Wfhvabc9WfhoinaoadfgicxfavadfglcxfydbBdbaicwfalcwfydbBdbaiclfalclfydbBdbaialydbBdbadc9Wfgdci0mbkkadTmdadhidnadciGglTmbaecufhvabcufhoadhiinaoaifavaifRbb86bbaicufhialcufglmbkkadcl6mdaec98fhlabc98fhvinavaifgecifalaifgdcifRbb86bbaecdfadcdfRbb86bbaecefadcefRbb86bbaeadRbb86bbaic98fgimbxikkavcl6mbdnavc98fglc3Gc3Smbavalcd4cefcrGgdcdt9RhvinaiaeydbBdbaeclfheaiclfhiadcufgdmbkkalc36mbinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfaeczfydbBdbaicCfaecCfydbBdbaicKfaecKfydbBdbaic3faec3fydbBdbaecafheaicafhiavc9Gfgvci0mbkkavTmbdndnavcrGgdmbavhlxekavc94GhlinaiaeRbb86bbaicefhiaecefheadcufgdmbkkavcw6mbinaiaeRbb86bbaicefaecefRbb86bbaicdfaecdfRbb86bbaicifaecifRbb86bbaiclfaeclfRbb86bbaicvfaecvfRbb86bbaicofaecofRbb86bbaicrfaecrfRbb86bbaicwfhiaecwfhealc94fglmbkkabkk:pedbcj:GdktFFuuFFuuFFuubbbbFFuFFFuFFFuFbbbbbbjZbbbbbbbbbbbbbbjZbbbbbbbbbbbbbbjZ86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;bc;0:Gdkxebbbdbbbj:qbb",t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=="object")return{supported:!1};var a,n=WebAssembly.instantiate(i(e),{}).then(function(m){a=m.instance,a.exports.__wasm_call_ctors()});function i(m){var b=new Uint8Array(m.length);for(var u=0;u<m.length;++u){var M=m.charCodeAt(u);b[u]=M>96?M-97:M>64?M-39:M+4}var y=0;for(var u=0;u<m.length;++u)b[y++]=b[u]<60?t[b[u]]:(b[u]-60)*64+b[++u];return b.buffer.slice(0,y)}function s(m){if(!m)throw Error("Assertion failed")}function r(m){return new Uint8Array(m.buffer,m.byteOffset,m.byteLength)}var o=48,c=16;function h(m,b){var u=m.meshlets[b*4+0],M=m.meshlets[b*4+1],y=m.meshlets[b*4+2],g=m.meshlets[b*4+3];return{vertices:m.vertices.subarray(u,u+y),triangles:m.triangles.subarray(M,M+g*3)}}function l(m,b,u,M,y,g,w,v,A,I){var _=a.exports.sbrk,S=a.exports.meshopt_buildMeshletsBound(b.length,g,w),R=_(S*c),U=_(b.length*4),F=_(b.length),z=_(b.byteLength),Y=_(u.byteLength),H=new Uint8Array(a.exports.memory.buffer);H.set(r(b),z),H.set(r(u),Y);var X=m(R,U,F,z,b.length,Y,M,y,g,w,v,A,I);H=new Uint8Array(a.exports.memory.buffer);var C=H.subarray(R,R+X*c),j=new Uint32Array(C.buffer,C.byteOffset,C.byteLength/4).slice();for(var q=0;q<X;++q){var L=j[q*4+0],W=j[q*4+1],M=j[q*4+2],ie=j[q*4+3];a.exports.meshopt_optimizeMeshlet(U+L*4,F+W,ie,M)}var ae=X?j[(X-1)*4+0]+j[(X-1)*4+2]:0,O=X?j[(X-1)*4+1]+j[(X-1)*4+3]*3:0,J={meshlets:j,vertices:new Uint32Array(H.buffer,U,ae).slice(),triangles:new Uint8Array(H.buffer,F,O).slice(),meshletCount:X};return _(R-_(0)),J}function d(m){var b=new Float32Array(a.exports.memory.buffer,m,o/4);return{centerX:b[0],centerY:b[1],centerZ:b[2],radius:b[3],coneApexX:b[4],coneApexY:b[5],coneApexZ:b[6],coneAxisX:b[7],coneAxisY:b[8],coneAxisZ:b[9],coneCutoff:b[10]}}function f(m,b,u,M){var y=a.exports.sbrk,g=[],w=y(b.byteLength),v=y(m.vertices.byteLength),A=y(m.triangles.byteLength),I=y(o),_=new Uint8Array(a.exports.memory.buffer);_.set(r(b),w),_.set(r(m.vertices),v),_.set(r(m.triangles),A);for(var S=0;S<m.meshletCount;++S){var R=m.meshlets[S*4+0],U=m.meshlets[S*4+1],F=m.meshlets[S*4+3];a.exports.meshopt_computeMeshletBounds(I,v+R*4,A+U,F,w,u,M),g.push(d(I))}return y(w-y(0)),g}function p(m,b,u,M){var y=a.exports.sbrk,g=y(o),w=y(m.byteLength),v=y(b.byteLength),A=new Uint8Array(a.exports.memory.buffer);A.set(r(m),w),A.set(r(b),v),a.exports.meshopt_computeClusterBounds(g,w,m.length,v,u,M);var I=d(g);return y(g-y(0)),I}function x(m,b,u,M,y){var g=a.exports.sbrk,w=g(o),v=g(m.byteLength),A=M?g(M.byteLength):0,I=new Uint8Array(a.exports.memory.buffer);if(I.set(r(m),v),M)I.set(r(M),A);a.exports.meshopt_computeSphereBounds(w,v,b,u,A,M?y:0);var _=d(w);return g(w-g(0)),_}return{ready:n,supported:!0,buildMeshlets:function(m,b,u,M,y,g){s(m.length%3==0),s(b instanceof Float32Array),s(b.length%u==0),s(u>=3),s(M>=3&&M<=256),s(y>=1&&y<=512),g=g||0;var w=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m);return l(a.exports.meshopt_buildMeshletsFlex,w,b,b.length/u,u*4,M,y,y,g,0)},buildMeshletsFlex:function(m,b,u,M,y,g,w,v){s(m.length%3==0),s(b instanceof Float32Array),s(b.length%u==0),s(u>=3),s(M>=3&&M<=256),s(y>=1&&g<=512),s(y<=g),w=w||0,v=v||0;var A=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m);return l(a.exports.meshopt_buildMeshletsFlex,A,b,b.length/u,u*4,M,y,g,w,v)},buildMeshletsSpatial:function(m,b,u,M,y,g,w){s(m.length%3==0),s(b instanceof Float32Array),s(b.length%u==0),s(u>=3),s(M>=3&&M<=256),s(y>=1&&g<=512),s(y<=g),w=w||0;var v=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m);return l(a.exports.meshopt_buildMeshletsSpatial,v,b,b.length/u,u*4,M,y,g,w)},extractMeshlet:function(m,b){return s(b>=0&&b<m.meshletCount),h(m,b)},computeClusterBounds:function(m,b,u){s(m.length%3==0),s(m.length/3<=512),s(b instanceof Float32Array),s(b.length%u==0),s(u>=3);var M=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m);return p(M,b,b.length/u,u*4)},computeMeshletBounds:function(m,b,u){return s(b instanceof Float32Array),s(b.length%u==0),s(u>=3),f(m,b,b.length/u,u*4)},computeSphereBounds:function(m,b,u,M){return s(m instanceof Float32Array),s(m.length%b==0),s(b>=3),s(!u||u instanceof Float32Array),s(!u||u.length%M==0),s(!u||M>=1),s(!u||m.length/b==u.length/M),M=M||0,x(m,m.length/b,b*4,u,M*4)}}}();var av=function(){var e="b9H79Tebbbe9vx9Geueu9Geub9Gbb9Gkuuuuuuuuuuub9Gouuuuuub9Gwuuuuuu9999b9Giuuueu9Ge98e999Gvuuuuueu9Gd99ueu9Ge99e999Gd98ue98isPdilvboberrwDqklve9Weiiviebeoweuecj:Gdkr9Avo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbK9TW79O9V9Wt9F9NW9UWV9HtW9u9H9U9NW9Ut7beL9TW79O9V9Wt9F9NW9UWV9HtW9o9VV9T9H27bil79IV9RblDwebcekdorq;X9PPdbk;e8EvHuw99euv99wu8Jjjjjbc;Wb9Rgk8Kjjjjbakcxfcbc;Kbz:fjjjb8AakcualcdtalcFFFFi0Ecbyd:W:2:cjbHjjjjbbgxBdxakceBd2adci9Uhmalcd4alfhPcehsinasgzcethsazaP6mbkakcuazcdtgsazcFFFFi0Ecbyd:W:2:cjbHjjjjbbgPBdzakcdBd2aPcFeasz:fjjjbhHaDcd4hOarcd4hAavcd4hCdnalTmbazcufhrcbhvindndnaHcbaiavaC2cdtfgzydlgDaDcjjjj94SEgPcH4cbaoavaA2cdtfgsydlgXcs4aXcjjjj94SE7aP7c:F:b:DD2cbazydbgQaQcjjjj94SEgPcH4cbasydbgLcs4aLcjjjj94SE7aP7c;D;O:B8J27cbazydwgKaKcjjjj94SEgzcH4cbasydwgYcs4aYcjjjj94SE7az7c:3F;N8N27awavaO2cdtfgzydlg8AazydbgE7cFFFFrGgzcm4az7c:fjjK27arGgPcdtfgzydbgscuSmba8A::h3aE::h5aY::h8EaX::h8FaL::haaK::hhaD::hgaQ::h8JcehDinaDhzdnaiasaC2cdtfgDIdba8J9CmbaDIdlag9CmbaDIdwah9CmbaoasaA2cdtfgDIdbaa9CmbaDIdla8F9CmbaDIdwa8E9CmbawasaO2cdtfgDIdba59CmbaDIdla39BmikazcefhDaHaPazfarGgPcdtfgzydbgscu9hmbkkazavBdbavhskaxavcdtfasBdbavcefgval9hmbkkcbhPaHcbyd:0:2:cjbH:bjjjbbakceBd2ak9cb83ibakaeadaxalakcxfz:cjjjbcuamcltadcFFFFd0Ecbyd:W:2:cjbHjjjjbbh8Kakcxfakyd2gKcdtfa8KBdbakaKcefgYBd2dnadci6mbaehsa8KhzamhvindndnaeTmbascwfydbhDasclfydbhHasydbhrxekaPcdfhDaPcefhHaPhrkJbbbbh8JJbbbbJbbbbJbbbbJbbbbJbbjZJbbj:;awaHaO2cdtfgXIdbawaraO2cdtfgQIdbga:tawaDaO2cdtfgLIdlaQIdlgh:tggNaXIdlah:tghaLIdbaa:tN:tgaJbbbb9EEaaJbbbb9BEg5aiaraC2cdtfgrIdwgaaiaHaC2cdtfgHIdwg39BEa5arIdlg8FaHIdlg8L9BEa5arIdbg8EaHIdbg8M9BEg5aaaiaDaC2cdtfgDIdwg8N9BEa5a8FaDIdlgy9BEa5a8EaDIdbg8P9BEg5a3a8N9BEa5a8Lay9BEa5a8Ma8P9BEh5dnaga3aa:tNaha8Naa:tN:tgaaaNaga8Ma8E:tNaha8Pa8E:tN:tg8Ea8ENaga8La8F:tNahaya8F:tN:tggagNMMghJbbbb9Bmba5ah:r:vh8Jkazcxfa5Udbazcwfaaa8JNUdbazclfaga8JNUdbaza8Ea8JNUdbascxfhsazczfhzaPcifhPavcufgvmbkkcbhzakcxfaYcdtfcuadcdtadcFFFFi0Ecbyd:W:2:cjbHjjjjbbgDBdbakaKcdfgPBd2dnadTmbaDhsinasazBdbasclfhsadazcefgz9hmbkkakcxfaPcdtfcuamcdtadcFFFF970Ecbyd:W:2:cjbHjjjjbbgvBdbakaKcifgzBd2akcxfazcdtfamcbyd:W:2:cjbHjjjjbbgYBdbakaKclfBd2dnadci6mba8KcxfhsavhPcbhzinaPazBdbaYazfcdcbasIdbg8JJbbbb9DEa8JJbbbb9EV86bbaPclfhPasczfhsamazcefgz9hmbkkdnalTmbcbhIakydlh8Rakydbh8SinaIcdthzdna8SaIcefgIcdtfydbgsa8SazfydbgzSmbasaz9RhQa8RazcdtfhLcbhRinaLaRcdtfg8Uydbgzcd4g8Vci2g8WazciGcdtgsyd:e:G:cjbfhza8Wasydj:G:cjbfhsdnaeTmbaeazcdtfydbhzaeascdtfydbhskdnaRcefgRaQ9pmbaxazcdtfydbhKaxascdtfydbhEaYa8Vfh8Aava8Vcdtfh8XaRhwinaLawcdtfgXydbgzcd4gsci2gOazciGcdtgzyd:e:G:cjbfhPaOazydj:G:cjbfhzdnaeTmbaeaPcdtfydbhPaeazcdtfydbhzkdndnaxazcdtfydbaKSmbaxaPcdtfydbaE9hmekaYasfRbbgza8ARbbgPVciSmbdnazaPGmba8VhPdna8Va8XydbgzSmba8XhHinaHavazgPcdtfgrydbgzBdbarhHaPaz9hmbkkdnasavascdtfgHydbgzSmbinaHavazgscdtfgrydbgzBdbarhHasaz9hmbkkaPasSmbaYasfgHRbbaYaPfgzRbbVciSmeavascdtfaPBdbazazRbbaHRbbV86bbkdna8UydbciGa8WfgsaDascdtfgPydbgzSmbinaPaDazgscdtfgHydbgzBdbaHhPasaz9hmbkkdnaXydbciGaOfgPaDaPcdtfgHydbgzSmbinaHaDazgPcdtfgrydbgzBdbarhHaPaz9hmbkkasaPSmbaDaPcdtfasBdbkawcefgwaQ9hmbkkaRaQ9hmbkkaIal9hmbkkdnadTmbcbhrinarhsdnaraDarcdtfgwydbgzSmbawhPinaPaDazgscdtfgHydbgzBdbaHhPasaz9hmbkkawasBdbarcefgrad9hmbkcbh8Vabcbadcltz:fjjjbhQdnadci6mbaqceGhKaDhLaeh8Acbh8Windna8Ka8WcltfgPIdxJbbbb9Bmbaea8Wci2gEcdtfhXcbhsa8VhwinaQaLasfydbcltfhzdndnaeTmba8AasfydbhHaXasc:e:G:cjbfydbcdtfydbhOaXascj:G:cjbfydbcdtfydbhxxekasc:e:G:cjbfydbaEfhOascj:G:cjbfydbaEfhxawhHkazaPIdbghaoaHaA2cdtfgrIdbg8JaPIdwg8EarIdwggNaha8JNaPIdlg5arIdlghNMMgaN:tg8FJbbbbJbbjZa8EagaaN:tg8Ea8ENa8Fa8FNa5ahaaN:tgaaaNMMg8F:r:va8FJbbbb9BEJ;As6nJbbjZaiaxaC2cdtfgrIdwaiaHaC2cdtfgHIdwg3:tg8Faga8FagNarIdbaHIdbg8L:tg8Ma8JNaharIdlaHIdlg8N:tgyNMMg8FN:tg5aiaOaC2cdtfgHIdwa3:tg3aga3agNaHIdba8L:tg8Pa8JNahaHIdla8N:tg8NNMMg3N:tggNa8Ma8Ja8FN:tg8La8Pa8Ja3N:tg8JNayaha8FN:tg8Fa8Naha3N:tghNMMJbbbbJbbjZa5a5Na8La8LNa8Fa8FNMMagagNa8Ja8JNahahNMMNg8J:rgg:va8JJbbbb9BENgh:lg8Ja8JJbbjZ9EEg8Ja8JJ7;A9s89NJ:L9t9s::MNJ;ob;jZMJbbjZa8J:t:rNg8J:ta8JahJbbbb9DENg8Jaga8JNaKEg8JNazIdbMUdbazaaa8JNazIdlMUdlaza8Ea8JNazIdwMUdwawcefhwasclfgscx9hmbkkaLcxfhLa8Acxfh8Aa8Vcifh8Va8Wcefg8Wam9hmbkcbhrinarhsdnaravarcdtfgPydbgzSmbinaPavazgscdtfgHydbgzBdbaHhPasaz9hmbkkaQarc8W2fgzc3fJbbjZJbbj:;aYasfRbbceGEg8JUdbazc8Sfa8JUdbaza8JUdxarcefgram9hmbkkaqcdGhvcbhsaDhPaQhzindnasaPydb9hmbdndnazcwfgHIdbg8Ja8JNazIdbggagNazclfgrIdbghahNMMgaJbbbb9BmbaHa8JJbbjZaa:r:vgaNUdbarahaaNUdbazagaaNg8JUdbxekaHa8JJbbbbNUdbarahJbbbbNUdbazagJbbbbNg8JUdba8JJbbjZavEh8Jkaza8JUdbkaPclfhPazczfhzadascefgs9hmbkcbhzaQhsindnazaDydbgPSmbasaQaPcltfgPydwBdwasaP8Pdb83dbkaDclfhDasczfhsadazcefgz9hmbkkdnakyd2gsTmbascdtakcxffc98fhzinazydbcbyd:0:2:cjbH:bjjjbbazc98fhzascufgsmbkkakc;Wbf8Kjjjjbk;:levucualcefgocdtaocFFFFi0Ecbyd:W:2:cjbHjjjjbbhoavavyd9GgrcdtfaoBdbavarcefBd9GabaoBdbcuadcdtadcFFFFi0Ecbyd:W:2:cjbHjjjjbbhoavavyd9GgrcdtfaoBdbavarcefBd9GabaoBdlabydbclfcbalcdtz:fjjjbhoadci9UhwdnadTmbdnaeTmbaehvadhrinaoaiavydbcdtfydbcdtfgDaDydbcefBdbavclfhvarcufgrmbxdkkadhraihvinaoavydbcdtfgDaDydbcefBdbavclfhvarcufgrmbkkdnalTmbcbhraohvinavydbhDavarBdbavclfhvaDarfhralcufglmbkkdnadci6mbabydlhrcbhlcdhvindndnaeTmbaiaealfgqydbcdtfhDaiaqcwfydbcdtfhdaiaqclfydbcdtfhqxekaialfgDcwfhdaDclfhqkadydbhdaqydbhqaoaDydbcdtfgDaDydbgDcefBdbaraDcdtfavc9:fBdbaoaqcdtfgDaDydbgDcefBdbaraDcdtfavcufBdbaoadcdtfgDaDydbgDcefBdbaraDcdtfavBdbalcxfhlavclfhvawcufgwmbkkabydbcbBdbk:SEvxui99duv99xu8Jjjjjbc;Wb9Rgw8Kjjjjbawcxfcbc;Kbz:fjjjb8AawcualcdtalcFFFFi0Ecbyd:W:2:cjbHjjjjbbgDBdxawceBd2adci9Uhqalcd4alfhkaoz:mjjjbhocehxinaxgmcethxamak6mbkawcuamcdtgxamcFFFFi0Ecbyd:W:2:cjbHjjjjbbgkBdzawcdBd2akcFeaxz:fjjjbhPavcd4hsdnalTmbamcufhzcbhHindndnaPcbaiaHas2cdtfgmydlgvavcjjjj94SEgxcH4ax7c:F:b:DD2cbamydbgOaOcjjjj94SEgxcH4ax7c;D;O:B8J27cbamydwgAaAcjjjj94SEgmcH4am7c:3F;N8N27azGgkcdtfgmydbgxcuSmbaA::hCav::hXaO::hQcehvinavhmdnaiaxas2cdtfgvIdbaQ9CmbavIdlaX9CmbavIdwaC9BmikamcefhvaPakamfazGgkcdtfgmydbgxcu9hmbkkamaHBdbaHhxkaDaHcdtfaxBdbaHcefgHal9hmbkkcbhkaPcbyd:0:2:cjbH:bjjjbbawceBd2aw9cb83ibawaeadaDalawcxfz:cjjjbcuaqcltadcFFFFd0Ecbyd:W:2:cjbHjjjjbbhLawcxfawyd2gKcdtfaLBdbawaKcefgOBd2dnadci6mbaehxaLhmaqhHindndnaeTmbaxcwfydbhzaxclfydbhvaxydbhPxekakcdfhzakcefhvakhPkJbbbbhQdnaiavas2cdtfgvIdbaiaPas2cdtfgPIdbgX:tgYaiazas2cdtfgzIdlaPIdlgC:tg8ANavIdlaC:tgCazIdbaX:tgEN:tgXaXNaCazIdwaPIdwg3:tg5NavIdwa3:tg3a8AN:tgCaCNa3aENaYa5N:tgYaYNMMg8AJbbbb9BmbJbbjZa8A:r:vhQkamcxfa8AJbbbb9CBdbamcwfaXaQNUdbamclfaYaQNUdbamaCaQNUdbaxcxfhxamczfhmakcifhkaHcufgHmbkkcbhmawcxfaOcdtfcuadcdtg8EadcFFFFi0Ecbyd:W:2:cjbHjjjjbbgvBdbawaKcdfg8FBd2dnadTmbavhxinaxamBdbaxclfhxadamcefgm9hmbkkdnalTmbcbhaawydlhhawydbhginaacdthmdnagaacefgacdtfydbgxagamfydbgmSmbaxam9RhAahamcdtfh8Jcbh8Kina8Ja8Kcdtfg8Lydbgmcd4gkci2g8MamciGcdtgxyd:e:G:cjbfhma8Maxydj:G:cjbfhxdnaeTmbaeamcdtfydbhmaeaxcdtfydbhxkdna8Kcefg8KaA9pmbaLakcltfhOaDamcdtfydbh8NaDaxcdtfydbhya8KhHina8JaHcdtfg8Pydbgmcd4gkci2gzamciGgPcdtgmyd:e:G:cjbfhxazamydj:G:cjbfhmdnaeTmbaeaxcdtfydbhxaeamcdtfydbhmkdndnaDamcdtfydba8NSmbaDaxcdtfydbay9hmekaOIdwaLakcltfgmIdwNaOIdbamIdbNaOIdlamIdlNMMao9ETmbaOydxamydx9hmbdna8LydbciGa8MfgxavaxcdtfgkydbgmSmbinakavamgxcdtfgPydbgmBdbaPhkaxam9hmbka8PydbciGhPkdnaPazfgkavakcdtfgPydbgmSmbinaPavamgkcdtfgzydbgmBdbazhPakam9hmbkkaxakSmbavakcdtfaxBdbkaHcefgHaA9hmbkka8KaA9hmbkkaaal9hmbkkdndndnadTmbcbhzinazhxdnazavazcdtfgHydbgmSmbaHhkinakavamgxcdtfgPydbgmBdbaPhkaxam9hmbkkaHaxBdbazcefgzad9hmbkcbh8Mabcbadcx2z:fjjjbh8Padcd9nmeavhAaeh8NcbhyinaLaycltfhkaeayci2g8JcdtfhDcbhxa8MhHina8PaAaxfydbcx2fhmdndnaeTmba8NaxfydbhzaDaxc:e:G:cjbfydbcdtfydbhOaDaxcj:G:cjbfydbcdtfydbhPxekaxc:e:G:cjbfydba8JfhOaxcj:G:cjbfydba8JfhPaHhzkamakIdbaiaPas2cdtfgPIdwaiazas2cdtfgzIdwgC:tgoaoNaPIdbazIdbgY:tgQaQNaPIdlazIdlg8A:tgXaXNMMaiaOas2cdtfgPIdwaC:tgCaCNaPIdbaY:tgYaYNaPIdla8A:tg8Aa8ANMMNgE:rg3J;As6nJbbjZaoaCNaQaYNaXa8ANMMJbbbbJbbjZa3:vaEJbbbb9BENgQ:lgoaoJbbjZ9EEgoaoJ7;A9s89NJ:L9t9s::MNJ;ob;jZMJbbjZao:t:rNgo:taoaQJbbbb9DENgoNamIdbMUdbamakIdlaoNamIdlMUdlamakIdwaoNamIdwMUdwaHcefhHaxclfgxcx9hmbkaAcxfhAa8Ncxfh8Na8Mcifh8MaycefgyaqSmdxbkkabcbadcx2z:fjjjb8Axekcbhxavhka8Phmindnaxakydb9hmbJbbbbhodnamcwfgPIdbgQaQNamIdbgXaXNamclfgzIdbgCaCNMMgYJbbbb9BmbJbbjZaY:r:vhokaPaQaoNUdbazaCaoNUdbamaXaoNUdbkakclfhkamcxfhmadaxcefgx9hmbkkdnarJbbbb9ETmbawcxfa8Fcdtfcuadcltg8Pa8EcFFFFi0Ecbyd:W:2:cjbHjjjjbbg8JBdbdndnar:ngo:lJbbb9p9DTmbao:Ohmxekcjjjj94hmkaKcifh8Famce9imbamcqamcq9iEh8Nadci6hLcbhAina8Jcba8Pz:fjjjbhPdnaLmbcbhDavhOinavaDcx2fhecbhxinabaOaxfydbgzcx2fgmIdwhoabaeaxcj:G:cjbfydbcdtfydbgHcx2fgkIdwhQamIdbhXakIdbhCamIdlhYakIdlh8AaPazcltfgmamIdxJbbjZMUdxamamIdbaCaX:taoaQNaXaCNaYa8ANMMgXaXNJbbbbaXJbbbb9EEgXNgCMUdbamamIdla8AaY:taXNgYMUdlamaQao:taXNgoamIdwMUdwaPaHcltfgmamIdxJbbjZMUdxamamIdbaC:tUdbamamIdlaY:tUdlamamIdwao:tUdwaxclfgxcx9hmbkaOcxfhOaDcefgDaq9hmbkkdnadTmbaraA:Z:tgoJbbjZaoJbbjZ9DEJbbbZNh8AcbhxavhkabhzaPhmindnaxakydb9hmbamcxfIdbgQJbbbb9ETmbJbbbbhodnamcwfIdba8AaQ:vgQNazcwfgPIdbMgXaXNamIdbaQNazIdbMgCaCNamclfIdbaQNazclfgHIdbMgQaQNMMgYJbbbb9BmbJbbjZaY:r:vhokaPaXaoNUdbaHaQaoNUdbazaCaoNUdbkakclfhkazcxfhzamczfhmadaxcefgx9hmbkkaAcefgAa8N9hmbkkdnadTmbcbhmabhxindnamavydbgkSmbaxabakcx2fgkydwBdwaxak8Pdb83dbkavclfhvaxcxfhxadamcefgm9hmbkkdna8FTmba8Fcdtawcxffc98fhminamydbcbyd:0:2:cjbH:bjjjbbamc98fhma8Fcufg8Fmbkkawc;Wbf8Kjjjjbk9teiucbcbyd:4:2:cjbgeabcifc98GfgbBd:4:2:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:4:2:cjbgeabcrfc94GfgbBd:4:2:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd:4:2:cjbge9Rcifc98GaefgbBd:4:2:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk9pee98abab:Igbabab:Ige:Iab9e9P9q;U;G9c:t;58::I9e8N8Es;O:h;a9w:;:G:Iae9e9c86v;H9t9v:LZ:Iab9e:b9ExpFF;F:;:I9ebbbbbb;WZ:G:G:G:2k0ed98ababab:Ige:Igdaeae:I:Iae9e:NS87:m:h;n;g8::I9et;N;k;I;5bI:;:G:Iadae9e:Y;79U:jzH:bZ:I9e93:S;l9u9v9v;f:;:G:Iab:G:G:2k:K8Flqud98zul988Jjjjjbc:Wl9Rgv8Kjjjjbcbhoadc99fcK9Tgrcbarcb9kEgwc9O2adfhDdnalcdtc:q:G:cjbfydbgqaicufgkfgdcb9imbawak9RhxdnadTmbaqaifgdceGhmawcdtaicdt9Rc:O:G:cjbfhradc9:GhPavc;adfhdcbhoin9ebbbbbbbbhs9ebbbbbbbbhzdnaxaofgHcb9imbarc98fydb:3hzkadaz85ibdnaHcu9imbarydb:3hskadcwfas85ibadczfhdarcwfhraPaocdfgo9hmbkamTmeaxaofhxkdndnaxcb9omb9ebbbbbbbbhzxekaxcdtyd:G:G:cjb:3hzkavc;adfaocitfaz85ibkaDc9OfhOcbhdaqcbaqcb9kEhmaic;:FFFrGhHaiceGhAaicitavc;adffc9WfhPinadhxdndnaice9omb9ebbbbbbbbhzxekcbhr9ebbbbbbbbhzdnakTmbaPhdabhoinaocwf8Ribad8Rib:Iao8Ribadcwf8Rib:Iaz:G:Ghzadc9WfhdaoczfhoaHarcdfgr9hmbkaATmekabarcitf8Ribavc;adfaxakfar9Rcitf8Rib:Iaz:Ghzkavaxcitfaz85ibaPcwfhPaxcefhdaxam9hmbkaic;:FFFrGhHaiceGhCc8VaD9RhXc8WaD9RhQavc;Gifc98fgLaqcdtfhKawcdtc:G:G:cjbfhwavc;adfc94fhYavc;Gifc9Wfh8Aavc9WfhEaDc9Nfh3aqhxdninavaxcitgdf8Ribhzdnaxce9imbcbhrdndnaxce9hmbaxhdxekaxceGhmaxc;:FFFrGhPaEadfhdcbhravc;Gifhoinaoaz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbaoclfadcwf8Ribas:Ggz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbad8Ribas:Ghzaocwfhoadc9WfhdaParcdfgr9hmbkamTmeaxar9Rhdkavc;Gifarcdtfaz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbavadcitfc94f8Ribas:GhzkazaOz:njjjbgz9ebbbbbb;aZ:I:C9ebbbbbba;a:Iaz:Ggzaz;8dg5:3:HhzdndndndndnaOce9ig8Embavc;Gifaxcdtfc98fgdadydbgdadaQ91gdaQt9RgoBdbaoaX91h8Fada5fh5xekaOmeavc;Gifaxcdtfc98fydbcL91h8Fka8Fce9imdxekcdh8Faz9ebbbbbb;GZ9Mmbcbh8Fxekcehodnaxce9imbcbhrcbhPdnaxceSmbaxceGhaaxc;:FFFrGhAcbhravc;GifhdcbhPinadydbhodndndndnaPTmbcFFFrhPxekaoTmecjjjwhPkadaPao9RBdbcbhPxekcehPkadclfgmydbhodndndndnaPmbcFFFrhPxekaoTmecjjjwhPkamaPao9RBdbcehPcbhoxekcbhPcehokadcwfhdaAarcdfgr9hmbkaaTmekavc;GifarcdtfgrydbhddndnaPTmbcFFFrhoxekcehoadTmecjjjwhokaraoad9RBdbcbhokdna8EmbcFFFihddndna3PdebdkcFFFehdkavc;Gifaxcdtfc98fgrarydbadGBdbka5cefh5a8Fcd9hmb9ebbbbbb;WZaz:Hhzcdh8Faombaz9ebbbbbb;WZaOz:njjjb:Hhzkdnaz9ebbbbbbbb9Imbdnaxaq9mmbaxaq9RgdciGhrcbhoaxhPdndnaqax9Rc980mbadc98Ghma8AaxcdtfhdcbhoaxhPinadydbadclfydbadcwfydbadcxfydbaoVVVVhoadc9WfhdaPc98fhPamc98fgmmbkarTmekaLaPcdtfhdinadydbaoVhoadc98fhdarcufgrmbkkaoTmbavc;Gifaxcdtfc98fhdinaxcufhxaOc9OfhOadydbhoadc98fhdaoTmbxlkkaKhdaxhPinaPcefhPadydbhoadc98fhdaoTmbkaYaiaxfcitfhminavc;adfaxaifgAcitfawaxcefgxcdtfydb:385ibdndnaice9omb9ebbbbbbbbhzxekcbhr9ebbbbbbbbhzdnakTmbamhdabhoinaocwf8Ribad8Rib:Iao8Ribadcwf8Rib:Iaz:G:Ghzadc9WfhdaoczfhoaHarcdfgr9hmbkaCTmekabarcitf8Ribavc;adfaAar9Rcitf8Rib:Iaz:Ghzkavaxcitfaz85ibamcwfhmaxaP9imbkaPhxxekkdndnazcKaD9Rz:njjjbgz9ebbbbbb9Wc9MTmbavc;Gifaxcdtfaz9ebbbbbb9W8::I;8dgd:39ebbbbbb9W;b:Iaz:G;8dBdbaxcefhxaDhOxekaz;8dhdkavc;GifaxcdtfadBdbkdnaxcb9imb9ebbbbbb;WZaOz:njjjbhzdndnaxceGTmbaxhoxekavaxcitfazavc;Gifaxcdtfydb:3:I85ibaxcufhoaz9ebbbbbb9W8::IhzkdnaxTmbaocefhraocdtavc;Giffc98fhdaocitavfc94fhoinaoaz9ebbbbbb9W8::Igsadydb:3:I85ibaocwfazadclfydb:3:I85ibadc94fhdaoc9Wfhoas9ebbbbbb9W8::Ihzarc9:fgrmbkkavaxcitfhHaxhdindndnaqaxadgi9RgAaqaA9iEgdcb9omb9ebbbbbbbbhzxekadcefgociGhrdndnadci9pmbcbhd9ebbbbbbbbhzxekcbhPcbaoc98G9Rhm9ebbbbbbbbhzcbhdinadc1:2:cjbf8RibaHadfgocKf8Rib:Iadcj:2:cjbf8Ribaoczf8Rib:Iadc;4:1:cjbf8Ribaocwf8Rib:Iadc;W:1:cjbf8Ribao8Rib:Iaz:G:G:G:GhzadcafhdamaPc98fgP9hmbkarTmecbaP9Rhdkadcithdinadc;W:1:cjbf8RibaHadf8Rib:Iaz:Ghzadcwfhdarcufgrmbkkavc:GefaAcitfaz85ibaHc94fhHaicufhdaicb9kmbkkdndndndndnalPleddblk9ebbbbbbbbhhdnaxce9imbaxhddnaxceGTmbavc:Gefaxcitfgdc94fgoao8Ribgzad8Ribgs:Ggg85ibadasazag:H:G85ibaxcufhdkaxceSmbadcdfhoadcitavc:Geffc9Wfhdinadad8Ribgsadcwfgr8RibggadczfgH8Ribg8J:Ggz:Gg8K85ibaHa8Jagaz:H:G85ibarazasa8K:H:G85ibadc9Wfhdaoc9:fgocd9kmbkaxceSmbaxcefhoaxcitavc:Geffc94fhdinadad8Ribgzadcwfgr8Ribgs:Ggg85ibarasazag:H:G85ibadc94fhdaocufgocd0mbkaxcefhoavc:Gefaxcitfhd9ebbbbbbbbhhinahad8Rib:Ghhadc94fhdaocufgocd0mbkkav8Ri:Gehza8Fmdaeaz85ibaeah85izaeav8Ri:Oe85iwxikdndnaxcb9omb9ebbbbbbbbhzxekdndnaxciGci9hmb9ebbbbbbbbhzaxhoxekaxcefciGhravc:Gefaxcitfhd9ebbbbbbbbhzaxhoinaocufhoazad8Rib:Ghzadc94fhdarcufgrmbkkaxci6mbaocefhraocitavc:Geffc9OfhdinazadcKf8Rib:Gadczf8Rib:Gadcwf8Rib:Gad8Rib:Ghzadc9Gfhdarc98fgrmbkkaeaz:Aaza8FE85ibxdkdndnaxcb9omb9ebbbbbbbbhzxekdndnaxciGci9hmb9ebbbbbbbbhzaxhoxekaxcefciGhravc:Gefaxcitfhd9ebbbbbbbbhzaxhoinaocufhoazad8Rib:Ghzadc94fhdarcufgrmbkkaxci6mbaocefhraocitavc:Geffc9OfhdinazadcKf8Rib:Gadczf8Rib:Gadcwf8Rib:Gad8Rib:Ghzadc9Gfhdarc98fgrmbkkaeaz:Aaza8FE85ibav8Ri:Geaz:Hhzcehddnaxce9imbaxciGhodnaxcufci6mbaxc;8FFFrGhHavc:Gefcafhdcbhrinazadc9Of8Rib:Gadc9Wf8Rib:Gadc94f8Rib:Gad8Rib:GhzadcafhdaHarclfgr9hmbkaoTmearcefhdkavc:Gefadcitfhdinazad8Rib:Ghzadcwfhdaocufgombkkaeaz:Aaza8FE85iwxekaeaz:A85ibaeah:A85izaeav8Ri:Oe:A85iwkavc:Wlf8Kjjjjba5crGk:ediiue98eu8Jjjjjbcz9Rgd8Kjjjjbdndnab:8gicFFFFrGglc;A:F:K;Ul0mbaeab:7gvav9e:d;i;j9T8W9F;KZ:I9ebbbbbbUJ:G9ebbbbbbU;d:Ggv9ebbb9q;7h;5:;:I:Gav9e9J9I8A9H:0z9r:::I:G85ibav;8dhlxekdnalcjjj;8r6mbaeabab:t:785ibcbhlxekadalalcL4c;Q9:fgocLt9R:::785iwadcwfadaocecbz:kjjjbhlad8Ribhvdnaicu9kmbaeav:A85ibcbal9Rhlxekaeav85ibkadczf8Kjjjjbalk;piiiue99e988Jjjjjbcz9Rge8Kjjjjbdndnab:8gdcFFFFrGgic;A:F:K;6i0mbJbbjZhlaicjjj;mi6meab:7z1jjjbhlxekdnaic;r:N;T:dl0mbdnaic;K:x;Bjl6mb9eKR9e9u;7hDn9eKR9e9u;7hD;aadcb9iEab:7:Gz1jjjb:mhlxdkab:7hvdnadcu9kmbav9eKR9e9u;7h;5Z:Gz:jjjjbhlxdk9eKR9e9u;7h;5Zav:Hz:jjjjbhlxekdnaic;v;J1:hl0mbdnaic;G;B:;:fl6mb9eKR9e9u;7hYn9eKR9e9u;7hY;aadcb9iEab:7:Gz1jjjbhlxdkdnadcu9kmb9e;sh8Zu98;zO;aab:7:Hz:jjjjbhlxdkab:79e;sh8Zu98;zO;a:Gz:jjjjbhlxekdnaicjjj;8r6mbabab:thlxekabaecwfz:ljjjbhiae8RiwhvdndndndnaiciGPlbedibkavz1jjjbhlxikav:Az:jjjjbhlxdkavz1jjjb:mhlxekavz:jjjjbhlkaeczf8Kjjjjbalk:Uebdndnaecjw9imbab9ebbbbbb;Gu:IhbdnaecFs9pmbaec:b94fhexdkab9ebbbbbb;Gu:IhbaecpLaecpL6Ec:c9Wfhexekaec:b949kmbab9ebbbbbb9Gi:Ihbdnaec:49W9nmbaec;jrfhexekab9ebbbbbb9Gi:Ihbaec;W9Oaec;W9O0EcMsfhekabaecFrf:T9c80:g:;:Ikk;mQdbcj:Gdk:WQebbbdbbbbbbbebbbibbblbbblbbbobbb:d;5:Ib9e9o9Ub;88PXb;r9x8Nb;D80;1b9I;B;ab88:z:vbc:qJb9J9r;:b:7;E:Rb:39H;fb869U8Kb;s9n9cb6o;GbD;Q8Ub3M;rb;R5;:b8P:X3b;O8::Nb;181:cb9e:78Ub:C;P:eb:08M9Wbc9:9Fb;w:r85b9t:d85b:C;085b:l9F:eby;5:9b;48F87b;EF:xbs:yvbH8V;Vbq9A:lb9T8F9Tb;p9:BbD;l8NbS9p:3b:E9MZbR;Q9Fb:68N91b;L;R;hb8997;Xb;385rbM9s:kb;79R;Qb8F:X9Fbw9D:nb8Wi9wb97;8Sb;W:R9Rba:8;pbB;0:Ab;J:P5b9E9H:rbwE;Mb:f:zWb:GC9Fb:nn9Obj;yFb8N79nboo8Xb;k9wXb;j:O7b97;I9Gb9R:m;abY;e9hb;n9N;dbD;O;Cb9z:dIb:l4;eb:M3:wb9e:V;DbY9x;rb:L8:vbvrFb8Z9:Zb;c8Y;Ob:y9p;Eb:7998Yb8M89;db8E9R;Vb:F;49Eb818F86bu;Y;kb;X:h5b98:qhbf8K98b;v9U;6b8WR93bX87Jb:1C;gb;dY:Db:T;e;cb8S9ncbxb9Db:g99Sb;JGRb:B;g:Ab8Z9Ibb:0;s98b:0:N:xb839v;vb;x8:;2b:JzKb9n4;8b9K:DIb9W;x:Rb9J98;4b96:W9xbLX;Nb;a69wb87;w;zb:N:eUb8K8J;lb;w:k93b9A9u8Jbb8F:5b;XqEbY;o;Fb:F8XFb9M8Efb:z9x9Hb:S;79hb9:u;ybgW:3b8Y;O:jb;M:;9Gb;V;e;nb2BDb9DZ;ubQ;E;xb9y87;Eb;E:BMb;sgyby:g;Ob;I9y9nb;g;k8Ybw;JQb;G99;lbL;a9qb;Z5:NbK;G9Bb8UA80b:dO9Ib:d9ieb;1:o9Bb:T:Wub8E;P;Yb9i9kJbz9N;tb:Q;D;yb:U9F9cbf9H;obqy:Kb;t:z:0bo:M;Yb9C93ub:J;c:db9H881b:k794b:V:m9Ab9V;x:9bR:M9Jb;0:;;lb:n:b;Vb8M;b9Nb9v;kTb;k;zBby:O;sb;c9H:nbO;j93bl8MCbOS:Bb;e9z;eb;i;f9eb9n:Y:rbbL;Zb;uJ:Tb8P6;Lbp;vzbb::;8b8EN;mb9W;o;UbA8:;1b;S;Xjb:Z;N;db;h;4yb:tvNb;bG8:b8UD:ZbkT;Zb1O:Cb:Ra97b8U:1:Fb9hM;cb978Y8Vbx9v9TbV:N:qb9R;N8Fb8X;l:wb95Q9kbc95;Ib;0;F:jb;ON:xb;I;M:eb:z8X:xb1;T9Rb9F9FBb:7pPb9i:A:0b9N:K2bGV9cb:n9D8Yb:FX:4b:8;LDb:n8X8Lb;3t85b8Wv3bmxeb0w9Ob8S;U9yb9h:Q:qbt;Ndb:9;w8Kb;399:Mb9U9iVb:FQ;Vb:oN:Mb:0:r;2b;r9t9rb;pq;Yba:y8Zb;109:b:Y9J9Ob;D8:9Fbn9Dib:f:jub9v9s8Pb839K;ab9T;yzb8Y9i8Yb9B9m91b9oG;ubT9u9UbkD;bbI;19PbC9M;vb8Nr:Db9Dl9qb:087;Bb;Q4;fb:h;5Lb69R99b58N:6b:w9P8Pb;g;m:Sb:TC9ub:q;Ifb1;z:jb8SV9qbl:K::b93rNb;Z8W9Wbb;88Nb;QG:Ob9M;c6b9K;G89b:x;D:db:JZ:xbJNpbm:g:mb8Xc;EbM85:Db;D9W:mbL:3;Nbw;F87bX838Rb9Cj:Gb9Aj:tbzHMbs;O;yb2j:Vb;BF0bU:qsb9zK4b9I:LXb9H;l:7b;h:j:5bzn:9b;s;Ylb6918Nb;R:2;2b;Bg:7bqC:Qb:j8M8Vb9K:d4bD878ZbPN8Ab9r86:Qb5:J;cb:V;T:Ub9C8MOb9T;c9nbR96:Cb;a9w:xbiZ:dbD;W;2b8Rn:mb9T8X:zb85:0rbxaXb;y;d9Bb;1M;eb;g:T0b9o;k:Lb:N83;nb;M:PBb:RMNb;D9c9ObY9J;Eb4:m;Vb9O:l9sb;8;B83b:U:H:Rb;FX8Xbb:U:Hbx;7;Ab9K9n9Mb;Tv:3b8PW8Wb9x9w:;b9hF86bf;5:5b91::;Zby:t;Fb:Rj8Wb9M:m;2bl;lXb;6gob;z;K5b89:Z:Kb9xE:pbB;nDb9o9c;PbA:::Kb8Z8J:1b;W:Q8Ab9pW:Ob;s;b:LbkZsb9B94;nb8J;54b97:llb:jLVb;g:M9tb9V9U;Ib;V;Rbb:B9k9yb;e;A:3b:Q9M:6b4;p;pb;rd5b:X;XRb:m:z;bb;d:T93b:g9i;Ab;39D:Gb;gj;0b:S;W8Vb;D;S:AbZ9C:8b;q;E9Tb:q;h8FbI;B:2b:J8L86bb:V:Ab:T9t:tb:29xlb8PR:0b0j9:b;Ar:Nb4:QPb979z:HbQOIb;C:3Rb;6;Lpb:j;B;:b:j::pb;K42bo:P;8b8:j9Wb:f9UXbp:hFby8:rb9H9N8ZbIK:gb9n:9;Qb:Z;N:Vb:p9T9Ub:v9N85b8X:;9Bb:e;x9ib8W;FQb;hRJb8L9H81b;j9W;ob8W;l:4b:;2pb:Kb:Ibv2;Kb9A;D:Gbh9V9hb9IO;sb:59C:eb9W9H6b9R9w;Gb:z9seb9q9v83b8E;v:3b8Z;X;ebA9U9Fb9D8W;Kb:f8U:Pb5:Y;db:H8YBbw:3:Kb;Q:X;ubQ;3hb:p9P;Kb8NF93bxijb:nnRb9p;n:Gba:L:zb:Z:I;tb8V9Dqb:0;59cbH;A;lb99::;qb:B;B;bb:RL:9b;k:I:bbwf9Cb8U9vLb8Nb9vbuC;Wb;Hr:gbCk9Kb:wc:nb:h::;Eb;ApIb9R8L:2b97:j80bv;Z;:b:5:;:Eb9Of9pb9kI:Ob9p;e9AbR;4:8b;x9A:yb;0;h:vbm9n:nba86:Mb:K9x9FbCZ:XbjU:vb;maebG;D:gb;j;E:2b:;9G;1b9nWHber9Rb:m:W:Sb:Y;a;qb9r9v9ib8E;7Pb:vV;db:Jo87b;an81bo;C97b;GT;mb9o8P;6b;w;k;ib;O;Zcb989K;Eb:B9K;yb;z::8Xb:K:x;db939y;ub9P;J;fb;W;AAb:68688bSKSb9v919Fb;s:9;1b9UM;gb:S8U9DbP9e;Tb38:9cb9H;e:hb8Pp;Pb;N;w;Zbg98;kb9V:r81bw;G;fbF;x:nb9Uf;Ib:Wp;gb:tw;bb989Dtb9R:T:Yb;n9U:Db8:V97b;gHfb;3;p:Pb8P7;Fb:1;j:6b:3b9rb;I:Ymbt:68Kb;L999Gbt;y:kbmX8Sb:bKxb9:9MNbe8PQb:F964bpp::b9wT;Vb;z9:Bb;S;zAb:l:6:5b;e:x;8b8X:O8Nb;X9U;dbN;fBb;y:O9wb:0:O:1b;p;mPbO:jRb9V9x80b8S9w:jb:z;o;Jb;wa:5b9R9E:Qb8:I:CbH9F;mbpk9kb;H;0;7b:o879Tb;I:g8Sb;P;u:eb;8:0:Pb;V;U;rb8U81;jb8V859HbUh9ebE;z;ib:b;8qb;79kfb8V3;yb9t:0:eb9o:z:mb9ug;mbI9v;Cb;a;g;wbkY:wb8A9W:4b9P:v9Kb8M9A9GbZ9s;UbuHsb;0:1Hb;8;l;1b80:8Rb80:8;Ub;O9D;mb;D9E9Gb9N:o:BbM8Z;Vb;jL:4b9H9y:Bb;H9x:8b9r:d;gb;y8:zb;DG9ibR3;Db:VK:Hbh8SSb9z;Z;xb;z96:yb:E9u;ab9p:g;6b9wo;8b;L95:Ub:jgBbU:Tgb9N:t;Cb9v;O:Qb:c8MUb;k;N:Bb9rm:Kb:z8Z:Xb:P;xPb9Pv9ibW:Y;Wbu1:Nb19m:xb;5;rBbhM:Zb97:c9kb:y;phbn:F;Cb;C9h9vb;Ht86b9N;R9cb;::D;Fb9E;u9Fb979N:Kb:6:S96b9v;2:Ib8R18Jbc:69vb9z9UwbhI:gb859h:db:j;J;Mb;L:E;ub6;7nbF9w;Pb3s;kb;f9z:kbN;68Rb;t;b;fbs;f;pb;B9A:Ub9h;f:gb:fJ9Ibh:g87b8S95Nbz9H:hbI9m97bj8S8AbJ:;Ob18M:qb9488:jb:O;e;Kb;L;B97b;e86;cb8M;0;Qb;39N:kbmM:;bW:J8Rb89:t:Xb:998kb:K9r;Cb8N;D9Jb9P;H;Db:ANYb:O8P:vb9O;oybD;T:0b9e:Fab9o:y;kb9W:c9Jb9:988Jbs:58Yb:N;1:obC9w;Nbh;Xwb:1:DIb9V9:9nb:LY9rb:1;5:Rb:c;F;wb:w;D9HbQBdb;e86:Fb:d:I:HbV;T9Tb85:n96b:c:4:Pb9R8Y9CbS8N9Bbb80;Tb;sb93b;8;09vbe9z9nb;GGjbbbbbbbbbbbbn;7h;5ZbbbbR9et8:bbbj:yS;488bbb9G9r;m9487bbbj:dE;W85bbbna8L96Ubbbjg:c;JBbbbb5;Z9P81bc:W:2dkxebbbdbbbn:Bbb",t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=="object")return{supported:!1};var a,n=WebAssembly.instantiate(i(e),{}).then(function(l){a=l.instance,a.exports.__wasm_call_ctors()});function i(l){var d=new Uint8Array(l.length);for(var f=0;f<l.length;++f){var p=l.charCodeAt(f);d[f]=p>96?p-97:p>64?p-39:p+4}var x=0;for(var f=0;f<l.length;++f)d[x++]=d[f]<60?t[d[f]]:(d[f]-60)*64+d[++f];return d.buffer.slice(0,x)}function s(l){if(!l)throw Error("Assertion failed")}function r(l){return new Uint8Array(l.buffer,l.byteOffset,l.byteLength)}function o(l,d,f,p,x,m,b,u,M,y){var g=a.exports.sbrk,w=g(d*16),v=l?g(l.byteLength):0,A=g(f.byteLength),I=g(m.byteLength),_=g(u.byteLength),S=new Uint8Array(a.exports.memory.buffer);if(l)S.set(r(l),v);S.set(r(f),A),S.set(r(m),I),S.set(r(u),_),a.exports.meshopt_generateTangents(w,v,d,A,p,x*4,I,b*4,_,M*4,y),S=new Uint8Array(a.exports.memory.buffer);var R=new Float32Array(S.buffer,w,d*4).slice();return g(w-g(0)),R}function c(l,d,f,p,x,m,b){var u=a.exports.sbrk,M=u(d*12),y=l?u(l.byteLength):0,g=u(f.byteLength),w=new Uint8Array(a.exports.memory.buffer);if(l)w.set(r(l),y);w.set(r(f),g),a.exports.meshopt_generateNormals(M,y,d,g,p,x*4,m,b),w=new Uint8Array(a.exports.memory.buffer);var v=new Float32Array(w.buffer,M,d*3).slice();return u(M-u(0)),v}var h={Compatible:1,ZeroFallback:2};return{ready:n,supported:!0,generateTangents:function(l,d,f,p,x,m,b,u){s(l===null||l instanceof Uint32Array||l instanceof Int32Array||l instanceof Uint16Array||l instanceof Int16Array),s(l===null||l.length%3==0),s(d instanceof Float32Array),s(d.length%f==0),s(f>=3),s(p instanceof Float32Array),s(p.length%x==0),s(x>=3),s(m instanceof Float32Array),s(m.length%b==0),s(b>=2),s(d.length/f==p.length/x),s(d.length/f==m.length/b),s(l!==null||d.length/f%3==0);var M=0;for(var y=0;y<(u?u.length:0);++y)s(u[y]in h),M|=h[u[y]];var g=d.length/f,w=l?l.length:g,v=l===null||l.BYTES_PER_ELEMENT==4?l:new Uint32Array(l);return o(v,w,d,g,f,p,x,m,b,M)},generateNormals:function(l,d,f,p,x){s(l===null||l instanceof Uint32Array||l instanceof Int32Array||l instanceof Uint16Array||l instanceof Int16Array),s(l===null||l.length%3==0),s(d instanceof Float32Array),s(d.length%f==0),s(f>=3),s(l!==null||d.length/f%3==0),s(p>=0&&p<=Math.PI),x=x||0;var m=d.length/f,b=l?l.length:m,u=l===null||l.BYTES_PER_ELEMENT==4?l:new Uint32Array(l);return c(u,b,d,m,f,p,x)}}}();var Od=(e,t,a)=>new P(e,t,a),jd=4,Bd=5,zd=-34*Math.PI/180,Qa=(e,t={})=>new vt({color:e,roughness:0.38,metalness:0.05,clearcoat:0.5,clearcoatRoughness:0.25,...t});function Lg(){let e=new Va,t=(L,W,ie,ae=0)=>{let O=new qe(W,ie);return O.position.y=ae,O.castShadow=O.receiveShadow=!0,L.add(O),O},a=new Et;e.add(a);let n=new Et;a.add(n);let i=(L,W={})=>new vt({color:L,metalness:0.82,roughness:0.34,...W}),s=(L,W,ie)=>t(L,new ji(W.map((ae)=>new Ce(...ae)),128),ie),r=i("#c3c7cb"),o=Qa("#17191b",{clearcoat:0,roughness:0.7});s(a,[[0,0.001],[0.104,0.001],[0.108,0.005]],o),s(a,[[0.108,0.005],[0.109,0.008],[0.109,0.056],[0.108,0.058]],r),s(a,[[0.1065,0.056],[0.1065,0.063]],o);let c="#9b9fa2",h=i("#fff",{roughness:0.3}),l=document.createElement("canvas");l.width=96,l.height=176;{let L=l.getContext("2d");L.fillStyle="#fff",L.fillRect(0,0,96,176),L.fillStyle="#0b0c0d";for(let[W,ie]of[[24,44],[72,132]])L.beginPath(),L.ellipse(W,ie,17,31,0,0,7),L.fill()}let d=new ba(l);d.wrapS=d.wrapT=fa,d.repeat.set(44,13),d.anisotropy=16,d.colorSpace=Ct,h.map=d;let f=i(c);s(n,[[0.1075,0.061],[0.1082,0.063],[0.1082,0.074]],f),t(n,new bn(0.1082,0.1082,0.196,128,1,!0),h,0.172),s(n,[[0.1082,0.27],[0.1082,0.279],[0.1075,0.281]],f),s(n,[[0.1068,0.279],[0.1068,0.285]],o);for(let L of[1,-1])t(n,new Vt(0.0025,0.218,0.026),i("#777b7e")).position.set(L*0.1078,0.171,0),t(n,new Vt(0.003,0.218,0.0022),o).position.set(L*0.1084,0.171,0),t(n,new zi(0.005,0.014,6,16),Qa("#2c2f32")).position.set(L*0.108,0.182,0);{let L=[[0.283,0.1082,0.1082],[0.292,0.1078,0.1075],[0.302,0.107,0.1058],[0.314,0.1055,0.1025],[0.327,0.1035,0.0965],[0.34,0.1012,0.0885],[0.352,0.0988,0.079],[0.365,0.0962,0.069],[0.378,0.0932,0.06]],W=(oe)=>{let he=0;while(he<L.length-2&&L[he+1][0]<oe)he++;let fe=(oe-L[he][0])/(L[he+1][0]-L[he][0]);return[1,2].map((He)=>L[he][He]+(L[he+1][He]-L[he][He])*fe)},ie=192,ae=18,O=[],J=[];for(let oe=0;oe<=19;oe++)for(let he=0;he<=192;he++){let fe=he/192*Math.PI*2,He=Math.cos(fe),N=0.378;for(let st=0;st<12;st++){let Ae=Math.abs(W(N)[0]*He);N=(N+Math.min(0.378,Ae<0.102?0.429-Math.sqrt(0.010403999999999998-Ae*Ae):0.378))/2}let Be=0.283+(N-0.283)*Math.min(1,oe/18),[Le,Te]=W(Be),ve=Te*Math.sin(fe);if(oe>18)ve=Math.sign(ve)*Math.min(Math.abs(ve),0.03);O.push(Le*He,oe>18?Be+0.001:Be,ve)}for(let oe=0;oe<=18;oe++)for(let he=0;he<192;he++){let fe=oe*193+he,He=fe+192+1;J.push(fe,He,fe+1,fe+1,He,He+1)}let ee=(oe,he)=>{let fe=new ht;fe.setAttribute("position",new Ze(O,3)),fe.setIndex(oe),fe.computeVertexNormals(),t(n,fe,he)};ee(J.slice(0,20736),i("#b9bdc1",{side:dt})),ee(J.slice(20736),i("#8f9498",{side:dt}))}let p=0.429,x=0.948,m=(L,W)=>{let ae=[];for(let he=0;he<=48;he++){let fe=Math.PI*he/48;ae.push([Math.cos(fe),Math.sin(fe),x])}for(let he=0;he<=48;he++){let fe=Math.PI+Math.PI*he/48;ae.push([Math.cos(fe),Math.sin(fe),p])}ae.push(ae[0]);let O=ae.length,J=[],ee=[];L.forEach(([he,fe])=>ae.forEach(([He,N,Be])=>J.push(He*he,Be+N*he,fe)));for(let he=0;he<L.length-1;he++)for(let fe=0;fe<O-1;fe++){let He=he*O+fe,N=He+O;ee.push(He,He+1,N,He+1,N+1,N)}let oe=new ht;return oe.setAttribute("position",new Ze(J,3)),oe.setIndex(ee),oe.computeVertexNormals(),W.side=dt,t(n,oe,W)},b=()=>Qa("#fbfcff",{roughness:0.3,metalness:0.12});m([[0.0985,-0.0598],[0.1008,-0.058],[0.102,-0.055],[0.102,-0.0205]],b()),m([[0.102,-0.0205],[0.1003,-0.0205],[0.1003,-0.0175],[0.102,-0.0175]],Qa("#565b60",{clearcoat:0})),m([[0.102,-0.0175],[0.102,0.056],[0.1012,0.0588],[0.0998,0.06],[0.0984,0.0588]],b()),m([[0.0984,0.0588],[0.0978,0.05],[0.0962,0.05],[0.0956,0.0585]],o),m([[0.0956,0.0585],[0.0948,0.0592],[0.0938,0.059]],b()),m([[0.0938,0.059],[0.0735,0.043]],Qa("#f1f4f8",{roughness:0.26,metalness:0.3})),m([[0.0735,0.043],[0.0655,0.03]],Qa("#d9dee4",{roughness:0.26,metalness:0.45})),m([[0.0655,0.03],[0.0655,-0.046]],Qa("#eef1f5",{roughness:0.28,metalness:0.3})),m([[0.0655,-0.046],[0.068,-0.053],[0.076,-0.0585],[0.0985,-0.0598]],b());let u=document.createElement("canvas");u.width=u.height=256;let M=new ba(u);M.colorSpace=Ct,M.anisotropy=16;let y=new qe(new un(0.0215,48),new Tt({map:M,toneMapped:!1}));y.position.set(0,0.3035,0.1068),y.rotation.x=-0.2,n.add(y);let g=new qe(new Bi(0.0217,0.0011,12,64),Qa("#777c81",{metalness:0.8}));g.position.copy(y.position),g.rotation.copy(y.rotation),n.add(g);let w=(L)=>{let W=u.getContext("2d");if(W.fillStyle="#050607",W.fillRect(0,0,256,256),L.on)W.globalAlpha=L.night?0.45:1,W.strokeStyle=L.color||"#8a9096",W.lineWidth=16,W.lineCap="round",W.beginPath(),W.arc(128,128,104,Math.PI*0.75,Math.PI*(0.75+1.5*Math.min(1,Math.max(0.06,(L.aqi??0)/200)))),W.stroke(),W.globalAlpha*=0.25,W.beginPath(),W.arc(128,128,104,Math.PI*0.75,Math.PI*2.25),W.stroke(),W.globalAlpha=L.night?0.5:1,W.fillStyle="#fff",W.font="700 104px Inter,Arial",W.textAlign="center",W.textBaseline="middle",W.fillText(L.aqi??"",128,134),W.globalAlpha=1;M.needsUpdate=!0},v=(L,W)=>{let ie=document.createElement("canvas");ie.width=ie.height=512;let ae=ie.getContext("2d");ae.scale(0.5,0.5),W(ae);let O=new ba(ie);O.colorSpace=Ct,O.anisotropy=16;let J=new qe(new pa(L,L),new Tt({map:O,transparent:!0,depthWrite:!1,toneMapped:!1}));return J.rotation.x=-Math.PI/2,e.add(J),J},A=v(0.7,(L)=>{let W=L.createRadialGradient(512,512,120,512,512,420);W.addColorStop(0,"rgba(0,0,0,.6)"),W.addColorStop(1,"rgba(0,0,0,0)"),L.fillStyle=W,L.fillRect(0,0,1024,1024)});A.position.y=0.001;let I,_,S=(L)=>{if(L)e.remove(L),L.geometry.dispose(),L.material.map.dispose(),L.material.dispose()},R=(L)=>{if(A.material.opacity=L.light?0.4:1,S(I),S(_),I=_=void 0,!L.on)return;if(L.color)I=v(0.7,(W)=>{W.globalAlpha=L.night?0.45:1;let ie=W.createRadialGradient(512,512,150,512,512,330);ie.addColorStop(0,L.color),ie.addColorStop(0.15,L.color+"aa"),ie.addColorStop(0.45,L.color+"33"),ie.addColorStop(1,L.color+"00"),W.fillStyle=ie,W.fillRect(0,0,1024,1024)}),I.position.y=0.003;if(L.sweep)_=v(0.8,(W)=>{let ie=L.sweep/2*Math.PI/180,ae=Math.PI/2;W.globalAlpha=0.75,W.lineCap="round",W.strokeStyle=L.light?"#33261f":"#fff",W.lineWidth=11,W.beginPath(),W.arc(512,512,400,ae-ie,ae+ie),W.stroke();for(let J of[1,-1]){let ee=ae+J*ie,oe=512+400*Math.cos(ee),he=512+400*Math.sin(ee),fe=ee+J*Math.PI/2;W.beginPath(),W.moveTo(oe-Math.cos(fe-0.7)*46,he-Math.sin(fe-0.7)*46),W.lineTo(oe,he),W.lineTo(oe-Math.cos(fe+0.7)*46,he-Math.sin(fe+0.7)*46),W.stroke()}}),_.position.y=0.004,_.rotation.z=zd},U=22,F=[],z=new Et;n.add(z);for(let L=0;L<U;L++){let W=0.42+0.55*(L*0.618%1),ie=L%2?1:-1,ae=L*0.381%1,O=new Zt({transparent:!0,depthWrite:!1,side:dt,uniforms:{c:{value:new ke},a:{value:0},t:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform vec3 c;uniform float a,t;void main(){float s=fract(u.x-t);float w=smoothstep(0.,.55,s)*smoothstep(1.,.8,s);float e=smoothstep(0.,.12,u.x)*pow(1.-u.x,1.1);gl_FragColor=vec4(c,a*w*e*(1.-abs(u.y*2.-1.)));}"}),J=new qe(new ht,O);z.add(J),F.push({me:J,m:O,y:W,q:ie,ph:ae})}let Y=(L)=>{let W=0.16+0.34*L.pct/100;F.forEach((ie,ae)=>{ie.me.visible=L.on&&ae<5+U*L.pct/100;let O=[];for(let N=0;N<=24;N++){let Be=N/24;O.push(Od(ie.q*(0.083+0.02*Be*Be)+0.004*Math.sin(Be*7+ae),ie.y+0.012*Math.sin(Be*5+ae*2),(L.back?-1:1)*(0.055+W*Be)))}let J=new sr(O),ee=48,oe=[],he=[],fe=[];for(let N=0;N<=ee;N++){let Be=J.getPoint(N/ee),Le=0.0065+0.004*N/ee;if(oe.push(Be.x,Be.y-Le,Be.z,Be.x,Be.y+Le,Be.z),he.push(N/ee,0,N/ee,1),N<ee){let Te=N*2;fe.push(Te,Te+1,Te+2,Te+1,Te+3,Te+2)}}ie.me.geometry.dispose();let He=new ht;He.setAttribute("position",new Ze(oe,3)),He.setAttribute("uv",new Ze(he,2)),He.setIndex(fe),ie.me.geometry=He,ie.m.uniforms.a.value=L.night?0.8:1.35,ie.m.uniforms.c.value.set(L.light?"#6fb3f2":"#c9e6ff")})},H=new Ka("#fff4e6",2.2);H.position.set(-1.2,2.4,1.6),H.target.position.set(0,0.5,0),H.castShadow=!0,H.shadow.mapSize.set(1024,1024),Object.assign(H.shadow.camera,{left:-0.7,right:0.7,top:0.8,bottom:-0.8}),H.shadow.bias=-0.0003,H.shadow.normalBias=0.004,e.add(H,H.target);let X=new mt(20,jd/Bd,0.1,20),C=Od(-0.075,0.5,0),j=17*Math.PI/180,q=3.42;return X.position.set(C.x,C.y+Math.sin(j)*q,Math.cos(j)*q),X.lookAt(C),{scene:e,sun:H,cam:X,set(L){h.color.set(L.low?"#ff8458":c),w(L),R(L),Y(L)},pose(L,W){n.rotation.y=zd+L*Math.PI/180,F.forEach((ie)=>ie.m.uniforms.t.value=W+ie.ph)}}}class Gd{constructor(){Object.assign(this,Lg()),this.key=""}renderer(){if(clearTimeout(this.idle),!this.gl){let e=this.gl=new Xi({antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:"low-power"});e.setPixelRatio(1),e.toneMapping=qn,e.toneMappingExposure=1.05,e.shadowMap.enabled=!0,e.shadowMap.type=Vn;let t=new yn(e);this.env=t.fromScene(new Ji,0.02),t.dispose(),this.scene.environment=this.env.texture,this.scene.environmentIntensity=0.8}return this.gl}release(){this.env?.dispose(),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.gl?.dispose(),this.gl?.forceContextLoss(),this.gl=this.env=void 0}draw(e,t,a,n,i){let s=Math.round(a),r=Math.round(s*Bd/jd),o=this.renderer(),c=o.getSize(new Ce);if(c.x!==s||c.y!==r)o.setSize(s,r,!1);let h=JSON.stringify(t);if(h!==this.key)this.set(t),this.key=h;if(this.pose(n,i),o.render(this.scene,this.cam),o.getContext().isContextLost())throw this.release(),Error("WebGL context lost");if(e.width!==s||e.height!==r)e.width=s,e.height=r;let l=e.getContext("2d");l.clearRect(0,0,s,r),l.drawImage(o.domElement,0,0),this.idle=setTimeout(()=>this.release(),8000)}}var $a=(e,t,a)=>new P(e,t,a),Mn={left_front_door:"FL",left_rear_door:"RL",right_front_door:"FR",right_rear_door:"RR"},Ug={FL:"left_front_window",RL:"left_rear_window",FR:"right_front_window",RR:"right_rear_window"},_n=0.025396,Hd=5,Wd=4;async function Og(e,t){let a=(await new Tc().setMeshoptDecoder(Ud).loadAsync(e)).scene;a.updateMatrixWorld(!0);let n=[];a.traverse((C)=>{if(C.isMesh)n.push(C)});let i=n.map((C)=>{let j=C,q="";while(j){let W=j.name||"";if(/^Car_/.test(W)&&!/_0_\d+$/.test(W)){q=W;break}j=j.parent}let L=new ht;L.setIndex([...C.geometry.index.array]);for(let W of["position","normal"]){let ie=C.geometry.attributes[W],ae=new Float32Array(ie.count*3);for(let O=0;O<ie.count;O++)ae[O*3]=ie.getX(O),ae[O*3+1]=ie.getY(O),ae[O*3+2]=ie.getZ(O);L.setAttribute(W,new xt(ae,3))}return L.applyMatrix4(C.matrixWorld),L.computeBoundingBox(),{name:q,geo:L,mat:C.material.name}}),s=new kt;for(let C of i)s.union(C.geo.boundingBox);let r={};n.forEach((C)=>r[C.material.name]=C.material);let o={},c=new vt({color:new ke(t).multiplyScalar(0.55),metalness:0.5,roughness:0.38,clearcoat:1,clearcoatRoughness:0.05,side:dt,envMapIntensity:0.95}),h=(C,j={})=>new ra({color:C,side:dt,roughness:0.6,...j}),l=new vt({color:"#0a0f14",metalness:0.1,roughness:0.04,transparent:!0,opacity:0.62,clearcoat:1,side:dt,depthWrite:!1}),d=h("#eef2f6",{roughness:0.25,emissive:"#fff1cf",emissiveIntensity:0}),f=h("#a01418",{roughness:0.3,emissive:"#ff0a0a",emissiveIntensity:0}),p=(()=>{let C=document.createElement("canvas");C.width=C.height=64;let j=C.getContext("2d");j.fillStyle="#2b2f33",j.fillRect(0,0,64,64),j.strokeStyle="#7d848b",j.lineWidth=18;for(let L of[-64,0,64])j.beginPath(),j.moveTo(L,64),j.lineTo(L+64,0),j.stroke();let q=new ba(C);return q.colorSpace=Ct,q.wrapS=q.wrapT=fa,h("#777",{map:q,roughness:0.9})})(),x=(C)=>o[C]??=C==="Car_Paint"?c:C==="Window_Glass"?l:C==="Light"?d:C==="Light_Red"?f:C==="Metal_2"?h("#b9bec4",{metalness:0.75,roughness:0.32}):C==="Rim_Black"?h("#17191c",{roughness:0.5}):C==="Light_Glass"?new vt({color:"#dfe6ec",transparent:!0,opacity:0.18,roughness:0.03,clearcoat:1,side:dt,depthWrite:!1}):C==="Light_Glass_Red"?h("#8d1015",{transparent:!0,opacity:0.85,roughness:0.12}):C==="Light_Glass_Orange"?h("#c9702a",{transparent:!0,opacity:0.8,roughness:0.15}):Object.assign(r[C].clone(),{side:dt}),m=new Et,b={},u={},M=s.getCenter($a()),y=s.min.x,g=(C)=>{let j=new kt;for(let q of i)if(C.test(q.name))j.union(q.geo.boundingBox);return j},w=(C,j,q,L)=>{let W=new Et;W.position.set(j,q,L);let ie=new Et;ie.position.set(-j,-q,-L),W.add(ie),m.add(W),b[C]={o:W,i:ie}},v=g(/^Car_Body/),A=(C)=>v.min.x+(C+37.29)*_n,I=(C)=>C*_n+v.min.y+2.6*_n;for(let C in Mn){let j=g(new RegExp(`^Car_Door_${Mn[C]}_Body`)),q=Mn[C][0]==="F"?0.27:0.12;w(C,j.min.x+0.05,0,Mn[C][1]==="L"?j.max.z-q:j.min.z+q)}w("hood",A(15.5),I(25.5),0),w("trunk",A(134),I(29.3),0);let _=(C,j)=>{let q=C.attributes.position,L=C.index.array,W=[],ie=[];for(let O=0;O<L.length;O+=3){let J=$a((q.getX(L[O])+q.getX(L[O+1])+q.getX(L[O+2]))/3,(q.getY(L[O])+q.getY(L[O+1])+q.getY(L[O+2]))/3,(q.getZ(L[O])+q.getZ(L[O+1])+q.getZ(L[O+2]))/3);(j(L[O],J)?W:ie).push(L[O],L[O+1],L[O+2])}let ae=(O)=>{let J=C.clone();return J.setIndex(O),J};return[ae(W),ae(ie)]},S=(C)=>{let j=C.attributes.position,q=new Map,L=new Int32Array(j.count);for(let J=0;J<j.count;J++){let ee=`${j.getX(J).toFixed(4)},${j.getY(J).toFixed(4)},${j.getZ(J).toFixed(4)}`;if(!q.has(ee))q.set(ee,J);L[J]=q.get(ee)}let W=Int32Array.from(L),ie=(J)=>{while(W[J]!==J)W[J]=W[W[J]],J=W[J];return J},ae=C.index.array;for(let J=0;J<ae.length;J+=3){let ee=ie(L[ae[J]]);W[ie(L[ae[J+1]])]=ee,W[ie(L[ae[J+2]])]=ee}let O=new Map;for(let J=0;J<j.count;J++){let ee=ie(L[J]);if(!O.has(ee))O.set(ee,new kt);O.get(ee).expandByPoint($a().fromBufferAttribute(j,J))}return{of:(J)=>ie(L[J]),bb:O}},R=(C,j,q)=>{let L=new qe(C,x(j));return L.userData.mat=j,L.castShadow=!L.material.transparent,L.receiveShadow=!0,q.add(L),L};for(let C of i){let j=/^Car_Door_(FL|FR|RL|RR)_/.exec(C.name);if(j){let q=Object.keys(Mn).find((W)=>Mn[W]===j[1]),L=R(C.geo,C.mat,b[q].i);if(/_Window/.test(C.name)){u[Ug[j[1]]]=L;let W=C.geo.attributes.position,ie=[];for(let ae=0;ae<W.count;ae++)ie.push(W.getX(ae)*7,W.getY(ae)*7);C.geo.setAttribute("uv",new Ze(ie,2))}continue}if(/^Car_Body/.test(C.name)){let q=S(C.geo),L=(J,ee,oe,he)=>Math.abs(J.min.x-A(ee))<0.03&&Math.abs(J.max.x-A(oe))<0.03&&J.min.y>I(he)-0.03,[W,ie]=_(C.geo,(J)=>L(q.bb.get(q.of(J)),-31.4,15.8,18)),[ae,O]=_(ie,(J)=>{let ee=q.bb.get(q.of(J)),oe=Math.max(Math.abs(ee.min.z),Math.abs(ee.max.z));return ee.min.x>A(131)&&ee.max.x<A(152.8)&&ee.min.y>I(23.5)&&oe<27.5*_n||ee.min.x>A(149)&&ee.min.y>I(11)&&ee.max.y<I(21.5)&&oe<24*_n});R(W,C.mat,b.hood.i),R(ae,C.mat,b.trunk.i),R(O,C.mat,m);continue}if(/Tail_Light|Rear|Logo_Rear/.test(C.name)){let q=M.z,[L,W]=_(C.geo,(ie,ae)=>Math.abs(ae.z-q)<25.7*_n&&ae.y>I(11.7)&&ae.x>A(140));if(L.index.count)R(L,C.mat,b.trunk.i);if(W.index.count)R(W,C.mat,m);continue}R(C.geo,C.mat,m)}let U=M.z,F=(C,j,q,L,W,ie,ae)=>{let O=new qe(new Vt(C,j,q),h(ie,ae));return O.position.set(L,W,U),m.add(O),O.receiveShadow=O.castShadow=!0,O.userData.mat="x",O};{let C=A(-21),j=A(14.5);F(j-C,0.03,1.3,(C+j)/2,I(5),"#0d0e10"),F(0.03,0.5,1.5,A(15.6),I(14),"#111215");let q=F(0.5,0.24,0.62,A(-7),I(14.5),"#3b4046",{roughness:0.5});for(let ie of[-1,0,1]){let ae=F(0.03,0.012,0.5,A(-7)+ie*0.12,I(14.5)+0.126,"#9aa1a8",{metalness:0.8,roughness:0.3})}let L=F(0.3,0.18,0.24,A(-9),I(15),"#1c1f23");L.position.z+=0.5;let W=new qe(new bn(0.06,0.06,0.12,20),h("#cfd2d6"));W.position.set(A(2),I(17),U-0.48),W.userData.mat="x",m.add(W);for(let ie of[1,-1]){let ae=F(j-C,0.36,0.03,(C+j)/2,I(11),"#0d0e10");ae.position.z+=ie*0.64}}{let C=A(120),j=A(149);F(j-C,0.03,1.2,(C+j)/2,I(9),"#15161a");for(let q of[1,-1]){let L=F(j-C,0.42,0.03,(C+j)/2,I(14.5),"#15161a");L.position.z+=q*0.6}}let z=(()=>{let C=document.createElement("canvas");C.width=512,C.height=256;let j=C.getContext("2d"),q=j.createImageData(512,256);for(let W=0;W<256;W++)for(let ie=0;ie<512;ie++){let ae=1-ie/511,O=0.15+0.3*ae,J=Math.abs(W/255-0.5)/O,ee=Math.max(0,1-J*J)**1.5*(1-ae)**1.5*Math.min(1,ae*14);q.data.set([255,233,176,ee*225],(W*512+ie)*4)}j.putImageData(q,0,0);let L=new ba(C);return L.colorSpace=Ct,L})(),Y=[1,-1].map((C)=>{let j=new qe(new pa(2.3,1.7),new Tt({map:z,transparent:!0,depthWrite:!1,toneMapped:!1}));return j.rotation.x=-Math.PI/2,j.position.set(y-1.02,s.min.y+0.012,U+C*0.62),j.visible=!1,j.userData.mat="beam",m.add(j),j}),H=(()=>{let C=document.createElement("canvas");C.width=C.height=128;let j=C.getContext("2d"),q=j.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,"rgba(255,248,228,1)"),q.addColorStop(0.18,"rgba(255,240,205,.75)"),q.addColorStop(0.5,"rgba(255,232,180,.22)"),q.addColorStop(1,"rgba(255,232,180,0)"),j.fillStyle=q,j.fillRect(0,0,128,128);let L=new ba(C);return L.colorSpace=Ct,L})();for(let C of[1,-1]){let j=new Zs(new Pi({map:H,transparent:!0,depthWrite:!1,toneMapped:!1}));j.scale.set(0.85,0.5,1),j.position.set(A(-31.5),I(15.3),U+C*25*_n),j.visible=!1,m.add(j),Y.push(j)}let X=[1,-1].map((C)=>{let j=new qe(new un(0.43,32),h("#000"));return j.position.set(A(0),s.min.y+0.34,U+C*0.9),j.visible=!1,m.add(j),j});return{car:m,parts:b,wins:u,beams:Y,wells:X,lamp:d,tail:f,glass:l,stripe:p,ctr:$a(M.x,s.min.y,M.z),anchors:{lock:$a(A(57),s.max.y,M.z),exhaust:$a(s.max.x+0.12,s.min.y+0.3,U+0.55)}}}class Vd{static async load(e,t){return new Vd(await Og(e,t))}constructor(e){Object.assign(this,e);let t=this.scene=new Va;t.add(this.car);let a=this.sun=new Ka("#fff4e6",2.4);a.position.copy(this.ctr).add($a(-2.5,8,3.5)),a.target.position.copy(this.ctr),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),Object.assign(a.shadow.camera,{left:-4,right:4,top:4,bottom:-4}),a.shadow.bias=-0.0004,a.shadow.normalBias=0.02,t.add(a,a.target);let n=this.ground=new qe(new pa(16,16),new rr({opacity:0.38}));n.rotation.x=-Math.PI/2,n.position.copy(this.ctr),n.receiveShadow=!0,t.add(n);let i=this.cam=new mt(20,Hd/Wd,0.1,80),s=this.ctr.clone().add($a(-0.22,0.42,0)),r=42*Math.PI/180,o=32*Math.PI/180,c=13.4;i.position.set(s.x-Math.cos(r)*Math.cos(o)*c,s.y+Math.sin(o)*c,s.z+Math.sin(r)*Math.cos(o)*c),i.lookAt(s),i.updateMatrixWorld(!0),this.mine=new Tt({color:"#fff",side:dt,toneMapped:!1}),this.hide=new Tt({color:0,opacity:0,transparent:!0,blending:da,side:dt,toneMapped:!1})}at(e){let t=this.anchors[e].clone().project(this.cam);return{x:(t.x+1)*50,y:(1-t.y)*50}}renderer(){if(clearTimeout(this.idle),!this.gl){let e=this.gl=new Xi({antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:"low-power"});e.setPixelRatio(1),e.toneMapping=qn,e.toneMappingExposure=1.2,e.shadowMap.enabled=!0,e.shadowMap.type=Vn;let t=new yn(e);this.env=t.fromScene(new Ji,0.02),t.dispose(),this.scene.environment=this.env.texture,this.scene.environmentIntensity=0.8}return this.gl}release(){this.env?.dispose(),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.gl?.dispose(),this.gl?.forceContextLoss(),this.gl=this.env=void 0}draw(e,t,a,n,i){let s=Math.round(i),r=Math.round(s*Wd/Hd),o=this.renderer(),{parts:c,wins:h}=this;o.setSize(s,r,!1);for(let f in Mn)c[f].o.rotation.y=t[f]?f[0]==="l"?-1.08:1.08:0;c.hood.o.rotation.z=t.hood?-0.8:0,c.trunk.o.rotation.z=t.trunk?1.15:0;for(let f in h)h[f].visible=t[f]!==!0,h[f].material=t[f]===void 0?this.stripe:this.glass;if(this.lamp.emissiveIntensity=a?3.2:0,this.tail.emissiveIntensity=a?1.2:0,this.beams.forEach((f)=>f.visible=a),o.render(this.scene,this.cam),o.getContext().isContextLost())throw Error("WebGL context lost");e.width=s,e.height=r;let l=e.getContext("2d");l.drawImage(o.domElement,0,0);let d=[...Object.keys(c),...Object.keys(h)].filter((f)=>t[f]===!0);if(d.length)this.outline(l,d,n,s,r);this.idle=setTimeout(()=>this.release(),8000)}outline(e,t,a,n,i){let s=this.gl,{scene:r,ground:o,beams:c,wells:h}=this,l=c.map((u)=>u.visible);c.forEach((u)=>u.visible=!1),o.visible=!1,h.forEach((u)=>{u.visible=!0,u.userData.mat="x"}),s.shadowMap.autoUpdate=!1;let d=()=>{let u=document.createElement("canvas");return u.width=n,u.height=i,u},f=d(),p=d(),x=f.getContext("2d"),m=p.getContext("2d"),b=Math.max(1.5,n/330);for(let u of t){let M=new Set;((v)=>v?v.i:this.wins[u])(this.parts[u]).traverse((v)=>M.add(v));let y=this.wins[u];if(y)y.visible=!0;let g=[],w=[];if(r.traverse((v)=>{if(!v.isMesh||v===o)return;if(v.userData.mat==="Light_Glass"){if(v.visible)w.push(v);return}g.push([v,v.material]),v.material=M.has(v)?this.mine:this.hide}),w.forEach((v)=>v.visible=!1),s.render(r,this.cam),g.forEach(([v,A])=>v.material=A),w.forEach((v)=>v.visible=!0),y)y.visible=!1;x.globalCompositeOperation="copy",x.drawImage(s.domElement,0,0),x.globalCompositeOperation="source-in",x.fillStyle=a,x.fillRect(0,0,n,i),m.globalCompositeOperation="source-over",m.clearRect(0,0,n,i);for(let v=0;v<16;v++)m.drawImage(f,Math.cos(v*Math.PI/8)*b,Math.sin(v*Math.PI/8)*b);if(m.globalCompositeOperation="destination-out",m.drawImage(f,0,0),e.drawImage(p,0,0),y)e.globalAlpha=0.3,e.drawImage(f,0,0),e.globalAlpha=1}c.forEach((u,M)=>u.visible=l[M]),o.visible=!0,h.forEach((u)=>u.visible=!1),s.shadowMap.autoUpdate=!0}}export{Vd as Car3D,Gd as Purifier3D};
