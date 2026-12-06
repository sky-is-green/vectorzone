(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();const Ng="modulepreload",Fg=function(t,e){return new URL(t,e).href},gf={},sm=function(e,n,i){let s=Promise.resolve();if(n&&n.length>0){let l=function(d){return Promise.all(d.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),c=a?.nonce||a?.getAttribute("nonce");s=l(n.map(d=>{if(d=Fg(d,i),d in gf)return;gf[d]=!0;const f=d.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(i)for(let m=o.length-1;m>=0;m--){const v=o[m];if(v.href===d&&(!f||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${u}`))return;const h=document.createElement("link");if(h.rel=f?"stylesheet":Ng,f||(h.as="script"),h.crossOrigin="",h.href=d,c&&h.setAttribute("nonce",c),document.head.appendChild(h),f)return new Promise((m,v)=>{h.addEventListener("load",m),h.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};const vd="180",Og=0,xf=1,Hg=2,rm=1,Bg=2,Ai=3,es=0,fn=1,un=2,Di=0,yr=1,Ro=2,vf=3,_f=4,Gg=5,ms=100,Vg=101,Wg=102,Xg=103,qg=104,Yg=200,Kg=201,$g=202,Zg=203,jl=204,Jl=205,jg=206,Jg=207,Qg=208,ex=209,tx=210,nx=211,ix=212,sx=213,rx=214,Ql=0,eu=1,tu=2,Pr=3,nu=4,iu=5,su=6,ru=7,om=0,ox=1,ax=2,Ji=0,cx=1,lx=2,ux=3,dx=4,fx=5,hx=6,px=7,am=300,Dr=301,Lr=302,ou=303,au=304,Ic=306,cu=1e3,vs=1001,lu=1002,Ln=1003,mx=1004,Jo=1005,pi=1006,$c=1007,_s=1008,ni=1009,cm=1010,lm=1011,Co=1012,_d=1013,Is=1014,Pi=1015,Li=1016,Md=1017,yd=1018,wo=1020,um=35902,dm=35899,fm=1021,hm=1022,Jn=1023,Po=1026,Do=1027,pm=1028,Sd=1029,mm=1030,Ed=1031,Td=1033,Ya=33776,Ka=33777,$a=33778,Za=33779,uu=35840,du=35841,fu=35842,hu=35843,pu=36196,mu=37492,gu=37496,xu=37808,vu=37809,_u=37810,Mu=37811,yu=37812,Su=37813,Eu=37814,Tu=37815,bu=37816,Au=37817,Ru=37818,Cu=37819,wu=37820,Pu=37821,Du=36492,Lu=36494,Iu=36495,zu=36283,ku=36284,Uu=36285,Nu=36286,gx=3200,xx=3201,vx=0,_x=1,$i="",Cn="srgb",Ir="srgb-linear",pc="linear",yt="srgb",Hs=7680,Mf=519,Mx=512,yx=513,Sx=514,gm=515,Ex=516,Tx=517,bx=518,Ax=519,Fu=35044,yf=35048,Sf="300 es",mi=2e3,mc=2001;class Hr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ef=1234567;const _o=Math.PI/180,Lo=180/Math.PI;function Ii(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[t&255]+en[t>>8&255]+en[t>>16&255]+en[t>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[n&63|128]+en[n>>8&255]+"-"+en[n>>16&255]+en[n>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function Je(t,e,n){return Math.max(e,Math.min(n,t))}function bd(t,e){return(t%e+e)%e}function Rx(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function Cx(t,e,n){return t!==e?(n-t)/(e-t):0}function Mo(t,e,n){return(1-n)*t+n*e}function wx(t,e,n,i){return Mo(t,e,1-Math.exp(-n*i))}function Px(t,e=1){return e-Math.abs(bd(t,e*2)-e)}function Dx(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function Lx(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function Ix(t,e){return t+Math.floor(Math.random()*(e-t+1))}function zx(t,e){return t+Math.random()*(e-t)}function kx(t){return t*(.5-Math.random())}function Ux(t){t!==void 0&&(Ef=t);let e=Ef+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nx(t){return t*_o}function Fx(t){return t*Lo}function Ox(t){return(t&t-1)===0&&t!==0}function Hx(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Bx(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Gx(t,e,n,i,s){const r=Math.cos,o=Math.sin,a=r(n/2),c=o(n/2),l=r((e+i)/2),d=o((e+i)/2),f=r((e-i)/2),u=o((e-i)/2),h=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":t.set(a*d,c*f,c*u,a*l);break;case"YZY":t.set(c*u,a*d,c*f,a*l);break;case"ZXZ":t.set(c*f,c*u,a*d,a*l);break;case"XZX":t.set(a*d,c*m,c*h,a*l);break;case"YXY":t.set(c*h,a*d,c*m,a*l);break;case"ZYZ":t.set(c*m,c*h,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function _t(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const Vx={DEG2RAD:_o,RAD2DEG:Lo,generateUUID:Ii,clamp:Je,euclideanModulo:bd,mapLinear:Rx,inverseLerp:Cx,lerp:Mo,damp:wx,pingpong:Px,smoothstep:Dx,smootherstep:Lx,randInt:Ix,randFloat:zx,randFloatSpread:kx,seededRandom:Ux,degToRad:Nx,radToDeg:Fx,isPowerOfTwo:Ox,ceilPowerOfTwo:Hx,floorPowerOfTwo:Bx,setQuaternionFromProperEuler:Gx,normalize:_t,denormalize:jn};class ke{constructor(e=0,n=0){ke.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Je(this.x,e.x,n.x),this.y=Je(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Je(this.x,e,n),this.y=Je(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fs{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,o,a){let c=i[s+0],l=i[s+1],d=i[s+2],f=i[s+3];const u=r[o+0],h=r[o+1],m=r[o+2],v=r[o+3];if(a===0){e[n+0]=c,e[n+1]=l,e[n+2]=d,e[n+3]=f;return}if(a===1){e[n+0]=u,e[n+1]=h,e[n+2]=m,e[n+3]=v;return}if(f!==v||c!==u||l!==h||d!==m){let x=1-a;const p=c*u+l*h+d*m+f*v,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const R=Math.sqrt(y),C=Math.atan2(R,p*S);x=Math.sin(x*C)/R,a=Math.sin(a*C)/R}const M=a*S;if(c=c*x+u*M,l=l*x+h*M,d=d*x+m*M,f=f*x+v*M,x===1-a){const R=1/Math.sqrt(c*c+l*l+d*d+f*f);c*=R,l*=R,d*=R,f*=R}}e[n]=c,e[n+1]=l,e[n+2]=d,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],d=i[s+3],f=r[o],u=r[o+1],h=r[o+2],m=r[o+3];return e[n]=a*m+d*f+c*h-l*u,e[n+1]=c*m+d*u+l*f-a*h,e[n+2]=l*m+d*h+a*u-c*f,e[n+3]=d*m-a*f-c*u-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),d=a(s/2),f=a(r/2),u=c(i/2),h=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*d*f+l*h*m,this._y=l*h*f-u*d*m,this._z=l*d*m+u*h*f,this._w=l*d*f-u*h*m;break;case"YXZ":this._x=u*d*f+l*h*m,this._y=l*h*f-u*d*m,this._z=l*d*m-u*h*f,this._w=l*d*f+u*h*m;break;case"ZXY":this._x=u*d*f-l*h*m,this._y=l*h*f+u*d*m,this._z=l*d*m+u*h*f,this._w=l*d*f-u*h*m;break;case"ZYX":this._x=u*d*f-l*h*m,this._y=l*h*f+u*d*m,this._z=l*d*m-u*h*f,this._w=l*d*f+u*h*m;break;case"YZX":this._x=u*d*f+l*h*m,this._y=l*h*f+u*d*m,this._z=l*d*m-u*h*f,this._w=l*d*f-u*h*m;break;case"XZY":this._x=u*d*f-l*h*m,this._y=l*h*f-u*d*m,this._z=l*d*m+u*h*f,this._w=l*d*f+u*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],c=n[9],l=n[2],d=n[6],f=n[10],u=i+a+f;if(u>0){const h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(d-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(i>a&&i>f){const h=2*Math.sqrt(1+i-a-f);this._w=(d-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>f){const h=2*Math.sqrt(1+a-i-f);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+d)/h}else{const h=2*Math.sqrt(1+f-i-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,s=e._y,r=e._z,o=e._w,a=n._x,c=n._y,l=n._z,d=n._w;return this._x=i*d+o*a+s*l-r*c,this._y=s*d+o*c+r*a-i*l,this._z=r*d+o*l+i*c-s*a,this._w=o*d-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const h=1-n;return this._w=h*o+n*this._w,this._x=h*i+n*this._x,this._y=h*s+n*this._y,this._z=h*r+n*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),f=Math.sin((1-n)*d)/l,u=Math.sin(n*d)/l;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(e=0,n=0,i=0){B.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Tf.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Tf.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),d=2*(a*n-r*s),f=2*(r*i-o*n);return this.x=n+c*l+o*f-a*d,this.y=i+c*d+a*l-r*f,this.z=s+c*f+r*d-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Je(this.x,e.x,n.x),this.y=Je(this.y,e.y,n.y),this.z=Je(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Je(this.x,e,n),this.y=Je(this.y,e,n),this.z=Je(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,s=e.y,r=e.z,o=n.x,a=n.y,c=n.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zc.copy(this).projectOnVector(e),this.sub(Zc)}reflect(e){return this.sub(Zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zc=new B,Tf=new Fs;class tt{constructor(e,n,i,s,r,o,a,c,l){tt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,a,c,l)}set(e,n,i,s,r,o,a,c,l){const d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=n,d[4]=r,d[5]=c,d[6]=i,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],d=i[4],f=i[7],u=i[2],h=i[5],m=i[8],v=s[0],x=s[3],p=s[6],S=s[1],y=s[4],M=s[7],R=s[2],C=s[5],P=s[8];return r[0]=o*v+a*S+c*R,r[3]=o*x+a*y+c*C,r[6]=o*p+a*M+c*P,r[1]=l*v+d*S+f*R,r[4]=l*x+d*y+f*C,r[7]=l*p+d*M+f*P,r[2]=u*v+h*S+m*R,r[5]=u*x+h*y+m*C,r[8]=u*p+h*M+m*P,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8];return n*o*d-n*a*l-i*r*d+i*a*c+s*r*l-s*o*c}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8],f=d*o-a*l,u=a*c-d*r,h=l*r-o*c,m=n*f+i*u+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=f*v,e[1]=(s*l-d*i)*v,e[2]=(a*i-s*o)*v,e[3]=u*v,e[4]=(d*n-s*c)*v,e[5]=(s*r-a*n)*v,e[6]=h*v,e[7]=(i*c-l*n)*v,e[8]=(o*n-i*r)*v,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(jc.makeScale(e,n)),this}rotate(e){return this.premultiply(jc.makeRotation(-e)),this}translate(e,n){return this.premultiply(jc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const jc=new tt;function xm(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function gc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Wx(){const t=gc("canvas");return t.style.display="block",t}const bf={};function Io(t){t in bf||(bf[t]=!0,console.warn(t))}function Xx(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}const Af=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rf=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qx(){const t={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===yt&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?pc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Io("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Io("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Ir]:{primaries:e,whitePoint:i,transfer:pc,toXYZ:Af,fromXYZ:Rf,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:Af,fromXYZ:Rf,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),t}const ht=qx();function zi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Sr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Bs;class Yx{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Bs===void 0&&(Bs=gc("canvas")),Bs.width=e.width,Bs.height=e.height;const s=Bs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Bs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=gc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(zi(n[i]/255)*255):n[i]=zi(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Kx=0;class Ad{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=Ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jc(s[o].image)):r.push(Jc(s[o]))}else r=Jc(s);i.url=r}return n||(e.images[this.uuid]=i),i}}function Jc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Yx.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $x=0;const Qc=new B;class sn extends Hr{constructor(e=sn.DEFAULT_IMAGE,n=sn.DEFAULT_MAPPING,i=vs,s=vs,r=pi,o=_s,a=Jn,c=ni,l=sn.DEFAULT_ANISOTROPY,d=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=Ii(),this.name="",this.source=new Ad(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Qc).x}get height(){return this.source.getSize(Qc).y}get depth(){return this.source.getSize(Qc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==am)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cu:e.x=e.x-Math.floor(e.x);break;case vs:e.x=e.x<0?0:1;break;case lu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cu:e.y=e.y-Math.floor(e.y);break;case vs:e.y=e.y<0?0:1;break;case lu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=am;sn.DEFAULT_ANISOTROPY=1;class Rt{constructor(e=0,n=0,i=0,s=1){Rt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r;const c=e.elements,l=c[0],d=c[4],f=c[8],u=c[1],h=c[5],m=c[9],v=c[2],x=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-x)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+x)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const y=(l+1)/2,M=(h+1)/2,R=(p+1)/2,C=(d+u)/4,P=(f+v)/4,I=(m+x)/4;return y>M&&y>R?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=C/i,r=P/i):M>R?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=C/s,r=I/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=P/r,s=I/r),this.set(i,s,r,n),this}let S=Math.sqrt((x-m)*(x-m)+(f-v)*(f-v)+(u-d)*(u-d));return Math.abs(S)<.001&&(S=1),this.x=(x-m)/S,this.y=(f-v)/S,this.z=(u-d)/S,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Je(this.x,e.x,n.x),this.y=Je(this.y,e.y,n.y),this.z=Je(this.z,e.z,n.z),this.w=Je(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Je(this.x,e,n),this.y=Je(this.y,e,n),this.z=Je(this.z,e,n),this.w=Je(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zx extends Hr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Rt(0,0,e,n),this.scissorTest=!1,this.viewport=new Rt(0,0,e,n);const s={width:e,height:n,depth:i.depth},r=new sn(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const n={minFilter:pi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const s=Object.assign({},e.textures[n].image);this.textures[n].source=new Ad(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class In extends Zx{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class vm extends sn{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jx extends sn{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class is{constructor(e=new B(1/0,1/0,1/0),n=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Xn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Xn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Xn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qo.copy(i.boundingBox)),Qo.applyMatrix4(e.matrixWorld),this.union(Qo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yr),ea.subVectors(this.max,Yr),Gs.subVectors(e.a,Yr),Vs.subVectors(e.b,Yr),Ws.subVectors(e.c,Yr),Fi.subVectors(Vs,Gs),Oi.subVectors(Ws,Vs),os.subVectors(Gs,Ws);let n=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-os.z,os.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,os.z,0,-os.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-os.y,os.x,0];return!el(n,Gs,Vs,Ws,ea)||(n=[1,0,0,0,1,0,0,0,1],!el(n,Gs,Vs,Ws,ea))?!1:(ta.crossVectors(Fi,Oi),n=[ta.x,ta.y,ta.z],el(n,Gs,Vs,Ws,ea))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Mi=[new B,new B,new B,new B,new B,new B,new B,new B],Xn=new B,Qo=new is,Gs=new B,Vs=new B,Ws=new B,Fi=new B,Oi=new B,os=new B,Yr=new B,ea=new B,ta=new B,as=new B;function el(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){as.fromArray(t,r);const a=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),c=e.dot(as),l=n.dot(as),d=i.dot(as);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const Jx=new is,Kr=new B,tl=new B;class Br{constructor(e=new B,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):Jx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);const n=Kr.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Kr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(tl)),this.expandByPoint(Kr.copy(e.center).sub(tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const yi=new B,nl=new B,na=new B,Hi=new B,il=new B,ia=new B,sl=new B;class Rd{constructor(e=new B,n=new B(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=yi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,n),yi.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){nl.copy(e).add(n).multiplyScalar(.5),na.copy(n).sub(e).normalize(),Hi.copy(this.origin).sub(nl);const r=e.distanceTo(n)*.5,o=-this.direction.dot(na),a=Hi.dot(this.direction),c=-Hi.dot(na),l=Hi.lengthSq(),d=Math.abs(1-o*o);let f,u,h,m;if(d>0)if(f=o*c-a,u=o*a-c,m=r*d,f>=0)if(u>=-m)if(u<=m){const v=1/d;f*=v,u*=v,h=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*c)+l;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),h=-f*f+u*(u+2*c)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-c),r),h=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),h=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(nl).addScaledVector(na,u),h}intersectSphere(e,n){yi.subVectors(e.center,this.origin);const i=yi.dot(this.direction),s=yi.dot(yi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,o,a,c;const l=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),d>=0?(r=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,n,i,s,r){il.subVectors(n,e),ia.subVectors(i,e),sl.crossVectors(il,ia);let o=this.direction.dot(sl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hi.subVectors(this.origin,e);const c=a*this.direction.dot(ia.crossVectors(Hi,ia));if(c<0)return null;const l=a*this.direction.dot(il.cross(Hi));if(l<0||c+l>o)return null;const d=-a*Hi.dot(sl);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class zt{constructor(e,n,i,s,r,o,a,c,l,d,f,u,h,m,v,x){zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,a,c,l,d,f,u,h,m,v,x)}set(e,n,i,s,r,o,a,c,l,d,f,u,h,m,v,x){const p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=d,p[10]=f,p[14]=u,p[3]=h,p[7]=m,p[11]=v,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,s=1/Xs.setFromMatrixColumn(e,0).length(),r=1/Xs.setFromMatrixColumn(e,1).length(),o=1/Xs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const u=o*d,h=o*f,m=a*d,v=a*f;n[0]=c*d,n[4]=-c*f,n[8]=l,n[1]=h+m*l,n[5]=u-v*l,n[9]=-a*c,n[2]=v-u*l,n[6]=m+h*l,n[10]=o*c}else if(e.order==="YXZ"){const u=c*d,h=c*f,m=l*d,v=l*f;n[0]=u+v*a,n[4]=m*a-h,n[8]=o*l,n[1]=o*f,n[5]=o*d,n[9]=-a,n[2]=h*a-m,n[6]=v+u*a,n[10]=o*c}else if(e.order==="ZXY"){const u=c*d,h=c*f,m=l*d,v=l*f;n[0]=u-v*a,n[4]=-o*f,n[8]=m+h*a,n[1]=h+m*a,n[5]=o*d,n[9]=v-u*a,n[2]=-o*l,n[6]=a,n[10]=o*c}else if(e.order==="ZYX"){const u=o*d,h=o*f,m=a*d,v=a*f;n[0]=c*d,n[4]=m*l-h,n[8]=u*l+v,n[1]=c*f,n[5]=v*l+u,n[9]=h*l-m,n[2]=-l,n[6]=a*c,n[10]=o*c}else if(e.order==="YZX"){const u=o*c,h=o*l,m=a*c,v=a*l;n[0]=c*d,n[4]=v-u*f,n[8]=m*f+h,n[1]=f,n[5]=o*d,n[9]=-a*d,n[2]=-l*d,n[6]=h*f+m,n[10]=u-v*f}else if(e.order==="XZY"){const u=o*c,h=o*l,m=a*c,v=a*l;n[0]=c*d,n[4]=-f,n[8]=l*d,n[1]=u*f+v,n[5]=o*d,n[9]=h*f-m,n[2]=m*f-h,n[6]=a*d,n[10]=v*f+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qx,e,ev)}lookAt(e,n,i){const s=this.elements;return Sn.subVectors(e,n),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Bi.crossVectors(i,Sn),Bi.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Bi.crossVectors(i,Sn)),Bi.normalize(),sa.crossVectors(Sn,Bi),s[0]=Bi.x,s[4]=sa.x,s[8]=Sn.x,s[1]=Bi.y,s[5]=sa.y,s[9]=Sn.y,s[2]=Bi.z,s[6]=sa.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],d=i[1],f=i[5],u=i[9],h=i[13],m=i[2],v=i[6],x=i[10],p=i[14],S=i[3],y=i[7],M=i[11],R=i[15],C=s[0],P=s[4],I=s[8],T=s[12],b=s[1],N=s[5],H=s[9],w=s[13],D=s[2],O=s[6],G=s[10],Z=s[14],W=s[3],ie=s[7],te=s[11],se=s[15];return r[0]=o*C+a*b+c*D+l*W,r[4]=o*P+a*N+c*O+l*ie,r[8]=o*I+a*H+c*G+l*te,r[12]=o*T+a*w+c*Z+l*se,r[1]=d*C+f*b+u*D+h*W,r[5]=d*P+f*N+u*O+h*ie,r[9]=d*I+f*H+u*G+h*te,r[13]=d*T+f*w+u*Z+h*se,r[2]=m*C+v*b+x*D+p*W,r[6]=m*P+v*N+x*O+p*ie,r[10]=m*I+v*H+x*G+p*te,r[14]=m*T+v*w+x*Z+p*se,r[3]=S*C+y*b+M*D+R*W,r[7]=S*P+y*N+M*O+R*ie,r[11]=S*I+y*H+M*G+R*te,r[15]=S*T+y*w+M*Z+R*se,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],d=e[2],f=e[6],u=e[10],h=e[14],m=e[3],v=e[7],x=e[11],p=e[15];return m*(+r*c*f-s*l*f-r*a*u+i*l*u+s*a*h-i*c*h)+v*(+n*c*h-n*l*u+r*o*u-s*o*h+s*l*d-r*c*d)+x*(+n*l*f-n*a*h-r*o*f+i*o*h+r*a*d-i*l*d)+p*(-s*a*d-n*c*f+n*a*u+s*o*f-i*o*u+i*c*d)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8],f=e[9],u=e[10],h=e[11],m=e[12],v=e[13],x=e[14],p=e[15],S=f*x*l-v*u*l+v*c*h-a*x*h-f*c*p+a*u*p,y=m*u*l-d*x*l-m*c*h+o*x*h+d*c*p-o*u*p,M=d*v*l-m*f*l+m*a*h-o*v*h-d*a*p+o*f*p,R=m*f*c-d*v*c-m*a*u+o*v*u+d*a*x-o*f*x,C=n*S+i*y+s*M+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/C;return e[0]=S*P,e[1]=(v*u*r-f*x*r-v*s*h+i*x*h+f*s*p-i*u*p)*P,e[2]=(a*x*r-v*c*r+v*s*l-i*x*l-a*s*p+i*c*p)*P,e[3]=(f*c*r-a*u*r-f*s*l+i*u*l+a*s*h-i*c*h)*P,e[4]=y*P,e[5]=(d*x*r-m*u*r+m*s*h-n*x*h-d*s*p+n*u*p)*P,e[6]=(m*c*r-o*x*r-m*s*l+n*x*l+o*s*p-n*c*p)*P,e[7]=(o*u*r-d*c*r+d*s*l-n*u*l-o*s*h+n*c*h)*P,e[8]=M*P,e[9]=(m*f*r-d*v*r-m*i*h+n*v*h+d*i*p-n*f*p)*P,e[10]=(o*v*r-m*a*r+m*i*l-n*v*l-o*i*p+n*a*p)*P,e[11]=(d*a*r-o*f*r-d*i*l+n*f*l+o*i*h-n*a*h)*P,e[12]=R*P,e[13]=(d*v*s-m*f*s+m*i*u-n*v*u-d*i*x+n*f*x)*P,e[14]=(m*a*s-o*v*s-m*i*c+n*v*c+o*i*x-n*a*x)*P,e[15]=(o*f*s-d*a*s+d*i*c-n*f*c-o*i*u+n*a*u)*P,this}scale(e){const n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,d=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+i,d*c-s*o,0,l*c-s*a,d*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){const s=this.elements,r=n._x,o=n._y,a=n._z,c=n._w,l=r+r,d=o+o,f=a+a,u=r*l,h=r*d,m=r*f,v=o*d,x=o*f,p=a*f,S=c*l,y=c*d,M=c*f,R=i.x,C=i.y,P=i.z;return s[0]=(1-(v+p))*R,s[1]=(h+M)*R,s[2]=(m-y)*R,s[3]=0,s[4]=(h-M)*C,s[5]=(1-(u+p))*C,s[6]=(x+S)*C,s[7]=0,s[8]=(m+y)*P,s[9]=(x-S)*P,s[10]=(1-(u+v))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){const s=this.elements;let r=Xs.set(s[0],s[1],s[2]).length();const o=Xs.set(s[4],s[5],s[6]).length(),a=Xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],qn.copy(this);const l=1/r,d=1/o,f=1/a;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=d,qn.elements[5]*=d,qn.elements[6]*=d,qn.elements[8]*=f,qn.elements[9]*=f,qn.elements[10]*=f,n.setFromRotationMatrix(qn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,n,i,s,r,o,a=mi,c=!1){const l=this.elements,d=2*r/(n-e),f=2*r/(i-s),u=(n+e)/(n-e),h=(i+s)/(i-s);let m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===mi)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===mc)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,s,r,o,a=mi,c=!1){const l=this.elements,d=2/(n-e),f=2/(i-s),u=-(n+e)/(n-e),h=-(i+s)/(i-s);let m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===mi)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===mc)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const Xs=new B,qn=new zt,Qx=new B(0,0,0),ev=new B(1,1,1),Bi=new B,sa=new B,Sn=new B,Cf=new zt,wf=new Fs;class ii{constructor(e=0,n=0,i=0,s=ii.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],d=s[9],f=s[2],u=s[6],h=s[10];switch(n){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Cf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cf,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return wf.setFromEuler(this),this.setFromQuaternion(wf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ii.DEFAULT_ORDER="XYZ";class Cd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let tv=0;const Pf=new B,qs=new Fs,Si=new zt,ra=new B,$r=new B,nv=new B,iv=new Fs,Df=new B(1,0,0),Lf=new B(0,1,0),If=new B(0,0,1),zf={type:"added"},sv={type:"removed"},Ys={type:"childadded",child:null},rl={type:"childremoved",child:null};class hn extends Hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hn.DEFAULT_UP.clone();const e=new B,n=new ii,i=new Fs,s=new B(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zt},normalMatrix:{value:new tt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return qs.setFromAxisAngle(e,n),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,n){return qs.setFromAxisAngle(e,n),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(Df,e)}rotateY(e){return this.rotateOnAxis(Lf,e)}rotateZ(e){return this.rotateOnAxis(If,e)}translateOnAxis(e,n){return Pf.copy(e).applyQuaternion(this.quaternion),this.position.add(Pf.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Df,e)}translateY(e){return this.translateOnAxis(Lf,e)}translateZ(e){return this.translateOnAxis(If,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?ra.copy(e):ra.set(e,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt($r,ra,this.up):Si.lookAt(ra,$r,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(Si),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zf),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(sv),rl.child=e,this.dispatchEvent(rl),rl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zf),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e,nv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,iv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(n){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),d=o(e.images),f=o(e.shapes),u=o(e.skeletons),h=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}hn.DEFAULT_UP=new B(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yn=new B,Ei=new B,ol=new B,Ti=new B,Ks=new B,$s=new B,kf=new B,al=new B,cl=new B,ll=new B,ul=new Rt,dl=new Rt,fl=new Rt;class Vn{constructor(e=new B,n=new B,i=new B){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),Yn.subVectors(e,n),s.cross(Yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){Yn.subVectors(s,n),Ei.subVectors(i,n),ol.subVectors(e,n);const o=Yn.dot(Yn),a=Yn.dot(Ei),c=Yn.dot(ol),l=Ei.dot(Ei),d=Ei.dot(ol),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,h=(l*c-a*d)*u,m=(o*d-a*c)*u;return r.set(1-h-m,m,h)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,n,i,s,r,o,a,c){return this.getBarycoord(e,n,i,s,Ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ti.x),c.addScaledVector(o,Ti.y),c.addScaledVector(a,Ti.z),c)}static getInterpolatedAttribute(e,n,i,s,r,o){return ul.setScalar(0),dl.setScalar(0),fl.setScalar(0),ul.fromBufferAttribute(e,n),dl.fromBufferAttribute(e,i),fl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ul,r.x),o.addScaledVector(dl,r.y),o.addScaledVector(fl,r.z),o}static isFrontFacing(e,n,i,s){return Yn.subVectors(i,n),Ei.subVectors(e,n),Yn.cross(Ei).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Yn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Vn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Vn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return Vn.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return Vn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Vn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,s=this.b,r=this.c;let o,a;Ks.subVectors(s,i),$s.subVectors(r,i),al.subVectors(e,i);const c=Ks.dot(al),l=$s.dot(al);if(c<=0&&l<=0)return n.copy(i);cl.subVectors(e,s);const d=Ks.dot(cl),f=$s.dot(cl);if(d>=0&&f<=d)return n.copy(s);const u=c*f-d*l;if(u<=0&&c>=0&&d<=0)return o=c/(c-d),n.copy(i).addScaledVector(Ks,o);ll.subVectors(e,r);const h=Ks.dot(ll),m=$s.dot(ll);if(m>=0&&h<=m)return n.copy(r);const v=h*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),n.copy(i).addScaledVector($s,a);const x=d*m-h*f;if(x<=0&&f-d>=0&&h-m>=0)return kf.subVectors(r,s),a=(f-d)/(f-d+(h-m)),n.copy(s).addScaledVector(kf,a);const p=1/(x+v+u);return o=v*p,a=u*p,n.copy(i).addScaledVector(Ks,o).addScaledVector($s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const _m={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},oa={h:0,s:0,l:0};function hl(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class je{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=ht.workingColorSpace){return this.r=e,this.g=n,this.b=i,ht.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=ht.workingColorSpace){if(e=bd(e,1),n=Je(n,0,1),i=Je(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=hl(o,r,e+1/3),this.g=hl(o,r,e),this.b=hl(o,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,n=Cn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Cn){const i=_m[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return ht.workingToColorSpace(tn.copy(this),e),Math.round(Je(tn.r*255,0,255))*65536+Math.round(Je(tn.g*255,0,255))*256+Math.round(Je(tn.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ht.workingColorSpace){ht.workingToColorSpace(tn.copy(this),n);const i=tn.r,s=tn.g,r=tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const d=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=d<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,n=ht.workingColorSpace){return ht.workingToColorSpace(tn.copy(this),n),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Cn){ht.workingToColorSpace(tn.copy(this),e);const n=tn.r,i=tn.g,s=tn.b;return e!==Cn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+n,Gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Gi),e.getHSL(oa);const i=Mo(Gi.h,oa.h,n),s=Mo(Gi.s,oa.s,n),r=Mo(Gi.l,oa.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new je;je.NAMES=_m;let rv=0;class Gr extends Hr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=yr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jl,this.blendDst=Jl,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yr&&(i.blending=this.blending),this.side!==es&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==jl&&(i.blendSrc=this.blendSrc),this.blendDst!==Jl&&(i.blendDst=this.blendDst),this.blendEquation!==ms&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Pr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(n){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Wn extends Gr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=om,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ft=new B,aa=new ke;let ov=0;class zn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ov++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Fu,this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)aa.fromBufferAttribute(this,n),aa.applyMatrix3(e),this.setXY(n,aa.x,aa.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ft.fromBufferAttribute(this,n),Ft.applyMatrix3(e),this.setXYZ(n,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Ft.fromBufferAttribute(this,n),Ft.applyMatrix4(e),this.setXYZ(n,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Ft.fromBufferAttribute(this,n),Ft.applyNormalMatrix(e),this.setXYZ(n,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Ft.fromBufferAttribute(this,n),Ft.transformDirection(e),this.setXYZ(n,Ft.x,Ft.y,Ft.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=jn(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=_t(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=jn(n,this.array)),n}setX(e,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=jn(n,this.array)),n}setY(e,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=jn(n,this.array)),n}setZ(e,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=jn(n,this.array)),n}setW(e,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=_t(n,this.array),i=_t(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=_t(n,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=_t(n,this.array),i=_t(i,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fu&&(e.usage=this.usage),e}}class Mm extends zn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class ym extends zn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class at extends zn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let av=0;const Nn=new zt,pl=new hn,Zs=new B,En=new is,Zr=new is,Yt=new B;class pt extends Hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:av++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xm(e)?ym:Mm)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,n,i){return Nn.makeTranslation(e,n,i),this.applyMatrix4(Nn),this}scale(e,n,i){return Nn.makeScale(e,n,i),this.applyMatrix4(Nn),this}lookAt(e){return pl.lookAt(e),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(i,3))}else{const i=Math.min(e.length,n.count);for(let s=0;s<i;s++){const r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Br);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const i=this.boundingSphere.center;if(En.setFromBufferAttribute(e),n)for(let r=0,o=n.length;r<o;r++){const a=n[r];Zr.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(En.min,Zr.min),En.expandByPoint(Yt),Yt.addVectors(En.max,Zr.max),En.expandByPoint(Yt)):(En.expandByPoint(Zr.min),En.expandByPoint(Zr.max))}En.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Yt));if(n)for(let r=0,o=n.length;r<o;r++){const a=n[r],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)Yt.fromBufferAttribute(a,l),c&&(Zs.fromBufferAttribute(e,l),Yt.add(Zs)),s=Math.max(s,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new B,c[I]=new B;const l=new B,d=new B,f=new B,u=new ke,h=new ke,m=new ke,v=new B,x=new B;function p(I,T,b){l.fromBufferAttribute(i,I),d.fromBufferAttribute(i,T),f.fromBufferAttribute(i,b),u.fromBufferAttribute(r,I),h.fromBufferAttribute(r,T),m.fromBufferAttribute(r,b),d.sub(l),f.sub(l),h.sub(u),m.sub(u);const N=1/(h.x*m.y-m.x*h.y);isFinite(N)&&(v.copy(d).multiplyScalar(m.y).addScaledVector(f,-h.y).multiplyScalar(N),x.copy(f).multiplyScalar(h.x).addScaledVector(d,-m.x).multiplyScalar(N),a[I].add(v),a[T].add(v),a[b].add(v),c[I].add(x),c[T].add(x),c[b].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,T=S.length;I<T;++I){const b=S[I],N=b.start,H=b.count;for(let w=N,D=N+H;w<D;w+=3)p(e.getX(w+0),e.getX(w+1),e.getX(w+2))}const y=new B,M=new B,R=new B,C=new B;function P(I){R.fromBufferAttribute(s,I),C.copy(R);const T=a[I];y.copy(T),y.sub(R.multiplyScalar(R.dot(T))).normalize(),M.crossVectors(C,T);const N=M.dot(c[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,N)}for(let I=0,T=S.length;I<T;++I){const b=S[I],N=b.start,H=b.count;for(let w=N,D=N+H;w<D;w+=3)P(e.getX(w+0)),P(e.getX(w+1)),P(e.getX(w+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new zn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,h=i.count;u<h;u++)i.setXYZ(u,0,0,0);const s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,d=new B,f=new B;if(e)for(let u=0,h=e.count;u<h;u+=3){const m=e.getX(u+0),v=e.getX(u+1),x=e.getX(u+2);s.fromBufferAttribute(n,m),r.fromBufferAttribute(n,v),o.fromBufferAttribute(n,x),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,x),a.add(d),c.add(d),l.add(d),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,h=n.count;u<h;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),o.fromBufferAttribute(n,u+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Yt.fromBufferAttribute(e,n),Yt.normalize(),e.setXYZ(n,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,c){const l=a.array,d=a.itemSize,f=a.normalized,u=new l.constructor(c.length*d);let h=0,m=0;for(let v=0,x=c.length;v<x;v++){a.isInterleavedBufferAttribute?h=c[v]*a.data.stride+a.offset:h=c[v]*d;for(let p=0;p<d;p++)u[m++]=l[h++]}return new zn(u,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new pt,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,i);n.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let d=0,f=l.length;d<f;d++){const u=l[d],h=e(u,i);c.push(h)}n.morphAttributes[a]=c}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let f=0,u=l.length;f<u;f++){const h=l[f];d.push(h.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(n))}const r=e.morphAttributes;for(const l in r){const d=[],f=r[l];for(let u=0,h=f.length;u<h;u++)d.push(f[u].clone(n));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,d=o.length;l<d;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Uf=new zt,cs=new Rd,ca=new Br,Nf=new B,la=new B,ua=new B,da=new B,ml=new B,fa=new B,Ff=new B,ha=new B;class Nt extends hn{constructor(e=new pt,n=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,n){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){fa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const d=a[c],f=r[c];d!==0&&(ml.fromBufferAttribute(f,e),o?fa.addScaledVector(ml,d):fa.addScaledVector(ml.sub(n),d))}n.add(fa)}return n}raycast(e,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(r),cs.copy(e.ray).recast(e.near),!(ca.containsPoint(cs.origin)===!1&&(cs.intersectSphere(ca,Nf)===null||cs.origin.distanceToSquared(Nf)>(e.far-e.near)**2))&&(Uf.copy(r).invert(),cs.copy(e.ray).applyMatrix4(Uf),!(i.boundingBox!==null&&cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,cs)))}_computeIntersections(e,n,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,u=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){const x=u[m],p=o[x.materialIndex],S=Math.max(x.start,h.start),y=Math.min(a.count,Math.min(x.start+x.count,h.start+h.count));for(let M=S,R=y;M<R;M+=3){const C=a.getX(M),P=a.getX(M+1),I=a.getX(M+2);s=pa(this,p,e,i,l,d,f,C,P,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,n.push(s))}}else{const m=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let x=m,p=v;x<p;x+=3){const S=a.getX(x),y=a.getX(x+1),M=a.getX(x+2);s=pa(this,o,e,i,l,d,f,S,y,M),s&&(s.faceIndex=Math.floor(x/3),n.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){const x=u[m],p=o[x.materialIndex],S=Math.max(x.start,h.start),y=Math.min(c.count,Math.min(x.start+x.count,h.start+h.count));for(let M=S,R=y;M<R;M+=3){const C=M,P=M+1,I=M+2;s=pa(this,p,e,i,l,d,f,C,P,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,n.push(s))}}else{const m=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let x=m,p=v;x<p;x+=3){const S=x,y=x+1,M=x+2;s=pa(this,o,e,i,l,d,f,S,y,M),s&&(s.faceIndex=Math.floor(x/3),n.push(s))}}}}function cv(t,e,n,i,s,r,o,a){let c;if(e.side===fn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===es,a),c===null)return null;ha.copy(a),ha.applyMatrix4(t.matrixWorld);const l=n.ray.origin.distanceTo(ha);return l<n.near||l>n.far?null:{distance:l,point:ha.clone(),object:t}}function pa(t,e,n,i,s,r,o,a,c,l){t.getVertexPosition(a,la),t.getVertexPosition(c,ua),t.getVertexPosition(l,da);const d=cv(t,e,n,i,la,ua,da,Ff);if(d){const f=new B;Vn.getBarycoord(Ff,la,ua,da,f),s&&(d.uv=Vn.getInterpolatedAttribute(s,a,c,l,f,new ke)),r&&(d.uv1=Vn.getInterpolatedAttribute(r,a,c,l,f,new ke)),o&&(d.normal=Vn.getInterpolatedAttribute(o,a,c,l,f,new B),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new B,materialIndex:0};Vn.getNormal(la,ua,da,u.normal),d.face=u,d.barycoord=f}return d}class Ho extends pt{constructor(e=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],d=[],f=[];let u=0,h=0;m("z","y","x",-1,-1,i,n,e,o,r,0),m("z","y","x",1,-1,i,n,-e,o,r,1),m("x","z","y",1,1,e,i,n,s,o,2),m("x","z","y",1,-1,e,i,-n,s,o,3),m("x","y","z",1,-1,e,n,i,s,r,4),m("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function m(v,x,p,S,y,M,R,C,P,I,T){const b=M/P,N=R/I,H=M/2,w=R/2,D=C/2,O=P+1,G=I+1;let Z=0,W=0;const ie=new B;for(let te=0;te<G;te++){const se=te*N-w;for(let ye=0;ye<O;ye++){const qe=ye*b-H;ie[v]=qe*S,ie[x]=se*y,ie[p]=D,l.push(ie.x,ie.y,ie.z),ie[v]=0,ie[x]=0,ie[p]=C>0?1:-1,d.push(ie.x,ie.y,ie.z),f.push(ye/P),f.push(1-te/I),Z+=1}}for(let te=0;te<I;te++)for(let se=0;se<P;se++){const ye=u+se+O*te,qe=u+se+O*(te+1),ge=u+(se+1)+O*(te+1),oe=u+(se+1)+O*te;c.push(ye,qe,oe),c.push(qe,ge,oe),W+=6}a.addGroup(h,W,T),h+=W,u+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ho(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function zr(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function an(t){const e={};for(let n=0;n<t.length;n++){const i=zr(t[n]);for(const s in i)e[s]=i[s]}return e}function lv(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Sm(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const kr={clone:zr,merge:an};var uv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class dn extends Gr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uv,this.fragmentShader=dv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zr(e.uniforms),this.uniformsGroups=lv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class Em extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vi=new B,Of=new ke,Hf=new ke;class Bn extends Em{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Lo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,n){return this.getViewBounds(e,Of,Hf),n.subVectors(Hf,Of)}setViewOffset(e,n,i,s,r,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(_o*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,n-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const js=-90,Js=1;class fv extends hn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Bn(js,Js,e,n);s.layers=this.layers,this.add(s);const r=new Bn(js,Js,e,n);r.layers=this.layers,this.add(r);const o=new Bn(js,Js,e,n);o.layers=this.layers,this.add(o);const a=new Bn(js,Js,e,n);a.layers=this.layers,this.add(a);const c=new Bn(js,Js,e,n);c.layers=this.layers,this.add(c);const l=new Bn(js,Js,e,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,c]=n;for(const l of n)this.remove(l);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===mc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of n)this.add(l),l.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,d]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,o),e.setRenderTarget(i,2,s),e.render(n,a),e.setRenderTarget(i,3,s),e.render(n,c),e.setRenderTarget(i,4,s),e.render(n,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(n,d),e.setRenderTarget(f,u,h),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Tm extends sn{constructor(e=[],n=Dr,i,s,r,o,a,c,l,d){super(e,n,i,s,r,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hv extends In{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Tm(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ho(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:Di});r.uniforms.tEquirect.value=n;const o=new Nt(s,r),a=n.minFilter;return n.minFilter===_s&&(n.minFilter=pi),new fv(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,s);e.setRenderTarget(r)}}class Ms extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pv={type:"move"};class gl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ms,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ms,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ms,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const x=n.getJointPose(v,i),p=this._getHandJoint(l,v);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const d=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=d.position.distanceTo(f.position),h=.02,m=.005;l.inputState.pinching&&u>h+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=h-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Ms;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}class wd{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new je(e),this.near=n,this.far=i}clone(){return new wd(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class mv extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class bm{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Fu,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=n.array[i+s];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const on=new B;class gi{constructor(e,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)on.fromBufferAttribute(this,n),on.applyMatrix4(e),this.setXYZ(n,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.applyNormalMatrix(e),this.setXYZ(n,on.x,on.y,on.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.transformDirection(e),this.setXYZ(n,on.x,on.y,on.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=jn(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=_t(i,this.array)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=jn(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=jn(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=jn(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=jn(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=_t(n,this.array),i=_t(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=_t(n,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=_t(n,this.array),i=_t(i,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new zn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new gi(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Am extends Gr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Qs;const jr=new B,er=new B,tr=new B,nr=new ke,Jr=new ke,Rm=new zt,ma=new B,Qr=new B,ga=new B,Bf=new ke,xl=new ke,Gf=new ke;class gv extends hn{constructor(e=new Am){if(super(),this.isSprite=!0,this.type="Sprite",Qs===void 0){Qs=new pt;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new bm(n,5);Qs.setIndex([0,1,2,0,2,3]),Qs.setAttribute("position",new gi(i,3,0,!1)),Qs.setAttribute("uv",new gi(i,2,3,!1))}this.geometry=Qs,this.material=e,this.center=new ke(.5,.5),this.count=1}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),er.setFromMatrixScale(this.matrixWorld),Rm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),tr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&er.multiplyScalar(-tr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;xa(ma.set(-.5,-.5,0),tr,o,er,s,r),xa(Qr.set(.5,-.5,0),tr,o,er,s,r),xa(ga.set(.5,.5,0),tr,o,er,s,r),Bf.set(0,0),xl.set(1,0),Gf.set(1,1);let a=e.ray.intersectTriangle(ma,Qr,ga,!1,jr);if(a===null&&(xa(Qr.set(-.5,.5,0),tr,o,er,s,r),xl.set(0,1),a=e.ray.intersectTriangle(ma,ga,Qr,!1,jr),a===null))return;const c=e.ray.origin.distanceTo(jr);c<e.near||c>e.far||n.push({distance:c,point:jr.clone(),uv:Vn.getInterpolation(jr,ma,Qr,ga,Bf,xl,Gf,new ke),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function xa(t,e,n,i,s,r){nr.subVectors(t,n).addScalar(.5).multiply(i),s!==void 0?(Jr.x=r*nr.x-s*nr.y,Jr.y=s*nr.x+r*nr.y):Jr.copy(nr),t.copy(e),t.x+=Jr.x,t.y+=Jr.y,t.applyMatrix4(Rm)}const vl=new B,xv=new B,vv=new tt;class Yi{constructor(e=new B(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const s=vl.subVectors(i,n).cross(xv.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(vl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||vv.getNormalMatrix(e),s=this.coplanarPoint(vl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ls=new Br,_v=new ke(.5,.5),va=new B;class Cm{constructor(e=new Yi,n=new Yi,i=new Yi,s=new Yi,r=new Yi,o=new Yi){this.planes=[e,n,i,s,r,o]}set(e,n,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=mi,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],d=r[4],f=r[5],u=r[6],h=r[7],m=r[8],v=r[9],x=r[10],p=r[11],S=r[12],y=r[13],M=r[14],R=r[15];if(s[0].setComponents(l-o,h-d,p-m,R-S).normalize(),s[1].setComponents(l+o,h+d,p+m,R+S).normalize(),s[2].setComponents(l+a,h+f,p+v,R+y).normalize(),s[3].setComponents(l-a,h-f,p-v,R-y).normalize(),i)s[4].setComponents(c,u,x,M).normalize(),s[5].setComponents(l-c,h-u,p-x,R-M).normalize();else if(s[4].setComponents(l-c,h-u,p-x,R-M).normalize(),n===mi)s[5].setComponents(l+c,h+u,p+x,R+M).normalize();else if(n===mc)s[5].setComponents(c,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ls.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);const n=_v.distanceTo(e.center);return ls.radius=.7071067811865476+n,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){const n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(va.x=s.normal.x>0?e.max.x:e.min.x,va.y=s.normal.y>0?e.max.y:e.min.y,va.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Pd extends Gr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const xc=new B,vc=new B,Vf=new zt,eo=new Rd,_a=new Br,_l=new B,Wf=new B;class Mv extends hn{constructor(e=new pt,n=new Pd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)xc.fromBufferAttribute(n,s-1),vc.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=xc.distanceTo(vc);e.setAttribute("lineDistance",new at(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,e.ray.intersectsSphere(_a)===!1)return;Vf.copy(s).invert(),eo.copy(e.ray).applyMatrix4(Vf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const h=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=h,x=m-1;v<x;v+=l){const p=d.getX(v),S=d.getX(v+1),y=Ma(this,e,eo,c,p,S,v);y&&n.push(y)}if(this.isLineLoop){const v=d.getX(m-1),x=d.getX(h),p=Ma(this,e,eo,c,v,x,m-1);p&&n.push(p)}}else{const h=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=h,x=m-1;v<x;v+=l){const p=Ma(this,e,eo,c,v,v+1,v);p&&n.push(p)}if(this.isLineLoop){const v=Ma(this,e,eo,c,m-1,h,m-1);v&&n.push(v)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ma(t,e,n,i,s,r,o){const a=t.geometry.attributes.position;if(xc.fromBufferAttribute(a,s),vc.fromBufferAttribute(a,r),n.distanceSqToSegment(xc,vc,_l,Wf)>i)return;_l.applyMatrix4(t.matrixWorld);const l=e.ray.origin.distanceTo(_l);if(!(l<e.near||l>e.far))return{distance:l,point:Wf.clone().applyMatrix4(t.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:t}}const Xf=new B,qf=new B;class wm extends Mv{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let s=0,r=n.count;s<r;s+=2)Xf.fromBufferAttribute(n,s),qf.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Xf.distanceTo(qf);e.setAttribute("lineDistance",new at(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Yf extends sn{constructor(e,n){super({width:e,height:n}),this.isFramebufferTexture=!0,this.magFilter=Ln,this.minFilter=Ln,this.generateMipmaps=!1,this.needsUpdate=!0}}class yv extends sn{constructor(e,n,i,s,r,o,a,c,l){super(e,n,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pm extends sn{constructor(e,n,i=Is,s,r,o,a=Ln,c=Ln,l,d=Po,f=1){if(d!==Po&&d!==Do)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:n,depth:f};super(u,s,r,o,a,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ad(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class Dm extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Dd extends pt{constructor(e=1,n=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const d=[],f=[],u=[],h=[];let m=0;const v=[],x=i/2;let p=0;S(),o===!1&&(e>0&&y(!0),n>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new at(f,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(h,2));function S(){const M=new B,R=new B;let C=0;const P=(n-e)/i;for(let I=0;I<=r;I++){const T=[],b=I/r,N=b*(n-e)+e;for(let H=0;H<=s;H++){const w=H/s,D=w*c+a,O=Math.sin(D),G=Math.cos(D);R.x=N*O,R.y=-b*i+x,R.z=N*G,f.push(R.x,R.y,R.z),M.set(O,P,G).normalize(),u.push(M.x,M.y,M.z),h.push(w,1-b),T.push(m++)}v.push(T)}for(let I=0;I<s;I++)for(let T=0;T<r;T++){const b=v[T][I],N=v[T+1][I],H=v[T+1][I+1],w=v[T][I+1];(e>0||T!==0)&&(d.push(b,N,w),C+=3),(n>0||T!==r-1)&&(d.push(N,H,w),C+=3)}l.addGroup(p,C,0),p+=C}function y(M){const R=m,C=new ke,P=new B;let I=0;const T=M===!0?e:n,b=M===!0?1:-1;for(let H=1;H<=s;H++)f.push(0,x*b,0),u.push(0,b,0),h.push(.5,.5),m++;const N=m;for(let H=0;H<=s;H++){const D=H/s*c+a,O=Math.cos(D),G=Math.sin(D);P.x=T*G,P.y=x*b,P.z=T*O,f.push(P.x,P.y,P.z),u.push(0,b,0),C.x=O*.5+.5,C.y=G*.5*b+.5,h.push(C.x,C.y),m++}for(let H=0;H<s;H++){const w=R+H,D=N+H;M===!0?d.push(D,D+1,w):d.push(D+1,D,w),I+=3}l.addGroup(p,I,M===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dd(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ld extends Dd{constructor(e=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,n,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ld(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bo extends pt{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};const r=e/2,o=n/2,a=Math.floor(i),c=Math.floor(s),l=a+1,d=c+1,f=e/a,u=n/c,h=[],m=[],v=[],x=[];for(let p=0;p<d;p++){const S=p*u-o;for(let y=0;y<l;y++){const M=y*f-r;m.push(M,-S,0),v.push(0,0,1),x.push(y/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){const y=S+l*p,M=S+l*(p+1),R=S+1+l*(p+1),C=S+1+l*p;h.push(y,M,C),h.push(M,R,C)}this.setIndex(h),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bo(e.width,e.height,e.widthSegments,e.heightSegments)}}class Id extends pt{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const d=[],f=new B,u=new B,h=[],m=[],v=[],x=[];for(let p=0;p<=i;p++){const S=[],y=p/i;let M=0;p===0&&o===0?M=.5/n:p===i&&c===Math.PI&&(M=-.5/n);for(let R=0;R<=n;R++){const C=R/n;f.x=-e*Math.cos(s+C*r)*Math.sin(o+y*a),f.y=e*Math.cos(o+y*a),f.z=e*Math.sin(s+C*r)*Math.sin(o+y*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),x.push(C+M,1-y),S.push(l++)}d.push(S)}for(let p=0;p<i;p++)for(let S=0;S<n;S++){const y=d[p][S+1],M=d[p][S],R=d[p+1][S],C=d[p+1][S+1];(p!==0||o>0)&&h.push(y,M,C),(p!==i-1||c<Math.PI)&&h.push(M,R,C)}this.setIndex(h),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Id(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Sv extends pt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const n=[],i=new Set,s=new B,r=new B;if(e.index!==null){const o=e.attributes.position,a=e.index;let c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,d=c.length;l<d;++l){const f=c[l],u=f.start,h=f.count;for(let m=u,v=u+h;m<v;m+=3)for(let x=0;x<3;x++){const p=a.getX(m+x),S=a.getX(m+(x+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,S),Kf(s,r,i)===!0&&(n.push(s.x,s.y,s.z),n.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){const d=3*a+l,f=3*a+(l+1)%3;s.fromBufferAttribute(o,d),r.fromBufferAttribute(o,f),Kf(s,r,i)===!0&&(n.push(s.x,s.y,s.z),n.push(r.x,r.y,r.z))}}this.setAttribute("position",new at(n,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function Kf(t,e,n){const i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`;return n.has(i)===!0||n.has(s)===!0?!1:(n.add(i),n.add(s),!0)}class Ev extends Gr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Tv extends Gr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Lm extends Em{constructor(e=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+n,c=s-n;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class bv extends pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Av extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Rv{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}class Ou extends bm{constructor(e,n,i=1){super(e,n),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const n=super.clone(e);return n.meshPerAttribute=this.meshPerAttribute,n}toJSON(e){const n=super.toJSON(e);return n.isInstancedInterleavedBuffer=!0,n.meshPerAttribute=this.meshPerAttribute,n}}const $f=new zt;class Cv{constructor(e,n,i=0,s=1/0){this.ray=new Rd(e,n),this.near=i,this.far=s,this.camera=null,this.layers=new Cd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return $f.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($f),this}intersectObject(e,n=!0,i=[]){return Hu(e,this,i,n),i.sort(Zf),i}intersectObjects(e,n=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Hu(e[s],this,i,n);return i.sort(Zf),i}}function Zf(t,e){return t.distance-e.distance}function Hu(t,e,n,i){let s=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(s=!1),s===!0&&i===!0){const r=t.children;for(let o=0,a=r.length;o<a;o++)Hu(r[o],e,n,!0)}}const jf=new B,ya=new B,ir=new B,sr=new B,Ml=new B,wv=new B,Pv=new B;class Dv{constructor(e=new B,n=new B){this.start=e,this.end=n}set(e,n){return this.start.copy(e),this.end.copy(n),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,n){return this.delta(n).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,n){jf.subVectors(e,this.start),ya.subVectors(this.end,this.start);const i=ya.dot(ya);let r=ya.dot(jf)/i;return n&&(r=Je(r,0,1)),r}closestPointToPoint(e,n,i){const s=this.closestPointToPointParameter(e,n);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,n=wv,i=Pv){const s=10000000000000001e-32;let r,o;const a=this.start,c=e.start,l=this.end,d=e.end;ir.subVectors(l,a),sr.subVectors(d,c),Ml.subVectors(a,c);const f=ir.dot(ir),u=sr.dot(sr),h=sr.dot(Ml);if(f<=s&&u<=s)return n.copy(a),i.copy(c),n.sub(i),n.dot(n);if(f<=s)r=0,o=h/u,o=Je(o,0,1);else{const m=ir.dot(Ml);if(u<=s)o=0,r=Je(-m/f,0,1);else{const v=ir.dot(sr),x=f*u-v*v;x!==0?r=Je((v*h-m*u)/x,0,1):r=0,o=(v*r+h)/u,o<0?(o=0,r=Je(-m/f,0,1)):o>1&&(o=1,r=Je((v-m)/f,0,1))}}return n.copy(a).add(ir.multiplyScalar(r)),i.copy(c).add(sr.multiplyScalar(o)),n.sub(i),n.dot(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class Lv extends wm{constructor(e=10,n=10,i=4473924,s=8947848){i=new je(i),s=new je(s);const r=n/2,o=e/n,a=e/2,c=[],l=[];for(let u=0,h=0,m=-a;u<=n;u++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);const v=u===r?i:s;v.toArray(l,h),h+=3,v.toArray(l,h),h+=3,v.toArray(l,h),h+=3,v.toArray(l,h),h+=3}const d=new pt;d.setAttribute("position",new at(c,3)),d.setAttribute("color",new at(l,3));const f=new Pd({vertexColors:!0,toneMapped:!1});super(d,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function Jf(t,e,n,i){const s=Iv(i);switch(n){case fm:return t*e;case pm:return t*e/s.components*s.byteLength;case Sd:return t*e/s.components*s.byteLength;case mm:return t*e*2/s.components*s.byteLength;case Ed:return t*e*2/s.components*s.byteLength;case hm:return t*e*3/s.components*s.byteLength;case Jn:return t*e*4/s.components*s.byteLength;case Td:return t*e*4/s.components*s.byteLength;case Ya:case Ka:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case $a:case Za:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case du:case hu:return Math.max(t,16)*Math.max(e,8)/4;case uu:case fu:return Math.max(t,8)*Math.max(e,8)/2;case pu:case mu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case gu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case xu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case vu:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case _u:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case yu:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Su:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Eu:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Tu:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case bu:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Au:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Ru:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Cu:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case wu:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Pu:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Du:case Lu:case Iu:return Math.ceil(t/4)*Math.ceil(e/4)*16;case zu:case ku:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Uu:case Nu:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Iv(t){switch(t){case ni:case cm:return{byteLength:1,components:1};case Co:case lm:case Li:return{byteLength:2,components:1};case Md:case yd:return{byteLength:2,components:4};case Is:case _d:case Pi:return{byteLength:4,components:1};case um:case dm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vd);function Im(){let t=null,e=!1,n=null,i=null;function s(r,o){n(r,o),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function zv(t){const e=new WeakMap;function n(a,c){const l=a.array,d=a.usage,f=l.byteLength,u=t.createBuffer();t.bindBuffer(c,u),t.bufferData(c,l,d),a.onUploadCallback();let h;if(l instanceof Float32Array)h=t.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=t.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=t.HALF_FLOAT:h=t.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=t.SHORT;else if(l instanceof Uint32Array)h=t.UNSIGNED_INT;else if(l instanceof Int32Array)h=t.INT;else if(l instanceof Int8Array)h=t.BYTE;else if(l instanceof Uint8Array)h=t.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const d=c.array,f=c.updateRanges;if(t.bindBuffer(l,a),f.length===0)t.bufferSubData(l,0,d);else{f.sort((h,m)=>h.start-m.start);let u=0;for(let h=1;h<f.length;h++){const m=f[u],v=f[h];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,f[u]=v)}f.length=u+1;for(let h=0,m=f.length;h<m;h++){const v=f[h];t.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(t.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,n(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var kv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uv=`#ifdef USE_ALPHAHASH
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
#endif`,Nv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ov=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bv=`#ifdef USE_AOMAP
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
#endif`,Gv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vv=`#ifdef USE_BATCHING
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
#endif`,Wv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kv=`#ifdef USE_IRIDESCENCE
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
#endif`,$v=`#ifdef USE_BUMPMAP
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
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,t_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,n_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,i_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,s_=`#define PI 3.141592653589793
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
} // validated`,r_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,o_=`vec3 transformedNormal = objectNormal;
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
#endif`,a_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d_="gl_FragColor = linearToOutputTexel( gl_FragColor );",f_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h_=`#ifdef USE_ENVMAP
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
#endif`,p_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,m_=`#ifdef USE_ENVMAP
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
#endif`,g_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x_=`#ifdef USE_ENVMAP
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
#endif`,v_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,__=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S_=`#ifdef USE_GRADIENTMAP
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
}`,E_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A_=`uniform bool receiveShadow;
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
#endif`,R_=`#ifdef USE_ENVMAP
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
#endif`,C_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L_=`PhysicalMaterial material;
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
#endif`,I_=`struct PhysicalMaterial {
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
}`,z_=`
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
#endif`,k_=`#if defined( RE_IndirectDiffuse )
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
#endif`,U_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W_=`#if defined( USE_POINTS_UV )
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
#endif`,X_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z_=`#ifdef USE_MORPHTARGETS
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
#endif`,j_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,iM=`#ifdef USE_NORMALMAP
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
#endif`,sM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,aM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,uM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_M=`float getShadowMask() {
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
}`,MM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yM=`#ifdef USE_SKINNING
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
#endif`,SM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,EM=`#ifdef USE_SKINNING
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
#endif`,TM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,AM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,RM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,CM=`#ifdef USE_TRANSMISSION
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
#endif`,wM=`#ifdef USE_TRANSMISSION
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
#endif`,PM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kM=`uniform sampler2D t2D;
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
}`,UM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,FM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HM=`#include <common>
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
}`,BM=`#if DEPTH_PACKING == 3200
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
}`,GM=`#define DISTANCE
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
}`,VM=`#define DISTANCE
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
}`,WM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,XM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qM=`uniform float scale;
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
}`,YM=`uniform vec3 diffuse;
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
}`,KM=`#include <common>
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
}`,$M=`uniform vec3 diffuse;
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
}`,ZM=`#define LAMBERT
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
}`,jM=`#define LAMBERT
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
}`,JM=`#define MATCAP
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
}`,QM=`#define MATCAP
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
}`,ey=`#define NORMAL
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
}`,ty=`#define NORMAL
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
}`,ny=`#define PHONG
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
}`,iy=`#define PHONG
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
}`,sy=`#define STANDARD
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
}`,ry=`#define STANDARD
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
}`,oy=`#define TOON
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
}`,ay=`#define TOON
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
}`,cy=`uniform float size;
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
}`,ly=`uniform vec3 diffuse;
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
}`,uy=`#include <common>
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
}`,dy=`uniform vec3 color;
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
}`,fy=`uniform float rotation;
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
}`,hy=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:kv,alphahash_pars_fragment:Uv,alphamap_fragment:Nv,alphamap_pars_fragment:Fv,alphatest_fragment:Ov,alphatest_pars_fragment:Hv,aomap_fragment:Bv,aomap_pars_fragment:Gv,batching_pars_vertex:Vv,batching_vertex:Wv,begin_vertex:Xv,beginnormal_vertex:qv,bsdfs:Yv,iridescence_fragment:Kv,bumpmap_pars_fragment:$v,clipping_planes_fragment:Zv,clipping_planes_pars_fragment:jv,clipping_planes_pars_vertex:Jv,clipping_planes_vertex:Qv,color_fragment:e_,color_pars_fragment:t_,color_pars_vertex:n_,color_vertex:i_,common:s_,cube_uv_reflection_fragment:r_,defaultnormal_vertex:o_,displacementmap_pars_vertex:a_,displacementmap_vertex:c_,emissivemap_fragment:l_,emissivemap_pars_fragment:u_,colorspace_fragment:d_,colorspace_pars_fragment:f_,envmap_fragment:h_,envmap_common_pars_fragment:p_,envmap_pars_fragment:m_,envmap_pars_vertex:g_,envmap_physical_pars_fragment:R_,envmap_vertex:x_,fog_vertex:v_,fog_pars_vertex:__,fog_fragment:M_,fog_pars_fragment:y_,gradientmap_pars_fragment:S_,lightmap_pars_fragment:E_,lights_lambert_fragment:T_,lights_lambert_pars_fragment:b_,lights_pars_begin:A_,lights_toon_fragment:C_,lights_toon_pars_fragment:w_,lights_phong_fragment:P_,lights_phong_pars_fragment:D_,lights_physical_fragment:L_,lights_physical_pars_fragment:I_,lights_fragment_begin:z_,lights_fragment_maps:k_,lights_fragment_end:U_,logdepthbuf_fragment:N_,logdepthbuf_pars_fragment:F_,logdepthbuf_pars_vertex:O_,logdepthbuf_vertex:H_,map_fragment:B_,map_pars_fragment:G_,map_particle_fragment:V_,map_particle_pars_fragment:W_,metalnessmap_fragment:X_,metalnessmap_pars_fragment:q_,morphinstance_vertex:Y_,morphcolor_vertex:K_,morphnormal_vertex:$_,morphtarget_pars_vertex:Z_,morphtarget_vertex:j_,normal_fragment_begin:J_,normal_fragment_maps:Q_,normal_pars_fragment:eM,normal_pars_vertex:tM,normal_vertex:nM,normalmap_pars_fragment:iM,clearcoat_normal_fragment_begin:sM,clearcoat_normal_fragment_maps:rM,clearcoat_pars_fragment:oM,iridescence_pars_fragment:aM,opaque_fragment:cM,packing:lM,premultiplied_alpha_fragment:uM,project_vertex:dM,dithering_fragment:fM,dithering_pars_fragment:hM,roughnessmap_fragment:pM,roughnessmap_pars_fragment:mM,shadowmap_pars_fragment:gM,shadowmap_pars_vertex:xM,shadowmap_vertex:vM,shadowmask_pars_fragment:_M,skinbase_vertex:MM,skinning_pars_vertex:yM,skinning_vertex:SM,skinnormal_vertex:EM,specularmap_fragment:TM,specularmap_pars_fragment:bM,tonemapping_fragment:AM,tonemapping_pars_fragment:RM,transmission_fragment:CM,transmission_pars_fragment:wM,uv_pars_fragment:PM,uv_pars_vertex:DM,uv_vertex:LM,worldpos_vertex:IM,background_vert:zM,background_frag:kM,backgroundCube_vert:UM,backgroundCube_frag:NM,cube_vert:FM,cube_frag:OM,depth_vert:HM,depth_frag:BM,distanceRGBA_vert:GM,distanceRGBA_frag:VM,equirect_vert:WM,equirect_frag:XM,linedashed_vert:qM,linedashed_frag:YM,meshbasic_vert:KM,meshbasic_frag:$M,meshlambert_vert:ZM,meshlambert_frag:jM,meshmatcap_vert:JM,meshmatcap_frag:QM,meshnormal_vert:ey,meshnormal_frag:ty,meshphong_vert:ny,meshphong_frag:iy,meshphysical_vert:sy,meshphysical_frag:ry,meshtoon_vert:oy,meshtoon_frag:ay,points_vert:cy,points_frag:ly,shadow_vert:uy,shadow_frag:dy,sprite_vert:fy,sprite_frag:hy},ve={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},_n={basic:{uniforms:an([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:an([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new je(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:an([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:an([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:an([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new je(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:an([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:an([ve.points,ve.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:an([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:an([ve.common,ve.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:an([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:an([ve.sprite,ve.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:an([ve.common,ve.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:an([ve.lights,ve.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};_n.physical={uniforms:an([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const Sa={r:0,b:0,g:0},us=new ii,py=new zt;function my(t,e,n,i,s,r,o){const a=new je(0);let c=r===!0?0:1,l,d,f=null,u=0,h=null;function m(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?n:e).get(M)),M}function v(y){let M=!1;const R=m(y);R===null?p(a,c):R&&R.isColor&&(p(R,1),M=!0);const C=t.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(y,M){const R=m(M);R&&(R.isCubeTexture||R.mapping===Ic)?(d===void 0&&(d=new Nt(new Ho(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:zr(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),us.copy(M.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),d.material.uniforms.envMap.value=R,d.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(py.makeRotationFromEuler(us)),d.material.toneMapped=ht.getTransfer(R.colorSpace)!==yt,(f!==R||u!==R.version||h!==t.toneMapping)&&(d.material.needsUpdate=!0,f=R,u=R.version,h=t.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Nt(new Bo(2,2),new dn({name:"BackgroundMaterial",uniforms:zr(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ht.getTransfer(R.colorSpace)!==yt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||u!==R.version||h!==t.toneMapping)&&(l.material.needsUpdate=!0,f=R,u=R.version,h=t.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(Sa,Sm(t)),i.buffers.color.setClear(Sa.r,Sa.g,Sa.b,M,o)}function S(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:x,dispose:S}}function gy(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(b,N,H,w,D){let O=!1;const G=f(w,H,N);r!==G&&(r=G,l(r.object)),O=h(b,w,H,D),O&&m(b,w,H,D),D!==null&&e.update(D,t.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,M(b,N,H,w),D!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return t.createVertexArray()}function l(b){return t.bindVertexArray(b)}function d(b){return t.deleteVertexArray(b)}function f(b,N,H){const w=H.wireframe===!0;let D=i[b.id];D===void 0&&(D={},i[b.id]=D);let O=D[N.id];O===void 0&&(O={},D[N.id]=O);let G=O[w];return G===void 0&&(G=u(c()),O[w]=G),G}function u(b){const N=[],H=[],w=[];for(let D=0;D<n;D++)N[D]=0,H[D]=0,w[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:w,object:b,attributes:{},index:null}}function h(b,N,H,w){const D=r.attributes,O=N.attributes;let G=0;const Z=H.getAttributes();for(const W in Z)if(Z[W].location>=0){const te=D[W];let se=O[W];if(se===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(se=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(se=b.instanceColor)),te===void 0||te.attribute!==se||se&&te.data!==se.data)return!0;G++}return r.attributesNum!==G||r.index!==w}function m(b,N,H,w){const D={},O=N.attributes;let G=0;const Z=H.getAttributes();for(const W in Z)if(Z[W].location>=0){let te=O[W];te===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(te=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(te=b.instanceColor));const se={};se.attribute=te,te&&te.data&&(se.data=te.data),D[W]=se,G++}r.attributes=D,r.attributesNum=G,r.index=w}function v(){const b=r.newAttributes;for(let N=0,H=b.length;N<H;N++)b[N]=0}function x(b){p(b,0)}function p(b,N){const H=r.newAttributes,w=r.enabledAttributes,D=r.attributeDivisors;H[b]=1,w[b]===0&&(t.enableVertexAttribArray(b),w[b]=1),D[b]!==N&&(t.vertexAttribDivisor(b,N),D[b]=N)}function S(){const b=r.newAttributes,N=r.enabledAttributes;for(let H=0,w=N.length;H<w;H++)N[H]!==b[H]&&(t.disableVertexAttribArray(H),N[H]=0)}function y(b,N,H,w,D,O,G){G===!0?t.vertexAttribIPointer(b,N,H,D,O):t.vertexAttribPointer(b,N,H,w,D,O)}function M(b,N,H,w){v();const D=w.attributes,O=H.getAttributes(),G=N.defaultAttributeValues;for(const Z in O){const W=O[Z];if(W.location>=0){let ie=D[Z];if(ie===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(ie=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(ie=b.instanceColor)),ie!==void 0){const te=ie.normalized,se=ie.itemSize,ye=e.get(ie);if(ye===void 0)continue;const qe=ye.buffer,ge=ye.type,oe=ye.bytesPerElement,K=ge===t.INT||ge===t.UNSIGNED_INT||ie.gpuType===_d;if(ie.isInterleavedBufferAttribute){const ee=ie.data,pe=ee.stride,be=ie.offset;if(ee.isInstancedInterleavedBuffer){for(let he=0;he<W.locationSize;he++)p(W.location+he,ee.meshPerAttribute);b.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let he=0;he<W.locationSize;he++)x(W.location+he);t.bindBuffer(t.ARRAY_BUFFER,qe);for(let he=0;he<W.locationSize;he++)y(W.location+he,se/W.locationSize,ge,te,pe*oe,(be+se/W.locationSize*he)*oe,K)}else{if(ie.isInstancedBufferAttribute){for(let ee=0;ee<W.locationSize;ee++)p(W.location+ee,ie.meshPerAttribute);b.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ee=0;ee<W.locationSize;ee++)x(W.location+ee);t.bindBuffer(t.ARRAY_BUFFER,qe);for(let ee=0;ee<W.locationSize;ee++)y(W.location+ee,se/W.locationSize,ge,te,se*oe,se/W.locationSize*ee*oe,K)}}else if(G!==void 0){const te=G[Z];if(te!==void 0)switch(te.length){case 2:t.vertexAttrib2fv(W.location,te);break;case 3:t.vertexAttrib3fv(W.location,te);break;case 4:t.vertexAttrib4fv(W.location,te);break;default:t.vertexAttrib1fv(W.location,te)}}}}S()}function R(){I();for(const b in i){const N=i[b];for(const H in N){const w=N[H];for(const D in w)d(w[D].object),delete w[D];delete N[H]}delete i[b]}}function C(b){if(i[b.id]===void 0)return;const N=i[b.id];for(const H in N){const w=N[H];for(const D in w)d(w[D].object),delete w[D];delete N[H]}delete i[b.id]}function P(b){for(const N in i){const H=i[N];if(H[b.id]===void 0)continue;const w=H[b.id];for(const D in w)d(w[D].object),delete w[D];delete H[b.id]}}function I(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:x,disableUnusedAttributes:S}}function xy(t,e,n){let i;function s(l){i=l}function r(l,d){t.drawArrays(i,l,d),n.update(d,i,1)}function o(l,d,f){f!==0&&(t.drawArraysInstanced(i,l,d,f),n.update(d,i,f))}function a(l,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,f);let h=0;for(let m=0;m<f;m++)h+=d[m];n.update(h,i,1)}function c(l,d,f,u){if(f===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<l.length;m++)o(l[m],d[m],u[m]);else{h.multiDrawArraysInstancedWEBGL(i,l,0,d,0,u,0,f);let m=0;for(let v=0;v<f;v++)m+=d[v]*u[v];n.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function vy(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Jn&&i.convert(P)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const I=P===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==ni&&i.convert(P)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Pi&&!I)}function c(P){if(P==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const f=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),x=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),S=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,C=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:R,maxSamples:C}}function _y(t){const e=this;let n=null,i=0,s=!1,r=!1;const o=new Yi,a=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const h=f.length!==0||u||i!==0||s;return s=u,i=f.length,h},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){n=d(f,u,0)},this.setState=function(f,u,h){const m=f.clippingPlanes,v=f.clipIntersection,x=f.clipShadows,p=t.get(f);if(!s||m===null||m.length===0||r&&!x)r?d(null):l();else{const S=r?0:i,y=S*4;let M=p.clippingState||null;c.value=M,M=d(m,u,y,h);for(let R=0;R!==y;++R)M[R]=n[R];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,u,h,m){const v=f!==null?f.length:0;let x=null;if(v!==0){if(x=c.value,m!==!0||x===null){const p=h+v*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<p)&&(x=new Float32Array(p));for(let y=0,M=h;y!==v;++y,M+=4)o.copy(f[y]).applyMatrix4(S,a),o.normal.toArray(x,M),x[M+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function My(t){let e=new WeakMap;function n(o,a){return a===ou?o.mapping=Dr:a===au&&(o.mapping=Lr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ou||a===au)if(e.has(o)){const c=e.get(o).texture;return n(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new hv(c.height);return l.fromEquirectangularTexture(t,o),e.set(o,l),o.addEventListener("dispose",s),n(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const hr=4,Qf=[.125,.215,.35,.446,.526,.582],gs=20,yl=new Lm,eh=new je;let Sl=null,El=0,Tl=0,bl=!1;const ps=(1+Math.sqrt(5))/2,rr=1/ps,th=[new B(-ps,rr,0),new B(ps,rr,0),new B(-rr,0,ps),new B(rr,0,ps),new B(0,ps,-rr),new B(0,ps,rr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],yy=new B;class nh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,s=100,r={}){const{size:o=256,position:a=yy}=r;Sl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sl,El,Tl),this._renderer.xr.enabled=bl,e.scissorTest=!1,Ea(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Dr||e.mapping===Lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:pi,minFilter:pi,generateMipmaps:!1,type:Li,format:Jn,colorSpace:Ir,depthBuffer:!1},s=ih(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ih(e,n,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sy(r)),this._blurMaterial=Ey(r,e,n)}return s}_compileMaterial(e){const n=new Nt(this._lodPlanes[0],e);this._renderer.compile(n,yl)}_sceneToCubeUV(e,n,i,s,r){const c=new Bn(90,1,n,i),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,h=f.toneMapping;f.getClearColor(eh),f.toneMapping=Ji,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const v=new Wn({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),x=new Nt(new Ho,v);let p=!1;const S=e.background;S?S.isColor&&(v.color.copy(S),e.background=null,p=!0):(v.color.copy(eh),p=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[y],r.y,r.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[y]));const R=this._cubeSize;Ea(s,M*R,y>2?R:0,R,R),f.setRenderTarget(s),p&&f.render(x,c),f.render(e,c)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=h,f.autoClear=u,e.background=S}_textureToCubeUV(e,n){const i=this._renderer,s=e.mapping===Dr||e.mapping===Lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Ea(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(o,yl)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=th[(s-r-1)%th.length];this._blur(e,r-1,r,o,a)}n.autoClear=i}_blur(e,n,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new Nt(this._lodPlanes[s],l),u=l.uniforms,h=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*gs-1),v=r/m,x=isFinite(r)?1+Math.floor(d*v):gs;x>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${gs}`);const p=[];let S=0;for(let P=0;P<gs;++P){const I=P/v,T=Math.exp(-I*I/2);p.push(T),P===0?S+=T:P<x&&(S+=2*T)}for(let P=0;P<p.length;P++)p[P]=p[P]/S;u.envMap.value=e.texture,u.samples.value=x,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-i;const M=this._sizeLods[s],R=3*M*(s>y-hr?s-y+hr:0),C=4*(this._cubeSize-M);Ea(n,R,C,3*M,2*M),c.setRenderTarget(n),c.render(f,yl)}}function Sy(t){const e=[],n=[],i=[];let s=t;const r=t-hr+1+Qf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);n.push(a);let c=1/a;o>t-hr?c=Qf[o-t+hr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),d=-l,f=1+l,u=[d,d,f,d,f,f,d,d,f,f,d,f],h=6,m=6,v=3,x=2,p=1,S=new Float32Array(v*m*h),y=new Float32Array(x*m*h),M=new Float32Array(p*m*h);for(let C=0;C<h;C++){const P=C%3*2/3-1,I=C>2?0:-1,T=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];S.set(T,v*m*C),y.set(u,x*m*C);const b=[C,C,C,C,C,C];M.set(b,p*m*C)}const R=new pt;R.setAttribute("position",new zn(S,v)),R.setAttribute("uv",new zn(y,x)),R.setAttribute("faceIndex",new zn(M,p)),e.push(R),s>hr&&s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function ih(t,e,n){const i=new In(t,e,n);return i.texture.mapping=Ic,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ea(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function Ey(t,e,n){const i=new Float32Array(gs),s=new B(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zd(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function sh(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zd(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function rh(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function zd(){return`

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
	`}function Ty(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===ou||c===au,d=c===Dr||c===Lr;if(l||d){let f=e.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return n===null&&(n=new nh(t)),f=l?n.fromEquirectangular(a,f):n.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const h=a.image;return l&&h&&h.height>0||d&&h&&s(h)?(n===null&&(n=new nh(t)),f=l?n.fromEquirectangular(a):n.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function by(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&Io("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ay(t,e,n,i){const s={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];const h=r.get(u);h&&(e.remove(h),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,n.memory.geometries++),u}function c(f){const u=f.attributes;for(const h in u)e.update(u[h],t.ARRAY_BUFFER)}function l(f){const u=[],h=f.index,m=f.attributes.position;let v=0;if(h!==null){const S=h.array;v=h.version;for(let y=0,M=S.length;y<M;y+=3){const R=S[y+0],C=S[y+1],P=S[y+2];u.push(R,C,C,P,P,R)}}else if(m!==void 0){const S=m.array;v=m.version;for(let y=0,M=S.length/3-1;y<M;y+=3){const R=y+0,C=y+1,P=y+2;u.push(R,C,C,P,P,R)}}else return;const x=new(xm(u)?ym:Mm)(u,1);x.version=v;const p=r.get(f);p&&e.remove(p),r.set(f,x)}function d(f){const u=r.get(f);if(u){const h=f.index;h!==null&&u.version<h.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:d}}function Ry(t,e,n){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,h){t.drawElements(i,h,r,u*o),n.update(h,i,1)}function l(u,h,m){m!==0&&(t.drawElementsInstanced(i,h,r,u*o,m),n.update(h,i,m))}function d(u,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,m);let x=0;for(let p=0;p<m;p++)x+=h[p];n.update(x,i,1)}function f(u,h,m,v){if(m===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<u.length;p++)l(u[p]/o,h[p],v[p]);else{x.multiDrawElementsInstancedWEBGL(i,h,0,r,u,0,v,0,m);let p=0;for(let S=0;S<m;S++)p+=h[S]*v[S];n.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function Cy(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function wy(t,e,n){const i=new WeakMap,s=new Rt;function r(o,a,c){const l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0;let u=i.get(a);if(u===void 0||u.count!==f){let T=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();const h=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let y=0;h===!0&&(y=1),m===!0&&(y=2),v===!0&&(y=3);let M=a.attributes.position.count*y,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const C=new Float32Array(M*R*4*f),P=new vm(C,M,R,f);P.type=Pi,P.needsUpdate=!0;const I=y*4;for(let b=0;b<f;b++){const N=x[b],H=p[b],w=S[b],D=M*R*4*b;for(let O=0;O<N.count;O++){const G=O*I;h===!0&&(s.fromBufferAttribute(N,O),C[D+G+0]=s.x,C[D+G+1]=s.y,C[D+G+2]=s.z,C[D+G+3]=0),m===!0&&(s.fromBufferAttribute(H,O),C[D+G+4]=s.x,C[D+G+5]=s.y,C[D+G+6]=s.z,C[D+G+7]=0),v===!0&&(s.fromBufferAttribute(w,O),C[D+G+8]=s.x,C[D+G+9]=s.y,C[D+G+10]=s.z,C[D+G+11]=w.itemSize===4?s.w:1)}}u={count:f,texture:P,size:new ke(M,R)},i.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let h=0;for(let v=0;v<l.length;v++)h+=l[v];const m=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(t,"morphTargetBaseInfluence",m),c.getUniforms().setValue(t,"morphTargetInfluences",l)}c.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function Py(t,e,n,i){let s=new WeakMap;function r(c){const l=i.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:r,dispose:o}}const zm=new sn,oh=new Pm(1,1),km=new vm,Um=new jx,Nm=new Tm,ah=[],ch=[],lh=new Float32Array(16),uh=new Float32Array(9),dh=new Float32Array(4);function Vr(t,e,n){const i=t[0];if(i<=0||i>0)return t;const s=e*n;let r=ah[s];if(r===void 0&&(r=new Float32Array(s),ah[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function Xt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function qt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function zc(t,e){let n=ch[e];n===void 0&&(n=new Int32Array(e),ch[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Dy(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function Ly(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Xt(n,e))return;t.uniform2fv(this.addr,e),qt(n,e)}}function Iy(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Xt(n,e))return;t.uniform3fv(this.addr,e),qt(n,e)}}function zy(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Xt(n,e))return;t.uniform4fv(this.addr,e),qt(n,e)}}function ky(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Xt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),qt(n,e)}else{if(Xt(n,i))return;dh.set(i),t.uniformMatrix2fv(this.addr,!1,dh),qt(n,i)}}function Uy(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Xt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),qt(n,e)}else{if(Xt(n,i))return;uh.set(i),t.uniformMatrix3fv(this.addr,!1,uh),qt(n,i)}}function Ny(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Xt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),qt(n,e)}else{if(Xt(n,i))return;lh.set(i),t.uniformMatrix4fv(this.addr,!1,lh),qt(n,i)}}function Fy(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Oy(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Xt(n,e))return;t.uniform2iv(this.addr,e),qt(n,e)}}function Hy(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Xt(n,e))return;t.uniform3iv(this.addr,e),qt(n,e)}}function By(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Xt(n,e))return;t.uniform4iv(this.addr,e),qt(n,e)}}function Gy(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function Vy(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Xt(n,e))return;t.uniform2uiv(this.addr,e),qt(n,e)}}function Wy(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Xt(n,e))return;t.uniform3uiv(this.addr,e),qt(n,e)}}function Xy(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Xt(n,e))return;t.uniform4uiv(this.addr,e),qt(n,e)}}function qy(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?(oh.compareFunction=gm,r=oh):r=zm,n.setTexture2D(e||r,s)}function Yy(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||Um,s)}function Ky(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||Nm,s)}function $y(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||km,s)}function Zy(t){switch(t){case 5126:return Dy;case 35664:return Ly;case 35665:return Iy;case 35666:return zy;case 35674:return ky;case 35675:return Uy;case 35676:return Ny;case 5124:case 35670:return Fy;case 35667:case 35671:return Oy;case 35668:case 35672:return Hy;case 35669:case 35673:return By;case 5125:return Gy;case 36294:return Vy;case 36295:return Wy;case 36296:return Xy;case 35678:case 36198:case 36298:case 36306:case 35682:return qy;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return Ky;case 36289:case 36303:case 36311:case 36292:return $y}}function jy(t,e){t.uniform1fv(this.addr,e)}function Jy(t,e){const n=Vr(e,this.size,2);t.uniform2fv(this.addr,n)}function Qy(t,e){const n=Vr(e,this.size,3);t.uniform3fv(this.addr,n)}function eS(t,e){const n=Vr(e,this.size,4);t.uniform4fv(this.addr,n)}function tS(t,e){const n=Vr(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function nS(t,e){const n=Vr(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function iS(t,e){const n=Vr(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function sS(t,e){t.uniform1iv(this.addr,e)}function rS(t,e){t.uniform2iv(this.addr,e)}function oS(t,e){t.uniform3iv(this.addr,e)}function aS(t,e){t.uniform4iv(this.addr,e)}function cS(t,e){t.uniform1uiv(this.addr,e)}function lS(t,e){t.uniform2uiv(this.addr,e)}function uS(t,e){t.uniform3uiv(this.addr,e)}function dS(t,e){t.uniform4uiv(this.addr,e)}function fS(t,e,n){const i=this.cache,s=e.length,r=zc(n,s);Xt(i,r)||(t.uniform1iv(this.addr,r),qt(i,r));for(let o=0;o!==s;++o)n.setTexture2D(e[o]||zm,r[o])}function hS(t,e,n){const i=this.cache,s=e.length,r=zc(n,s);Xt(i,r)||(t.uniform1iv(this.addr,r),qt(i,r));for(let o=0;o!==s;++o)n.setTexture3D(e[o]||Um,r[o])}function pS(t,e,n){const i=this.cache,s=e.length,r=zc(n,s);Xt(i,r)||(t.uniform1iv(this.addr,r),qt(i,r));for(let o=0;o!==s;++o)n.setTextureCube(e[o]||Nm,r[o])}function mS(t,e,n){const i=this.cache,s=e.length,r=zc(n,s);Xt(i,r)||(t.uniform1iv(this.addr,r),qt(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||km,r[o])}function gS(t){switch(t){case 5126:return jy;case 35664:return Jy;case 35665:return Qy;case 35666:return eS;case 35674:return tS;case 35675:return nS;case 35676:return iS;case 5124:case 35670:return sS;case 35667:case 35671:return rS;case 35668:case 35672:return oS;case 35669:case 35673:return aS;case 5125:return cS;case 36294:return lS;case 36295:return uS;case 36296:return dS;case 35678:case 36198:case 36298:case 36306:case 35682:return fS;case 35679:case 36299:case 36307:return hS;case 35680:case 36300:case 36308:case 36293:return pS;case 36289:case 36303:case 36311:case 36292:return mS}}class xS{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Zy(n.type)}}class vS{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=gS(n.type)}}class _S{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,n[a.id],i)}}}const Al=/(\w+)(\])?(\[|\.)?/g;function fh(t,e){t.seq.push(e),t.map[e.id]=e}function MS(t,e,n){const i=t.name,s=i.length;for(Al.lastIndex=0;;){const r=Al.exec(i),o=Al.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){fh(n,l===void 0?new xS(a,t,e):new vS(a,t,e));break}else{let f=n.map[a];f===void 0&&(f=new _S(a),fh(n,f)),n=f}}}class ja{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(n,s),o=e.getUniformLocation(n,r.name);MS(r,o,this)}}setValue(e,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){const s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,o=n.length;r!==o;++r){const a=n[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,n){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in n&&i.push(o)}return i}}function hh(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const yS=37297;let SS=0;function ES(t,e){const n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const ph=new tt;function TS(t){ht._getMatrix(ph,ht.workingColorSpace,t);const e=`mat3( ${ph.elements.map(n=>n.toFixed(4))} )`;switch(ht.getTransfer(t)){case pc:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function mh(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+ES(t.getShaderSource(e),a)}else return r}function bS(t,e){const n=TS(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function AS(t,e){let n;switch(e){case cx:n="Linear";break;case lx:n="Reinhard";break;case ux:n="Cineon";break;case dx:n="ACESFilmic";break;case hx:n="AgX";break;case px:n="Neutral";break;case fx:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Ta=new B;function RS(){ht.getLuminanceCoefficients(Ta);const t=Ta.x.toFixed(4),e=Ta.y.toFixed(4),n=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function CS(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function wS(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function PS(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=t.getActiveAttrib(e,s),o=r.name;let a=1;r.type===t.FLOAT_MAT2&&(a=2),r.type===t.FLOAT_MAT3&&(a=3),r.type===t.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function ho(t){return t!==""}function gh(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xh(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const DS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bu(t){return t.replace(DS,IS)}const LS=new Map;function IS(t,e){let n=it[e];if(n===void 0){const i=LS.get(e);if(i!==void 0)n=it[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Bu(n)}const zS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vh(t){return t.replace(zS,kS)}function kS(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _h(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function US(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===rm?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===Bg?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function NS(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Dr:case Lr:e="ENVMAP_TYPE_CUBE";break;case Ic:e="ENVMAP_TYPE_CUBE_UV";break}return e}function FS(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===Lr&&(e="ENVMAP_MODE_REFRACTION"),e}function OS(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case om:e="ENVMAP_BLENDING_MULTIPLY";break;case ox:e="ENVMAP_BLENDING_MIX";break;case ax:e="ENVMAP_BLENDING_ADD";break}return e}function HS(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function BS(t,e,n,i){const s=t.getContext(),r=n.defines;let o=n.vertexShader,a=n.fragmentShader;const c=US(n),l=NS(n),d=FS(n),f=OS(n),u=HS(n),h=CS(n),m=wS(r),v=s.createProgram();let x,p,S=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(ho).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(ho).join(`
`),p.length>0&&(p+=`
`)):(x=[_h(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),p=[_h(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+d:"",n.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ji?"#define TONE_MAPPING":"",n.toneMapping!==Ji?it.tonemapping_pars_fragment:"",n.toneMapping!==Ji?AS("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,bS("linearToOutputTexel",n.outputColorSpace),RS(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ho).join(`
`)),o=Bu(o),o=gh(o,n),o=xh(o,n),a=Bu(a),a=gh(a,n),a=xh(a,n),o=vh(o),a=vh(a),n.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",n.glslVersion===Sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=S+x+o,M=S+p+a,R=hh(s,s.VERTEX_SHADER,y),C=hh(s,s.FRAGMENT_SHADER,M);s.attachShader(v,R),s.attachShader(v,C),n.index0AttributeName!==void 0?s.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(N){if(t.debug.checkShaderErrors){const H=s.getProgramInfoLog(v)||"",w=s.getShaderInfoLog(R)||"",D=s.getShaderInfoLog(C)||"",O=H.trim(),G=w.trim(),Z=D.trim();let W=!0,ie=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,v,R,C);else{const te=mh(s,R,"vertex"),se=mh(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+O+`
`+te+`
`+se)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(G===""||Z==="")&&(ie=!1);ie&&(N.diagnostics={runnable:W,programLog:O,vertexShader:{log:G,prefix:x},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(R),s.deleteShader(C),I=new ja(s,v),T=PS(s,v)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let T;this.getAttributes=function(){return T===void 0&&P(this),T};let b=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,yS)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=SS++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=C,this}let GS=0;class VS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new WS(e),n.set(e,i)),i}}class WS{constructor(e){this.id=GS++,this.code=e,this.usedTimes=0}}function XS(t,e,n,i,s,r,o){const a=new Cd,c=new VS,l=new Set,d=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let h=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return l.add(T),T===0?"uv":`uv${T}`}function x(T,b,N,H,w){const D=H.fog,O=w.geometry,G=T.isMeshStandardMaterial?H.environment:null,Z=(T.isMeshStandardMaterial?n:e).get(T.envMap||G),W=Z&&Z.mapping===Ic?Z.image.height:null,ie=m[T.type];T.precision!==null&&(h=s.getMaxPrecision(T.precision),h!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",h,"instead."));const te=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,se=te!==void 0?te.length:0;let ye=0;O.morphAttributes.position!==void 0&&(ye=1),O.morphAttributes.normal!==void 0&&(ye=2),O.morphAttributes.color!==void 0&&(ye=3);let qe,ge,oe,K;if(ie){const xt=_n[ie];qe=xt.vertexShader,ge=xt.fragmentShader}else qe=T.vertexShader,ge=T.fragmentShader,c.update(T),oe=c.getVertexShaderID(T),K=c.getFragmentShaderID(T);const ee=t.getRenderTarget(),pe=t.state.buffers.depth.getReversed(),be=w.isInstancedMesh===!0,he=w.isBatchedMesh===!0,Ue=!!T.map,mt=!!T.matcap,k=!!Z,ct=!!T.aoMap,Be=!!T.lightMap,Ne=!!T.bumpMap,Te=!!T.normalMap,gt=!!T.displacementMap,re=!!T.emissiveMap,g=!!T.metalnessMap,L=!!T.roughnessMap,F=T.anisotropy>0,E=T.clearcoat>0,_=T.dispersion>0,z=T.iridescence>0,Y=T.sheen>0,Q=T.transmission>0,$=F&&!!T.anisotropyMap,we=E&&!!T.clearcoatMap,me=E&&!!T.clearcoatNormalMap,Pe=E&&!!T.clearcoatRoughnessMap,Le=z&&!!T.iridescenceMap,ae=z&&!!T.iridescenceThicknessMap,Se=Y&&!!T.sheenColorMap,Ve=Y&&!!T.sheenRoughnessMap,ze=!!T.specularMap,_e=!!T.specularColorMap,Qe=!!T.specularIntensityMap,V=Q&&!!T.transmissionMap,de=Q&&!!T.thicknessMap,xe=!!T.gradientMap,Re=!!T.alphaMap,ce=T.alphaTest>0,ne=!!T.alphaHash,Ie=!!T.extensions;let Ze=Ji;T.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ze=t.toneMapping);const bt={shaderID:ie,shaderType:T.type,shaderName:T.name,vertexShader:qe,fragmentShader:ge,defines:T.defines,customVertexShaderID:oe,customFragmentShaderID:K,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:h,batching:he,batchingColor:he&&w._colorsTexture!==null,instancing:be,instancingColor:be&&w.instanceColor!==null,instancingMorph:be&&w.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ee===null?t.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Ir,alphaToCoverage:!!T.alphaToCoverage,map:Ue,matcap:mt,envMap:k,envMapMode:k&&Z.mapping,envMapCubeUVHeight:W,aoMap:ct,lightMap:Be,bumpMap:Ne,normalMap:Te,displacementMap:u&&gt,emissiveMap:re,normalMapObjectSpace:Te&&T.normalMapType===_x,normalMapTangentSpace:Te&&T.normalMapType===vx,metalnessMap:g,roughnessMap:L,anisotropy:F,anisotropyMap:$,clearcoat:E,clearcoatMap:we,clearcoatNormalMap:me,clearcoatRoughnessMap:Pe,dispersion:_,iridescence:z,iridescenceMap:Le,iridescenceThicknessMap:ae,sheen:Y,sheenColorMap:Se,sheenRoughnessMap:Ve,specularMap:ze,specularColorMap:_e,specularIntensityMap:Qe,transmission:Q,transmissionMap:V,thicknessMap:de,gradientMap:xe,opaque:T.transparent===!1&&T.blending===yr&&T.alphaToCoverage===!1,alphaMap:Re,alphaTest:ce,alphaHash:ne,combine:T.combine,mapUv:Ue&&v(T.map.channel),aoMapUv:ct&&v(T.aoMap.channel),lightMapUv:Be&&v(T.lightMap.channel),bumpMapUv:Ne&&v(T.bumpMap.channel),normalMapUv:Te&&v(T.normalMap.channel),displacementMapUv:gt&&v(T.displacementMap.channel),emissiveMapUv:re&&v(T.emissiveMap.channel),metalnessMapUv:g&&v(T.metalnessMap.channel),roughnessMapUv:L&&v(T.roughnessMap.channel),anisotropyMapUv:$&&v(T.anisotropyMap.channel),clearcoatMapUv:we&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:me&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&v(T.sheenRoughnessMap.channel),specularMapUv:ze&&v(T.specularMap.channel),specularColorMapUv:_e&&v(T.specularColorMap.channel),specularIntensityMapUv:Qe&&v(T.specularIntensityMap.channel),transmissionMapUv:V&&v(T.transmissionMap.channel),thicknessMapUv:de&&v(T.thicknessMap.channel),alphaMapUv:Re&&v(T.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Te||F),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!O.attributes.uv&&(Ue||Re),fog:!!D,useFog:T.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pe,skinning:w.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:ye,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:t.shadowMap.enabled&&N.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Ue&&T.map.isVideoTexture===!0&&ht.getTransfer(T.map.colorSpace)===yt,decodeVideoTextureEmissive:re&&T.emissiveMap.isVideoTexture===!0&&ht.getTransfer(T.emissiveMap.colorSpace)===yt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===un,flipSided:T.side===fn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ie&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&T.extensions.multiDraw===!0||he)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function p(T){const b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(const N in T.defines)b.push(N),b.push(T.defines[N]);return T.isRawShaderMaterial===!1&&(S(b,T),y(b,T),b.push(t.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function S(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function y(T,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),T.push(a.mask)}function M(T){const b=m[T.type];let N;if(b){const H=_n[b];N=kr.clone(H.uniforms)}else N=T.uniforms;return N}function R(T,b){let N;for(let H=0,w=d.length;H<w;H++){const D=d[H];if(D.cacheKey===b){N=D,++N.usedTimes;break}}return N===void 0&&(N=new BS(t,b,T,r),d.push(N)),N}function C(T){if(--T.usedTimes===0){const b=d.indexOf(T);d[b]=d[d.length-1],d.pop(),T.destroy()}}function P(T){c.remove(T)}function I(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:M,acquireProgram:R,releaseProgram:C,releaseShaderCache:P,programs:d,dispose:I}}function qS(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function s(o,a,c){t.get(o)[a]=c}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function YS(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Mh(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function yh(){const t=[];let e=0;const n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(f,u,h,m,v,x){let p=t[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:h,groupOrder:m,renderOrder:f.renderOrder,z:v,group:x},t[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=h,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=v,p.group=x),e++,p}function a(f,u,h,m,v,x){const p=o(f,u,h,m,v,x);h.transmission>0?i.push(p):h.transparent===!0?s.push(p):n.push(p)}function c(f,u,h,m,v,x){const p=o(f,u,h,m,v,x);h.transmission>0?i.unshift(p):h.transparent===!0?s.unshift(p):n.unshift(p)}function l(f,u){n.length>1&&n.sort(f||YS),i.length>1&&i.sort(u||Mh),s.length>1&&s.sort(u||Mh)}function d(){for(let f=e,u=t.length;f<u;f++){const h=t[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:d,sort:l}}function KS(){let t=new WeakMap;function e(i,s){const r=t.get(i);let o;return r===void 0?(o=new yh,t.set(i,[o])):s>=r.length?(o=new yh,r.push(o)):o=r[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function $S(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new B,color:new je};break;case"SpotLight":n={position:new B,direction:new B,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new B,color:new je,distance:0,decay:0};break;case"HemisphereLight":n={direction:new B,skyColor:new je,groundColor:new je};break;case"RectAreaLight":n={color:new je,position:new B,halfWidth:new B,halfHeight:new B};break}return t[e.id]=n,n}}}function ZS(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let jS=0;function JS(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function QS(t){const e=new $S,n=ZS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new B);const s=new B,r=new zt,o=new zt;function a(l){let d=0,f=0,u=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let h=0,m=0,v=0,x=0,p=0,S=0,y=0,M=0,R=0,C=0,P=0;l.sort(JS);for(let T=0,b=l.length;T<b;T++){const N=l[T],H=N.color,w=N.intensity,D=N.distance,O=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)d+=H.r*w,f+=H.g*w,u+=H.b*w;else if(N.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(N.sh.coefficients[G],w);P++}else if(N.isDirectionalLight){const G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Z=N.shadow,W=n.get(N);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,i.directionalShadow[h]=W,i.directionalShadowMap[h]=O,i.directionalShadowMatrix[h]=N.shadow.matrix,S++}i.directional[h]=G,h++}else if(N.isSpotLight){const G=e.get(N);G.position.setFromMatrixPosition(N.matrixWorld),G.color.copy(H).multiplyScalar(w),G.distance=D,G.coneCos=Math.cos(N.angle),G.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),G.decay=N.decay,i.spot[v]=G;const Z=N.shadow;if(N.map&&(i.spotLightMap[R]=N.map,R++,Z.updateMatrices(N),N.castShadow&&C++),i.spotLightMatrix[v]=Z.matrix,N.castShadow){const W=n.get(N);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=O,M++}v++}else if(N.isRectAreaLight){const G=e.get(N);G.color.copy(H).multiplyScalar(w),G.halfWidth.set(N.width*.5,0,0),G.halfHeight.set(0,N.height*.5,0),i.rectArea[x]=G,x++}else if(N.isPointLight){const G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),G.distance=N.distance,G.decay=N.decay,N.castShadow){const Z=N.shadow,W=n.get(N);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,W.shadowCameraNear=Z.camera.near,W.shadowCameraFar=Z.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=N.shadow.matrix,y++}i.point[m]=G,m++}else if(N.isHemisphereLight){const G=e.get(N);G.skyColor.copy(N.color).multiplyScalar(w),G.groundColor.copy(N.groundColor).multiplyScalar(w),i.hemi[p]=G,p++}}x>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=u;const I=i.hash;(I.directionalLength!==h||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==x||I.hemiLength!==p||I.numDirectionalShadows!==S||I.numPointShadows!==y||I.numSpotShadows!==M||I.numSpotMaps!==R||I.numLightProbes!==P)&&(i.directional.length=h,i.spot.length=v,i.rectArea.length=x,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=M+R-C,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=P,I.directionalLength=h,I.pointLength=m,I.spotLength=v,I.rectAreaLength=x,I.hemiLength=p,I.numDirectionalShadows=S,I.numPointShadows=y,I.numSpotShadows=M,I.numSpotMaps=R,I.numLightProbes=P,i.version=jS++)}function c(l,d){let f=0,u=0,h=0,m=0,v=0;const x=d.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const y=l[p];if(y.isDirectionalLight){const M=i.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),f++}else if(y.isSpotLight){const M=i.spot[h];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),h++}else if(y.isRectAreaLight){const M=i.rectArea[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const M=i.point[u];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),u++}else if(y.isHemisphereLight){const M=i.hemi[v];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(x),v++}}}return{setup:a,setupView:c,state:i}}function Sh(t){const e=new QS(t),n=[],i=[];function s(d){l.camera=d,n.length=0,i.length=0}function r(d){n.push(d)}function o(d){i.push(d)}function a(){e.setup(n)}function c(d){e.setupView(n,d)}const l={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function eE(t){let e=new WeakMap;function n(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Sh(t),e.set(s,[a])):r>=o.length?(a=new Sh(t),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const tE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nE=`uniform sampler2D shadow_pass;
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
}`;function iE(t,e,n){let i=new Cm;const s=new ke,r=new ke,o=new Rt,a=new Ev({depthPacking:xx}),c=new Tv,l={},d=n.maxTextureSize,f={[es]:fn,[fn]:es,[un]:un},u=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:tE,fragmentShader:nE}),h=u.clone();h.defines.HORIZONTAL_PASS=1;const m=new pt;m.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Nt(m,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rm;let p=this.type;this.render=function(C,P,I){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;const T=t.getRenderTarget(),b=t.getActiveCubeFace(),N=t.getActiveMipmapLevel(),H=t.state;H.setBlending(Di),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const w=p!==Ai&&this.type===Ai,D=p===Ai&&this.type!==Ai;for(let O=0,G=C.length;O<G;O++){const Z=C[O],W=Z.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const ie=W.getFrameExtents();if(s.multiply(ie),r.copy(W.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ie.x),s.x=r.x*ie.x,W.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ie.y),s.y=r.y*ie.y,W.mapSize.y=r.y)),W.map===null||w===!0||D===!0){const se=this.type!==Ai?{minFilter:Ln,magFilter:Ln}:{};W.map!==null&&W.map.dispose(),W.map=new In(s.x,s.y,se),W.map.texture.name=Z.name+".shadowMap",W.camera.updateProjectionMatrix()}t.setRenderTarget(W.map),t.clear();const te=W.getViewportCount();for(let se=0;se<te;se++){const ye=W.getViewport(se);o.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),H.viewport(o),W.updateMatrices(Z,se),i=W.getFrustum(),M(P,I,W.camera,Z,this.type)}W.isPointLightShadow!==!0&&this.type===Ai&&S(W,I),W.needsUpdate=!1}p=this.type,x.needsUpdate=!1,t.setRenderTarget(T,b,N)};function S(C,P){const I=e.update(v);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,h.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new In(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,t.setRenderTarget(C.mapPass),t.clear(),t.renderBufferDirect(P,null,I,u,v,null),h.uniforms.shadow_pass.value=C.mapPass.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,t.setRenderTarget(C.map),t.clear(),t.renderBufferDirect(P,null,I,h,v,null)}function y(C,P,I,T){let b=null;const N=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(N!==void 0)b=N;else if(b=I.isPointLight===!0?c:a,t.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const H=b.uuid,w=P.uuid;let D=l[H];D===void 0&&(D={},l[H]=D);let O=D[w];O===void 0&&(O=b.clone(),D[w]=O,P.addEventListener("dispose",R)),b=O}if(b.visible=P.visible,b.wireframe=P.wireframe,T===Ai?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:f[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const H=t.properties.get(b);H.light=I}return b}function M(C,P,I,T,b){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===Ai)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);const w=e.update(C),D=C.material;if(Array.isArray(D)){const O=w.groups;for(let G=0,Z=O.length;G<Z;G++){const W=O[G],ie=D[W.materialIndex];if(ie&&ie.visible){const te=y(C,ie,T,b);C.onBeforeShadow(t,C,P,I,w,te,W),t.renderBufferDirect(I,null,w,te,C,W),C.onAfterShadow(t,C,P,I,w,te,W)}}}else if(D.visible){const O=y(C,D,T,b);C.onBeforeShadow(t,C,P,I,w,O,null),t.renderBufferDirect(I,null,w,O,C,null),C.onAfterShadow(t,C,P,I,w,O,null)}}const H=C.children;for(let w=0,D=H.length;w<D;w++)M(H[w],P,I,T,b)}function R(C){C.target.removeEventListener("dispose",R);for(const I in l){const T=l[I],b=C.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}const sE={[Ql]:eu,[tu]:su,[nu]:ru,[Pr]:iu,[eu]:Ql,[su]:tu,[ru]:nu,[iu]:Pr};function rE(t,e){function n(){let V=!1;const de=new Rt;let xe=null;const Re=new Rt(0,0,0,0);return{setMask:function(ce){xe!==ce&&!V&&(t.colorMask(ce,ce,ce,ce),xe=ce)},setLocked:function(ce){V=ce},setClear:function(ce,ne,Ie,Ze,bt){bt===!0&&(ce*=Ze,ne*=Ze,Ie*=Ze),de.set(ce,ne,Ie,Ze),Re.equals(de)===!1&&(t.clearColor(ce,ne,Ie,Ze),Re.copy(de))},reset:function(){V=!1,xe=null,Re.set(-1,0,0,0)}}}function i(){let V=!1,de=!1,xe=null,Re=null,ce=null;return{setReversed:function(ne){if(de!==ne){const Ie=e.get("EXT_clip_control");ne?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),de=ne;const Ze=ce;ce=null,this.setClear(Ze)}},getReversed:function(){return de},setTest:function(ne){ne?ee(t.DEPTH_TEST):pe(t.DEPTH_TEST)},setMask:function(ne){xe!==ne&&!V&&(t.depthMask(ne),xe=ne)},setFunc:function(ne){if(de&&(ne=sE[ne]),Re!==ne){switch(ne){case Ql:t.depthFunc(t.NEVER);break;case eu:t.depthFunc(t.ALWAYS);break;case tu:t.depthFunc(t.LESS);break;case Pr:t.depthFunc(t.LEQUAL);break;case nu:t.depthFunc(t.EQUAL);break;case iu:t.depthFunc(t.GEQUAL);break;case su:t.depthFunc(t.GREATER);break;case ru:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Re=ne}},setLocked:function(ne){V=ne},setClear:function(ne){ce!==ne&&(de&&(ne=1-ne),t.clearDepth(ne),ce=ne)},reset:function(){V=!1,xe=null,Re=null,ce=null,de=!1}}}function s(){let V=!1,de=null,xe=null,Re=null,ce=null,ne=null,Ie=null,Ze=null,bt=null;return{setTest:function(xt){V||(xt?ee(t.STENCIL_TEST):pe(t.STENCIL_TEST))},setMask:function(xt){de!==xt&&!V&&(t.stencilMask(xt),de=xt)},setFunc:function(xt,_i,si){(xe!==xt||Re!==_i||ce!==si)&&(t.stencilFunc(xt,_i,si),xe=xt,Re=_i,ce=si)},setOp:function(xt,_i,si){(ne!==xt||Ie!==_i||Ze!==si)&&(t.stencilOp(xt,_i,si),ne=xt,Ie=_i,Ze=si)},setLocked:function(xt){V=xt},setClear:function(xt){bt!==xt&&(t.clearStencil(xt),bt=xt)},reset:function(){V=!1,de=null,xe=null,Re=null,ce=null,ne=null,Ie=null,Ze=null,bt=null}}}const r=new n,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let d={},f={},u=new WeakMap,h=[],m=null,v=!1,x=null,p=null,S=null,y=null,M=null,R=null,C=null,P=new je(0,0,0),I=0,T=!1,b=null,N=null,H=null,w=null,D=null;const O=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,Z=0;const W=t.getParameter(t.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=Z>=2);let ie=null,te={};const se=t.getParameter(t.SCISSOR_BOX),ye=t.getParameter(t.VIEWPORT),qe=new Rt().fromArray(se),ge=new Rt().fromArray(ye);function oe(V,de,xe,Re){const ce=new Uint8Array(4),ne=t.createTexture();t.bindTexture(V,ne),t.texParameteri(V,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(V,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ie=0;Ie<xe;Ie++)V===t.TEXTURE_3D||V===t.TEXTURE_2D_ARRAY?t.texImage3D(de,0,t.RGBA,1,1,Re,0,t.RGBA,t.UNSIGNED_BYTE,ce):t.texImage2D(de+Ie,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ce);return ne}const K={};K[t.TEXTURE_2D]=oe(t.TEXTURE_2D,t.TEXTURE_2D,1),K[t.TEXTURE_CUBE_MAP]=oe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[t.TEXTURE_2D_ARRAY]=oe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),K[t.TEXTURE_3D]=oe(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(t.DEPTH_TEST),o.setFunc(Pr),Ne(!1),Te(xf),ee(t.CULL_FACE),ct(Di);function ee(V){d[V]!==!0&&(t.enable(V),d[V]=!0)}function pe(V){d[V]!==!1&&(t.disable(V),d[V]=!1)}function be(V,de){return f[V]!==de?(t.bindFramebuffer(V,de),f[V]=de,V===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=de),V===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=de),!0):!1}function he(V,de){let xe=h,Re=!1;if(V){xe=u.get(de),xe===void 0&&(xe=[],u.set(de,xe));const ce=V.textures;if(xe.length!==ce.length||xe[0]!==t.COLOR_ATTACHMENT0){for(let ne=0,Ie=ce.length;ne<Ie;ne++)xe[ne]=t.COLOR_ATTACHMENT0+ne;xe.length=ce.length,Re=!0}}else xe[0]!==t.BACK&&(xe[0]=t.BACK,Re=!0);Re&&t.drawBuffers(xe)}function Ue(V){return m!==V?(t.useProgram(V),m=V,!0):!1}const mt={[ms]:t.FUNC_ADD,[Vg]:t.FUNC_SUBTRACT,[Wg]:t.FUNC_REVERSE_SUBTRACT};mt[Xg]=t.MIN,mt[qg]=t.MAX;const k={[Yg]:t.ZERO,[Kg]:t.ONE,[$g]:t.SRC_COLOR,[jl]:t.SRC_ALPHA,[tx]:t.SRC_ALPHA_SATURATE,[Qg]:t.DST_COLOR,[jg]:t.DST_ALPHA,[Zg]:t.ONE_MINUS_SRC_COLOR,[Jl]:t.ONE_MINUS_SRC_ALPHA,[ex]:t.ONE_MINUS_DST_COLOR,[Jg]:t.ONE_MINUS_DST_ALPHA,[nx]:t.CONSTANT_COLOR,[ix]:t.ONE_MINUS_CONSTANT_COLOR,[sx]:t.CONSTANT_ALPHA,[rx]:t.ONE_MINUS_CONSTANT_ALPHA};function ct(V,de,xe,Re,ce,ne,Ie,Ze,bt,xt){if(V===Di){v===!0&&(pe(t.BLEND),v=!1);return}if(v===!1&&(ee(t.BLEND),v=!0),V!==Gg){if(V!==x||xt!==T){if((p!==ms||M!==ms)&&(t.blendEquation(t.FUNC_ADD),p=ms,M=ms),xt)switch(V){case yr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ro:t.blendFunc(t.ONE,t.ONE);break;case vf:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case _f:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case yr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ro:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case vf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _f:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}S=null,y=null,R=null,C=null,P.set(0,0,0),I=0,x=V,T=xt}return}ce=ce||de,ne=ne||xe,Ie=Ie||Re,(de!==p||ce!==M)&&(t.blendEquationSeparate(mt[de],mt[ce]),p=de,M=ce),(xe!==S||Re!==y||ne!==R||Ie!==C)&&(t.blendFuncSeparate(k[xe],k[Re],k[ne],k[Ie]),S=xe,y=Re,R=ne,C=Ie),(Ze.equals(P)===!1||bt!==I)&&(t.blendColor(Ze.r,Ze.g,Ze.b,bt),P.copy(Ze),I=bt),x=V,T=!1}function Be(V,de){V.side===un?pe(t.CULL_FACE):ee(t.CULL_FACE);let xe=V.side===fn;de&&(xe=!xe),Ne(xe),V.blending===yr&&V.transparent===!1?ct(Di):ct(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);const Re=V.stencilWrite;a.setTest(Re),Re&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),re(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ee(t.SAMPLE_ALPHA_TO_COVERAGE):pe(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(V){b!==V&&(V?t.frontFace(t.CW):t.frontFace(t.CCW),b=V)}function Te(V){V!==Og?(ee(t.CULL_FACE),V!==N&&(V===xf?t.cullFace(t.BACK):V===Hg?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):pe(t.CULL_FACE),N=V}function gt(V){V!==H&&(G&&t.lineWidth(V),H=V)}function re(V,de,xe){V?(ee(t.POLYGON_OFFSET_FILL),(w!==de||D!==xe)&&(t.polygonOffset(de,xe),w=de,D=xe)):pe(t.POLYGON_OFFSET_FILL)}function g(V){V?ee(t.SCISSOR_TEST):pe(t.SCISSOR_TEST)}function L(V){V===void 0&&(V=t.TEXTURE0+O-1),ie!==V&&(t.activeTexture(V),ie=V)}function F(V,de,xe){xe===void 0&&(ie===null?xe=t.TEXTURE0+O-1:xe=ie);let Re=te[xe];Re===void 0&&(Re={type:void 0,texture:void 0},te[xe]=Re),(Re.type!==V||Re.texture!==de)&&(ie!==xe&&(t.activeTexture(xe),ie=xe),t.bindTexture(V,de||K[V]),Re.type=V,Re.texture=de)}function E(){const V=te[ie];V!==void 0&&V.type!==void 0&&(t.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function _(){try{t.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function z(){try{t.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{t.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Q(){try{t.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{t.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function we(){try{t.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function me(){try{t.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pe(){try{t.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Le(){try{t.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ae(){try{t.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Se(V){qe.equals(V)===!1&&(t.scissor(V.x,V.y,V.z,V.w),qe.copy(V))}function Ve(V){ge.equals(V)===!1&&(t.viewport(V.x,V.y,V.z,V.w),ge.copy(V))}function ze(V,de){let xe=l.get(de);xe===void 0&&(xe=new WeakMap,l.set(de,xe));let Re=xe.get(V);Re===void 0&&(Re=t.getUniformBlockIndex(de,V.name),xe.set(V,Re))}function _e(V,de){const Re=l.get(de).get(V);c.get(de)!==Re&&(t.uniformBlockBinding(de,Re,V.__bindingPointIndex),c.set(de,Re))}function Qe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},ie=null,te={},f={},u=new WeakMap,h=[],m=null,v=!1,x=null,p=null,S=null,y=null,M=null,R=null,C=null,P=new je(0,0,0),I=0,T=!1,b=null,N=null,H=null,w=null,D=null,qe.set(0,0,t.canvas.width,t.canvas.height),ge.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:pe,bindFramebuffer:be,drawBuffers:he,useProgram:Ue,setBlending:ct,setMaterial:Be,setFlipSided:Ne,setCullFace:Te,setLineWidth:gt,setPolygonOffset:re,setScissorTest:g,activeTexture:L,bindTexture:F,unbindTexture:E,compressedTexImage2D:_,compressedTexImage3D:z,texImage2D:Le,texImage3D:ae,updateUBOMapping:ze,uniformBlockBinding:_e,texStorage2D:me,texStorage3D:Pe,texSubImage2D:Y,texSubImage3D:Q,compressedTexSubImage2D:$,compressedTexSubImage3D:we,scissor:Se,viewport:Ve,reset:Qe}}function oE(t,e,n,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,d=new WeakMap;let f;const u=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,_){return h?new OffscreenCanvas(E,_):gc("canvas")}function v(E,_,z){let Y=1;const Q=F(E);if((Q.width>z||Q.height>z)&&(Y=z/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const $=Math.floor(Y*Q.width),we=Math.floor(Y*Q.height);f===void 0&&(f=m($,we));const me=_?m($,we):f;return me.width=$,me.height=we,me.getContext("2d").drawImage(E,0,0,$,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+we+")."),me}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function x(E){return E.generateMipmaps}function p(E){t.generateMipmap(E)}function S(E){return E.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?t.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function y(E,_,z,Y,Q=!1){if(E!==null){if(t[E]!==void 0)return t[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let $=_;if(_===t.RED&&(z===t.FLOAT&&($=t.R32F),z===t.HALF_FLOAT&&($=t.R16F),z===t.UNSIGNED_BYTE&&($=t.R8)),_===t.RED_INTEGER&&(z===t.UNSIGNED_BYTE&&($=t.R8UI),z===t.UNSIGNED_SHORT&&($=t.R16UI),z===t.UNSIGNED_INT&&($=t.R32UI),z===t.BYTE&&($=t.R8I),z===t.SHORT&&($=t.R16I),z===t.INT&&($=t.R32I)),_===t.RG&&(z===t.FLOAT&&($=t.RG32F),z===t.HALF_FLOAT&&($=t.RG16F),z===t.UNSIGNED_BYTE&&($=t.RG8)),_===t.RG_INTEGER&&(z===t.UNSIGNED_BYTE&&($=t.RG8UI),z===t.UNSIGNED_SHORT&&($=t.RG16UI),z===t.UNSIGNED_INT&&($=t.RG32UI),z===t.BYTE&&($=t.RG8I),z===t.SHORT&&($=t.RG16I),z===t.INT&&($=t.RG32I)),_===t.RGB_INTEGER&&(z===t.UNSIGNED_BYTE&&($=t.RGB8UI),z===t.UNSIGNED_SHORT&&($=t.RGB16UI),z===t.UNSIGNED_INT&&($=t.RGB32UI),z===t.BYTE&&($=t.RGB8I),z===t.SHORT&&($=t.RGB16I),z===t.INT&&($=t.RGB32I)),_===t.RGBA_INTEGER&&(z===t.UNSIGNED_BYTE&&($=t.RGBA8UI),z===t.UNSIGNED_SHORT&&($=t.RGBA16UI),z===t.UNSIGNED_INT&&($=t.RGBA32UI),z===t.BYTE&&($=t.RGBA8I),z===t.SHORT&&($=t.RGBA16I),z===t.INT&&($=t.RGBA32I)),_===t.RGB&&(z===t.UNSIGNED_INT_5_9_9_9_REV&&($=t.RGB9_E5),z===t.UNSIGNED_INT_10F_11F_11F_REV&&($=t.R11F_G11F_B10F)),_===t.RGBA){const we=Q?pc:ht.getTransfer(Y);z===t.FLOAT&&($=t.RGBA32F),z===t.HALF_FLOAT&&($=t.RGBA16F),z===t.UNSIGNED_BYTE&&($=we===yt?t.SRGB8_ALPHA8:t.RGBA8),z===t.UNSIGNED_SHORT_4_4_4_4&&($=t.RGBA4),z===t.UNSIGNED_SHORT_5_5_5_1&&($=t.RGB5_A1)}return($===t.R16F||$===t.R32F||$===t.RG16F||$===t.RG32F||$===t.RGBA16F||$===t.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function M(E,_){let z;return E?_===null||_===Is||_===wo?z=t.DEPTH24_STENCIL8:_===Pi?z=t.DEPTH32F_STENCIL8:_===Co&&(z=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Is||_===wo?z=t.DEPTH_COMPONENT24:_===Pi?z=t.DEPTH_COMPONENT32F:_===Co&&(z=t.DEPTH_COMPONENT16),z}function R(E,_){return x(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ln&&E.minFilter!==pi?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function C(E){const _=E.target;_.removeEventListener("dispose",C),I(_),_.isVideoTexture&&d.delete(_)}function P(E){const _=E.target;_.removeEventListener("dispose",P),b(_)}function I(E){const _=i.get(E);if(_.__webglInit===void 0)return;const z=E.source,Y=u.get(z);if(Y){const Q=Y[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&T(E),Object.keys(Y).length===0&&u.delete(z)}i.remove(E)}function T(E){const _=i.get(E);t.deleteTexture(_.__webglTexture);const z=E.source,Y=u.get(z);delete Y[_.__cacheKey],o.memory.textures--}function b(E){const _=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(_.__webglFramebuffer[Y]))for(let Q=0;Q<_.__webglFramebuffer[Y].length;Q++)t.deleteFramebuffer(_.__webglFramebuffer[Y][Q]);else t.deleteFramebuffer(_.__webglFramebuffer[Y]);_.__webglDepthbuffer&&t.deleteRenderbuffer(_.__webglDepthbuffer[Y])}else{if(Array.isArray(_.__webglFramebuffer))for(let Y=0;Y<_.__webglFramebuffer.length;Y++)t.deleteFramebuffer(_.__webglFramebuffer[Y]);else t.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&t.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&t.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Y=0;Y<_.__webglColorRenderbuffer.length;Y++)_.__webglColorRenderbuffer[Y]&&t.deleteRenderbuffer(_.__webglColorRenderbuffer[Y]);_.__webglDepthRenderbuffer&&t.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const z=E.textures;for(let Y=0,Q=z.length;Y<Q;Y++){const $=i.get(z[Y]);$.__webglTexture&&(t.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(z[Y])}i.remove(E)}let N=0;function H(){N=0}function w(){const E=N;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),N+=1,E}function D(E){const _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function O(E,_){const z=i.get(E);if(E.isVideoTexture&&g(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){const Y=E.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(z,E,_);return}}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,z.__webglTexture,t.TEXTURE0+_)}function G(E,_){const z=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){K(z,E,_);return}n.bindTexture(t.TEXTURE_2D_ARRAY,z.__webglTexture,t.TEXTURE0+_)}function Z(E,_){const z=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){K(z,E,_);return}n.bindTexture(t.TEXTURE_3D,z.__webglTexture,t.TEXTURE0+_)}function W(E,_){const z=i.get(E);if(E.version>0&&z.__version!==E.version){ee(z,E,_);return}n.bindTexture(t.TEXTURE_CUBE_MAP,z.__webglTexture,t.TEXTURE0+_)}const ie={[cu]:t.REPEAT,[vs]:t.CLAMP_TO_EDGE,[lu]:t.MIRRORED_REPEAT},te={[Ln]:t.NEAREST,[mx]:t.NEAREST_MIPMAP_NEAREST,[Jo]:t.NEAREST_MIPMAP_LINEAR,[pi]:t.LINEAR,[$c]:t.LINEAR_MIPMAP_NEAREST,[_s]:t.LINEAR_MIPMAP_LINEAR},se={[Mx]:t.NEVER,[Ax]:t.ALWAYS,[yx]:t.LESS,[gm]:t.LEQUAL,[Sx]:t.EQUAL,[bx]:t.GEQUAL,[Ex]:t.GREATER,[Tx]:t.NOTEQUAL};function ye(E,_){if(_.type===Pi&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===pi||_.magFilter===$c||_.magFilter===Jo||_.magFilter===_s||_.minFilter===pi||_.minFilter===$c||_.minFilter===Jo||_.minFilter===_s)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(E,t.TEXTURE_WRAP_S,ie[_.wrapS]),t.texParameteri(E,t.TEXTURE_WRAP_T,ie[_.wrapT]),(E===t.TEXTURE_3D||E===t.TEXTURE_2D_ARRAY)&&t.texParameteri(E,t.TEXTURE_WRAP_R,ie[_.wrapR]),t.texParameteri(E,t.TEXTURE_MAG_FILTER,te[_.magFilter]),t.texParameteri(E,t.TEXTURE_MIN_FILTER,te[_.minFilter]),_.compareFunction&&(t.texParameteri(E,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(E,t.TEXTURE_COMPARE_FUNC,se[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ln||_.minFilter!==Jo&&_.minFilter!==_s||_.type===Pi&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");t.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function qe(E,_){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",C));const Y=_.source;let Q=u.get(Y);Q===void 0&&(Q={},u.set(Y,Q));const $=D(_);if($!==E.__cacheKey){Q[$]===void 0&&(Q[$]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Q[$].usedTimes++;const we=Q[E.__cacheKey];we!==void 0&&(Q[E.__cacheKey].usedTimes--,we.usedTimes===0&&T(_)),E.__cacheKey=$,E.__webglTexture=Q[$].texture}return z}function ge(E,_,z){return Math.floor(Math.floor(E/z)/_)}function oe(E,_,z,Y){const $=E.updateRanges;if($.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,_.width,_.height,z,Y,_.data);else{$.sort((ae,Se)=>ae.start-Se.start);let we=0;for(let ae=1;ae<$.length;ae++){const Se=$[we],Ve=$[ae],ze=Se.start+Se.count,_e=ge(Ve.start,_.width,4),Qe=ge(Se.start,_.width,4);Ve.start<=ze+1&&_e===Qe&&ge(Ve.start+Ve.count-1,_.width,4)===_e?Se.count=Math.max(Se.count,Ve.start+Ve.count-Se.start):(++we,$[we]=Ve)}$.length=we+1;const me=t.getParameter(t.UNPACK_ROW_LENGTH),Pe=t.getParameter(t.UNPACK_SKIP_PIXELS),Le=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,_.width);for(let ae=0,Se=$.length;ae<Se;ae++){const Ve=$[ae],ze=Math.floor(Ve.start/4),_e=Math.ceil(Ve.count/4),Qe=ze%_.width,V=Math.floor(ze/_.width),de=_e,xe=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,Qe),t.pixelStorei(t.UNPACK_SKIP_ROWS,V),n.texSubImage2D(t.TEXTURE_2D,0,Qe,V,de,xe,z,Y,_.data)}E.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,me),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(t.UNPACK_SKIP_ROWS,Le)}}function K(E,_,z){let Y=t.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Y=t.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Y=t.TEXTURE_3D);const Q=qe(E,_),$=_.source;n.bindTexture(Y,E.__webglTexture,t.TEXTURE0+z);const we=i.get($);if($.version!==we.__version||Q===!0){n.activeTexture(t.TEXTURE0+z);const me=ht.getPrimaries(ht.workingColorSpace),Pe=_.colorSpace===$i?null:ht.getPrimaries(_.colorSpace),Le=_.colorSpace===$i||me===Pe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ae=v(_.image,!1,s.maxTextureSize);ae=L(_,ae);const Se=r.convert(_.format,_.colorSpace),Ve=r.convert(_.type);let ze=y(_.internalFormat,Se,Ve,_.colorSpace,_.isVideoTexture);ye(Y,_);let _e;const Qe=_.mipmaps,V=_.isVideoTexture!==!0,de=we.__version===void 0||Q===!0,xe=$.dataReady,Re=R(_,ae);if(_.isDepthTexture)ze=M(_.format===Do,_.type),de&&(V?n.texStorage2D(t.TEXTURE_2D,1,ze,ae.width,ae.height):n.texImage2D(t.TEXTURE_2D,0,ze,ae.width,ae.height,0,Se,Ve,null));else if(_.isDataTexture)if(Qe.length>0){V&&de&&n.texStorage2D(t.TEXTURE_2D,Re,ze,Qe[0].width,Qe[0].height);for(let ce=0,ne=Qe.length;ce<ne;ce++)_e=Qe[ce],V?xe&&n.texSubImage2D(t.TEXTURE_2D,ce,0,0,_e.width,_e.height,Se,Ve,_e.data):n.texImage2D(t.TEXTURE_2D,ce,ze,_e.width,_e.height,0,Se,Ve,_e.data);_.generateMipmaps=!1}else V?(de&&n.texStorage2D(t.TEXTURE_2D,Re,ze,ae.width,ae.height),xe&&oe(_,ae,Se,Ve)):n.texImage2D(t.TEXTURE_2D,0,ze,ae.width,ae.height,0,Se,Ve,ae.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){V&&de&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Re,ze,Qe[0].width,Qe[0].height,ae.depth);for(let ce=0,ne=Qe.length;ce<ne;ce++)if(_e=Qe[ce],_.format!==Jn)if(Se!==null)if(V){if(xe)if(_.layerUpdates.size>0){const Ie=Jf(_e.width,_e.height,_.format,_.type);for(const Ze of _.layerUpdates){const bt=_e.data.subarray(Ze*Ie/_e.data.BYTES_PER_ELEMENT,(Ze+1)*Ie/_e.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ce,0,0,Ze,_e.width,_e.height,1,Se,bt)}_.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ce,0,0,0,_e.width,_e.height,ae.depth,Se,_e.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ce,ze,_e.width,_e.height,ae.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?xe&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ce,0,0,0,_e.width,_e.height,ae.depth,Se,Ve,_e.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ce,ze,_e.width,_e.height,ae.depth,0,Se,Ve,_e.data)}else{V&&de&&n.texStorage2D(t.TEXTURE_2D,Re,ze,Qe[0].width,Qe[0].height);for(let ce=0,ne=Qe.length;ce<ne;ce++)_e=Qe[ce],_.format!==Jn?Se!==null?V?xe&&n.compressedTexSubImage2D(t.TEXTURE_2D,ce,0,0,_e.width,_e.height,Se,_e.data):n.compressedTexImage2D(t.TEXTURE_2D,ce,ze,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?xe&&n.texSubImage2D(t.TEXTURE_2D,ce,0,0,_e.width,_e.height,Se,Ve,_e.data):n.texImage2D(t.TEXTURE_2D,ce,ze,_e.width,_e.height,0,Se,Ve,_e.data)}else if(_.isDataArrayTexture)if(V){if(de&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Re,ze,ae.width,ae.height,ae.depth),xe)if(_.layerUpdates.size>0){const ce=Jf(ae.width,ae.height,_.format,_.type);for(const ne of _.layerUpdates){const Ie=ae.data.subarray(ne*ce/ae.data.BYTES_PER_ELEMENT,(ne+1)*ce/ae.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ne,ae.width,ae.height,1,Se,Ve,Ie)}_.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Se,Ve,ae.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ze,ae.width,ae.height,ae.depth,0,Se,Ve,ae.data);else if(_.isData3DTexture)V?(de&&n.texStorage3D(t.TEXTURE_3D,Re,ze,ae.width,ae.height,ae.depth),xe&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Se,Ve,ae.data)):n.texImage3D(t.TEXTURE_3D,0,ze,ae.width,ae.height,ae.depth,0,Se,Ve,ae.data);else if(_.isFramebufferTexture){if(de)if(V)n.texStorage2D(t.TEXTURE_2D,Re,ze,ae.width,ae.height);else{let ce=ae.width,ne=ae.height;for(let Ie=0;Ie<Re;Ie++)n.texImage2D(t.TEXTURE_2D,Ie,ze,ce,ne,0,Se,Ve,null),ce>>=1,ne>>=1}}else if(Qe.length>0){if(V&&de){const ce=F(Qe[0]);n.texStorage2D(t.TEXTURE_2D,Re,ze,ce.width,ce.height)}for(let ce=0,ne=Qe.length;ce<ne;ce++)_e=Qe[ce],V?xe&&n.texSubImage2D(t.TEXTURE_2D,ce,0,0,Se,Ve,_e):n.texImage2D(t.TEXTURE_2D,ce,ze,Se,Ve,_e);_.generateMipmaps=!1}else if(V){if(de){const ce=F(ae);n.texStorage2D(t.TEXTURE_2D,Re,ze,ce.width,ce.height)}xe&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Se,Ve,ae)}else n.texImage2D(t.TEXTURE_2D,0,ze,Se,Ve,ae);x(_)&&p(Y),we.__version=$.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function ee(E,_,z){if(_.image.length!==6)return;const Y=qe(E,_),Q=_.source;n.bindTexture(t.TEXTURE_CUBE_MAP,E.__webglTexture,t.TEXTURE0+z);const $=i.get(Q);if(Q.version!==$.__version||Y===!0){n.activeTexture(t.TEXTURE0+z);const we=ht.getPrimaries(ht.workingColorSpace),me=_.colorSpace===$i?null:ht.getPrimaries(_.colorSpace),Pe=_.colorSpace===$i||we===me?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);const Le=_.isCompressedTexture||_.image[0].isCompressedTexture,ae=_.image[0]&&_.image[0].isDataTexture,Se=[];for(let ne=0;ne<6;ne++)!Le&&!ae?Se[ne]=v(_.image[ne],!0,s.maxCubemapSize):Se[ne]=ae?_.image[ne].image:_.image[ne],Se[ne]=L(_,Se[ne]);const Ve=Se[0],ze=r.convert(_.format,_.colorSpace),_e=r.convert(_.type),Qe=y(_.internalFormat,ze,_e,_.colorSpace),V=_.isVideoTexture!==!0,de=$.__version===void 0||Y===!0,xe=Q.dataReady;let Re=R(_,Ve);ye(t.TEXTURE_CUBE_MAP,_);let ce;if(Le){V&&de&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Re,Qe,Ve.width,Ve.height);for(let ne=0;ne<6;ne++){ce=Se[ne].mipmaps;for(let Ie=0;Ie<ce.length;Ie++){const Ze=ce[Ie];_.format!==Jn?ze!==null?V?xe&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie,0,0,Ze.width,Ze.height,ze,Ze.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie,Qe,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?xe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie,0,0,Ze.width,Ze.height,ze,_e,Ze.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie,Qe,Ze.width,Ze.height,0,ze,_e,Ze.data)}}}else{if(ce=_.mipmaps,V&&de){ce.length>0&&Re++;const ne=F(Se[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Re,Qe,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ae){V?xe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Se[ne].width,Se[ne].height,ze,_e,Se[ne].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Qe,Se[ne].width,Se[ne].height,0,ze,_e,Se[ne].data);for(let Ie=0;Ie<ce.length;Ie++){const bt=ce[Ie].image[ne].image;V?xe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie+1,0,0,bt.width,bt.height,ze,_e,bt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie+1,Qe,bt.width,bt.height,0,ze,_e,bt.data)}}else{V?xe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ze,_e,Se[ne]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Qe,ze,_e,Se[ne]);for(let Ie=0;Ie<ce.length;Ie++){const Ze=ce[Ie];V?xe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie+1,0,0,ze,_e,Ze.image[ne]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ie+1,Qe,ze,_e,Ze.image[ne])}}}x(_)&&p(t.TEXTURE_CUBE_MAP),$.__version=Q.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function pe(E,_,z,Y,Q,$){const we=r.convert(z.format,z.colorSpace),me=r.convert(z.type),Pe=y(z.internalFormat,we,me,z.colorSpace),Le=i.get(_),ae=i.get(z);if(ae.__renderTarget=_,!Le.__hasExternalTextures){const Se=Math.max(1,_.width>>$),Ve=Math.max(1,_.height>>$);Q===t.TEXTURE_3D||Q===t.TEXTURE_2D_ARRAY?n.texImage3D(Q,$,Pe,Se,Ve,_.depth,0,we,me,null):n.texImage2D(Q,$,Pe,Se,Ve,0,we,me,null)}n.bindFramebuffer(t.FRAMEBUFFER,E),re(_)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Y,Q,ae.__webglTexture,0,gt(_)):(Q===t.TEXTURE_2D||Q>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,Y,Q,ae.__webglTexture,$),n.bindFramebuffer(t.FRAMEBUFFER,null)}function be(E,_,z){if(t.bindRenderbuffer(t.RENDERBUFFER,E),_.depthBuffer){const Y=_.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,$=M(_.stencilBuffer,Q),we=_.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,me=gt(_);re(_)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,me,$,_.width,_.height):z?t.renderbufferStorageMultisample(t.RENDERBUFFER,me,$,_.width,_.height):t.renderbufferStorage(t.RENDERBUFFER,$,_.width,_.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,we,t.RENDERBUFFER,E)}else{const Y=_.textures;for(let Q=0;Q<Y.length;Q++){const $=Y[Q],we=r.convert($.format,$.colorSpace),me=r.convert($.type),Pe=y($.internalFormat,we,me,$.colorSpace),Le=gt(_);z&&re(_)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Le,Pe,_.width,_.height):re(_)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Le,Pe,_.width,_.height):t.renderbufferStorage(t.RENDERBUFFER,Pe,_.width,_.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function he(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(_.depthTexture);Y.__renderTarget=_,(!Y.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),O(_.depthTexture,0);const Q=Y.__webglTexture,$=gt(_);if(_.depthTexture.format===Po)re(_)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Q,0,$):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Q,0);else if(_.depthTexture.format===Do)re(_)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Q,0,$):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ue(E){const _=i.get(E),z=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){const Y=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Y){const Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=Y}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const Y=E.texture.mipmaps;Y&&Y.length>0?he(_.__webglFramebuffer[0],E):he(_.__webglFramebuffer,E)}else if(z){_.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(n.bindFramebuffer(t.FRAMEBUFFER,_.__webglFramebuffer[Y]),_.__webglDepthbuffer[Y]===void 0)_.__webglDepthbuffer[Y]=t.createRenderbuffer(),be(_.__webglDepthbuffer[Y],E,!1);else{const Q=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,$=_.__webglDepthbuffer[Y];t.bindRenderbuffer(t.RENDERBUFFER,$),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,$)}}else{const Y=E.texture.mipmaps;if(Y&&Y.length>0?n.bindFramebuffer(t.FRAMEBUFFER,_.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=t.createRenderbuffer(),be(_.__webglDepthbuffer,E,!1);else{const Q=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,$=_.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,$),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,$)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function mt(E,_,z){const Y=i.get(E);_!==void 0&&pe(Y.__webglFramebuffer,E,E.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),z!==void 0&&Ue(E)}function k(E){const _=E.texture,z=i.get(E),Y=i.get(_);E.addEventListener("dispose",P);const Q=E.textures,$=E.isWebGLCubeRenderTarget===!0,we=Q.length>1;if(we||(Y.__webglTexture===void 0&&(Y.__webglTexture=t.createTexture()),Y.__version=_.version,o.memory.textures++),$){z.__webglFramebuffer=[];for(let me=0;me<6;me++)if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer[me]=[];for(let Pe=0;Pe<_.mipmaps.length;Pe++)z.__webglFramebuffer[me][Pe]=t.createFramebuffer()}else z.__webglFramebuffer[me]=t.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer=[];for(let me=0;me<_.mipmaps.length;me++)z.__webglFramebuffer[me]=t.createFramebuffer()}else z.__webglFramebuffer=t.createFramebuffer();if(we)for(let me=0,Pe=Q.length;me<Pe;me++){const Le=i.get(Q[me]);Le.__webglTexture===void 0&&(Le.__webglTexture=t.createTexture(),o.memory.textures++)}if(E.samples>0&&re(E)===!1){z.__webglMultisampledFramebuffer=t.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let me=0;me<Q.length;me++){const Pe=Q[me];z.__webglColorRenderbuffer[me]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,z.__webglColorRenderbuffer[me]);const Le=r.convert(Pe.format,Pe.colorSpace),ae=r.convert(Pe.type),Se=y(Pe.internalFormat,Le,ae,Pe.colorSpace,E.isXRRenderTarget===!0),Ve=gt(E);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ve,Se,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.RENDERBUFFER,z.__webglColorRenderbuffer[me])}t.bindRenderbuffer(t.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=t.createRenderbuffer(),be(z.__webglDepthRenderbuffer,E,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if($){n.bindTexture(t.TEXTURE_CUBE_MAP,Y.__webglTexture),ye(t.TEXTURE_CUBE_MAP,_);for(let me=0;me<6;me++)if(_.mipmaps&&_.mipmaps.length>0)for(let Pe=0;Pe<_.mipmaps.length;Pe++)pe(z.__webglFramebuffer[me][Pe],E,_,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+me,Pe);else pe(z.__webglFramebuffer[me],E,_,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);x(_)&&p(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(we){for(let me=0,Pe=Q.length;me<Pe;me++){const Le=Q[me],ae=i.get(Le);let Se=t.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Se=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Se,ae.__webglTexture),ye(Se,Le),pe(z.__webglFramebuffer,E,Le,t.COLOR_ATTACHMENT0+me,Se,0),x(Le)&&p(Se)}n.unbindTexture()}else{let me=t.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(me=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(me,Y.__webglTexture),ye(me,_),_.mipmaps&&_.mipmaps.length>0)for(let Pe=0;Pe<_.mipmaps.length;Pe++)pe(z.__webglFramebuffer[Pe],E,_,t.COLOR_ATTACHMENT0,me,Pe);else pe(z.__webglFramebuffer,E,_,t.COLOR_ATTACHMENT0,me,0);x(_)&&p(me),n.unbindTexture()}E.depthBuffer&&Ue(E)}function ct(E){const _=E.textures;for(let z=0,Y=_.length;z<Y;z++){const Q=_[z];if(x(Q)){const $=S(E),we=i.get(Q).__webglTexture;n.bindTexture($,we),p($),n.unbindTexture()}}}const Be=[],Ne=[];function Te(E){if(E.samples>0){if(re(E)===!1){const _=E.textures,z=E.width,Y=E.height;let Q=t.COLOR_BUFFER_BIT;const $=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,we=i.get(E),me=_.length>1;if(me)for(let Le=0;Le<_.length;Le++)n.bindFramebuffer(t.FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,we.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);const Pe=E.texture.mipmaps;Pe&&Pe.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Le=0;Le<_.length;Le++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=t.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=t.STENCIL_BUFFER_BIT)),me){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,we.__webglColorRenderbuffer[Le]);const ae=i.get(_[Le]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ae,0)}t.blitFramebuffer(0,0,z,Y,0,0,z,Y,Q,t.NEAREST),c===!0&&(Be.length=0,Ne.length=0,Be.push(t.COLOR_ATTACHMENT0+Le),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Be.push($),Ne.push($),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Ne)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Be))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),me)for(let Le=0;Le<_.length;Le++){n.bindFramebuffer(t.FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.RENDERBUFFER,we.__webglColorRenderbuffer[Le]);const ae=i.get(_[Le]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,we.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.TEXTURE_2D,ae,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){const _=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[_])}}}function gt(E){return Math.min(s.maxSamples,E.samples)}function re(E){const _=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function g(E){const _=o.render.frame;d.get(E)!==_&&(d.set(E,_),E.update())}function L(E,_){const z=E.colorSpace,Y=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==Ir&&z!==$i&&(ht.getTransfer(z)===yt?(Y!==Jn||Q!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),_}function F(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=w,this.resetTextureUnits=H,this.setTexture2D=O,this.setTexture2DArray=G,this.setTexture3D=Z,this.setTextureCube=W,this.rebindTextures=mt,this.setupRenderTarget=k,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=re}function aE(t,e){function n(i,s=$i){let r;const o=ht.getTransfer(s);if(i===ni)return t.UNSIGNED_BYTE;if(i===Md)return t.UNSIGNED_SHORT_4_4_4_4;if(i===yd)return t.UNSIGNED_SHORT_5_5_5_1;if(i===um)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===dm)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===cm)return t.BYTE;if(i===lm)return t.SHORT;if(i===Co)return t.UNSIGNED_SHORT;if(i===_d)return t.INT;if(i===Is)return t.UNSIGNED_INT;if(i===Pi)return t.FLOAT;if(i===Li)return t.HALF_FLOAT;if(i===fm)return t.ALPHA;if(i===hm)return t.RGB;if(i===Jn)return t.RGBA;if(i===Po)return t.DEPTH_COMPONENT;if(i===Do)return t.DEPTH_STENCIL;if(i===pm)return t.RED;if(i===Sd)return t.RED_INTEGER;if(i===mm)return t.RG;if(i===Ed)return t.RG_INTEGER;if(i===Td)return t.RGBA_INTEGER;if(i===Ya||i===Ka||i===$a||i===Za)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uu||i===du||i===fu||i===hu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===uu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===du)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pu||i===mu||i===gu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pu||i===mu)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===xu||i===vu||i===_u||i===Mu||i===yu||i===Su||i===Eu||i===Tu||i===bu||i===Au||i===Ru||i===Cu||i===wu||i===Pu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===xu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_u)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Su)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Eu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Au)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ru)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Pu)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Du||i===Lu||i===Iu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Du)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Iu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zu||i===ku||i===Uu||i===Nu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===zu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ku)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Uu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===wo?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const cE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lE=`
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

}`;class uE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Dm(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new dn({vertexShader:cE,fragmentShader:lE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Nt(new Bo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dE extends Hr{constructor(e,n){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,d=null,f=null,u=null,h=null,m=null;const v=typeof XRWebGLBinding<"u",x=new uE,p={},S=n.getContextAttributes();let y=null,M=null;const R=[],C=[],P=new ke;let I=null;const T=new Bn;T.viewport=new Rt;const b=new Bn;b.viewport=new Rt;const N=[T,b],H=new Av;let w=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ee=R[K];return ee===void 0&&(ee=new gl,R[K]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(K){let ee=R[K];return ee===void 0&&(ee=new gl,R[K]=ee),ee.getGripSpace()},this.getHand=function(K){let ee=R[K];return ee===void 0&&(ee=new gl,R[K]=ee),ee.getHandSpace()};function O(K){const ee=C.indexOf(K.inputSource);if(ee===-1)return;const pe=R[ee];pe!==void 0&&(pe.update(K.inputSource,K.frame,l||o),pe.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Z);for(let K=0;K<R.length;K++){const ee=C[K];ee!==null&&(C[K]=null,R[K].disconnect(ee))}w=null,D=null,x.reset();for(const K in p)delete p[K];e.setRenderTarget(y),h=null,u=null,f=null,s=null,M=null,oe.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,n)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Z),S.xrCompatible!==!0&&await n.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(P),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,be=null,he=null;S.depth&&(he=S.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,pe=S.stencil?Do:Po,be=S.stencil?wo:Is);const Ue={colorFormat:n.RGBA8,depthFormat:he,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ue),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new In(u.textureWidth,u.textureHeight,{format:Jn,type:ni,depthTexture:new Pm(u.textureWidth,u.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const pe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,n,pe),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new In(h.framebufferWidth,h.framebufferHeight,{format:Jn,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),oe.setContext(s),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(K){for(let ee=0;ee<K.removed.length;ee++){const pe=K.removed[ee],be=C.indexOf(pe);be>=0&&(C[be]=null,R[be].disconnect(pe))}for(let ee=0;ee<K.added.length;ee++){const pe=K.added[ee];let be=C.indexOf(pe);if(be===-1){for(let Ue=0;Ue<R.length;Ue++)if(Ue>=C.length){C.push(pe),be=Ue;break}else if(C[Ue]===null){C[Ue]=pe,be=Ue;break}if(be===-1)break}const he=R[be];he&&he.connect(pe)}}const W=new B,ie=new B;function te(K,ee,pe){W.setFromMatrixPosition(ee.matrixWorld),ie.setFromMatrixPosition(pe.matrixWorld);const be=W.distanceTo(ie),he=ee.projectionMatrix.elements,Ue=pe.projectionMatrix.elements,mt=he[14]/(he[10]-1),k=he[14]/(he[10]+1),ct=(he[9]+1)/he[5],Be=(he[9]-1)/he[5],Ne=(he[8]-1)/he[0],Te=(Ue[8]+1)/Ue[0],gt=mt*Ne,re=mt*Te,g=be/(-Ne+Te),L=g*-Ne;if(ee.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(L),K.translateZ(g),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),he[10]===-1)K.projectionMatrix.copy(ee.projectionMatrix),K.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const F=mt+g,E=k+g,_=gt-L,z=re+(be-L),Y=ct*k/E*F,Q=Be*k/E*F;K.projectionMatrix.makePerspective(_,z,Y,Q,F,E),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function se(K,ee){ee===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ee.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ee=K.near,pe=K.far;x.texture!==null&&(x.depthNear>0&&(ee=x.depthNear),x.depthFar>0&&(pe=x.depthFar)),H.near=b.near=T.near=ee,H.far=b.far=T.far=pe,(w!==H.near||D!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),w=H.near,D=H.far),H.layers.mask=K.layers.mask|6,T.layers.mask=H.layers.mask&3,b.layers.mask=H.layers.mask&5;const be=K.parent,he=H.cameras;se(H,be);for(let Ue=0;Ue<he.length;Ue++)se(he[Ue],be);he.length===2?te(H,T,b):H.projectionMatrix.copy(T.projectionMatrix),ye(K,H,be)};function ye(K,ee,pe){pe===null?K.matrix.copy(ee.matrixWorld):(K.matrix.copy(pe.matrixWorld),K.matrix.invert(),K.matrix.multiply(ee.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ee.projectionMatrix),K.projectionMatrixInverse.copy(ee.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Lo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&h===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(H)},this.getCameraTexture=function(K){return p[K]};let qe=null;function ge(K,ee){if(d=ee.getViewerPose(l||o),m=ee,d!==null){const pe=d.views;h!==null&&(e.setRenderTargetFramebuffer(M,h.framebuffer),e.setRenderTarget(M));let be=!1;pe.length!==H.cameras.length&&(H.cameras.length=0,be=!0);for(let k=0;k<pe.length;k++){const ct=pe[k];let Be=null;if(h!==null)Be=h.getViewport(ct);else{const Te=f.getViewSubImage(u,ct);Be=Te.viewport,k===0&&(e.setRenderTargetTextures(M,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(M))}let Ne=N[k];Ne===void 0&&(Ne=new Bn,Ne.layers.enable(k),Ne.viewport=new Rt,N[k]=Ne),Ne.matrix.fromArray(ct.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(ct.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Be.x,Be.y,Be.width,Be.height),k===0&&(H.matrix.copy(Ne.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),be===!0&&H.cameras.push(Ne)}const he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const k=f.getDepthInformation(pe[0]);k&&k.isValid&&k.texture&&x.init(k,s.renderState)}if(he&&he.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let k=0;k<pe.length;k++){const ct=pe[k].camera;if(ct){let Be=p[ct];Be||(Be=new Dm,p[ct]=Be);const Ne=f.getCameraImage(ct);Be.sourceTexture=Ne}}}}for(let pe=0;pe<R.length;pe++){const be=C[pe],he=R[pe];be!==null&&he!==void 0&&he.update(be,ee,l||o)}qe&&qe(K,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),m=null}const oe=new Im;oe.setAnimationLoop(ge),this.setAnimationLoop=function(K){qe=K},this.dispose=function(){}}}const ds=new ii,fE=new zt;function hE(t,e){function n(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,Sm(t)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,S,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),f(x,p)):p.isMeshPhongMaterial?(r(x,p),d(x,p)):p.isMeshStandardMaterial?(r(x,p),u(x,p),p.isMeshPhysicalMaterial&&h(x,p,M)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),v(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,S,y):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,n(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,n(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,n(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===fn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,n(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===fn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,n(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,n(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const S=e.get(p),y=S.envMap,M=S.envMapRotation;y&&(x.envMap.value=y,ds.copy(M),ds.x*=-1,ds.y*=-1,ds.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),x.envMapRotation.value.setFromMatrix4(fE.makeRotationFromEuler(ds)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,n(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,S,y){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*S,x.scale.value=y*.5,p.map&&(x.map.value=p.map,n(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,n(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,n(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,n(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function d(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function f(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function u(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function h(x,p,S){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function v(x,p){const S=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function pE(t,e,n,i){let s={},r={},o=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,y){const M=y.program;i.uniformBlockBinding(S,M)}function l(S,y){let M=s[S.id];M===void 0&&(m(S),M=d(S),s[S.id]=M,S.addEventListener("dispose",x));const R=y.program;i.updateUBOMapping(S,R);const C=e.render.frame;r[S.id]!==C&&(u(S),r[S.id]=C)}function d(S){const y=f();S.__bindingPointIndex=y;const M=t.createBuffer(),R=S.__size,C=S.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,R,C),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,y,M),M}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){const y=s[S.id],M=S.uniforms,R=S.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let C=0,P=M.length;C<P;C++){const I=Array.isArray(M[C])?M[C]:[M[C]];for(let T=0,b=I.length;T<b;T++){const N=I[T];if(h(N,C,T,R)===!0){const H=N.__offset,w=Array.isArray(N.value)?N.value:[N.value];let D=0;for(let O=0;O<w.length;O++){const G=w[O],Z=v(G);typeof G=="number"||typeof G=="boolean"?(N.__data[0]=G,t.bufferSubData(t.UNIFORM_BUFFER,H+D,N.__data)):G.isMatrix3?(N.__data[0]=G.elements[0],N.__data[1]=G.elements[1],N.__data[2]=G.elements[2],N.__data[3]=0,N.__data[4]=G.elements[3],N.__data[5]=G.elements[4],N.__data[6]=G.elements[5],N.__data[7]=0,N.__data[8]=G.elements[6],N.__data[9]=G.elements[7],N.__data[10]=G.elements[8],N.__data[11]=0):(G.toArray(N.__data,D),D+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,H,N.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(S,y,M,R){const C=S.value,P=y+"_"+M;if(R[P]===void 0)return typeof C=="number"||typeof C=="boolean"?R[P]=C:R[P]=C.clone(),!0;{const I=R[P];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return R[P]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function m(S){const y=S.uniforms;let M=0;const R=16;for(let P=0,I=y.length;P<I;P++){const T=Array.isArray(y[P])?y[P]:[y[P]];for(let b=0,N=T.length;b<N;b++){const H=T[b],w=Array.isArray(H.value)?H.value:[H.value];for(let D=0,O=w.length;D<O;D++){const G=w[D],Z=v(G),W=M%R,ie=W%Z.boundary,te=W+ie;M+=ie,te!==0&&R-te<Z.storage&&(M+=R-te),H.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=M,M+=Z.storage}}}const C=M%R;return C>0&&(M+=R-C),S.__size=M,S.__cache={},this}function v(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function x(S){const y=S.target;y.removeEventListener("dispose",x);const M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),t.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const S in s)t.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class mE{constructor(e={}){const{canvas:n=Wx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;const m=new Uint32Array(4),v=new Int32Array(4);let x=null,p=null;const S=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let R=!1;this._outputColorSpace=Cn;let C=0,P=0,I=null,T=-1,b=null;const N=new Rt,H=new Rt;let w=null;const D=new je(0);let O=0,G=n.width,Z=n.height,W=1,ie=null,te=null;const se=new Rt(0,0,G,Z),ye=new Rt(0,0,G,Z);let qe=!1;const ge=new Cm;let oe=!1,K=!1;const ee=new zt,pe=new B,be=new Rt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ue=!1;function mt(){return I===null?W:1}let k=i;function ct(A,X){return n.getContext(A,X)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${vd}`),n.addEventListener("webglcontextlost",xe,!1),n.addEventListener("webglcontextrestored",Re,!1),n.addEventListener("webglcontextcreationerror",ce,!1),k===null){const X="webgl2";if(k=ct(X,A),k===null)throw ct(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Be,Ne,Te,gt,re,g,L,F,E,_,z,Y,Q,$,we,me,Pe,Le,ae,Se,Ve,ze,_e,Qe;function V(){Be=new by(k),Be.init(),ze=new aE(k,Be),Ne=new vy(k,Be,e,ze),Te=new rE(k,Be),Ne.reversedDepthBuffer&&u&&Te.buffers.depth.setReversed(!0),gt=new Cy(k),re=new qS,g=new oE(k,Be,Te,re,Ne,ze,gt),L=new My(M),F=new Ty(M),E=new zv(k),_e=new gy(k,E),_=new Ay(k,E,gt,_e),z=new Py(k,_,E,gt),ae=new wy(k,Ne,g),me=new _y(re),Y=new XS(M,L,F,Be,Ne,_e,me),Q=new hE(M,re),$=new KS,we=new eE(Be),Le=new my(M,L,F,Te,z,h,c),Pe=new iE(M,z,Ne),Qe=new pE(k,gt,Ne,Te),Se=new xy(k,Be,gt),Ve=new Ry(k,Be,gt),gt.programs=Y.programs,M.capabilities=Ne,M.extensions=Be,M.properties=re,M.renderLists=$,M.shadowMap=Pe,M.state=Te,M.info=gt}V();const de=new dE(M,k);this.xr=de,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const A=Be.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Be.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(G,Z,!1))},this.getSize=function(A){return A.set(G,Z)},this.setSize=function(A,X,j=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,Z=X,n.width=Math.floor(A*W),n.height=Math.floor(X*W),j===!0&&(n.style.width=A+"px",n.style.height=X+"px"),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(G*W,Z*W).floor()},this.setDrawingBufferSize=function(A,X,j){G=A,Z=X,W=j,n.width=Math.floor(A*j),n.height=Math.floor(X*j),this.setViewport(0,0,A,X)},this.getCurrentViewport=function(A){return A.copy(N)},this.getViewport=function(A){return A.copy(se)},this.setViewport=function(A,X,j,J){A.isVector4?se.set(A.x,A.y,A.z,A.w):se.set(A,X,j,J),Te.viewport(N.copy(se).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(ye)},this.setScissor=function(A,X,j,J){A.isVector4?ye.set(A.x,A.y,A.z,A.w):ye.set(A,X,j,J),Te.scissor(H.copy(ye).multiplyScalar(W).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(A){Te.setScissorTest(qe=A)},this.setOpaqueSort=function(A){ie=A},this.setTransparentSort=function(A){te=A},this.getClearColor=function(A){return A.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,j=!0){let J=0;if(A){let q=!1;if(I!==null){const le=I.texture.format;q=le===Td||le===Ed||le===Sd}if(q){const le=I.texture.type,Me=le===ni||le===Is||le===Co||le===wo||le===Md||le===yd,De=Le.getClearColor(),Ae=Le.getClearAlpha(),Ge=De.r,We=De.g,Fe=De.b;Me?(m[0]=Ge,m[1]=We,m[2]=Fe,m[3]=Ae,k.clearBufferuiv(k.COLOR,0,m)):(v[0]=Ge,v[1]=We,v[2]=Fe,v[3]=Ae,k.clearBufferiv(k.COLOR,0,v))}else J|=k.COLOR_BUFFER_BIT}X&&(J|=k.DEPTH_BUFFER_BIT),j&&(J|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",xe,!1),n.removeEventListener("webglcontextrestored",Re,!1),n.removeEventListener("webglcontextcreationerror",ce,!1),Le.dispose(),$.dispose(),we.dispose(),re.dispose(),L.dispose(),F.dispose(),z.dispose(),_e.dispose(),Qe.dispose(),Y.dispose(),de.dispose(),de.removeEventListener("sessionstart",si),de.removeEventListener("sessionend",uf),ss.stop()};function xe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const A=gt.autoReset,X=Pe.enabled,j=Pe.autoUpdate,J=Pe.needsUpdate,q=Pe.type;V(),gt.autoReset=A,Pe.enabled=X,Pe.autoUpdate=j,Pe.needsUpdate=J,Pe.type=q}function ce(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ne(A){const X=A.target;X.removeEventListener("dispose",ne),Ie(X)}function Ie(A){Ze(A),re.remove(A)}function Ze(A){const X=re.get(A).programs;X!==void 0&&(X.forEach(function(j){Y.releaseProgram(j)}),A.isShaderMaterial&&Y.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,j,J,q,le){X===null&&(X=he);const Me=q.isMesh&&q.matrixWorld.determinant()<0,De=Dg(A,X,j,J,q);Te.setMaterial(J,Me);let Ae=j.index,Ge=1;if(J.wireframe===!0){if(Ae=_.getWireframeAttribute(j),Ae===void 0)return;Ge=2}const We=j.drawRange,Fe=j.attributes.position;let ot=We.start*Ge,Mt=(We.start+We.count)*Ge;le!==null&&(ot=Math.max(ot,le.start*Ge),Mt=Math.min(Mt,(le.start+le.count)*Ge)),Ae!==null?(ot=Math.max(ot,0),Mt=Math.min(Mt,Ae.count)):Fe!=null&&(ot=Math.max(ot,0),Mt=Math.min(Mt,Fe.count));const kt=Mt-ot;if(kt<0||kt===1/0)return;_e.setup(q,J,De,j,Ae);let Ct,Et=Se;if(Ae!==null&&(Ct=E.get(Ae),Et=Ve,Et.setIndex(Ct)),q.isMesh)J.wireframe===!0?(Te.setLineWidth(J.wireframeLinewidth*mt()),Et.setMode(k.LINES)):Et.setMode(k.TRIANGLES);else if(q.isLine){let Oe=J.linewidth;Oe===void 0&&(Oe=1),Te.setLineWidth(Oe*mt()),q.isLineSegments?Et.setMode(k.LINES):q.isLineLoop?Et.setMode(k.LINE_LOOP):Et.setMode(k.LINE_STRIP)}else q.isPoints?Et.setMode(k.POINTS):q.isSprite&&Et.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Io("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))Et.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Oe=q._multiDrawStarts,Lt=q._multiDrawCounts,ut=q._multiDrawCount,Mn=Ae?E.get(Ae).bytesPerElement:1,Os=re.get(J).currentProgram.getUniforms();for(let yn=0;yn<ut;yn++)Os.setValue(k,"_gl_DrawID",yn),Et.render(Oe[yn]/Mn,Lt[yn])}else if(q.isInstancedMesh)Et.renderInstances(ot,kt,q.count);else if(j.isInstancedBufferGeometry){const Oe=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Lt=Math.min(j.instanceCount,Oe);Et.renderInstances(ot,kt,Lt)}else Et.render(ot,kt)};function bt(A,X,j){A.transparent===!0&&A.side===un&&A.forceSinglePass===!1?(A.side=fn,A.needsUpdate=!0,jo(A,X,j),A.side=es,A.needsUpdate=!0,jo(A,X,j),A.side=un):jo(A,X,j)}this.compile=function(A,X,j=null){j===null&&(j=A),p=we.get(j),p.init(X),y.push(p),j.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),A!==j&&A.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();const J=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const le=q.material;if(le)if(Array.isArray(le))for(let Me=0;Me<le.length;Me++){const De=le[Me];bt(De,j,q),J.add(De)}else bt(le,j,q),J.add(le)}),p=y.pop(),J},this.compileAsync=function(A,X,j=null){const J=this.compile(A,X,j);return new Promise(q=>{function le(){if(J.forEach(function(Me){re.get(Me).currentProgram.isReady()&&J.delete(Me)}),J.size===0){q(A);return}setTimeout(le,10)}Be.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let xt=null;function _i(A){xt&&xt(A)}function si(){ss.stop()}function uf(){ss.start()}const ss=new Im;ss.setAnimationLoop(_i),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(A){xt=A,de.setAnimationLoop(A),A===null?ss.stop():ss.start()},de.addEventListener("sessionstart",si),de.addEventListener("sessionend",uf),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(X),X=de.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,X,I),p=we.get(A,y.length),p.init(X),y.push(p),ee.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ge.setFromProjectionMatrix(ee,mi,X.reversedDepth),K=this.localClippingEnabled,oe=me.init(this.clippingPlanes,K),x=$.get(A,S.length),x.init(),S.push(x),de.enabled===!0&&de.isPresenting===!0){const le=M.xr.getDepthSensingMesh();le!==null&&Yc(le,X,-1/0,M.sortObjects)}Yc(A,X,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(ie,te),Ue=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Ue&&Le.addToRenderList(x,A),this.info.render.frame++,oe===!0&&me.beginShadows();const j=p.state.shadowsArray;Pe.render(j,A,X),oe===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=x.opaque,q=x.transmissive;if(p.setupLights(),X.isArrayCamera){const le=X.cameras;if(q.length>0)for(let Me=0,De=le.length;Me<De;Me++){const Ae=le[Me];ff(J,q,A,Ae)}Ue&&Le.render(A);for(let Me=0,De=le.length;Me<De;Me++){const Ae=le[Me];df(x,A,Ae,Ae.viewport)}}else q.length>0&&ff(J,q,A,X),Ue&&Le.render(A),df(x,A,X);I!==null&&P===0&&(g.updateMultisampleRenderTarget(I),g.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(M,A,X),_e.resetDefaultState(),T=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],oe===!0&&me.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function Yc(A,X,j,J){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ge.intersectsSprite(A)){J&&be.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ee);const Me=z.update(A),De=A.material;De.visible&&x.push(A,Me,De,j,be.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ge.intersectsObject(A))){const Me=z.update(A),De=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),be.copy(A.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),be.copy(Me.boundingSphere.center)),be.applyMatrix4(A.matrixWorld).applyMatrix4(ee)),Array.isArray(De)){const Ae=Me.groups;for(let Ge=0,We=Ae.length;Ge<We;Ge++){const Fe=Ae[Ge],ot=De[Fe.materialIndex];ot&&ot.visible&&x.push(A,Me,ot,j,be.z,Fe)}}else De.visible&&x.push(A,Me,De,j,be.z,null)}}const le=A.children;for(let Me=0,De=le.length;Me<De;Me++)Yc(le[Me],X,j,J)}function df(A,X,j,J){const q=A.opaque,le=A.transmissive,Me=A.transparent;p.setupLightsView(j),oe===!0&&me.setGlobalState(M.clippingPlanes,j),J&&Te.viewport(N.copy(J)),q.length>0&&Zo(q,X,j),le.length>0&&Zo(le,X,j),Me.length>0&&Zo(Me,X,j),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function ff(A,X,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new In(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?Li:ni,minFilter:_s,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));const le=p.state.transmissionRenderTarget[J.id],Me=J.viewport||N;le.setSize(Me.z*M.transmissionResolutionScale,Me.w*M.transmissionResolutionScale);const De=M.getRenderTarget(),Ae=M.getActiveCubeFace(),Ge=M.getActiveMipmapLevel();M.setRenderTarget(le),M.getClearColor(D),O=M.getClearAlpha(),O<1&&M.setClearColor(16777215,.5),M.clear(),Ue&&Le.render(j);const We=M.toneMapping;M.toneMapping=Ji;const Fe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),oe===!0&&me.setGlobalState(M.clippingPlanes,J),Zo(A,j,J),g.updateMultisampleRenderTarget(le),g.updateRenderTargetMipmap(le),Be.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let Mt=0,kt=X.length;Mt<kt;Mt++){const Ct=X[Mt],Et=Ct.object,Oe=Ct.geometry,Lt=Ct.material,ut=Ct.group;if(Lt.side===un&&Et.layers.test(J.layers)){const Mn=Lt.side;Lt.side=fn,Lt.needsUpdate=!0,hf(Et,j,J,Oe,Lt,ut),Lt.side=Mn,Lt.needsUpdate=!0,ot=!0}}ot===!0&&(g.updateMultisampleRenderTarget(le),g.updateRenderTargetMipmap(le))}M.setRenderTarget(De,Ae,Ge),M.setClearColor(D,O),Fe!==void 0&&(J.viewport=Fe),M.toneMapping=We}function Zo(A,X,j){const J=X.isScene===!0?X.overrideMaterial:null;for(let q=0,le=A.length;q<le;q++){const Me=A[q],De=Me.object,Ae=Me.geometry,Ge=Me.group;let We=Me.material;We.allowOverride===!0&&J!==null&&(We=J),De.layers.test(j.layers)&&hf(De,X,j,Ae,We,Ge)}}function hf(A,X,j,J,q,le){A.onBeforeRender(M,X,j,J,q,le),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(M,X,j,J,A,le),q.transparent===!0&&q.side===un&&q.forceSinglePass===!1?(q.side=fn,q.needsUpdate=!0,M.renderBufferDirect(j,X,J,q,A,le),q.side=es,q.needsUpdate=!0,M.renderBufferDirect(j,X,J,q,A,le),q.side=un):M.renderBufferDirect(j,X,J,q,A,le),A.onAfterRender(M,X,j,J,q,le)}function jo(A,X,j){X.isScene!==!0&&(X=he);const J=re.get(A),q=p.state.lights,le=p.state.shadowsArray,Me=q.state.version,De=Y.getParameters(A,q.state,le,X,j),Ae=Y.getProgramCacheKey(De);let Ge=J.programs;J.environment=A.isMeshStandardMaterial?X.environment:null,J.fog=X.fog,J.envMap=(A.isMeshStandardMaterial?F:L).get(A.envMap||J.environment),J.envMapRotation=J.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",ne),Ge=new Map,J.programs=Ge);let We=Ge.get(Ae);if(We!==void 0){if(J.currentProgram===We&&J.lightsStateVersion===Me)return mf(A,De),We}else De.uniforms=Y.getUniforms(A),A.onBeforeCompile(De,M),We=Y.acquireProgram(De,Ae),Ge.set(Ae,We),J.uniforms=De.uniforms;const Fe=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Fe.clippingPlanes=me.uniform),mf(A,De),J.needsLights=Ig(A),J.lightsStateVersion=Me,J.needsLights&&(Fe.ambientLightColor.value=q.state.ambient,Fe.lightProbe.value=q.state.probe,Fe.directionalLights.value=q.state.directional,Fe.directionalLightShadows.value=q.state.directionalShadow,Fe.spotLights.value=q.state.spot,Fe.spotLightShadows.value=q.state.spotShadow,Fe.rectAreaLights.value=q.state.rectArea,Fe.ltc_1.value=q.state.rectAreaLTC1,Fe.ltc_2.value=q.state.rectAreaLTC2,Fe.pointLights.value=q.state.point,Fe.pointLightShadows.value=q.state.pointShadow,Fe.hemisphereLights.value=q.state.hemi,Fe.directionalShadowMap.value=q.state.directionalShadowMap,Fe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Fe.spotShadowMap.value=q.state.spotShadowMap,Fe.spotLightMatrix.value=q.state.spotLightMatrix,Fe.spotLightMap.value=q.state.spotLightMap,Fe.pointShadowMap.value=q.state.pointShadowMap,Fe.pointShadowMatrix.value=q.state.pointShadowMatrix),J.currentProgram=We,J.uniformsList=null,We}function pf(A){if(A.uniformsList===null){const X=A.currentProgram.getUniforms();A.uniformsList=ja.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function mf(A,X){const j=re.get(A);j.outputColorSpace=X.outputColorSpace,j.batching=X.batching,j.batchingColor=X.batchingColor,j.instancing=X.instancing,j.instancingColor=X.instancingColor,j.instancingMorph=X.instancingMorph,j.skinning=X.skinning,j.morphTargets=X.morphTargets,j.morphNormals=X.morphNormals,j.morphColors=X.morphColors,j.morphTargetsCount=X.morphTargetsCount,j.numClippingPlanes=X.numClippingPlanes,j.numIntersection=X.numClipIntersection,j.vertexAlphas=X.vertexAlphas,j.vertexTangents=X.vertexTangents,j.toneMapping=X.toneMapping}function Dg(A,X,j,J,q){X.isScene!==!0&&(X=he),g.resetTextureUnits();const le=X.fog,Me=J.isMeshStandardMaterial?X.environment:null,De=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ir,Ae=(J.isMeshStandardMaterial?F:L).get(J.envMap||Me),Ge=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,We=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Fe=!!j.morphAttributes.position,ot=!!j.morphAttributes.normal,Mt=!!j.morphAttributes.color;let kt=Ji;J.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(kt=M.toneMapping);const Ct=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Et=Ct!==void 0?Ct.length:0,Oe=re.get(J),Lt=p.state.lights;if(oe===!0&&(K===!0||A!==b)){const rn=A===b&&J.id===T;me.setState(J,A,rn)}let ut=!1;J.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Lt.state.version||Oe.outputColorSpace!==De||q.isBatchedMesh&&Oe.batching===!1||!q.isBatchedMesh&&Oe.batching===!0||q.isBatchedMesh&&Oe.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Oe.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Oe.instancing===!1||!q.isInstancedMesh&&Oe.instancing===!0||q.isSkinnedMesh&&Oe.skinning===!1||!q.isSkinnedMesh&&Oe.skinning===!0||q.isInstancedMesh&&Oe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Oe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Oe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Oe.instancingMorph===!1&&q.morphTexture!==null||Oe.envMap!==Ae||J.fog===!0&&Oe.fog!==le||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==me.numPlanes||Oe.numIntersection!==me.numIntersection)||Oe.vertexAlphas!==Ge||Oe.vertexTangents!==We||Oe.morphTargets!==Fe||Oe.morphNormals!==ot||Oe.morphColors!==Mt||Oe.toneMapping!==kt||Oe.morphTargetsCount!==Et)&&(ut=!0):(ut=!0,Oe.__version=J.version);let Mn=Oe.currentProgram;ut===!0&&(Mn=jo(J,X,q));let Os=!1,yn=!1,qr=!1;const It=Mn.getUniforms(),kn=Oe.uniforms;if(Te.useProgram(Mn.program)&&(Os=!0,yn=!0,qr=!0),J.id!==T&&(T=J.id,yn=!0),Os||b!==A){Te.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),It.setValue(k,"projectionMatrix",A.projectionMatrix),It.setValue(k,"viewMatrix",A.matrixWorldInverse);const pn=It.map.cameraPosition;pn!==void 0&&pn.setValue(k,pe.setFromMatrixPosition(A.matrixWorld)),Ne.logarithmicDepthBuffer&&It.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&It.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,yn=!0,qr=!0)}if(q.isSkinnedMesh){It.setOptional(k,q,"bindMatrix"),It.setOptional(k,q,"bindMatrixInverse");const rn=q.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),It.setValue(k,"boneTexture",rn.boneTexture,g))}q.isBatchedMesh&&(It.setOptional(k,q,"batchingTexture"),It.setValue(k,"batchingTexture",q._matricesTexture,g),It.setOptional(k,q,"batchingIdTexture"),It.setValue(k,"batchingIdTexture",q._indirectTexture,g),It.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&It.setValue(k,"batchingColorTexture",q._colorsTexture,g));const Un=j.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&ae.update(q,j,Mn),(yn||Oe.receiveShadow!==q.receiveShadow)&&(Oe.receiveShadow=q.receiveShadow,It.setValue(k,"receiveShadow",q.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(kn.envMap.value=Ae,kn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&X.environment!==null&&(kn.envMapIntensity.value=X.environmentIntensity),yn&&(It.setValue(k,"toneMappingExposure",M.toneMappingExposure),Oe.needsLights&&Lg(kn,qr),le&&J.fog===!0&&Q.refreshFogUniforms(kn,le),Q.refreshMaterialUniforms(kn,J,W,Z,p.state.transmissionRenderTarget[A.id]),ja.upload(k,pf(Oe),kn,g)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ja.upload(k,pf(Oe),kn,g),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&It.setValue(k,"center",q.center),It.setValue(k,"modelViewMatrix",q.modelViewMatrix),It.setValue(k,"normalMatrix",q.normalMatrix),It.setValue(k,"modelMatrix",q.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const rn=J.uniformsGroups;for(let pn=0,Kc=rn.length;pn<Kc;pn++){const rs=rn[pn];Qe.update(rs,Mn),Qe.bind(rs,Mn)}}return Mn}function Lg(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function Ig(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,X,j){const J=re.get(A);J.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),re.get(A.texture).__webglTexture=X,re.get(A.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:j,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){const j=re.get(A);j.__webglFramebuffer=X,j.__useDefaultFramebuffer=X===void 0};const zg=k.createFramebuffer();this.setRenderTarget=function(A,X=0,j=0){I=A,C=X,P=j;let J=!0,q=null,le=!1,Me=!1;if(A){const Ae=re.get(A);if(Ae.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(k.FRAMEBUFFER,null),J=!1;else if(Ae.__webglFramebuffer===void 0)g.setupRenderTarget(A);else if(Ae.__hasExternalTextures)g.rebindTextures(A,re.get(A.texture).__webglTexture,re.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Fe=A.depthTexture;if(Ae.__boundDepthTexture!==Fe){if(Fe!==null&&re.has(Fe)&&(A.width!==Fe.image.width||A.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");g.setupDepthRenderbuffer(A)}}const Ge=A.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Me=!0);const We=re.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[X])?q=We[X][j]:q=We[X],le=!0):A.samples>0&&g.useMultisampledRTT(A)===!1?q=re.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?q=We[j]:q=We,N.copy(A.viewport),H.copy(A.scissor),w=A.scissorTest}else N.copy(se).multiplyScalar(W).floor(),H.copy(ye).multiplyScalar(W).floor(),w=qe;if(j!==0&&(q=zg),Te.bindFramebuffer(k.FRAMEBUFFER,q)&&J&&Te.drawBuffers(A,q),Te.viewport(N),Te.scissor(H),Te.setScissorTest(w),le){const Ae=re.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ae.__webglTexture,j)}else if(Me){const Ae=X;for(let Ge=0;Ge<A.textures.length;Ge++){const We=re.get(A.textures[Ge]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ge,We.__webglTexture,j,Ae)}}else if(A!==null&&j!==0){const Ae=re.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ae.__webglTexture,j)}T=-1},this.readRenderTargetPixels=function(A,X,j,J,q,le,Me,De=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=re.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(Ae=Ae[Me]),Ae){Te.bindFramebuffer(k.FRAMEBUFFER,Ae);try{const Ge=A.textures[De],We=Ge.format,Fe=Ge.type;if(!Ne.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-J&&j>=0&&j<=A.height-q&&(A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+De),k.readPixels(X,j,J,q,ze.convert(We),ze.convert(Fe),le))}finally{const Ge=I!==null?re.get(I).__webglFramebuffer:null;Te.bindFramebuffer(k.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,X,j,J,q,le,Me,De=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=re.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(Ae=Ae[Me]),Ae)if(X>=0&&X<=A.width-J&&j>=0&&j<=A.height-q){Te.bindFramebuffer(k.FRAMEBUFFER,Ae);const Ge=A.textures[De],We=Ge.format,Fe=Ge.type;if(!Ne.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ot),k.bufferData(k.PIXEL_PACK_BUFFER,le.byteLength,k.STREAM_READ),A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+De),k.readPixels(X,j,J,q,ze.convert(We),ze.convert(Fe),0);const Mt=I!==null?re.get(I).__webglFramebuffer:null;Te.bindFramebuffer(k.FRAMEBUFFER,Mt);const kt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Xx(k,kt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ot),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,le),k.deleteBuffer(ot),k.deleteSync(kt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,j=0){const J=Math.pow(2,-j),q=Math.floor(A.image.width*J),le=Math.floor(A.image.height*J),Me=X!==null?X.x:0,De=X!==null?X.y:0;g.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,Me,De,q,le),Te.unbindTexture()};const kg=k.createFramebuffer(),Ug=k.createFramebuffer();this.copyTextureToTexture=function(A,X,j=null,J=null,q=0,le=null){le===null&&(q!==0?(Io("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=q,q=0):le=0);let Me,De,Ae,Ge,We,Fe,ot,Mt,kt;const Ct=A.isCompressedTexture?A.mipmaps[le]:A.image;if(j!==null)Me=j.max.x-j.min.x,De=j.max.y-j.min.y,Ae=j.isBox3?j.max.z-j.min.z:1,Ge=j.min.x,We=j.min.y,Fe=j.isBox3?j.min.z:0;else{const Un=Math.pow(2,-q);Me=Math.floor(Ct.width*Un),De=Math.floor(Ct.height*Un),A.isDataArrayTexture?Ae=Ct.depth:A.isData3DTexture?Ae=Math.floor(Ct.depth*Un):Ae=1,Ge=0,We=0,Fe=0}J!==null?(ot=J.x,Mt=J.y,kt=J.z):(ot=0,Mt=0,kt=0);const Et=ze.convert(X.format),Oe=ze.convert(X.type);let Lt;X.isData3DTexture?(g.setTexture3D(X,0),Lt=k.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(g.setTexture2DArray(X,0),Lt=k.TEXTURE_2D_ARRAY):(g.setTexture2D(X,0),Lt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,X.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,X.unpackAlignment);const ut=k.getParameter(k.UNPACK_ROW_LENGTH),Mn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Os=k.getParameter(k.UNPACK_SKIP_PIXELS),yn=k.getParameter(k.UNPACK_SKIP_ROWS),qr=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ct.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ct.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ge),k.pixelStorei(k.UNPACK_SKIP_ROWS,We),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Fe);const It=A.isDataArrayTexture||A.isData3DTexture,kn=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){const Un=re.get(A),rn=re.get(X),pn=re.get(Un.__renderTarget),Kc=re.get(rn.__renderTarget);Te.bindFramebuffer(k.READ_FRAMEBUFFER,pn.__webglFramebuffer),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,Kc.__webglFramebuffer);for(let rs=0;rs<Ae;rs++)It&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,re.get(A).__webglTexture,q,Fe+rs),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,re.get(X).__webglTexture,le,kt+rs)),k.blitFramebuffer(Ge,We,Me,De,ot,Mt,Me,De,k.DEPTH_BUFFER_BIT,k.NEAREST);Te.bindFramebuffer(k.READ_FRAMEBUFFER,null),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||re.has(A)){const Un=re.get(A),rn=re.get(X);Te.bindFramebuffer(k.READ_FRAMEBUFFER,kg),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ug);for(let pn=0;pn<Ae;pn++)It?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Un.__webglTexture,q,Fe+pn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Un.__webglTexture,q),kn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,rn.__webglTexture,le,kt+pn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,rn.__webglTexture,le),q!==0?k.blitFramebuffer(Ge,We,Me,De,ot,Mt,Me,De,k.COLOR_BUFFER_BIT,k.NEAREST):kn?k.copyTexSubImage3D(Lt,le,ot,Mt,kt+pn,Ge,We,Me,De):k.copyTexSubImage2D(Lt,le,ot,Mt,Ge,We,Me,De);Te.bindFramebuffer(k.READ_FRAMEBUFFER,null),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else kn?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Lt,le,ot,Mt,kt,Me,De,Ae,Et,Oe,Ct.data):X.isCompressedArrayTexture?k.compressedTexSubImage3D(Lt,le,ot,Mt,kt,Me,De,Ae,Et,Ct.data):k.texSubImage3D(Lt,le,ot,Mt,kt,Me,De,Ae,Et,Oe,Ct):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,le,ot,Mt,Me,De,Et,Oe,Ct.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,le,ot,Mt,Ct.width,Ct.height,Et,Ct.data):k.texSubImage2D(k.TEXTURE_2D,le,ot,Mt,Me,De,Et,Oe,Ct);k.pixelStorei(k.UNPACK_ROW_LENGTH,ut),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Mn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Os),k.pixelStorei(k.UNPACK_SKIP_ROWS,yn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,qr),le===0&&X.generateMipmaps&&k.generateMipmap(Lt),Te.unbindTexture()},this.initRenderTarget=function(A){re.get(A).__webglFramebuffer===void 0&&g.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?g.setTextureCube(A,0):A.isData3DTexture?g.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?g.setTexture2DArray(A,0):g.setTexture2D(A,0),Te.unbindTexture()},this.resetState=function(){C=0,P=0,I=null,Te.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),n.unpackColorSpace=ht._getUnpackColorSpace()}}const Eh=new is,ba=new B;class kd extends bv{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new at(e,3)),this.setAttribute("uv",new at(n,2))}applyMatrix4(e){const n=this.attributes.instanceStart,i=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(e),i.applyMatrix4(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const i=new Ou(n,6,1);return this.setAttribute("instanceStart",new gi(i,3,0)),this.setAttribute("instanceEnd",new gi(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const i=new Ou(n,6,1);return this.setAttribute("instanceColorStart",new gi(i,3,0)),this.setAttribute("instanceColorEnd",new gi(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Sv(e.geometry)),this}fromLineSegments(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;e!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Eh.setFromBufferAttribute(n),this.boundingBox.union(Eh))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Br),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(e!==void 0&&n!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)ba.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ba)),ba.fromBufferAttribute(n,r),s=Math.max(s,i.distanceToSquared(ba));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}ve.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ke(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};_n.line={uniforms:kr.merge([ve.common,ve.fog,ve.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class Fm extends dn{constructor(e){super({type:"LineMaterial",uniforms:kr.clone(_n.line.uniforms),vertexShader:_n.line.vertexShader,fragmentShader:_n.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Rl=new Rt,Th=new B,bh=new B,jt=new Rt,Jt=new Rt,ri=new Rt,Cl=new B,wl=new zt,Qt=new Dv,Ah=new B,Aa=new is,Ra=new Br,oi=new Rt;let di,ws;function Rh(t,e,n){return oi.set(0,0,-e,1).applyMatrix4(t.projectionMatrix),oi.multiplyScalar(1/oi.w),oi.x=ws/n.width,oi.y=ws/n.height,oi.applyMatrix4(t.projectionMatrixInverse),oi.multiplyScalar(1/oi.w),Math.abs(Math.max(oi.x,oi.y))}function gE(t,e){const n=t.matrixWorld,i=t.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,c=o;a<c;a++){Qt.start.fromBufferAttribute(s,a),Qt.end.fromBufferAttribute(r,a),Qt.applyMatrix4(n);const l=new B,d=new B;di.distanceSqToSegment(Qt.start,Qt.end,d,l),d.distanceTo(l)<ws*.5&&e.push({point:d,pointOnLine:l,distance:di.origin.distanceTo(d),object:t,face:null,faceIndex:a,uv:null,uv1:null})}}function xE(t,e,n){const i=e.projectionMatrix,r=t.material.resolution,o=t.matrixWorld,a=t.geometry,c=a.attributes.instanceStart,l=a.attributes.instanceEnd,d=Math.min(a.instanceCount,c.count),f=-e.near;di.at(1,ri),ri.w=1,ri.applyMatrix4(e.matrixWorldInverse),ri.applyMatrix4(i),ri.multiplyScalar(1/ri.w),ri.x*=r.x/2,ri.y*=r.y/2,ri.z=0,Cl.copy(ri),wl.multiplyMatrices(e.matrixWorldInverse,o);for(let u=0,h=d;u<h;u++){if(jt.fromBufferAttribute(c,u),Jt.fromBufferAttribute(l,u),jt.w=1,Jt.w=1,jt.applyMatrix4(wl),Jt.applyMatrix4(wl),jt.z>f&&Jt.z>f)continue;if(jt.z>f){const y=jt.z-Jt.z,M=(jt.z-f)/y;jt.lerp(Jt,M)}else if(Jt.z>f){const y=Jt.z-jt.z,M=(Jt.z-f)/y;Jt.lerp(jt,M)}jt.applyMatrix4(i),Jt.applyMatrix4(i),jt.multiplyScalar(1/jt.w),Jt.multiplyScalar(1/Jt.w),jt.x*=r.x/2,jt.y*=r.y/2,Jt.x*=r.x/2,Jt.y*=r.y/2,Qt.start.copy(jt),Qt.start.z=0,Qt.end.copy(Jt),Qt.end.z=0;const v=Qt.closestPointToPointParameter(Cl,!0);Qt.at(v,Ah);const x=Vx.lerp(jt.z,Jt.z,v),p=x>=-1&&x<=1,S=Cl.distanceTo(Ah)<ws*.5;if(p&&S){Qt.start.fromBufferAttribute(c,u),Qt.end.fromBufferAttribute(l,u),Qt.start.applyMatrix4(o),Qt.end.applyMatrix4(o);const y=new B,M=new B;di.distanceSqToSegment(Qt.start,Qt.end,M,y),n.push({point:M,pointOnLine:y,distance:di.origin.distanceTo(M),object:t,face:null,faceIndex:u,uv:null,uv1:null})}}}class Om extends Nt{constructor(e=new kd,n=new Fm({color:Math.random()*16777215})){super(e,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,n=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*n.count);for(let o=0,a=0,c=n.count;o<c;o++,a+=2)Th.fromBufferAttribute(n,o),bh.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Th.distanceTo(bh);const r=new Ou(s,2,1);return e.setAttribute("instanceDistanceStart",new gi(r,1,0)),e.setAttribute("instanceDistanceEnd",new gi(r,1,1)),this}raycast(e,n){const i=this.material.worldUnits,s=e.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;di=e.ray;const o=this.matrixWorld,a=this.geometry,c=this.material;ws=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Ra.copy(a.boundingSphere).applyMatrix4(o);let l;if(i)l=ws*.5;else{const f=Math.max(s.near,Ra.distanceToPoint(di.origin));l=Rh(s,f,c.resolution)}if(Ra.radius+=l,di.intersectsSphere(Ra)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Aa.copy(a.boundingBox).applyMatrix4(o);let d;if(i)d=ws*.5;else{const f=Math.max(s.near,Aa.distanceToPoint(di.origin));d=Rh(s,f,c.resolution)}Aa.expandByScalar(d),di.intersectsBox(Aa)!==!1&&(i?gE(this,n):xE(this,s,n))}onBeforeRender(e){const n=this.material.uniforms;n&&n.resolution&&(e.getViewport(Rl),this.material.uniforms.resolution.value.set(Rl.z,Rl.w))}}const Hm=[];function lt(t,e,n={}){const i=new Fm({color:t,linewidth:e,transparent:n.transparent??!1,opacity:n.opacity??1,fog:n.fog??!0,depthWrite:!1,alphaToCoverage:!0});return i.userData.baseWidth=e,Hm.push(i),i}function Bm(t){return t.attributes.position.array}function yo(t,e){const n=new kd,i=Bm(t);i.length<6?n.setPositions([0,0,0,0,0,0]):n.setPositions(i);const s=new Om(n,e);return s.frustumCulled=!1,s.visible=i.length>=6,s}function Zt(t,e){const n=new kd;n.setPositions(t);const i=new Om(n,e);return i.frustumCulled=!1,i}function Ud(t,e){const n=Bm(e);if(n.length<6){t.visible=!1;return}t.visible=!0,t.geometry.setPositions(n)}function to(t,e){if(e.length<6){t.visible=!1;return}t.visible=!0,t.geometry.setPositions(e)}function Gm(t,e,n=1){for(const i of Hm)i.resolution.set(t,e),i.linewidth=i.userData.baseWidth*n}const vE=["mines","scanner","shield","caltrops"],kc=["mines","caltrops","scanner","shield"],_E=3,Vm=90,ME=60,yE=3600,SE=1.6,Nd=2.2,Wm=3,EE=2,Xm=120,qm=2.2,TE=1800,bE=2,AE=5,RE=.97,Ym=3600,CE=1800,wE=90,PE=90,Km=2400,DE=6,LE=1200,IE=6,zE=2,Ch=5.5;function Gu(t){return t==="mines"||t==="caltrops"}function kE(t){return t==="mines"?_E:t==="caltrops"?EE:0}function UE(t){return t==="mines"?Vm:t==="caltrops"?Xm:t==="scanner"?Ym:t==="shield"?Km:0}function Ur(t){return{id:t,charges:kE(t),cooldownUntil:0}}const $m=[{id:"mines",label:"Mine Layer",code:"MINE",description:"Deploy limited pressure mines with an arming delay."},{id:"scanner",label:"Scanner Beacon",code:"SCAN",description:"Deploy a destructible team scanner pulse that reveals enemies through cover."},{id:"shield",label:"Shield Emitter",code:"SHLD",description:"Raise a small temporary shell barrier."},{id:"caltrops",label:"Caltrops",code:"CAL",description:"Scatter ground hazards that slow and damage treads."}];function Fd(t){let e=t>>>0;const n=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:n,int:(i,s)=>i+Math.floor(n()*(s-i+1)),state:()=>e}}const ue=.3,Go={hull:3,tread:2,gun:2,engine:2,core:1,ammo:1,scanner:6},NE={hull:1,tread:1.2,gun:.8,engine:1.5,core:1,ammo:1,scanner:3},FE={H:"hull",T:"tread",G:"gun",E:"engine",C:"core",A:"ammo",S:"scanner"};function Uc(t){return{size:t,cells:new Array(t.x*t.y*t.z).fill(null),rev:0}}function Od(t,e,n,i){return e>=0&&n>=0&&i>=0&&e<t.size.x&&n<t.size.y&&i<t.size.z}function Hd(t,e,n,i){return e+n*t.size.x+i*t.size.x*t.size.y}function Wt(t,e,n,i){return Od(t,e,n,i)?t.cells[Hd(t,e,n,i)]:null}function ts(t,e,n,i,s){Od(t,e,n,i)&&(t.cells[Hd(t,e,n,i)]=s,t.rev++)}function Bd(t,e){let n=0;for(const i of t.cells)i&&i.type===e&&n++;return n}function Pt(t){const e=t.length,n=Math.max(...t.map(r=>r.length)),i=Math.max(...t.map(r=>Math.max(...r.map(o=>o.length)))),s=Uc({x:i,y:e,z:n});for(let r=0;r<e;r++)for(let o=0;o<n;o++){const a=t[r][o]??"";for(let c=0;c<i;c++){const l=FE[a[c]??"."];l&&(s.cells[Hd(s,c,r,o)]={type:l,hp:Go[l]})}}return s.rev=1,s}function Gn(t,e){let n=0;for(const i of t.cells)i&&i.type===e&&(n+=i.hp);return n}function Gd(t,e){return{hull:Gn(t,"hull")+Gn(e,"hull"),core:Gn(t,"core"),tread:Gn(t,"tread"),gun:Gn(e,"gun"),engine:Gn(t,"engine")}}function Pl(t,e){return e<=0?0:Math.max(0,Math.min(1,t/e))}function _c(t){if(t.systems)return t.systems;const e=Pl(Gn(t.hull,"tread"),t.maxHp.tread),n=Pl(Gn(t.hull,"engine"),t.maxHp.engine),i=Pl(Gn(t.turret,"gun"),t.maxHp.gun);return t.systems={drive:Math.max(0,Math.min(1,e*(.8+.2*n))),weapon:Math.max(0,Math.min(1,i))},t.systems}function OE(t){return Math.max(0,Math.min(1,t))}function HE(t){return Math.max(0,Math.min(1,t))}function BE(t){return .3+.7*Math.max(0,Math.min(1,t))}function GE(t){return .4+.6*Math.max(0,Math.min(1,t))}function VE(t){return 1+1.5*(1-Math.max(0,Math.min(1,t)))}const Ci=()=>({throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1,firePressed:!1,deploy:!1,deployPressed:!1}),Vu=[Array(10).fill("TT.......TT"),["TTHHEEEHHTT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHCHHHHT","TTHHHHCHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TT.HHHHH.TT","TT..HHH..TT"],["....E.E....",".TTEEEEETT.",".TTHHHHHTT.",".TTHHHHHTT.",".TTHHHHHTT.",".TTHHHHHTT.",".TT.HHH.TT.",".TT..H..TT.","...........","..........."]],Wu=[[".HHH.","HHHHH","HHGHH",".GGG.",".GGG.",".GGG."],[".....",".HHH.",".HHH.","..G..","..G..","..G.."]],Zm=-.09,jm=1.05,WE=1.4,Ri=(t,e,n)=>t<e?e:t>n?n:t;function Jm(t,e){let n=0;for(const r of[t,e])for(const o of r.cells)o&&(n+=NE[o.type]);const i=90/Math.sqrt(n),s=Bd(t,"tread");return{mass:n,topSpeed:i,accel:i/2.5,turnRate:1.8*Ri(s/72,.5,1.5),turretSlew:2.2,fireRateMul:1,damageTakenMul:1}}function pr(t,e,n,i,s=0,r=t===0){const o=Pt(Vu),a=Pt(Wu);return{id:t,team:s,hull:o,turret:a,hullBlueprint:Pt(Vu),turretBlueprint:Pt(Wu),x:e,z:n,heading:i,speed:0,turretYaw:0,gunPitch:0,stats:Jm(o,a),maxHp:Gd(o,a),turretPivot:{x:0,y:o.size.y*ue,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,selfDestructBy:null,pointDefense:!1,human:r,variant:"player"}}const XE=Vu,qE=Wu,YE=[Array(14).fill("TT.........TT"),["TTHHEEEEEHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TT.HHHHHHH.TT","TT..HHHHH..TT","TT...HHH...TT"],[".............",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHCHHHTT.",".TTHHHCHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TT.HHHHH.TT.",".TT..HHH..TT.",".TT...H...TT.","............."]],KE=[[".HHHH.","HHHHHH","HHGGHH",".HGGH.",".GGGG.",".GGGG.",".GGGG.",".GGGG.",".GGGG."],["......",".HHHH.",".HGGH.","..GG..","..GG..","..GG..","..GG..","..GG..","..GG.."]];function Vd(t,e,n,i,s,r=1,o=!1){const a=e==="slow"?XE:YE,c=e==="slow"?qE:KE,l=Pt(a),d=Pt(c),f=Jm(l,d),u=e==="super",h=u?1.8:1;return f.topSpeed*=h,f.accel=f.topSpeed/(u?1.8:2.5),f.turretSlew=u?2.8:1.4,u&&(f.turnRate*=1.12,f.fireRateMul=.5,f.damageTakenMul=.5),{id:t,team:r,hull:l,turret:d,hullBlueprint:Pt(a),turretBlueprint:Pt(c),x:n,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:f,maxHp:Gd(l,d),turretPivot:{x:0,y:l.size.y*ue,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,selfDestructBy:null,pointDefense:u,human:o,variant:e}}function Qm(t,e){const n=Math.cos(t.heading),i=Math.sin(t.heading);return[t.x+e[0]*n+e[2]*i,e[1],t.z-e[0]*i+e[2]*n]}function Nc(t,e){const n=Math.cos(t.heading),i=Math.sin(t.heading),s=e[0]-t.x,r=e[2]-t.z;return[s*n-r*i,e[1],s*i+r*n]}function Wr(t,e){const n=Math.cos(t.gunPitch),i=Math.sin(t.gunPitch),s=e[1]*n+e[2]*i,r=-e[1]*i+e[2]*n,o=Math.cos(t.turretYaw),a=Math.sin(t.turretYaw),c=e[0]*o+r*a,l=-e[0]*a+r*o;return Qm(t,[c+t.turretPivot.x,s+t.turretPivot.y,l+t.turretPivot.z])}function e0(t,e){const n=Nc(t,e),i=n[0]-t.turretPivot.x,s=n[1]-t.turretPivot.y,r=n[2]-t.turretPivot.z,o=Math.cos(t.turretYaw),a=Math.sin(t.turretYaw),c=i*o-r*a,l=i*a+r*o,d=Math.cos(t.gunPitch),f=Math.sin(t.gunPitch);return[c,s*d-l*f,s*f+l*d]}function Xu(t){const e=t.heading+t.turretYaw,n=Math.cos(t.gunPitch);return[n*Math.sin(e),Math.sin(t.gunPitch),n*Math.cos(e)]}function t0(t,e,n,i){const s=_c(t),r=Ri(e.throttle,-1,1)*t.stats.topSpeed*OE(s.drive),o=t.stats.accel*BE(s.drive)*n;t.speed+=Ri(r-t.speed,-o,o),t.heading+=Ri(e.turn,-1,1)*t.stats.turnRate*HE(s.drive)*n,t.x+=Math.sin(t.heading)*t.speed*n,t.z+=Math.cos(t.heading)*t.speed*n;const a=i-1.5;t.x=Ri(t.x,-a,a),t.z=Ri(t.z,-a,a),t.turretYaw+=Ri(e.turretYaw,-1,1)*t.stats.turretSlew*GE(s.weapon)*n,t.gunPitch=Ri(t.gunPitch+Ri(e.gunPitch,-1,1)*WE*n,Zm,jm)}const wh=[[".HHH.","HHHHH","HHCHH","HHHHH",".HHH."],["HHHHH","HHHHH","HHHHH","HHHHH","HHHHH"],[".HHH.","HHHHH","HHHHH","HHHHH",".HHH."]],Ph=[["..G..",".GGG.","GGGGG",".GGG.","..G..","..G..","..G..","..G..","..G.."],[".....","..G..","..G..","..G..","..G..","..G..","..G..","..G..","....."]];function n0(t,e,n,i,s){const r=Pt(wh),o=Pt(Ph);return{id:t,team:e,hull:r,turret:o,hullBlueprint:Pt(wh),turretBlueprint:Pt(Ph),x:n,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:{mass:1,topSpeed:0,accel:0,turnRate:0,turretSlew:1.6,fireRateMul:1,damageTakenMul:1},maxHp:Gd(r,o),turretPivot:{x:0,y:r.size.y*ue,z:0},alive:!0,cooldown:0,spawnTick:-1e3,selfDestructTick:null,selfDestructBy:null,stationary:!0}}const Er=17,Dl=5;function $E(t,e,n){const i=(Er-1)/2;for(let s=0;s<Er;s++)for(let r=0;r<Er;r++){const o=r-i,a=s-i;o*o+a*a<=n*n&&ts(t,r,e,s,{type:"hull",hp:Go.hull})}}function ZE(){const t=Uc({x:Er,y:40,z:Er}),e=Math.floor((Er-Dl)/2);for(let n=e;n<e+Dl;n++)for(let i=e;i<e+Dl;i++)for(let s=0;s<=18;s++)ts(t,i,s,n,{type:"hull",hp:Go.hull});for(let n=14;n<40;n++){const i=(n-14)/25;$E(t,n,Math.max(1,Math.round(8*(1-i))))}return t.rev=1,t}function jE(t){return ZE()}const JE=[{kind:"pine",x:24,z:30},{kind:"pine",x:-38,z:12},{kind:"pine",x:60,z:-45},{kind:"pine",x:-70,z:-60},{kind:"pine",x:10,z:-90},{kind:"pine",x:95,z:70},{kind:"pine",x:-110,z:85},{kind:"pine",x:-15,z:55},{kind:"pine",x:45,z:80},{kind:"pine",x:-60,z:-20},{kind:"pine",x:80,z:-10},{kind:"pine",x:-95,z:-105},{kind:"pine",x:130,z:20}],QE=[["HHHHHHHHHH"],["HHHHHHHHHH"],["HHHHHHHHHH"]],e1=Array.from({length:12},()=>["H".repeat(40),"H".repeat(40),"H".repeat(40)]),t1=Array.from({length:12},()=>Array(40).fill("HHH")),n1=[["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH"]],i1=[["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"]],s1=[["HHHH","HAAH","HAAH","HHHH"],["HHHH","HAAH","HAAH","HHHH"]],r1=[["HH.","HHH",".HH"],["HH.",".H.","..."]],o1=[["H"],["H"],["H"],["G"]];function Dh(t){const e=t===9,n=e?11:6,i=Uc({x:t,y:n,z:3}),s=(t-1)/2,r=(l,d,f)=>{ts(i,l,d,f,{type:"scanner",hp:Go.scanner})};for(let l=0;l<3;l++)for(let d=s-1;d<=s+1;d++)r(d,0,l);const o=e?4:2;for(let l=1;l<=o;l++)r(s,l,1);const a=e?7:3,c=e?3.6:2;for(let l=0;l<n;l++)for(let d=0;d<t;d++){const f=d-s,u=l-a,h=Math.hypot(f,u);h>c||(r(d,l,1),h>c-1.2&&r(d,l,2))}return r(s,a,2),i.rev=1,i}const a1=Array.from({length:12},()=>["H".repeat(60),"H".repeat(60),"H".repeat(60)]),c1=Array.from({length:12},()=>Array(60).fill("HHH")),l1=Array.from({length:12},()=>["H".repeat(100),"H".repeat(100),"H".repeat(100)]),u1=Array.from({length:12},()=>Array(100).fill("HHH"));function d1(t){switch(t){case"mazeWallX":return Pt(a1);case"mazeWallZ":return Pt(c1);case"mazeWallX30":return Pt(l1);case"mazeWallZ30":return Pt(u1);case"wall":return Pt(QE);case"baseWallX":return Pt(e1);case"baseWallZ":return Pt(t1);case"bunker":return Pt(n1);case"tower":return Pt(i1);case"depot":return Pt(s1);case"rocks":return Pt(r1);case"scan":return Dh(9);case"beacon":return Dh(5);case"pylon":return Pt(o1);case"pine":return jE()}}function $n(t,e,n,i,s,r=!1){return{id:t,kind:e,grid:d1(e),x:n,z:i,owner:s,indestructible:r}}function i0(t,e){const n=[];for(let i=0;i<t.size.z;i++)for(let s=0;s<t.size.y;s++)for(let r=0;r<t.size.x;r++){const o=Wt(t,r,s,i);if(!o)continue;(e==="hull"?o.type==="core":e==="turret"?o.type==="gun":s===0)&&n.push([r,s,i])}return n}const f1=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function Ja(t,e,n,i=1/0){if(e.length===0){const f=[];for(let u=0;u<t.size.z;u++)for(let h=0;h<t.size.y;h++)for(let m=0;m<t.size.x;m++){const v=Wt(t,m,h,u);v&&(f.length<i&&(f.push([m,h,u]),n&&n.push(v.type)),ts(t,m,h,u,null))}return f}const s=t.size.x,r=t.size.y,o=t.size.z,a=new Uint8Array(s*r*o),c=(f,u,h)=>f+u*s+h*s*r,l=[];for(const f of e){const u=f[0],h=f[1],m=f[2];if(u<0||h<0||m<0||u>=s||h>=r||m>=o)continue;const v=c(u,h,m);a[v]||(a[v]=1,l.push(v))}for(;l.length;){const f=l.pop(),u=f%s,h=Math.floor(f/s)%r,m=Math.floor(f/(s*r));for(const v of f1){const x=u+v[0],p=h+v[1],S=m+v[2];if(x<0||p<0||S<0||x>=s||p>=r||S>=o)continue;const y=c(x,p,S);a[y]||!t.cells[y]||(a[y]=1,l.push(y))}}const d=[];for(let f=0;f<o;f++)for(let u=0;u<r;u++)for(let h=0;h<s;h++){const m=c(h,u,f);!t.cells[m]||a[m]||(d.length<i&&(d.push([h,u,f]),n&&n.push(t.cells[m].type)),ts(t,h,u,f,null))}return d}function zo(t,e,n,i,s=!1){const r=ue,o=[e[0]/r+t.size.x/2,e[1]/r,e[2]/r+t.size.z/2],a=[n[0]/r,n[1]/r,n[2]/r];if(a[0]===0&&a[1]===0&&a[2]===0)return[];let c=0,l=i;for(let p=0;p<3;p++){const y=p===0?t.size.x:p===1?t.size.y:t.size.z;if(Math.abs(a[p])<1e-12){if(o[p]<0||o[p]>y)return[];continue}let M=(0-o[p])/a[p],R=(y-o[p])/a[p];if(M>R&&([M,R]=[R,M]),M>c&&(c=M),R<l&&(l=R),c>l)return[]}if(l<0)return[];const d=Math.min(i,l),f=[Math.floor(o[0]),Math.floor(o[1]),Math.floor(o[2])],u=[a[0]>0?1:a[0]<0?-1:0,a[1]>0?1:a[1]<0?-1:0,a[2]>0?1:a[2]<0?-1:0],h=[a[0]!==0?Math.abs(1/a[0]):1/0,a[1]!==0?Math.abs(1/a[1]):1/0,a[2]!==0?Math.abs(1/a[2]):1/0],m=[0,1,2].map(p=>a[p]===0?1/0:((u[p]>0?f[p]+1:f[p])-o[p])/a[p]),v=[];let x=0;for(let p=0;p<1024&&!(x>d||Od(t,f[0],f[1],f[2])&&Wt(t,f[0],f[1],f[2])&&(v.push({cell:[f[0],f[1],f[2]],t:x}),s));p++){const S=m[0]<=m[1]?m[0]<=m[2]?0:2:m[1]<=m[2]?1:2;x=m[S],f[S]+=u[S],m[S]+=h[S]}return v}const Wd=120,s0=.9,h1=6,p1=1,r0=2.5,o0=3,a0=400,m1=72,Qa=4096,Mc=36e3,c0=7200,g1=45,x1={hull:2,tread:2,gun:1.5,engine:2,core:3,ammo:1,scanner:5},l0=7,v1=6,Ll=4,Ps=9,ko=6.5,_1=7,Lh=100,Ih=12,M1=6,y1=2400,S1=3,E1=8,u0=600,T1=8,b1=8,A1=180,R1=60,C1=5;function ec(t){const e=Math.max(0,Math.min(t,C1));return A1+e*R1}const w1=30,d0=150,P1=300,qu=180,D1=120;function ys(t,e){const n=e.human===!0&&t.bomber?.playerControlled===!0&&t.bomber.owner===e.id;return e.alive&&t.tick-e.spawnTick>=D1&&!n}function Xd(t,e,n){let i=t.incomingFire.get(e);i||(i=new Map,t.incomingFire.set(e,i)),i.set(n,t.tick)}function f0(t,e,n=qu){const i=t.incomingFire.get(e);return i?[...i.entries()].filter(([,s])=>t.tick-s<=n).map(([s])=>s):[]}function zs(t,e,n){const i=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return!0;const r=[i[0]/s,i[1]/s,i[2]/s];for(const o of t.structures){if(o.grid.cells.every(c=>!c))continue;const a=[e[0]-o.x,e[1],e[2]-o.z];if(zo(o.grid,a,r,s,!0).length)return!1}return!0}function L1(t,e,n,i,s){let r=i,o="max";if(n[1]<-1e-6){const a=-e[1]/n[1];a>=0&&a<r&&(r=a,o="ground")}for(const a of t.structures){if(a.grid.cells.every(d=>!d))continue;const c=[e[0]-a.x,e[1],e[2]-a.z],l=zo(a.grid,c,n,r,!0);l.length&&l[0].t<r&&(r=l[0].t,o="grid")}for(const a of t.tanks)if(!(!a.alive||a.id===s))for(const c of["hull","turret"]){const l=c==="hull"?a.hull:a.turret,d=c==="hull"?Nc:e0,f=d(a,e),u=I1(d(a,[e[0]+n[0],e[1]+n[1],e[2]+n[2]]),f),h=zo(l,f,u,r,!0);h.length&&h[0].t<r&&(r=h[0].t,o="grid")}return{pos:[e[0]+n[0]*r,e[1]+n[1]*r,e[2]+n[2]*r],hit:o}}const I1=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]];function no(t,e,n,i){let s=t.awareness.get(e.id);s||(s=new Map,t.awareness.set(e.id,s)),s.set(n.id,{x:n.x,z:n.z,heading:n.heading,turretYaw:n.turretYaw,tick:t.tick,source:i})}function h0(t){for(const s of t.structures)s.untilTick===void 0||t.tick<s.untilTick||s.grid.cells.some(Boolean)&&(s.grid.cells.fill(null),s.grid.rev++);for(const[s,r]of t.incomingFire){for(const[o,a]of r)t.tick-a>qu&&r.delete(o);r.size||t.incomingFire.delete(s)}const e=t.tanks.filter(s=>s.alive),n=(s,r)=>t.mode==="ffa"?s.id!==r.id:s.team!==r.team,i=t.tick%6===0;for(const s of e){let r=t.awareness.get(s.id);r||(r=new Map,t.awareness.set(s.id,r));for(const[o,a]of r){const c=a.source==="gunfire"||a.source==="ping"?qu:P1;t.tick-a.tick>c&&r.delete(o)}if(!(t.stormUntil>t.tick))for(const o of t.tanks){if(o.id===s.id||!n(s,o)||!ys(t,o))continue;const a=Math.hypot(o.x-s.x,o.z-s.z);a<=w1?no(t,s,o,"proximity"):i&&a<=d0&&zs(t,[s.x,1.2,s.z],[o.x,1.2,o.z])&&no(t,s,o,"los")}}for(const s of t.events)if(s.kind==="fire"){const r=t.tanks.find(o=>o.id===s.owner);if(!r||!ys(t,r))continue;for(const o of e){if(o.id===r.id||!n(o,r))continue;no(t,o,r,"gunfire");const a=[o.x-s.pos[0],1.2-s.pos[1],o.z-s.pos[2]],c=Math.max(0,Math.min(120,a[0]*s.dir[0]+a[1]*s.dir[1]+a[2]*s.dir[2]));Math.hypot(a[0]-s.dir[0]*c,a[1]-s.dir[1]*c,a[2]-s.dir[2]*c)<3.5&&(t.threats.set(o.id,{tick:t.tick,from:r.id}),Xd(t,o.id,r.id))}}else if(s.kind==="scanPing"&&s.owner===void 0)for(const r of e)for(const o of t.tanks)o.id!==r.id&&n(r,o)&&ys(t,o)&&no(t,r,o,"ping");if(t.tick%PE===0)for(const s of t.structures){if(s.kind!=="beacon"||s.owner===void 0||!s.grid.cells.some(Boolean))continue;const r=t.tanks.find(a=>a.id===s.owner&&a.alive);if(!r)continue;const o=t.mode==="tdm"||t.mode==="coop"?t.tanks.filter(a=>a.alive&&a.team===r.team):[r];for(const a of t.tanks)if(ys(t,a)&&!(Math.hypot(a.x-s.x,a.z-s.z)>wE))for(const c of o)c.id===a.id||!n(c,a)||no(t,c,a,"ping");t.events.push({kind:"scanPing",owner:s.owner,pos:[s.x,.5,s.z]})}}function p0(t,e){const n=t.bases.find(r=>r.team===e)??t.bases[0];if(!n)return{x:0,z:0,heading:0};const i=n.stages[0],s=i?Math.atan2(i.x-n.spawnX,i.z-n.spawnZ):0;for(let r=0;r<30;r++){const o=t.rng.next()*Math.PI*2,a=1+t.rng.next()*6,c=Math.max(-190,Math.min(190,n.spawnX+Math.sin(o)*a)),l=Math.max(-190,Math.min(190,n.spawnZ+Math.cos(o)*a));let d=!0;for(const f of t.structures){if(!f.grid.cells.some(m=>m))continue;const u=f.grid.size.x*ue/2+2.5,h=f.grid.size.z*ue/2+2.5;if(Math.abs(c-f.x)<u&&Math.abs(l-f.z)<h){d=!1;break}}if(d&&!t.tanks.some(f=>f.alive&&Math.hypot(f.x-c,f.z-l)<4))return{x:c,z:l,heading:s}}return{x:n.spawnX,z:n.spawnZ,heading:s}}const m0=[{x:-170,z:0},{x:170,z:0},{x:0,z:-170},{x:0,z:170},{x:-120,z:-120},{x:120,z:-120},{x:-120,z:120},{x:120,z:120}];function g0(t){let e=null,n=-1/0;for(const s of t.spawns){let r=!0;for(const a of t.structures){if(!a.grid.cells.some(d=>d))continue;const c=a.grid.size.x*ue/2+3,l=a.grid.size.z*ue/2+3;if(Math.abs(s.x-a.x)<c&&Math.abs(s.z-a.z)<l){r=!1;break}}if(!r)continue;for(const a of t.mines)if(Math.hypot(s.x-a.x,s.z-a.z)<7){r=!1;break}if(!r)continue;for(const a of t.caltrops)if(Math.hypot(s.x-a.x,s.z-a.z)<a.radius+2){r=!1;break}if(!r)continue;let o=1/0;for(const a of t.tanks)a.alive&&(o=Math.min(o,Math.hypot(a.x-s.x,a.z-s.z)));o>n&&(n=o,e={x:s.x,z:s.z,heading:s.heading})}const i=t.spawns[0]??{x:0,z:0,heading:0};return e??i}function ki(t,e){if(e.untilTick!==void 0&&t.tick>=e.untilTick||e.charges!==void 0&&e.charges<=0)return!1;if(e.kind==="shield")return!0;const n=t.structures.find(s=>s.id===e.pylonA),i=t.structures.find(s=>s.id===e.pylonB);return!!n&&!!i&&n.grid.cells.some(s=>s)&&i.grid.cells.some(s=>s)}function z1(t,e,n,i){if(e[1]>t.height||e[1]+n[1]*i<0)return null;const s=t.bx-t.ax,r=t.bz-t.az,o=n[0]*r-n[2]*s;if(Math.abs(o)<1e-9)return null;const a=t.ax-e[0],c=t.az-e[2],l=(a*r-c*s)/o,d=(a*n[2]-c*n[0])/o;return l<0||l>i||d<0||d>1?null:l}function k1(t,e,n,i){const s=t.bx-t.ax,r=t.bz-t.az,o=s*s+r*r;let a=((e-t.ax)*s+(n-t.az)*r)/o;a=Math.max(0,Math.min(1,a));const c=t.ax+s*a,l=t.az+r*a,d=e-c,f=n-l,u=Math.hypot(d,f);if(u>=i||u<1e-9)return null;const h=(i-u)/u;return{x:d*h,z:f*h}}const Ui={slow:{speedMul:.9,slew:1.4,thinkTicks:24,err:.105,cooldown:[.9,1.2],range:[60,100],turretShotChance:.1},super:{speedMul:1.2,slew:2.094,thinkTicks:15,err:.035,cooldown:[.6,.9],range:[40,80],turretShotChance:.15},turret:{speedMul:0,slew:1.6,thinkTicks:15,err:.03,cooldown:[.9,1.3],range:[0,50],turretShotChance:.2}};function Fc(t,e=!1){return{kind:t,mode:"patrol",targetId:null,playerTracker:e,aim:null,aimY:.45,patrolGoal:null,investigateGoal:null,searchCenter:null,searchUntilTick:0,coverGoal:null,coverStructureId:null,nextCoverSeekTick:0,orbitAngle:null,orbitDirection:1,nextOrbitTick:0,fleeGoal:null,nextFleeSeekTick:0,avoidGoal:null,reposition:null,objective:null,path:[],pathGoal:null,pathTick:-9999,nextThink:0,lastTargetSwitchTick:-9999,stuckTicks:0,lastThrottle:0,lastShotTick:-9999,shotsAtContact:0,lastX:0,lastZ:0,debug:{intent:null,los:!1,err:0,evading:!1,outnumbered:!1,leash:!1}}}const nt=(t,e,n)=>t<e?e:t>n?n:t,lr=(t,e)=>Math.atan2(e.x-t.x,e.z-t.z),fi=t=>{for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t},Dt=(t,e)=>Math.hypot(t.x-e.x,t.z-e.z),tc=t=>t.id*37%9-4,Pn=2.4,Ss=24,ci=Math.ceil(380/Ss),zh=new WeakMap;function Vo(t){const e=zh.get(t);if(e&&e.tick===t.tick)return e.list;const n=t.structures.filter(i=>i.grid.cells.some(s=>s));return zh.set(t,{tick:t.tick,list:n}),n}const kh=new WeakMap;function U1(t){const e=kh.get(t);if(e&&e.tick===t.tick)return e.buckets;const n=Array.from({length:ci*ci},()=>[]);for(const i of Vo(t)){const s=i.grid.size.x*ue/2+Pn,r=i.grid.size.z*ue/2+Pn,o=nt(Math.floor((i.x-s+190)/Ss),0,ci-1),a=nt(Math.floor((i.x+s+190)/Ss),0,ci-1),c=nt(Math.floor((i.z-r+190)/Ss),0,ci-1),l=nt(Math.floor((i.z+r+190)/Ss),0,ci-1);for(let d=c;d<=l;d++)for(let f=o;f<=a;f++)n[d*ci+f].push(i)}return kh.set(t,{tick:t.tick,buckets:n}),n}function qd(t,e,n,i,s){if(Math.abs(n)>t.arenaHalf-s||Math.abs(i)>t.arenaHalf-s)return!0;const r=s===Pn?U1(t)[nt(Math.floor((i+190)/Ss),0,ci-1)*ci+nt(Math.floor((n+190)/Ss),0,ci-1)]:e;for(const o of r){const a=o.grid.size.x*ue/2+s,c=o.grid.size.z*ue/2+s;if(Math.abs(n-o.x)<a&&Math.abs(i-o.z)<c)return!0}return!1}function x0(t,e,n,i=Pn){return qd(t,Vo(t),e,n,i)||_0(t,e,n,i)}const Uh=new WeakMap;function v0(t){const e=Uh.get(t);if(e&&e.tick===t.tick)return e.list;const n=[];if(t.hardMode){for(const i of t.mines)t.tick<i.untilTick&&n.push({x:i.x,z:i.z,radius:Nd+.8});for(const i of t.caltrops)t.tick<i.untilTick&&n.push({x:i.x,z:i.z,radius:qm+.6});for(const i of t.lavaPools)t.tick<i.untilTick&&n.push({x:i.x,z:i.z,radius:i.radius+.6});for(const i of t.telegraphs)t.tick<i.impactTick&&n.push({x:i.x,z:i.z,radius:i.radius+.8})}return Uh.set(t,{tick:t.tick,list:n}),n}function _0(t,e,n,i=Pn){if(!t.hardMode)return!1;for(const s of v0(t)){const r=s.radius+i,o=e-s.x,a=n-s.z;if(o*o+a*a<r*r)return!0}return!1}function ks(t,e,n,i=Pn,s=Vo(t)){const r=Dt(e,n),o=Math.max(1,Math.ceil(r/2));for(let a=1;a<=o;a++){const c=a/o,l=e.x+(n.x-e.x)*c,d=e.z+(n.z-e.z)*c;if(qd(t,s,l,d,i)||_0(t,l,d,i))return!1}return!0}function N1(t,e,n,i){const s=i.x-n.x,r=i.z-n.z,o=Math.hypot(s,r);if(o<.001)return i;const a=tc(e)*1.1,c={x:i.x+-r/o*a,z:i.z+s/o*a};return ks(t,n,c)?c:i}function F1(t,e){let n=0;for(const i of t.tanks){if(i.id===e.id||!i.alive||i.team!==e.team)continue;const s=i.x-e.x,r=i.z-e.z,o=Math.hypot(s,r);if(o<.1||o>7)continue;const a=fi(Math.atan2(s,r)-e.heading);Math.abs(a)>=.8||(n+=a>0?-.35:.35)}return nt(n,-.5,.5)}function Nh(t,e,n,i,s){const r=lr(e,n),o=Vo(t);if(ks(t,e,n,Pn,o)){const d=fi(r+F1(t,e)-e.heading);s.turn=Math.abs(d)<.025?0:nt(d*1.6,-1,1),s.throttle=Math.abs(d)>1.1?Math.min(i,.2):i;return}let a=null;const c=[0,.35,-.35,.7,-.7,1.05,-1.05,1.4,-1.4,1.75,-1.75,2.1,-2.1];for(const d of c){const f=r+d,u={x:e.x+Math.sin(f)*7,z:e.z+Math.cos(f)*7};if(qd(t,o,u.x,u.z,Pn)||!ks(t,e,u,Pn,o))continue;const h=Math.abs(d)*1.4-Math.cos(fi(f-r))*.5;(!a||h<a.score)&&(a={angle:f,score:h})}if(!a){const d=fi(r+Math.PI-e.heading);s.turn=nt(d*1.6,-1,1),s.throttle=-.35;return}const l=fi(a.angle-e.heading);s.turn=Math.abs(l)<.025?0:nt(l*1.6,-1,1),s.throttle=Math.abs(l)>1.1?Math.min(i*.7,.2):i*.75}function O1(t,e,n){const i=t.awareness.get(e.id);if(!i)return null;const s=[];for(const[f,u]of i){const h=t.tanks.find(x=>x.id===f);if(!h||!ys(t,h))continue;const m=Dt(e,h)<=d0&&zs(t,[e.x,1.2,e.z],[h.x,1.2,h.z]),v=m?Dt(e,h):Dt(e,u);n.kind==="turret"&&v>Ui.turret.range[1]||s.push({id:f,k:u,target:h,visual:m,distance:v})}const r=s.find(f=>f.id===n.targetId),o=s.filter(f=>f.visual);if(t.hardMode){if(o.length){let u=o[0];for(const h of o)h.distance<u.distance&&(u=h);return r?.visual&&r.distance<=u.distance+4?r:u}if(!s.length)return null;let f=s[0];for(const u of s)u.distance<f.distance&&(f=u);return f}const a=t.threats.get(e.id);if(a&&t.tick-a.tick<360){const f=s.find(u=>u.id===a.from);if(f&&(f.visual||!o.length))return f}const c=new Set(f0(t,e.id));if(c.size>1){n.debug.outnumbered=!0;const f=s.filter(m=>c.has(m.id)),u=f.filter(m=>m.visual);if(r?.visual&&!u.length)return r;if(r?.visual&&u.some(m=>m.id===r.id)){const m=[...u].sort((x,p)=>x.distance-p.distance)[0],v=t.tick-n.lastTargetSwitchTick<60;return!m||v||m.distance+12>=r.distance?r:m}const h=[...u.length?u:f].sort((m,v)=>m.distance-v.distance)[0];if(h)return h}n.debug.outnumbered=!1;const l=f=>t.tanks.find(u=>u.id===f)?.human===!0;if(n.playerTracker){const f=s.find(u=>l(u.id));if(f)return f}return r&&t.tick-n.lastTargetSwitchTick<180?r:s.filter(f=>!l(f.id)).sort((f,u)=>u.k.tick-f.k.tick)[0]??s.sort((f,u)=>u.k.tick-f.k.tick)[0]??null}const Gt=4,Vt=-190,$e=Math.ceil((190-Vt)/Gt),Fh=new WeakMap;function H1(t){const e=Fh.get(t);if(e&&t.tick-e.tick<60)return e.blocked;const n=new Uint8Array($e*$e),i=Vo(t),s=t.arenaHalf-Pn;for(let r=0;r<$e;r++){const o=Vt+(r+.5)*Gt,a=Math.abs(o)>s;for(let c=0;c<$e;c++){const l=Vt+(c+.5)*Gt;(a||Math.abs(l)>s)&&(n[r*$e+c]=1)}}for(const r of i){const o=r.grid.size.x*ue/2+Pn,a=r.grid.size.z*ue/2+Pn,c=nt(Math.floor((r.x-o-Vt)/Gt),0,$e-1),l=nt(Math.floor((r.x+o-Vt)/Gt),0,$e-1),d=nt(Math.floor((r.z-a-Vt)/Gt),0,$e-1),f=nt(Math.floor((r.z+a-Vt)/Gt),0,$e-1);for(let u=d;u<=f;u++){const h=Vt+(u+.5)*Gt;if(!(Math.abs(h-r.z)>=a))for(let m=c;m<=l;m++){const v=Vt+(m+.5)*Gt;Math.abs(v-r.x)<o&&(n[u*$e+m]=1)}}}if(t.hardMode)for(const r of v0(t)){const o=r.radius+Pn,a=nt(Math.floor((r.x-o-Vt)/Gt),0,$e-1),c=nt(Math.floor((r.x+o-Vt)/Gt),0,$e-1),l=nt(Math.floor((r.z-o-Vt)/Gt),0,$e-1),d=nt(Math.floor((r.z+o-Vt)/Gt),0,$e-1);for(let f=l;f<=d;f++){const u=Vt+(f+.5)*Gt;for(let h=a;h<=c;h++){const v=Vt+(h+.5)*Gt-r.x,x=u-r.z;v*v+x*x<o*o&&(n[f*$e+h]=1)}}}return Fh.set(t,{tick:t.tick,blocked:n}),n}function Oh(t,e){const n=nt(Math.floor((t-Vt)/Gt),0,$e-1);return nt(Math.floor((e-Vt)/Gt),0,$e-1)*$e+n}function Hh(t,e){if(!t[e])return e;const n=e%$e,i=Math.floor(e/$e);for(let s=1;s<=6;s++)for(let r=-s;r<=s;r++)for(let o=-s;o<=s;o++){if(Math.abs(o)!==s&&Math.abs(r)!==s)continue;const a=n+o,c=i+r;if(a<0||c<0||a>=$e||c>=$e)continue;const l=c*$e+a;if(!t[l])return l}return null}const B1=new Float32Array($e*$e),G1=new Float32Array($e*$e),V1=new Int32Array($e*$e),W1=new Uint8Array($e*$e);let X1=[];function q1(t,e,n){const i=H1(t),s=Hh(i,Oh(e.x,e.z)),r=Hh(i,Oh(n.x,n.z));if(s===null||r===null)return[];if(s===r)return[n];const o=B1.fill(1/0),a=G1.fill(1/0),c=V1.fill(-1),l=W1.fill(0),d=X1;d.length=0;const f=r%$e,u=Math.floor(r/$e),h=p=>{const S=Math.abs(p%$e-f),y=Math.abs(Math.floor(p/$e)-u);return Math.max(S,y)+.4142*Math.min(S,y)},m=p=>{d.push(p);let S=d.length-1;for(;S>0;){const y=S-1>>1;if(a[d[y]]<=a[d[S]])break;[d[y],d[S]]=[d[S],d[y]],S=y}},v=()=>{const p=d[0],S=d.pop();if(d.length){d[0]=S;let y=0;for(;;){const M=y*2+1,R=M+1;let C=y;if(M<d.length&&a[d[M]]<a[d[C]]&&(C=M),R<d.length&&a[d[R]]<a[d[C]]&&(C=R),C===y)break;[d[y],d[C]]=[d[C],d[y]],y=C}}return p};o[s]=0,a[s]=h(s),m(s);let x=0;for(;d.length&&x++<18e3;){const p=v();if(l[p])continue;if(l[p]=1,p===r){const M=[];for(let I=p;I!==-1;I=c[I])M.push(I);M.reverse();const R=M.map(I=>({x:Vt+(I%$e+.5)*Gt,z:Vt+(Math.floor(I/$e)+.5)*Gt})),C=[];let P=0;for(;P<R.length-1;){let I=P+1;const T=Math.min(R.length-1,P+12);for(let b=T;b>P;b--)if(ks(t,R[P],R[b])){I=b;break}C.push(R[I]),P=I}return C}const S=p%$e,y=Math.floor(p/$e);for(let M=-1;M<=1;M++)for(let R=-1;R<=1;R++){if(R===0&&M===0)continue;const C=S+R,P=y+M;if(C<0||P<0||C>=$e||P>=$e)continue;const I=P*$e+C;if(i[I]||l[I]||R!==0&&M!==0&&(i[y*$e+C]||i[P*$e+S]))continue;const T=R!==0&&M!==0?1.4142:1;o[p]+T>=o[I]||(c[I]=p,o[I]=o[p]+T,a[I]=o[I]+h(I),m(I))}}return[]}function Y1(t,e,n,i,s,r){if((!n.path.length||t.tick-n.pathTick>15)&&ks(t,e,i)){n.path=[],n.pathGoal=null,Nh(t,e,i,s,r);return}for((!n.pathGoal||Dt(n.pathGoal,i)>4||t.tick-n.pathTick>120)&&(n.path=q1(t,e,i),n.pathGoal={x:i.x,z:i.z},n.pathTick=t.tick);n.path.length&&Dt(e,n.path[0])<2.5;)n.path.shift();Nh(t,e,N1(t,e,e,n.path[0]??i),s,r)}function Yu(t,e){let n={x:e.x,z:e.z};for(let i=0;i<12;i++){const s=t.rng.next()*Math.PI*2,r=45+t.rng.next()*65;if(n={x:nt(e.x+Math.sin(s)*r,-190,190),z:nt(e.z+Math.cos(s)*r,-190,190)},!x0(t,n.x,n.z)&&ks(t,e,n))break}return n}function K1(t,e){let n={x:e.x,z:e.z};for(let i=0;i<5;i++){const s=t.rng.next()*Math.PI*2,r=18+t.rng.next()*22;if(n={x:nt(e.x+Math.sin(s)*r,-190,190),z:nt(e.z+Math.cos(s)*r,-190,190)},!x0(t,n.x,n.z))break}return n}function $1(t){const e=t.kind==="pine",n=(e?1.5:t.grid.size.x*ue)/2+2.2,i=(e?1.5:t.grid.size.z*ue)/2+2.2,s=nt(Math.ceil(t.grid.size.x*ue/4),2,4),r=nt(Math.ceil(t.grid.size.z*ue/4),2,4),o=[];for(let a=0;a<=s;a++){const c=-n+2*n*a/s;o.push({x:t.x+c,z:t.z-i},{x:t.x+c,z:t.z+i})}for(let a=1;a<r;a++){const c=-i+2*i*a/r;o.push({x:t.x-n,z:t.z+c},{x:t.x+n,z:t.z+c})}return o.map(a=>({x:nt(a.x,-190,190),z:nt(a.z,-190,190)}))}function M0(t,e,n){return t.structures.some(i=>{if(i.id===n||!i.grid.cells.some(o=>o))return!1;const s=i.grid.size.x*ue/2+1.7,r=i.grid.size.z*ue/2+1.7;return Math.abs(e.x-i.x)<s&&Math.abs(e.z-i.z)<r})}function Bh(t,e,n){return!zs(t,[n.x,1.2,n.z],[e.x,.45,e.z])}function Z1(t,e,n){for(const[i,s]of t.brains){if(i===e.id||s.coverStructureId!==n)continue;const r=t.tanks.find(o=>o.id===i);if(r?.alive&&(t.mode==="ffa"||r.team===e.team))return!0}return!1}function j1(t,e,n,i,s){const r=(i[0]+i[1])/2,o=s.length?s:[n];let a=null,c=1/0;for(const l of t.structures)if(!(!l.grid.cells.some(d=>d)||Dt(e,l)>55||Z1(t,e,l.id)))for(const d of $1(l)){const f=Dt(e,d),u=Dt(n,d);if(f>45||u<i[0]-15||u>i[1]+15||M0(t,d,l.id)||!zs(t,[d.x,1.2,d.z],[n.x,.45,n.z])||!Bh(t,d,n))continue;const h=o.filter(v=>Bh(t,d,v)).length,m=f+Math.abs(u-r)*.7-h*4;m<c&&(c=m,a={x:d.x,z:d.z,structureId:l.id})}return a}function J1(t,e,n){const s=Ui[e.kind].turretShotChance*(t.tanks.find(r=>r.id===n)?.human?.5:1);e.aimY=t.rng.next()<s?1.2:.45+t.rng.next()*.12}function Gh(t,e,n){return t.mapId!=="maze"?480:Math.min(5e3,Math.max(900,Math.ceil(Dt(e,n)*24)))}function Q1(t){const{x:e,y:n,z:i}=t.grid.size;for(let s=0;s<n;s++)for(let r=0;r<i;r++)for(let o=0;o<e;o++)if(Wt(t.grid,o,s,r))return{x:t.x+(o-e/2+.5)*ue,z:t.z+(r-i/2+.5)*ue,y:(s+.5)*ue};return{x:t.x,z:t.z,y:1.2}}function eT(t,e){if(t.mode!=="tdm"||e.team<0||e.team>1)return null;const n=t.teamOrders.get(e.team);if(n?.order==="follow"){const c=t.tanks.find(l=>l.id===n.sourceId&&l.alive);if(c){const l=tc(e)*1.4,d=9;return{x:nt(c.x-Math.sin(c.heading)*d+Math.cos(c.heading)*l,-190,190),z:nt(c.z-Math.cos(c.heading)*d-Math.sin(c.heading)*l,-190,190),holdRadius:4,siegeId:null,aim:null}}}if(n?.order==="defend"){const c=t.bases.find(d=>d.team===e.team),l=c?t.captures.find(d=>d.baseTeam===c.team):void 0;if(c&&l&&l.stage<c.stages.length){const d=c.stages[l.stage];return{x:d.x,z:d.z+tc(e)*.8,holdRadius:5,siegeId:null,aim:null}}}const i=t.bases.find(c=>c.team!==e.team);if(!i)return null;const s=t.captures.find(c=>c.baseTeam===i.team);if(!s||s.stage>=i.stages.length)return null;const r=i.stages[s.stage],o=t.fences.find(c=>c.kind==="gate"&&c.passTeam===i.team);if(o&&ki(t,o)){const c=[o.pylonA,o.pylonB].map(l=>t.structures.find(d=>d.id===l)).filter(l=>!!l&&l.grid.cells.some(Boolean));if(c.length){const l=c.sort((m,v)=>Dt(e,m)-Dt(e,v))[0],d=-l.x,f=-l.z,u=Math.hypot(d,f)||1,h=12;return{x:l.x+d/u*h,z:l.z+f/u*h,holdRadius:2.5,siegeId:l.id,aim:Q1(l)}}}const a=tc(e)*1.2;return{x:r.x,z:r.z+a,holdRadius:Math.max(2.5,r.radius*.6),siegeId:null,aim:null}}function Vh(t,e,n,i,s){t.aim={x:t.aim?t.aim.x+(e-t.aim.x)*s:e,z:t.aim?t.aim.z+(n-t.aim.z)*s:n,y:i}}function y0(t,e,n){const i={throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1};if(t.tick<e.nextThink)return or(t,e,n,i);e.nextThink=t.tick+(t.hardMode?Math.max(4,Math.round(Ui[e.kind].thinkTicks*.4)):Ui[e.kind].thinkTicks);const s=Dt(n,{x:e.lastX,z:e.lastZ});if(e.stuckTicks=e.lastThrottle>.25&&s<.2?e.stuckTicks+Ui[e.kind].thinkTicks:0,e.lastX=n.x,e.lastZ=n.z,e.stuckTicks>180){e.stuckTicks=0;const f=t.rng.next()*Math.PI*2;let u={x:nt(n.x+Math.sin(f)*30,-190,190),z:nt(n.z+Math.cos(f)*30,-190,190)};for(let h=0;h<12&&(M0(t,u,-1)||!ks(t,n,u));h++){const m=t.rng.next()*Math.PI*2;u={x:nt(n.x+Math.sin(m)*30,-190,190),z:nt(n.z+Math.cos(m)*30,-190,190)}}e.mode==="engage"?e.avoidGoal=u:(e.mode="reposition",e.reposition=u)}e.objective=e.kind==="turret"?null:eT(t,n);const r=t.tanks.find(f=>f.id===e.targetId);e.targetId!==null&&(!r||!r.alive)&&(e.targetId=null,e.aim=null,e.mode="patrol",e.patrolGoal=null,e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.shotsAtContact=0);const o=O1(t,n,e);if(!o)return e.mode==="investigate"&&e.investigateGoal&&t.tick<=e.searchUntilTick?(e.targetId=null,e.aim=null,e.debug.los=!1,e.debug.intent=[e.investigateGoal.x,.8,e.investigateGoal.z],or(t,e,n,i)):(e.targetId=null,e.aim=null,e.mode="patrol",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,(!e.patrolGoal||Dt(n,e.patrolGoal)<8)&&(e.patrolGoal=Yu(t,n)),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],e.debug.los=!1,or(t,e,n,i));const a=e.targetId!==o.id;a&&(e.lastTargetSwitchTick=t.tick,e.shotsAtContact=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null),e.targetId=o.id;const c=o.target,l=o.k,d=o.visual;if(e.debug.los=d,d){e.mode="engage",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.reposition=null,(a||e.shotsAtContact===0||e.shotsAtContact%8===0)&&J1(t,e,c.id);const u=Dt(n,c)/Wd*(t.hardMode?1:e.kind==="super"?.85:.65),h=c.x+Math.sin(c.heading)*c.speed*u,m=c.z+Math.cos(c.heading)*c.speed*u;return Vh(e,h,m,e.aimY,e.aim?t.hardMode?1:.35:1),e.debug.intent=[h,m,e.aimY],or(t,e,n,i)}return e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.mode!=="investigate"&&e.mode!=="reposition"?(e.mode="investigate",e.searchCenter={x:l.x,z:l.z},e.searchUntilTick=t.tick+Gh(t,n,l),e.investigateGoal={x:l.x,z:l.z},e.reposition=null):(e.searchCenter={x:l.x,z:l.z},e.searchUntilTick=Math.max(e.searchUntilTick,t.tick+Gh(t,n,l)),(!e.investigateGoal||Dt(n,e.investigateGoal)<6)&&(e.investigateGoal=K1(t,e.searchCenter))),t.tick>e.searchUntilTick?(e.mode="patrol",e.targetId=null,e.aim=null,e.investigateGoal=null,e.searchCenter=null,e.patrolGoal=Yu(t,n),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],or(t,e,n,i)):(Vh(e,e.investigateGoal.x,e.investigateGoal.z,.8,e.aim?.25:1),e.debug.intent=[e.investigateGoal.x,.8,e.investigateGoal.z],or(t,e,n,i))}function tT(t,e){const n=t.awareness.get(e.id);return n?f0(t,e.id).map(i=>n.get(i)).filter(i=>!!i).map(i=>({x:i.x,z:i.z})):[]}function nT(t,e){if(!t.hardMode)return null;const n=e.turretPivot.y+ue;let i=null,s=1/0;for(const r of t.missiles){if(!r.alive||r.targetKind!=="tank"||r.targetId!==e.id)continue;const o=Math.hypot(r.pos[0]-e.x,r.pos[1]-n,r.pos[2]-e.z);if(o>95)continue;const a=o/Math.max(8,r.speed);a>3.2||a>=s||(i=r,s=a)}return i}function iT(t,e){const n=t.turretPivot.y+ue;let i=e.pos[0],s=e.pos[1],r=e.pos[2];for(let o=0;o<3;o++){const a=Math.hypot(i-t.x,s-n,r-t.z)/Wd;i=e.pos[0]+e.dir[0]*e.speed*a,s=e.pos[1]+e.dir[1]*e.speed*a,r=e.pos[2]+e.dir[2]*e.speed*a}return{x:i,y:s,z:r}}function or(t,e,n,i){const s=sT(t,e,n,i);return e.lastThrottle=s.throttle,s}function sT(t,e,n,i){const s=Ui[e.kind];e.debug.leash=!1;const r=t.tanks.find(S=>S.id===e.targetId);e.mode==="engage"&&(!r||!r.alive)&&(e.mode="patrol",e.targetId=null,e.aim=null,e.patrolGoal=null);const o=e.objective&&e.objective.siegeId!==null?e.objective.aim:null,a=e.mode==="patrol"&&!!e.objective&&e.objective.siegeId!==null,c=Bd(n.turret,"gun")===0,l=tT(t,n),d=l.length>1,f=t.threats.get(n.id),u=f!==void 0&&t.tick-f.tick<90;e.debug.outnumbered=d,e.debug.evading=u;let h=null,m=0;const v=t.mode==="tdm"?t.teamOrders.get(n.team)?.order:void 0,x=(v==="follow"||v==="defend")&&e.mode==="engage"?e.objective:null,p=!!x&&Dt(n,x)>(v==="follow"?20:18);if(e.debug.leash=p,c)h=e.aim??e.investigateGoal??e.patrolGoal,m=1;else if(e.avoidGoal)h=e.avoidGoal,m=.8,Dt(n,h)<3&&(e.avoidGoal=null);else if(p&&x)e.fleeGoal=null,e.coverGoal=null,e.coverStructureId=null,h=x,m=.95;else if(d){if(e.fleeGoal=null,h=null,i.throttle=-.8,r){const S=fi(lr(n,r)-n.heading);i.turn=Math.abs(S)>1.2?nt(S*.8,-.35,.35):0}e.coverGoal=null,e.coverStructureId=null}else if(e.mode==="patrol"&&e.objective)e.fleeGoal=null,h=Dt(n,e.objective)<=e.objective.holdRadius?null:e.objective,m=.7,e.objective.siegeId!==null&&e.objective.aim&&(e.aim=e.objective.aim,e.aimY=e.objective.aim.y);else if(e.mode==="patrol")e.fleeGoal=null,(!e.patrolGoal||Dt(n,e.patrolGoal)<8)&&(e.patrolGoal=Yu(t,n)),h=e.patrolGoal,m=.85;else if(e.mode==="investigate")e.fleeGoal=null,h=e.investigateGoal,m=.95;else if(e.mode==="reposition")e.fleeGoal=null,h=e.reposition,m=.75,h&&Dt(n,h)<6&&(e.reposition=null,e.mode=e.targetId?"investigate":"patrol");else if(e.mode==="engage"&&r){e.fleeGoal=null;const S=Dt(n,r);if(e.coverStructureId!==null&&!t.structures.some(M=>M.id===e.coverStructureId&&M.grid.cells.some(R=>R))||t.tick>=e.nextCoverSeekTick){const M=j1(t,n,r,s.range,l);e.coverGoal=M?{x:M.x,z:M.z}:null,e.coverStructureId=M?.structureId??null,e.nextCoverSeekTick=t.tick+(u?45:90)}if(u&&S<s.range[1]+20&&(!e.coverGoal||Dt(n,e.coverGoal)>18))h=null,i.throttle=-.8,i.turn=0;else if(S<s.range[0])e.coverGoal=null,h=null,i.throttle=-.65,i.turn=0;else if(e.coverGoal&&Dt(n,e.coverGoal)<3)h=e.coverGoal,m=0;else if(e.coverGoal)h=e.coverGoal,m=.55;else if(S>s.range[1])e.coverGoal=null,h=r,m=.95;else if(e.coverGoal)h=e.coverGoal,m=.45;else{e.orbitAngle===null&&(e.orbitAngle=lr(r,n)),t.tick>=e.nextOrbitTick&&(e.orbitAngle+=e.orbitDirection*.16,e.nextOrbitTick=t.tick+30);const M=(s.range[0]+s.range[1])/2;h={x:nt(r.x+Math.sin(e.orbitAngle)*M,-190,190),z:nt(r.z+Math.cos(e.orbitAngle)*M,-190,190)},m=u?.5:.35}}if(h&&Y1(t,n,e,h,m,i),c)return i;if(t.hardMode&&n.pointDefense!==!0){const S=nT(t,n);if(S){i.throttle=0,i.turn=0;const y=iT(n,S),M=fi(lr(n,y)-n.heading),R=fi(M-n.turretYaw);i.turretYaw=Math.abs(R)<.004?0:nt(R*3,-1,1);const C=Math.hypot(y.x-n.x,y.z-n.z),P=n.turretPivot.y+ue,T=Math.atan2(y.y-P,C)-n.gunPitch;return i.gunPitch=nt(T*3,-1,1),e.debug.intent=[y.x,y.y,y.z],e.debug.los=!0,Math.abs(R)<.012&&Math.abs(T)<.005&&n.cooldown===0&&(i.fire=!0),i}}if(e.mode==="patrol"&&(i.turretYaw=Math.sin(t.tick*.01+n.id)*.35,!a))return i;if(e.aim){const S=fi(lr(n,e.aim)-n.heading),y=fi(S-n.turretYaw);i.turretYaw=Math.abs(y)<(t.hardMode?.004:.015)?0:nt(y*3,-1,1);const M=Math.hypot(e.aim.x-n.x,e.aim.z-n.z),R=n.turretPivot.y+ue,P=Math.atan2(e.aim.y-R,M)-n.gunPitch;i.gunPitch=nt(P*3,-1,1);const I=s.range[1]+(e.kind==="turret"?0:40),T=!!r&&e.debug.los&&zs(t,[n.x,1.2,n.z],[r.x,1.2,r.z]);let b=!1;if(a&&o){const H=n.x-o.x,w=n.z-o.z,D=Math.hypot(H,w)||1,O=[o.x+H/D*1.2,o.y,o.z+w/D*1.2];b=zs(t,[n.x,1.2,n.z],O)}const N=t.hardMode?Math.abs(y)<.012&&Math.abs(P)<.005:Math.abs(y)<.1;if((T||b)&&N&&M<I&&n.cooldown===0){const H=1+M/100+(r?r.speed*Math.abs(Math.sin(r.heading-lr(n,r)))/10:0),w=e.shotsAtContact===0?2:1,D=t.scanOutages.find(G=>G.untilTick>t.tick&&Math.hypot(n.x-G.x,n.z-G.z)<G.radius),O=t.hardMode?D?.12:0:(a?s.err*.2:s.err*H*w)+(D?.12:0);e.debug.err=O,O>0&&(n.turretYaw+=(t.rng.next()-.5)*2*O),i.fire=!0,e.shotsAtContact++,e.lastShotTick=t.tick}}return i}function rT(t=Mc){return{state:"dormant",untilTick:t-c0,nextBomb:0,bombsLeft:0}}function oT(t){const e=t.volcano;if(t.sky.volcano&&!(t.tick<t.matchTicks-c0))if(e.state==="dormant")e.state="rumble",e.untilTick=t.tick+600,t.events.push({kind:"volcanoRumble"});else if(e.state==="rumble")t.tick>=e.untilTick&&(e.state="erupt",e.untilTick=t.tick+600,e.bombsLeft=10+Math.floor(t.rng.next()*7),e.nextBomb=t.tick+30,t.events.push({kind:"volcanoErupt"}));else if(e.state==="erupt"){if(e.bombsLeft>0&&t.tick>=e.nextBomb){const n=(t.rng.next()-.5)*320,i=(t.rng.next()-.5)*320;t.telegraphs.push({x:n,z:i,impactTick:t.tick+90,radius:l0,kind:"volcano"}),t.events.push({kind:"bombTelegraph",pos:[n,0,i]}),e.bombsLeft--,e.nextBomb=t.tick+45}t.tick>=e.untilTick&&(e.state="cooldown",e.untilTick=t.tick+1200)}else e.state==="cooldown"&&t.tick>=e.untilTick&&(e.state="rumble",e.untilTick=t.tick+600,t.events.push({kind:"volcanoRumble"}))}function aT(t,e,n,i="volcano"){if(i==="volcano"){if(t.lavaPools.push({x:e,z:n,radius:M1+t.rng.next()*2,markerRadius:l0,untilTick:t.tick+y1}),t.rng.next()<.35){const s=Math.max(-190,Math.min(190,e+8)),r=Math.max(-190,Math.min(190,n+8));t.structures.push($n(t.nextId++,"rocks",s,r))}}else{const s=Math.max(-190,Math.min(190,e+3.5)),r=Math.max(-190,Math.min(190,n+3.5));t.structures.push($n(t.nextId++,"rocks",s,r))}}const Wh=3,Xh=4,So={slow:100,missile:250,super:500,bomber:1e3,block:5},S0=7200,qh=90,cT=4,lT=1200,uT=3e3,Yh=280,Kh=240,dT=.45,Ca=1/60,wa={player:2,light:1,super:6,bomber:5},Ni=(t,e,n)=>t<e?e:t>n?n:t,Nr=t=>{const e=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/e,t[1]/e,t[2]/e]};function Ku(t,e,n){const i=Ni(t[0]*e[0]+t[1]*e[1]+t[2]*e[2],-1,1),s=Math.acos(i);if(s<=n||s<1e-6)return e;const r=n/s;return Nr([t[0]+(e[0]-t[0])*r,t[1]+(e[1]-t[1])*r,t[2]+(e[2]-t[2])*r])}function E0(t){const e=t.tanks.filter(n=>n.human&&n.alive);return e.length<=1?e[0]??t.tanks.find(n=>n.human):e[Math.floor(t.rng.next()*e.length)]}function fT(t,e){for(let i=0;i<24;i++){const s=t.rng.next()*Math.PI*2,r=100+t.rng.next()*40,o=Ni(e.x+Math.sin(s)*r,-190,190),a=Ni(e.z+Math.cos(s)*r,-190,190);let c=!0;for(const l of t.structures){if(!l.grid.cells.some(u=>u))continue;const d=l.grid.size.x*ue/2+5,f=l.grid.size.z*ue/2+5;if(Math.abs(o-l.x)<d&&Math.abs(a-l.z)<f){c=!1;break}}if(c&&t.tanks.every(l=>!l.alive||Math.hypot(l.x-o,l.z-a)>14))return{x:o,z:a}}const n=t.rng.next()*Math.PI*2;return{x:Math.sin(n)*170,z:Math.cos(n)*170}}function xi(t,e,n=1,i){const s=E0(t)??t.tanks[0];let r;if(t.mode==="tdm")r=p0(t,n);else if(t.ffaEdgeSpawns)r=g0(t);else{const l=fT(t,s);r={...l,heading:Math.atan2(s.x-l.x,s.z-l.z)}}const o=r.heading??Math.atan2(s.x-r.x,s.z-r.z),a=Vd(t.nextId++,e,r.x,r.z,o,n);a.spawnTick=t.tick,t.tanks.push(a);const c=Fc(e);if(c.nextThink=a.id*13%Ui[e].thinkTicks,t.brains.set(a.id,c),e==="slow"){const l=["scanner","mines","shield"][(a.id-1)%3];t.abilities.set(a.id,Ur(l))}else e==="super"&&t.abilities.set(a.id,Ur("caltrops"));e==="super"&&(t.events.push({kind:"superSpawn",pos:[r.x,1,r.z]}),t.nextSuperVolleyTick=t.tick+480)}function hT(t){const e=t.tanks.filter(s=>!s.human&&s.alive&&t.brains.has(s.id));if(!e.length||e.filter(s=>t.brains.get(s.id).playerTracker).length===1)return;for(const s of e)t.brains.get(s.id).playerTracker=!1;const i=e.find(s=>t.brains.get(s.id).kind==="slow")??e[0];t.brains.get(i.id).playerTracker=!0}function pT(t){const e=[];for(const n of t.tanks){if(!n.alive)continue;const i=t.brains.get(n.id)?.kind;e.push({kind:"tank",id:n.id,weight:n.human?wa.player:i==="super"?wa.super:wa.light,pos:[n.x,1,n.z]})}return t.bomber?.alive&&e.push({kind:"bomber",id:t.bomber.id,weight:wa.bomber,pos:[...t.bomber.pos]}),e}function mT(t,e){const n=e.reduce((s,r)=>s+r.weight,0);let i=t.rng.next()*n;for(const s of e)if(i-=s.weight,i<=0)return s;return e[e.length-1]}function Yd(t,e={}){const n=pT(t);if(!n.length&&!e.target)return;const i=n.filter(p=>p.kind==="tank"&&t.tanks.find(S=>S.id===p.id)?.human===!0),s=i.length?i[Math.floor(t.rng.next()*i.length)]:void 0,r=e.target??(s&&t.rng.next()<.55?s:mT(t,n)),o=t.rng.next()*Math.PI*2,a=e.small?20+t.rng.next()*4:18+t.rng.next()*6,c=e.standOff?e.standOff[0]+t.rng.next()*(e.standOff[1]-e.standOff[0]):205,l=e.standOff?{x:r.pos[0],z:r.pos[2]}:{x:0,z:0},d=[Ni(l.x+Math.sin(o)*c,-250,250),a,Ni(l.z+Math.cos(o)*c,-250,250)],f=e.small?!0:t.rng.next()<.6,u=e.speed??[14,18],h=u[0]+t.rng.next()*(u[1]-u[0]),m=Math.hypot(r.pos[0]-d[0],r.pos[1]-d[1],r.pos[2]-d[2]),v=Ni(Math.ceil(m/h*60*1.6)+240,lT,uT),x=t.nextId++;t.missiles.push({id:x,pos:d,dir:Nr([r.pos[0]-d[0],0,r.pos[2]-d[2]]),speed:h,age:0,maxAge:v,alive:!0,targetKind:r.kind,targetId:r.id,owner:e.owner,mode:"cruise",acquireRange:e.small?70:80,scale:e.small?.62:1,tracking:f,turnRate:f?.45:.25,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:-9999}),r.kind==="tank"&&t.tanks.find(p=>p.id===r.id)?.human&&t.events.push({kind:"missileLock",id:x,pos:d,targetId:r.id})}function $h(t,e){const n=e.kind==="bomber",i=n?3+Math.floor(t.rng.next()*3):3+Math.floor(t.rng.next()*2);for(let r=0;r<i;r++)Yd(t,{target:e,small:!0,speed:[24,30],standOff:[90,140]});const s=n?540+Math.floor(t.rng.next()*300):720+Math.floor(t.rng.next()*360);n?t.nextBomberVolleyTick=t.tick+s:t.nextSuperVolleyTick=t.tick+s,t.events.push({kind:"defenseVolley",defenderId:e.id,count:i,pos:[...e.pos]})}function Zh(t,e){return t.tanks.filter(n=>n.alive&&!n.human&&!n.stationary&&t.brains.has(n.id)&&n.team===e).length}function gT(t){if(t.phase!=="play")return;if(t.tick===1){for(let n=0;n<Wh;n++)xi(t,"slow",0);for(let n=0;n<Xh;n++)xi(t,"slow",1);t.nextSpawnTick=t.tick+90;return}if(t.tick<t.nextSpawnTick)return;let e=!1;Zh(t,0)<Wh&&t.tick>=t.aiRespawnTick[0]&&(xi(t,"slow",0),t.aiRespawnTick[0]=t.tick+90,e=!0),Zh(t,1)<Xh&&t.tick>=t.aiRespawnTick[1]&&(xi(t,"slow",1),t.aiRespawnTick[1]=t.tick+90,e=!0),e&&(t.nextSpawnTick=t.tick+90)}const xT=150,vT=300;function _T(t,e){const n=Math.max(1,t.players.size),i=3+Math.floor((n-1)/2);return Math.min(9,i+Math.floor((e-1)*.7))}function MT(t){if(t.phase!=="play")return;if(t.tick===1){t.wave=0,t.waveState="preparing",t.nextWaveTick=t.tick+xT,t.players.size===1&&xi(t,"slow",0);return}if(t.tick<t.nextWaveTick)return;if(t.waveState==="active"){if(t.tanks.some(s=>s.alive&&!s.human&&s.team===1))return;t.waveState="cleared",t.nextWaveTick=t.tick+vT,t.events.push({kind:"waveCleared",wave:t.wave});return}t.waveState==="cleared"?t.wave++:t.wave=1;const e=_T(t,t.wave),n=t.wave%3===0;t.players.size===1&&!t.tanks.some(i=>!i.human&&i.alive&&i.team===0)&&xi(t,"slow",0);for(let i=0;i<e;i++)xi(t,"slow",1);n&&xi(t,"super",1),t.waveState="active",t.events.push({kind:"waveStart",wave:t.wave,enemies:e+(n?1:0)})}function yT(t){if(t.mode==="coop"){MT(t),zl(t),Il(t),kl(t),Ul(t);return}if(t.mode==="tdm"){gT(t),zl(t),Il(t),kl(t),Ul(t);return}if(t.phase==="play"){let e=t.tanks.filter(o=>o.alive&&t.brains.get(o.id)?.kind==="slow").length;for(;e<cT&&t.tick>=t.nextSpawnTick&&t.tick>=t.aiRespawnTick[1];)xi(t,"slow"),e++,t.nextSpawnTick=t.tick+90;!t.tanks.some(o=>o.alive&&t.brains.get(o.id)?.kind==="super")&&t.tick>=t.nextSuperTick&&(xi(t,"super"),t.nextSuperTick=t.tick+7200+Math.floor(t.rng.next()*3600)),hT(t);const i=t.missiles.filter(o=>o.alive&&o.scale>=1).length;if(t.tick>=t.nextMissileTick&&i<3&&t.missiles.length<12&&(Yd(t),t.nextMissileTick=t.tick+1500+Math.floor(t.rng.next()*1800)),!t.bomber&&t.tick>=t.nextBomberTick){const o=E0(t)??t.tanks.find(m=>m.alive)??t.tanks[0],a=o.x,c=o.z,d=Math.hypot(a,c)<1e-6?t.rng.next()*Math.PI*2:Math.atan2(a,c),f=[Math.sin(d),0,Math.cos(d)],u=o.x-f[0]*205,h=o.z-f[2]*205;t.bomber={id:t.nextId++,pos:[u,15,h],dir:f,speed:8,hp:3,alive:!0,nextBomb:t.tick+60,targetId:o.id},t.nextBomberTick=t.tick+S0,t.nextBomberVolleyTick=t.tick+360,t.events.push({kind:"bomberInbound",pos:[u,15,h]})}const s=t.bomber?.alive?{kind:"bomber",id:t.bomber.id,weight:0,pos:[...t.bomber.pos]}:null;s&&(t.nextBomberVolleyTick>=1e9&&(t.nextBomberVolleyTick=t.tick+360),t.tick>=t.nextBomberVolleyTick&&(t.missiles.length<10?$h(t,s):t.nextBomberVolleyTick=t.tick+120));const r=t.tanks.find(o=>o.alive&&t.brains.get(o.id)?.kind==="super");if(r&&(t.nextSuperVolleyTick>=1e9&&(t.nextSuperVolleyTick=t.tick+480),t.tick>=t.nextSuperVolleyTick)){const o={kind:"tank",id:r.id,weight:0,pos:[r.x,1,r.z]};t.missiles.length<10?$h(t,o):t.nextSuperVolleyTick=t.tick+120}}zl(t),Il(t),kl(t),Ul(t)}function ST(t,e){if(e.targetKind==="bomber"){const i=t.bomber;return i?.alive&&i.id===e.targetId?[...i.pos]:null}const n=t.tanks.find(i=>i.id===e.targetId);return n?.alive?[n.x,1,n.z]:null}function $u(t,e,n){const i=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],s=i[0]*i[0]+i[1]*i[1]+i[2]*i[2];if(s<1e-9)return Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2]);const r=Ni(((t[0]-e[0])*i[0]+(t[1]-e[1])*i[1]+(t[2]-e[2])*i[2])/s,0,1);return Math.hypot(t[0]-e[0]-i[0]*r,t[1]-e[1]-i[1]*r,t[2]-e[2]-i[2]*r)}function ET(t,e){const n=t.bomber;if(n?.alive&&n.id===e)return[n.pos[0],n.pos[1]-.2,n.pos[2]];const i=t.tanks.find(s=>s.id===e&&s.alive);return i?Wr(i,[0,ue,i.turret.size.z/2*ue+.15]):null}function TT(t,e){if(e.interceptTick!==null||e.targetId===null)return;if(e.targetKind==="bomber"){const i=t.bomber;i?.alive&&i.id===e.targetId&&Math.hypot(i.pos[0]-e.pos[0],i.pos[1]-e.pos[1],i.pos[2]-e.pos[2])<(e.scale<1?32:26)&&(e.interceptorId=i.id,e.interceptTick=t.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=t.tick,e.lastDefenseTick=-9999);return}const n=t.tanks.find(i=>i.id===e.targetId&&i.alive);!n||n.pointDefense!==!0||Math.hypot(n.x-e.pos[0],1-e.pos[1],n.z-e.pos[2])<(e.scale<1?26:18)&&(e.interceptorId=n.id,e.interceptTick=t.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=t.tick,e.lastDefenseTick=-9999)}function bT(t,e,n){const s=Math.hypot(e.pos[0]-n[0],e.pos[1]-n[1],e.pos[2]-n[2])/Kh,r=[e.pos[0]+e.dir[0]*s,e.pos[1]+e.dir[1]*s,e.pos[2]+e.dir[2]*s],o=e.defenseShotsFired+1,a=o>=4;if(!a){const l=Nr([e.dir[2],0,-e.dir[0]]),d=4-o;r[0]+=l[0]*d*.9,r[1]+=d*.35,r[2]+=l[2]*d*.9}const c=Nr([r[0]-n[0],r[1]-n[1],r[2]-n[2]]);t.defenseShots.push({id:t.nextId++,ownerId:e.interceptorId,missileId:e.id,pos:[...n],dir:c,speed:Kh,life:dT,canHit:a}),t.events.push({kind:"defenseFire",pos:n,dir:c,owner:e.interceptorId,missileId:e.id,shotNumber:o,canHit:a}),e.defenseShotsFired=o,e.nextDefenseShotTick=t.tick+4,e.lastDefenseTick=t.tick}function AT(t,e){if(TT(t,e),e.interceptTick===null||e.interceptorId===null)return;const n=ET(t,e.interceptorId);if(!n){e.interceptTick=null,e.interceptorId=null;return}if(e.defenseShotsFired<4&&t.tick>=e.nextDefenseShotTick){bT(t,e,n);return}t.tick>=e.interceptTick&&(e.alive=!1,t.events.push({kind:"kill",id:e.id,what:"missile",by:e.interceptorId}),t.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:0,source:"airburst"}))}function Il(t){for(const e of t.defenseShots){if(e.life<=0)continue;e.life-=Ca;const n=[...e.pos];if(e.pos[0]+=e.dir[0]*e.speed*Ca,e.pos[1]+=e.dir[1]*e.speed*Ca,e.pos[2]+=e.dir[2]*e.speed*Ca,!e.canHit)continue;const i=t.missiles.find(s=>s.id===e.missileId&&s.alive);i&&$u(i.pos,n,e.pos)<2.2&&(i.alive=!1,e.life=0,t.events.push({kind:"kill",id:i.id,what:"missile",by:e.ownerId}),t.events.push({kind:"explosion",pos:[...i.pos],radius:1.5,damage:0,source:"airburst"}))}t.defenseShots=t.defenseShots.filter(e=>e.life>0),t.missiles=t.missiles.filter(e=>e.alive)}function RT(t,e,n){const i=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return null;const r=[i[0]/s,i[1]/s,i[2]/s];let o=s,a=null;for(const c of t.structures){if(!c.grid.cells.some(f=>f))continue;const l=[e[0]-c.x,e[1],e[2]-c.z],d=zo(c.grid,l,r,o,!0);d.length&&d[0].t<o&&(o=d[0].t,a=[e[0]+r[0]*o,e[1]+r[1]*o,e[2]+r[2]*o])}return a}function zl(t){for(const e of t.missiles){if(!e.alive||(e.age++,AT(t,e),!e.alive))continue;const n=ST(t,e);if(n){const a=Math.hypot(n[0]-e.pos[0],n[2]-e.pos[2]);if(e.mode==="cruise")if(a<=e.acquireRange)e.mode="attack";else{const c=Nr([n[0]-e.pos[0],0,n[2]-e.pos[2]]);e.dir=Ku(e.dir,c,(e.tracking?.16:.08)/60)}if(e.mode==="attack"){const c=Nr([n[0]-e.pos[0],n[1]-e.pos[1],n[2]-e.pos[2]]);e.dir=Ku(e.dir,c,e.turnRate/60)}}const i=[...e.pos];e.pos[0]+=e.dir[0]*e.speed/60,e.pos[1]+=e.dir[1]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;for(const a of t.shells)if(Math.hypot(a.pos[0]-e.pos[0],a.pos[1]-e.pos[1],a.pos[2]-e.pos[2])<1.8*e.scale){e.alive=!1,a.alive=!1,t.events.push({kind:"kill",id:e.id,what:"missile",by:a.owner}),t.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:2,source:"airburst"});break}if(!e.alive)continue;const s=RT(t,i,e.pos);if(s){e.alive=!1,t.pendingExplosions.push({pos:[s[0],Math.max(.5,s[1]),s[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}let r=!1;for(const a of t.tanks)if(a.alive&&$u([a.x,1,a.z],i,e.pos)<2.4*e.scale){r=!0;break}if(r){e.alive=!1,t.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}const o=t.bomber;if(o?.alive&&$u(o.pos,i,e.pos)<2.8*e.scale){e.alive=!1,o.alive=!1,t.events.push({kind:"kill",id:o.id,what:"bomber",by:null}),t.events.push({kind:"explosion",pos:[...o.pos],radius:3,damage:0,source:"airburst"});continue}e.pos[1]<=.35?(e.alive=!1,t.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null})):(e.age>e.maxAge||Math.abs(e.pos[0])>Yh||Math.abs(e.pos[2])>Yh)&&(e.alive=!1)}t.missiles=t.missiles.filter(e=>e.alive)}function kl(t){const e=t.bomber;if(!e||!e.alive){e&&!e.alive&&(t.bomber=null),t.bomberAim=null;return}const n=(i,s)=>{t.telegraphs.push({x:i,z:s,impactTick:t.tick+qh,radius:2,kind:"bomb",ownerId:e.owner??e.id,sx:e.pos[0],sy:e.pos[1],sz:e.pos[2],startTick:t.tick}),t.events.push({kind:"bombTelegraph",pos:[i,0,s]}),e.nextBomb=t.tick+g1};if(e.playerControlled){const i=t.bomberCommand??Ci(),s=Math.atan2(e.dir[0],e.dir[2])+Ni(i.turn,-1,1)*1/60;e.dir=[Math.sin(s),0,Math.cos(s)];const r=Math.max(6,20+22*Ni(i.throttle,-1,1));e.speed+=Math.max(-.7,Math.min(.6,r-e.speed)),e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;const o=e.speed*(qh/60);t.bomberAim={x:e.pos[0]+e.dir[0]*o,z:e.pos[2]+e.dir[2]*o},i.fire&&t.tick>=e.nextBomb&&n(t.bomberAim.x,t.bomberAim.z)}else{t.bomberAim=null;const i=t.tanks.find(s=>s.id===e.targetId&&s.alive)??t.tanks.find(s=>s.alive)??t.tanks[0];if(i.alive){const s=[i.x-e.pos[0],0,i.z-e.pos[2]],r=Math.hypot(s[0],s[2])||1;e.dir=Ku(e.dir,[s[0]/r,0,s[2]/r],.0025)}if(e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60,t.tick>=e.nextBomb){let s=e.pos[0],r=e.pos[2];for(const o of t.tanks)if(o.alive&&Math.hypot(o.x-e.pos[0],o.z-e.pos[2])<4){s=o.x,r=o.z;break}n(s,r)}}for(const i of t.shells)if(i.pos[1]>10&&Math.abs(i.pos[1]-e.pos[1])<3.5&&Math.hypot(i.pos[0]-e.pos[0],i.pos[2]-e.pos[2])<5.5){e.hp--,i.alive=!1,e.hp<=0&&(e.alive=!1,t.events.push({kind:"kill",id:e.id,what:"bomber",by:i.owner}),t.events.push({kind:"explosion",pos:[e.pos[0],e.pos[1],e.pos[2]],radius:3,damage:0,source:"airburst"}));break}e.playerControlled&&e.runUntilTick!==void 0&&t.tick>=e.runUntilTick&&(e.alive=!1),(Math.abs(e.pos[0])>220||Math.abs(e.pos[2])>220)&&(e.alive=!1),e.alive||(t.bomber=null,t.bomberAim=null)}function Ul(t){const e=t.telegraphs.filter(n=>t.tick>=n.impactTick);if(e.length){t.telegraphs=t.telegraphs.filter(n=>t.tick<n.impactTick);for(const n of e){if(n.kind==="crush"){t.pendingExplosions.push({pos:[n.x,.5,n.z],radius:n.radius,damage:5,source:"crush",by:n.ownerId??null});continue}const i=n.kind==="volcano",s=n.kind==="meteor",r=n.kind==="artillery";t.pendingExplosions.push({pos:[n.x,.5,n.z],radius:i||r?n.radius:s?4:n.radius,damage:i?v1:r?_1:s?5:3,source:i?"volcano":r?"artillery":s?"meteor":"bomb",by:n.ownerId??null}),(n.kind==="volcano"||n.kind==="meteor")&&aT(t,n.x,n.z,n.kind)}}}const CT={missile:3,supertank:5,bomber:7,artillery:9},wT={missile:"MISSILE STRIKE",supertank:"SUPERTANK",bomber:"BOMBER RUN",artillery:"ARTILLERY BOMBARD"},Pa={missile:"1",supertank:"2",bomber:"3",artillery:"4"};function Zu(){return{missile:!1,supertank:!1,bomber:!1,artillery:!1}}const jh=[{dc:0,dr:1,from:"n",to:"s"},{dc:1,dr:0,from:"e",to:"w"},{dc:0,dr:-1,from:"s",to:"n"},{dc:-1,dr:0,from:"w",to:"e"}],PT=()=>({n:!1,e:!1,s:!1,w:!1}),DT=t=>(t.n?1:0)+(t.e?1:0)+(t.s?1:0)+(t.w?1:0);function T0(t=7,e=334542){if(t<2)throw new Error("maze needs at least 2 cells per side");const n=Fd(e),i=Array.from({length:t*t},PT),s=(c,l)=>l*t+c,r=(c,l)=>c>=0&&l>=0&&c<t&&l<t,o=new Uint8Array(t*t),a=[s(0,0)];for(o[0]=1;a.length;){const c=a[a.length-1],l=c%t,d=Math.floor(c/t),f=jh.filter(m=>r(l+m.dc,d+m.dr)&&!o[s(l+m.dc,d+m.dr)]);if(!f.length){a.pop();continue}const u=f[Math.floor(n.next()*f.length)],h=s(l+u.dc,d+u.dr);i[c][u.from]=!0,i[h][u.to]=!0,o[h]=1,a.push(h)}for(;;){const c=i.findIndex(m=>DT(m)<=1);if(c<0)break;const l=c%t,d=Math.floor(c/t),f=jh.filter(m=>r(l+m.dc,d+m.dr)&&!i[c][m.from]);if(!f.length)break;const u=f[Math.floor(n.next()*f.length)],h=s(l+u.dc,d+u.dr);i[c][u.from]=!0,i[h][u.to]=!0}return{n:t,cells:i}}const Kd=T0(7),LT=T0(7,1217),IT=()=>JE.map(t=>({kind:t.kind,x:t.x,z:t.z})),zT=(t,e,n,i,s,r,o)=>({id:t,ax:e,az:n,bx:i,bz:s,pylonA:r,pylonB:o,height:2.4}),Oc=18,b0=30,Hc=Kd.n,A0=Hc*Oc/2,kT=Hc*b0/2,R0=(t,e=Oc)=>(t-(Hc-1)/2)*e,UT=(t,e=Oc)=>(t+.5-(Hc-1)/2)*e,ju=[{side:"w",index:5},{side:"e",index:1},{side:"w",index:1},{side:"e",index:5},{side:"s",index:5},{side:"n",index:1},{side:"s",index:1},{side:"n",index:5},{side:"w",index:3},{side:"e",index:3},{side:"s",index:3},{side:"n",index:3}],NT=[{side:"w",index:3},{side:"e",index:3}],Jh=t=>{const e=Kd.n-1;return t.side==="w"?{c:0,r:t.index}:t.side==="e"?{c:e,r:t.index}:t.side==="s"?{c:t.index,r:0}:{c:t.index,r:e}},FT=t=>{const e=A0+12,n=R0(t.index);return t.side==="w"?{x:-e,z:n,heading:Math.PI/2}:t.side==="e"?{x:e,z:n,heading:-Math.PI/2}:t.side==="s"?{x:n,z:-e,heading:0}:{x:n,z:e,heading:Math.PI}},OT=ju.map(FT),Qh=t=>{const e=[],n=(m,v,x)=>{e.push({kind:m,x:v,z:x,indestructible:!0})},i=t==="ffa"?Kd:LT,s=i.n,r=t==="ffa"?Oc:b0,o=t==="ffa"?A0:kT,a=t==="ffa"?"mazeWallX":"mazeWallX30",c=t==="ffa"?"mazeWallZ":"mazeWallZ30",l=m=>R0(m,r),d=m=>UT(m,r),f=t==="ffa"?ju:NT,u=new Set(f.map(m=>{const{c:v,r:x}=Jh(m);return`${v},${x}`})),h=(m,v)=>u.has(`${m},${v}`);for(let m=0;m<s;m++)for(let v=0;v<s;v++){const x=i.cells[m*s+v];v<s-1&&!x.e&&n(c,d(v),l(m)),m<s-1&&!x.n&&n(a,l(v),d(m)),v===0&&!x.w&&!h(v,m)&&n(c,-o,l(m)),v===s-1&&!x.e&&!h(v,m)&&n(c,o,l(m)),m===0&&!x.s&&!h(v,m)&&n(a,l(v),-o),m===s-1&&!x.n&&!h(v,m)&&n(a,l(v),o)}if(t==="ffa")for(const m of ju){const{c:v,r:x}=Jh(m);if(m.side==="w"||m.side==="e"){const p=m.side==="w"?-1:1,S=l(x);n(a,p*(o+9),S-9),n(a,p*(o+9),S+9),n(c,p*(o+18),S)}else{const p=m.side==="s"?-1:1,S=l(v);n(c,S-9,p*(o+9)),n(c,S+9,p*(o+9)),n(a,S,p*(o+18))}}else for(const m of[-1,1])n(a,m*(o+15),-12),n(a,m*(o+15),12);return e},HT=()=>{const t=[];for(let e=-60;e<=60;e+=30)for(let n=-60;n<=60;n+=30)e===0&&n===0||t.push({kind:"pine",x:e,z:n});for(const e of[-150,150])for(const n of[-150,150])t.push({kind:"pine",x:e,z:n});return t},Ju={classic:{id:"classic",label:"FOREST",placements:[{kind:"wall",x:-20,z:-35},{kind:"wall",x:35,z:55},{kind:"bunker",x:-55,z:40},{kind:"tower",x:70,z:-70},{kind:"depot",x:15,z:-55},{kind:"scan",x:-40,z:-80},{kind:"pylon",x:-6,z:70},{kind:"pylon",x:6,z:70},...IT(),{kind:"pine",x:-130,z:20},{kind:"pine",x:130,z:-60},{kind:"pine",x:-20,z:125},{kind:"pine",x:110,z:125},{kind:"pine",x:-140,z:120}],tdmPlacements:HT(),fences:[zT(300,-6,70,6,70,106,107)],hazard:"roll"},battleground:{id:"battleground",label:"BATTLEGROUND",placements:[],fences:[],hazard:"roll"},maze:{id:"maze",label:"MAZE",placements:Qh("ffa"),tdmPlacements:Qh("tdm"),fences:[],hazard:"calm",spawns:OT}},C0=["classic","battleground","maze"],BT=420,GT=9e3;function VT(t){const e=t.sky;if(e.storm&&t.tick>=t.nextStormTick&&t.stormUntil<=t.tick&&(t.stormUntil=t.tick+BT,t.nextStormTick=t.tick+7200+Math.floor(t.rng.next()*4800),t.events.push({kind:"ionStorm"})),e.meteors&&t.tick>=t.nextMeteorTick){const n=(t.rng.next()-.5)*300,i=(t.rng.next()-.5)*300;t.telegraphs.push({x:n,z:i,impactTick:t.tick+90,radius:2,kind:"meteor"}),t.events.push({kind:"meteorInbound",pos:[n,0,i]}),t.nextMeteorTick=t.tick+GT+Math.floor(t.rng.next()*3e3)}}const nc=[{x:-140,z:0,radius:8,turrets:2,drones:0},{x:-160,z:0,radius:8,turrets:4,drones:2},{x:-184,z:-18,radius:8,turrets:4,drones:4}],Nl=nc.map(t=>({...t,x:-t.x})),WT=[{team:0,x:nc[0].x,z:0,radius:nc[0].radius,stages:nc,spawnX:-186,spawnZ:20,repairX:-186,repairZ:28,repairRadius:3.5},{team:1,x:Nl[0].x,z:0,radius:Nl[0].radius,stages:Nl,spawnX:186,spawnZ:20,repairX:186,repairZ:28,repairRadius:3.5}],w0=60,ln=1/w0,ep=30,Fl=4;function XT(t,e,n,i=3){for(const s of t.structures){if(!s.grid.cells.some(a=>a))continue;const r=s.grid.size.x*ue/2+i,o=s.grid.size.z*ue/2+i;if(Math.abs(e-s.x)<r&&Math.abs(n-s.z)<o)return!0}return!1}function qT(t){for(const n of t.bases){const i=n.team===0?-1:1,s=-i,r=n.stages,o=r[0],a=r[r.length-1],c=12,l=36,d=a.x+i*12,f=a.x-i*12;for(let p=-30;p<=30;p+=12)t.structures.push($n(t.nextId++,"baseWallZ",d,p));for(const p of[-l,l])for(const S of[6,18])t.structures.push($n(t.nextId++,"baseWallX",d+s*S,p));for(const p of[-30,-18,18,30])t.structures.push($n(t.nextId++,"baseWallZ",f,p));for(const p of[-c,c])for(const S of[6,18,30,42])t.structures.push($n(t.nextId++,"baseWallX",f+s*S,p));const u=o.x-i*16,h=$n(t.nextId++,"pylon",u,-c),m=$n(t.nextId++,"pylon",u,c);t.structures.push(h,m),t.fences.push({id:t.nextId++,ax:u,az:-c,bx:u,bz:c,pylonA:h.id,pylonB:m.id,height:3,kind:"gate",charges:300,passTeam:n.team});const v=(p,S,y)=>{const M=t.nextId++,R=n0(M,n.team,S,y,s*Math.PI/2);R.defenseStage=p,R.defenseBaseTeam=n.team,R.dormant=p>0,t.tanks.push(R);const C=Fc("turret");C.nextThink=M*7%Ui.turret.thinkTicks,t.brains.set(M,C)},x=[[{x:o.x+i*2,z:-9.5},{x:o.x+i*2,z:9.5}],[{x:r[1].x+i*7,z:-7},{x:r[1].x+i*7,z:7},{x:r[1].x-i*7,z:-7},{x:r[1].x-i*7,z:7}],[{x:a.x+i*7,z:a.z-7},{x:a.x+i*7,z:a.z+7},{x:a.x-i*7,z:a.z-7},{x:a.x-i*7,z:a.z+7}]];for(let p=0;p<x.length;p++)for(const S of x[p])v(p,S.x,S.z);for(let p=0;p<r.length;p++){const S=r[p];if(S.drones<=0)continue;const y=S.x+i*9.5,M=S.z;for(let R=0;R<S.drones;R++){const C=(R+.5)/Math.max(1,S.drones)*Math.PI*2;t.drones.push({id:t.nextId++,team:n.team,baseTeam:n.team,stage:p,x:y+i*Math.sin(C)*.7,y:1.2,z:M+Math.cos(C)*.7,dirX:i*Math.sin(C),dirZ:Math.cos(C),hp:3,alive:!0,active:!1,cooldown:0,angle:C*i,orbitDir:R%2===0?1:-1,targetId:null})}}}}const YT=[{x:-30,z:0},{x:30,z:0},{x:0,z:58}],KT=[{x:-52,z:30},{x:52,z:30},{x:0,z:-46}],$T=[{x:-40,z:0},{x:40,z:0},{x:0,z:40},{x:0,z:-40},{x:-70,z:0},{x:70,z:0},{x:0,z:70},{x:0,z:-70},{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130},{x:-80,z:-80},{x:80,z:80},{x:-80,z:80},{x:80,z:-80}],ZT=[{x:-90,z:0},{x:90,z:0},{x:25,z:90},{x:-25,z:-90},{x:-25,z:25},{x:25,z:-25},{x:-55,z:55},{x:55,z:-55},{x:-55,z:-55},{x:55,z:55}],jT=[{x:0,z:150},{x:0,z:-150},{x:120,z:130},{x:-120,z:130},{x:120,z:-130},{x:-120,z:-130},{x:160,z:80},{x:-160,z:80},{x:160,z:-80},{x:-160,z:-80}],JT=[{x:80,z:150},{x:-80,z:150},{x:80,z:-150},{x:-80,z:-150},{x:150,z:150},{x:-150,z:150},{x:150,z:-150},{x:-150,z:-150}],P0=[{x:0,z:20},{x:20,z:0},{x:0,z:-20},{x:-20,z:0},{x:14,z:14},{x:-14,z:14},{x:14,z:-14},{x:-14,z:-14},{x:0,z:50},{x:50,z:0},{x:0,z:-50},{x:-50,z:0}],D0=[{x:0,z:32},{x:32,z:0},{x:0,z:-32},{x:-32,z:0},{x:24,z:24},{x:-24,z:24},{x:24,z:-24},{x:-24,z:-24},{x:0,z:72},{x:0,z:-72}],QT=[...P0,{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-75,z:-75},{x:75,z:-75},{x:-75,z:75},{x:75,z:75}],eb=[...D0,{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130}];function tb(t,e,n){const i=e==="battleground",s=i&&n!=="tdm",r=!i&&n!=="tdm",o=e==="classic"&&n==="tdm",a=s?QT:i?P0:o?jT:r?$T:YT,c=s?eb:i?D0:o?JT:r?ZT:KT,l=i?5:4,d=(f,u,h)=>n==="tdm"||m0.every(m=>Math.hypot(f-m.x,u-m.z)>h);for(const f of a)if(d(f.x,f.z,30))for(let u=0;u<l;u++){const h=u/l*Math.PI*2;t.mines.push({id:t.nextId++,owner:-1,x:f.x+Math.sin(h)*2.2,z:f.z+Math.cos(h)*2.2,armedTick:0,untilTick:Mc+600,armed:!0})}for(const f of c)d(f.x,f.z,28)&&t.caltrops.push({id:t.nextId++,owner:-1,x:f.x,z:f.z,radius:i?4.5:4,untilTick:Mc+600})}function nb(t){const e=t.bases;for(let n=0;n<28;n++)for(let i=0;i<40;i++){const s=(t.rng.next()*2-1)*185,r=(t.rng.next()*2-1)*185;if(!(Math.abs(s)<18&&Math.abs(r)<18)&&!e.some(o=>{const a=Math.min(o.spawnX,o.stages[o.stages.length-1].x)-8,c=Math.max(o.spawnX,o.stages[0].x)+8;return s>a&&s<c&&Math.abs(r)<44})&&!t.tanks.some(o=>o.alive&&Math.hypot(o.x-s,o.z-r)<12)&&!XT(t,s,r,3)){t.structures.push($n(t.nextId++,"pine",s,r));break}}}function ib(t,e){let n=t>>>0;for(let i=0;i<e.length;i++)n=Math.imul(n^e.charCodeAt(i),16777619)>>>0;return Fd((n^2654435769)>>>0).next()<.5?"storm":"volcano"}function Ol(t,e="classic",n="mines",i="ffa",s={}){const r=Ju[e],o=Math.max(60,Math.floor(s.matchTicks??Mc)),a=s.hazard??(r.hazard==="roll"?ib(t,e):"calm"),c={storm:a==="storm",volcano:a==="volcano",meteors:a!=="calm"},l=r.spawns??m0.map(P=>({x:P.x,z:P.z,heading:Math.atan2(-P.x,-P.z)})),d=Math.max(1,Math.min(l.length,Math.floor(s.humanCount??1))),f=d>1,u=i==="tdm"&&e==="classic",h=i==="coop"||i==="ffa"&&(e==="battleground"||e==="maze"||s.ffaEdgeSpawns===!0||f),m=i==="tdm"&&r.tdmPlacements?r.tdmPlacements:r.placements,v=u?m.filter(P=>P.kind==="pine"):m,x=i==="tdm"?WT.map(P=>({...P})):[],p=x[0],S=l[0],y=p?p.spawnX:h?S.x:0,M=p?p.spawnZ:h?S.z:0,R=p?Math.atan2(p.stages[0].x-p.spawnX,p.stages[0].z-p.spawnZ):h?S.heading:0,C={seed:t,mapId:e,matchTicks:o,spawns:l,teamOrders:new Map,mode:i,wave:0,waveState:"preparing",nextWaveTick:0,tick:0,rng:Fd(t),arenaHalf:200,ffaEdgeSpawns:h,tanks:Array.from({length:d},(P,I)=>{if(i==="tdm"){if(d===1)return pr(0,y,M,R,0,!0);const b=I%2,N=x[b],H=Math.floor(I/2),w=Math.max(-195,Math.min(195,N.spawnX+(b===0?-1:1)*H*5)),D=N.spawnZ+(H===0?0:(H%2===0?1:-1)*Math.ceil(H/2)*5);return pr(I,w,D,b===0?Math.PI/2:-Math.PI/2,b,!0)}if(I===0)return pr(0,y,M,R,0,!0);const T=l[I];return pr(I,T.x,T.z,T.heading,0,!0)}),players:new Map,aiRewards:new Map,multiplayer:f,hardMode:!1,bases:x,structures:v.map((P,I)=>$n(100+I,P.kind,P.x,P.z,void 0,P.indestructible)),shells:[],chunks:[],rubble:[],rubbleRev:0,events:[],pendingExplosions:[],nextId:100+Math.max(r.placements.length,r.tdmPlacements?.length??0),awareness:new Map,brains:new Map,threats:new Map,incomingFire:new Map,missiles:[],defenseShots:[],mines:[],caltrops:[],drones:[],droneShots:[],abilities:new Map(Array.from({length:d},(P,I)=>[I,Ur(n)])),bomber:null,bomberAim:null,bomberCommand:null,artilleryAim:null,artilleryUsed:!1,artilleryWatchUntil:0,telegraphs:[],fences:u?[]:r.fences.map(P=>({...P})),hazard:a,sky:c,nextStormTick:c.storm?3600:1e9,nextMeteorTick:c.meteors?6e3:1e9,volcano:rT(o),lavaPools:[],stormUntil:0,scanOutages:[],score:0,lives:i==="coop"?5:3,teamScores:[0,0],aiDeaths:[0,0],aiRespawnTick:[0,0],playerStreak:0,powerups:Zu(),captures:x.map(P=>({baseTeam:P.team,stage:0,progress:0,attackers:0,defenders:0})),matchWinner:null,phase:"play",nextSpawnTick:i==="ffa"?120:1e9,nextSuperTick:i==="ffa"?9e3:1e9,nextMissileTick:i==="ffa"?1800:1e9,nextBomberVolleyTick:1e9,nextSuperVolleyTick:1e9,nextBomberTick:i==="ffa"?S0:1e9,respawnTick:0,nextLifeAt:1e4,lastHitBy:new Map,lastHitSource:new Map};for(const P of C.tanks)P.human&&C.players.set(P.id,{tankId:P.id,human:!0,score:0,lives:i==="coop"?5:3,streak:0,powerups:P.id===0?C.powerups:Zu(),respawnTick:0,nextLifeAt:1e4,kills:0,deaths:0,artilleryAim:null,artilleryWatchUntil:0});return i==="tdm"&&qT(C),s.denseForest&&e==="classic"&&nb(C),e!=="maze"&&(u||e==="battleground"||i!=="tdm"&&h)&&tb(C,e,i),C}function yc(t,e){return e==null?!1:t.tanks.find(n=>n.id===e)?.human===!0}function sb(t,e,n){return t.mode==="ffa"?e.id!==n.id:e.team!==n.team}function Tr(t,e){return e.human===!0&&t.bomber?.playerControlled===!0&&t.bomber.owner===e.id}function L0(t,e){return e===0?t.powerups:t.players.get(e)?.powerups??t.aiRewards.get(e)?.powerups}function $d(t,e){return e===0?t.playerStreak:t.players.get(e)?.streak??t.aiRewards.get(e)?.streak??0}function Zd(t,e,n){const i=t.players.get(e);i&&(i.streak=n);const s=t.aiRewards.get(e);s&&(s.streak=n),e===0&&(t.playerStreak=n)}function rb(t,e){let n=t.aiRewards.get(e);return n||(n={streak:0,powerups:Zu()},t.aiRewards.set(e,n)),n}function ob(t,e){return e===0?t.score:t.players.get(e)?.score??0}function Qu(t,e,n){const i=t.players.get(e);i&&(i.score+=n),e===0&&(t.score+=n)}function ab(t,e){return e===0?t.lives:t.players.get(e)?.lives??0}function cb(t,e,n){const i=t.players.get(e);i&&(i.lives=n),e===0&&(t.lives=n)}function lb(t,e){return e===0?t.respawnTick:t.players.get(e)?.respawnTick??0}function ic(t,e,n){const i=t.players.get(e);i&&(i.respawnTick=n),e===0&&(t.respawnTick=n)}function tp(t,e){return e===0?t.nextLifeAt:t.players.get(e)?.nextLifeAt??1e4}function ub(t,e,n){const i=t.players.get(e);i&&(i.nextLifeAt=n),e===0&&(t.nextLifeAt=n)}function sc(t,e){return e===0?t.artilleryAim:t.players.get(e)?.artilleryAim??null}function Sc(t,e,n){const i=t.players.get(e);i&&(i.artilleryAim=n),e===0&&(t.artilleryAim=n)}function np(t,e){return e===0?t.artilleryWatchUntil:t.players.get(e)?.artilleryWatchUntil??0}function I0(t,e,n){const i=t.players.get(e);i&&(i.artilleryWatchUntil=n),e===0&&(t.artilleryWatchUntil=n)}function db(t,e,n,i,s){const r=t.bounds;if(r.r=Math.hypot(e.size.x*ue/2,e.size.y*ue/2,e.size.z*ue/2)+ue/2,r.cy=e.size.y*ue/2,s)r.cx=s.x,r.cz=s.z;else if(i==="turret"&&n){const o=Wr(n,[0,0,0]);r.cx=o[0],r.cy=o[1],r.cz=o[2]}else r.cx=n.x,r.cz=n.z}const ip=new WeakMap;function jd(t){const e=ip.get(t);if(e&&e.tick===t.tick&&e.structureCount===t.structures.length)return e.ctxs;const n=e?.ctxs??[];let i=0;const s=(r,o,a,c)=>{let l=n[i];l||(l={g:r,bounds:{cx:0,cy:0,cz:0,r:0}},n[i]=l),l.g=r,l.tank=o,l.part=a,l.structure=c,db(l,r,o,a,c),i++};for(const r of t.structures)s(r.grid,void 0,void 0,r);for(const r of t.tanks)r.alive&&(s(r.hull,r,"hull"),s(r.turret,r,"turret"));return n.length=i,ip.set(t,{tick:t.tick,structureCount:t.structures.length,ctxs:n}),n}function fb(t,e,n,i,s,r,o){const a=i-t,c=s-e,l=r-n,d=t-o.cx,f=e-o.cy,u=n-o.cz,h=a*a+c*c+l*l;let m=h>1e-9?-(d*a+f*c+u*l)/h:0;m=m<0?0:m>1?1:m;const v=d+a*m,x=f+c*m,p=u+l*m;return v*v+x*x+p*p<=o.r*o.r}function hb(t,e){return[(e[0]-t.size.x/2+.5)*ue,(e[1]+.5)*ue,(e[2]-t.size.z/2+.5)*ue]}function Wo(t,e){const n=hb(t.g,e);return t.structure?[t.structure.x+n[0],n[1],t.structure.z+n[2]]:t.part==="turret"?Wr(t.tank,n):Qm(t.tank,n)}const po=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],z0=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],rc=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],pb=(t,e)=>Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2]);function k0(t){return t.tank?"metal":t.structure?.kind==="pine"?"wood":"stone"}function mb(t){return t.tank?"tank":t.structure?"structure":"ground"}function Jd(t,e,n,i,s,r="shell"){const o=Wt(e.g,n[0],n[1],n[2]);if(!o)return;e.structure&&s!==null&&(e.structure.lastHitBy=s);const a=Wo(e,n);ts(e.g,n[0],n[1],n[2],null),i.set(e.g,e),e.tank&&(t.lastHitSource.set(e.tank.id,r),s!==null?(t.threats.set(e.tank.id,{tick:t.tick,from:s}),t.lastHitBy.set(e.tank.id,s),Xd(t,e.tank.id,s)):t.lastHitBy.set(e.tank.id,null)),t.events.push({kind:"blockDestroyed",pos:a,by:s,material:k0(e)}),o.type==="ammo"&&t.pendingExplosions.push({pos:a,radius:r0,damage:o0,source:"ammo",by:s});for(const c of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const l=[n[0]+c[0],n[1]+c[1],n[2]+c[2]],d=Wt(e.g,l[0],l[1],l[2]);d&&(d.hp-=p1*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),d.hp<=0&&Jd(t,e,l,i,s,r))}}function Xo(t,e,n,i,s,r,o="shell"){if(e.structure?.indestructible||e.tank&&Tr(t,e.tank))return;const a=Wt(e.g,n[0],n[1],n[2]);a&&(e.structure&&r!==null&&(e.structure.lastHitBy=r),a.hp-=i*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),e.tank&&(t.lastHitSource.set(e.tank.id,o),r!==null?(t.threats.set(e.tank.id,{tick:t.tick,from:r}),t.lastHitBy.set(e.tank.id,r),Xd(t,e.tank.id,r)):t.lastHitBy.set(e.tank.id,null)),a.hp<=0&&Jd(t,e,n,s,r,o))}function sp(t,e,n,i,s,r,o){const a=n-t,c=i-e,l=a*a+c*c,d=l>1e-9?Math.max(0,Math.min(1,((s-t)*a+(r-e)*c)/l)):1,f=t+a*d,u=e+c*d;return Math.hypot(s-f,r-u)<=o}function gb(t,e){const n=Wd*ln,i=jd(t);for(const r of t.shells){if(!r.alive||r.spawnedTick===t.tick)continue;let o=1/0,a=null;for(const m of t.fences){if(!ki(t,m)||m.owner===r.owner||m.passTeam!==void 0&&t.tanks.find(p=>p.id===r.owner)?.team===m.passTeam)continue;const v=z1(m,r.pos,r.dir,n);v!==null&&v<o&&(o=v,a=m)}const c=r.pos[0]+r.dir[0]*n,l=r.pos[2]+r.dir[2]*n;let d=!1;if(r.pos[1]<1.5)for(let m=0;m<t.mines.length;m++){const v=t.mines[m];if(sp(r.pos[0],r.pos[2],c,l,v.x,v.z,.85)){t.mines.splice(m,1),t.pendingExplosions.push({pos:[v.x,.4,v.z],radius:Nd,damage:Wm,source:"mine",by:v.owner<0?null:v.owner}),r.alive=!1,t.events.push({kind:"shellImpact",pos:[v.x,.4,v.z],surface:"ground"}),d=!0;break}}if(!d&&r.pos[1]<.9)for(let m=0;m<t.caltrops.length;m++){const v=t.caltrops[m];if(sp(r.pos[0],r.pos[2],c,l,v.x,v.z,v.radius)){t.caltrops.splice(m,1),t.pendingExplosions.push({pos:[v.x,.4,v.z],radius:3,damage:6,source:"caltrops",by:v.owner<0?null:v.owner}),r.alive=!1,t.events.push({kind:"shellImpact",pos:[v.x,.4,v.z],surface:"ground"}),d=!0;break}}if(d)continue;const f=[],u=r.pos[1]+r.dir[1]*n;for(const m of i){if(m.tank&&m.tank.id===r.owner||m.bounds&&!fb(r.pos[0],r.pos[1],r.pos[2],c,u,l,m.bounds))continue;let v,x;if(m.structure)v=[r.pos[0]-m.structure.x,r.pos[1],r.pos[2]-m.structure.z],x=r.dir;else{const p=m.part==="turret"?e0:Nc;v=p(m.tank,r.pos),x=z0(p(m.tank,po(r.pos,r.dir)),v)}for(const p of zo(m.g,v,x,n))f.push({t:p.t,ctx:m,cell:p.cell})}if(f.sort((m,v)=>m.t-v.t),r.hitTanks||(r.hitTanks=[]),o!==1/0&&a&&(!f.length||o<=f[0].t)&&a){r.pos=po(r.pos,rc(r.dir,o)),r.alive=!1,a.charges!==void 0&&a.charges--,t.events.push({kind:"shellImpact",pos:[...r.pos],surface:"fence"});continue}for(const m of f){if(!r.alive||a&&ki(t,a)&&m.t>=o)break;const v=Wt(m.ctx.g,m.cell[0],m.cell[1],m.cell[2]);if(!v)continue;const x=Wo(m.ctx,m.cell);if(m.ctx.tank&&(t.lastHitBy.set(m.ctx.tank.id,r.owner),t.lastHitSource.set(m.ctx.tank.id,"shell"),r.hitTanks.includes(m.ctx.tank.id)||(r.hitTanks.push(m.ctx.tank.id),t.events.push({kind:"tankHit",id:m.ctx.tank.id,pos:x,by:r.owner}))),m.ctx.structure?.indestructible){r.alive=!1,t.events.push({kind:"shellImpact",pos:x,surface:"structure"});break}const p=x1[v.type];if(r.budget<p){Xo(t,m.ctx,m.cell,1,e,r.owner),r.alive=!1,t.events.push({kind:"shellImpact",pos:x,surface:mb(m.ctx)});break}r.budget-=p,Jd(t,m.ctx,m.cell,e,r.owner)}if(r.alive){if(o!==1/0&&a&&ki(t,a)&&o<n){r.pos=po(r.pos,rc(r.dir,o)),r.alive=!1,a.charges!==void 0&&a.charges--,t.events.push({kind:"shellImpact",pos:[...r.pos],surface:"fence"});continue}r.pos=po(r.pos,rc(r.dir,n)),r.pos[1]<0?(r.alive=!1,t.events.push({kind:"shellImpact",pos:[r.pos[0],0,r.pos[2]],surface:"ground"})):(Math.abs(r.pos[0])>t.arenaHalf||Math.abs(r.pos[2])>t.arenaHalf)&&(r.alive=!1)}}let s=0;for(const r of t.shells)r.alive&&(t.shells[s++]=r);t.shells.length=s}function xb(t,e){const n=jd(t);for(;t.pendingExplosions.length;){const i=t.pendingExplosions.shift();t.events.push({kind:"explosion",pos:i.pos,radius:i.radius,damage:i.damage,source:i.source});for(const s of n)if(!(s.tank&&!s.tank.alive)){if(s.bounds){const r=s.bounds;if(Math.hypot(i.pos[0]-r.cx,i.pos[1]-r.cy,i.pos[2]-r.cz)>i.radius+r.r)continue}for(let r=0;r<s.g.size.z;r++)for(let o=0;o<s.g.size.y;o++)for(let a=0;a<s.g.size.x;a++){if(!Wt(s.g,a,o,r))continue;const c=[a,o,r];pb(Wo(s,c),i.pos)<=i.radius&&Xo(t,s,c,i.damage,e,i.by??null,i.source)}}}}function Eo(t,e,n,i){if(!n.length)return;const s=n.map(a=>Wo(e,a)),r=[0,0,0];for(const a of s)r[0]+=a[0]/s.length,r[1]+=a[1]/s.length,r[2]+=a[2]/s.length;const o={id:t.nextId++,pos:r,vel:[(t.rng.next()-.5)*3,2+t.rng.next()*2,(t.rng.next()-.5)*3],angle:0,spin:(t.rng.next()-.5)*6,settleTick:t.tick+m1,cells:n.map((a,c)=>({off:z0(s[c],r),type:i[c]??"hull"}))};if(t.chunks.push(o),t.events.push({kind:"chunkDetached",id:o.id,pos:[...r],material:k0(e)}),e.structure&&n.length>=8&&r[1]>=4){const a=Math.min(5,1.2+Math.sqrt(n.length)*.5);t.telegraphs.push({x:r[0],z:r[2],impactTick:o.settleTick,radius:a,kind:"crush",ownerId:e.structure.lastHitBy??void 0})}}function vb(t,e){const n=new Set,i=jd(t);for(const[s,r]of e){if(r.tank&&(r.tank.systems=void 0),n.has(s))continue;n.add(s);const o=r.structure?"structure":r.part,a=[],c=i0(s,o);if(c.length===0){const l=Ja(s,[],a,Qa);if(Eo(t,r,l,a),r.tank&&r.part==="hull"){r.tank.alive=!1;const d=t.lastHitBy.get(r.tank.id)??null;t.events.push({kind:"tankKilled",id:r.tank.id,pos:[r.tank.x,1,r.tank.z],by:d,cause:"core",source:t.lastHitSource.get(r.tank.id)??"shell"}),V0(t,r.tank,d),r.tank.human?X0(t,r.tank):(G0(t,r.tank.id),W0(t,r.tank));const f=i.find(u=>u.tank===r.tank&&u.part==="turret");if(f&&!n.has(f.g)){n.add(f.g);const u=[],h=Ja(f.g,[],u,Qa);Eo(t,f,h,u)}}}else{const l=Ja(s,c,a,Qa);l.length&&Eo(t,r,l,a)}r.structure?.kind==="scan"&&r.structure.downAt===void 0&&!s.cells.some(Boolean)&&(r.structure.downAt=t.tick,t.scanOutages.push({x:r.structure.x,z:r.structure.z,untilTick:t.tick+900,radius:80}),t.events.push({kind:"radarDown",pos:[r.structure.x,1.2,r.structure.z],by:null}))}}function _b(t,e){for(const n of t.tanks){if(!n.alive)continue;if(n.selfDestructTick===null){if(Bd(n.turret,"gun")>0)continue;n.selfDestructBy=t.lastHitBy.get(n.id)??null,n.selfDestructTick=t.tick+u0,t.events.push({kind:"selfDestructArmed",id:n.id,pos:[n.x,1,n.z],seconds:10});continue}if(t.tick<n.selfDestructTick)continue;t.pendingExplosions.push({pos:[n.x,.6,n.z],radius:T1,damage:b1,source:"selfDestruct"});for(const[s,r]of[[n.hull,"hull"],[n.turret,"turret"]]){const o={g:s,tank:n,part:r},a=[],c=Ja(s,[],a,Qa);Eo(t,o,c,a),e.set(s,o)}n.alive=!1;const i=n.selfDestructBy??null;t.events.push({kind:"tankKilled",id:n.id,pos:[n.x,1,n.z],by:i,cause:"selfDestruct",source:"selfDestruct"}),V0(t,n,i),n.human?X0(t,n):(G0(t,n.id),W0(t,n))}}function Mb(t){let e=0,n=!1;for(let i=0;i<t.chunks.length;i++){const s=t.chunks[i];if(s.vel[1]-=9.8*ln,s.pos=po(s.pos,rc(s.vel,ln)),s.angle+=s.spin*ln,s.pos[1]>.2&&t.tick<s.settleTick){t.chunks[e++]=s;continue}n=!0;for(const r of s.cells)t.rubble.push({x:s.pos[0]+r.off[0],z:s.pos[2]+r.off[2],type:r.type,born:t.tick})}if(n){for(t.chunks.length=e;t.rubble.length>a0;)t.rubble.shift();t.rubbleRev++,t.events.push({kind:"rubbleChanged"})}}function U0(t,e){const n=t.abilities.get(e.id);if(!n||n.id!=="mines"||n.charges<=0||t.tick<n.cooldownUntil||t.mines.filter(s=>s.owner>=0).length>=12)return;n.charges--,n.cooldownUntil=t.tick+Vm;const i=2.6;t.mines.push({id:t.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),armedTick:t.tick+ME,untilTick:t.tick+yE,armed:!1})}function yb(t){if(t.tick%60===0)for(const e of t.tanks){if(e.human||!e.alive)continue;const n=t.abilities.get(e.id);if(!n||Gu(n.id)&&n.charges<=0||t.tick<n.cooldownUntil||n.id!=="mines"&&n.id!=="caltrops"&&n.id!=="scanner"&&n.id!=="shield")continue;const i=t.brains.get(e.id);if(!i)continue;if(n.id==="scanner"){if(t.structures.some(l=>l.kind==="beacon"&&l.owner===e.id&&l.grid.cells.some(Boolean))||i.mode==="engage"&&i.debug.los||t.tick%600!==0)continue;F0(t,e);continue}if(i.targetId===null)continue;const s=t.tanks.find(c=>c.id===i.targetId);if(!s||!s.alive)continue;const r=Math.hypot(s.x-e.x,s.z-e.z);if(r<8||r>55)continue;const o=t.threats.get(e.id),a=o!==void 0&&t.tick-o.tick<120;if(n.id==="shield"){if(!a&&i.mode!=="engage")continue;O0(t,e)}else if(n.id==="caltrops"){if(r>35||i.mode!=="engage"&&i.mode!=="reposition"&&!a)continue;N0(t,e)}else{if(r>38||i.mode!=="engage"&&i.mode!=="reposition"&&!a)continue;U0(t,e)}}}function Sb(t){if(!t.hardMode||t.tick%30!==0)return;const e=t.tanks.filter(n=>n.alive&&n.human!==!0&&!n.stationary&&t.aiRewards.has(n.id)).map(n=>n.id);for(const n of e){const i=t.tanks.find(r=>r.id===n);if(!i?.alive)continue;const s=t.aiRewards.get(n);if(s){if(s.powerups.supertank){mo(t,i,"supertank");continue}if(s.powerups.bomber){mo(t,i,"bomber");continue}if(s.powerups.missile){mo(t,i,"missile");continue}s.powerups.artillery&&mo(t,i,"artillery")}}}function N0(t,e){const n=t.abilities.get(e.id);if(!n||n.id!=="caltrops"||n.charges<=0||t.tick<n.cooldownUntil||t.caltrops.length>=10)return;n.charges--,n.cooldownUntil=t.tick+Xm;const i=4.2;t.caltrops.push({id:t.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),radius:qm,untilTick:t.tick+TE})}function F0(t,e){const n=t.abilities.get(e.id);if(!n||n.id!=="scanner"||t.tick<n.cooldownUntil||t.structures.filter(c=>c.kind==="beacon"&&c.owner===e.id&&c.grid.cells.some(Boolean)).length>=2)return;n.cooldownUntil=t.tick+Ym;const s=4.2,r=Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*s)),o=Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*s)),a=$n(t.nextId++,"beacon",r,o,e.id);a.untilTick=t.tick+CE,t.structures.push(a),t.events.push({kind:"scanPing",owner:e.id,pos:[r,.5,o]})}function O0(t,e){const n=t.abilities.get(e.id);if(!n||n.id!=="shield"||t.tick<n.cooldownUntil)return;n.cooldownUntil=t.tick+Km;const i=e.heading,s=Math.max(-190,Math.min(190,e.x+Math.sin(i)*Ch)),r=Math.max(-190,Math.min(190,e.z+Math.cos(i)*Ch)),o=IE/2,a=Math.cos(i)*o,c=-Math.sin(i)*o,l=Math.max(-190,Math.min(190,s+a)),d=Math.max(-190,Math.min(190,r+c)),f=Math.max(-190,Math.min(190,s-a)),u=Math.max(-190,Math.min(190,r-c));t.fences.push({id:t.nextId++,ax:l,az:d,bx:f,bz:u,pylonA:0,pylonB:0,height:zE,owner:e.id,kind:"shield",charges:DE,untilTick:t.tick+LE})}function Zi(t,e,n){const i=L0(t,e);if(!i||i[n])return;const s=$d(t,e);s===CT[n]&&(n==="artillery"&&t.artilleryUsed||(i[n]=!0,t.events.push({kind:"powerupEarned",powerup:n,streak:s,owner:e})))}function H0(t,e){const n=t.players.get(e);n&&(n.kills++,Zd(t,e,$d(t,e)+1),Zi(t,e,"missile"),Zi(t,e,"supertank"),Zi(t,e,"bomber"),Zi(t,e,"artillery"))}function B0(t,e){t.hardMode&&(rb(t,e),Zd(t,e,$d(t,e)+1),Zi(t,e,"missile"),Zi(t,e,"supertank"),Zi(t,e,"bomber"),Zi(t,e,"artillery"))}function G0(t,e){t.aiRewards.delete(e)}function V0(t,e,n){const i=n===null?void 0:t.tanks.find(s=>s.id===n);if(!(!i||!sb(t,i,e)))if(t.mode==="tdm"&&(t.teamScores[i.team]+=1),n!==null&&yc(t,n)){if(H0(t,n),!e.human){const s=t.brains.get(e.id);Qu(t,n,s?.kind==="super"?So.super:So.slow)}}else t.hardMode&&i.human!==!0&&!i.stationary&&B0(t,i.id)}function W0(t,e){e.team<0||e.team>1||e.stationary||t.brains.get(e.id)?.kind==="slow"&&(t.aiDeaths[e.team]++,t.aiRespawnTick[e.team]=Math.max(t.aiRespawnTick[e.team],t.tick+ec(t.aiDeaths[e.team])))}function X0(t,e){const n=t.players.get(e.id);if(!n)return;if(n.deaths++,Zd(t,e.id,0),Sc(t,e.id,null),I0(t,e.id,0),t.mode==="coop"){t.lives=Math.max(0,t.lives-1);for(const s of t.players.values())s.lives=t.lives;t.lives<=0?(t.phase="over",t.matchWinner=1):ic(t,e.id,t.tick+ec(n.deaths));return}if(t.mode==="tdm"||t.multiplayer){ic(t,e.id,t.tick+ec(n.deaths));return}const i=ab(t,e.id)-1;cb(t,e.id,i),i<=0?t.phase="over":ic(t,e.id,t.tick+ec(n.deaths))}function mo(t,e,n){const i=L0(t,e.id);if(!i||!i[n]||!e.alive)return!1;const r=t.tanks.filter(o=>o.alive&&o.id!==e.id&&(t.mode==="ffa"||o.team!==e.team)).reduce((o,a)=>o?Math.hypot(a.x-e.x,a.z-e.z)<Math.hypot(o.x-e.x,o.z-e.z)?a:o:a,null);if(n==="artillery")return t.artilleryUsed?!1:e.human===!0?sc(t,e.id)?!1:(t.artilleryUsed=!0,i.artillery=!1,Sc(t,e.id,{x:e.x,z:e.z}),t.events.push({kind:"powerupUsed",powerup:"artillery",owner:e.id}),!0):r?(t.artilleryUsed=!0,i.artillery=!1,q0(t,e.id,r.x,r.z),t.events.push({kind:"powerupUsed",powerup:"artillery",owner:e.id}),!0):!1;if(n==="missile"){if(!r)return!1;Yd(t,{target:{kind:"tank",id:r.id,weight:1,pos:[r.x,1,r.z]},owner:e.id})}else if(n==="supertank"){const o=e.human===!0,a=Vd(e.id,"super",e.x,e.z,e.heading,e.team,o);a.turretYaw=e.turretYaw,a.gunPitch=e.gunPitch,a.speed=e.speed,a.cooldown=e.cooldown,a.spawnTick=e.spawnTick,a.selfDestructTick=e.selfDestructTick,a.selfDestructBy=e.selfDestructBy??null;const c=t.tanks.findIndex(l=>l.id===e.id);if(c>=0&&(t.tanks[c]=a),!o){const l=t.brains.get(e.id);l&&(l.kind="super")}t.abilities.set(e.id,Ur(t.abilities.get(e.id)?.id??"mines"))}else{if(t.bomber)return!1;const o=r?Math.atan2(r.x-e.x,r.z-e.z):e.heading,a=Math.max(-190,Math.min(190,e.x-Math.sin(o)*165)),c=Math.max(-190,Math.min(190,e.z-Math.cos(o)*165)),l=e.human===!0;t.bomber={id:t.nextId++,pos:[a,22,c],dir:[Math.sin(o),0,Math.cos(o)],speed:30,hp:4,alive:!0,nextBomb:t.tick+30,targetId:r?.id??e.id,owner:e.id,playerControlled:l,runUntilTick:l?t.tick+1500:void 0}}return i[n]=!1,t.events.push({kind:"powerupUsed",powerup:n,owner:e.id}),!0}function q0(t,e,n,i){const s=t.arenaHalf-(Ps+ko),r=Math.max(-s,Math.min(s,n)),o=Math.max(-s,Math.min(s,i));for(let a=0;a<Ll;a++){const c=a/Ll*Math.PI*2,l=r+Math.sin(c)*Ps,d=o+Math.cos(c)*Ps;t.telegraphs.push({x:l,z:d,impactTick:t.tick+Lh+a*Ih,radius:ko,kind:"artillery",ownerId:e}),t.events.push({kind:"bombTelegraph",pos:[l,0,d]})}I0(t,e,t.tick+Lh+Ih*(Ll-1)+30),t.events.push({kind:"artilleryCalled",pos:[r,0,o],owner:e})}function Eb(t,e){if(!t.caltrops.length)return;const n=t.tick%30===0;for(const s of t.caltrops){if(t.tick>=s.untilTick)continue;const r=t.tanks.find(o=>o.id===s.owner);for(const o of t.tanks){if(!o.alive||Math.hypot(o.x-s.x,o.z-s.z)>s.radius||t.mode!=="ffa"&&r&&o.team===r.team||(o.speed*=RE,!n))continue;const a=[];for(let c=0;c<o.hull.size.z;c++)for(let l=0;l<o.hull.size.y;l++)for(let d=0;d<o.hull.size.x;d++)Wt(o.hull,d,l,c)?.type==="tread"&&a.push([d,l,c]);if(a.length)for(let c=0;c<AE&&a.length;c++){const l=a.splice(Math.floor(t.rng.next()*a.length),1)[0];Xo(t,{g:o.hull,tank:o,part:"hull"},l,bE,e,s.owner<0?null:s.owner,"caltrops")}}}let i=0;for(const s of t.caltrops)t.tick<s.untilTick&&(t.caltrops[i++]=s);t.caltrops.length=i}function Tb(t){let e=0;for(const n of t.mines){if(t.tick>=n.untilTick)continue;!n.armed&&t.tick>=n.armedTick&&(n.armed=!0);let i=!1;if(n.armed){const s=t.tanks.find(r=>r.id===n.owner);for(const r of t.tanks)if(!(!r.alive||r.id===n.owner||!ys(t,r))&&!(t.mode!=="ffa"&&s&&r.team===s.team)&&Math.hypot(r.x-n.x,r.z-n.z)<=SE){i=!0;break}}i?t.pendingExplosions.push({pos:[n.x,.4,n.z],radius:Nd,damage:Wm,source:"mine",by:n.owner<0?null:n.owner}):t.mines[e++]=n}t.mines.length=e}function bb(t){let e=0;for(const n of[t.hull,t.turret])for(const i of n.cells){if(e>=Fl)break;if(!i)continue;const s=Go[i.type];i.hp>=s||(i.hp=Math.min(s,i.hp+1),e++)}if(e<Fl){const n=[[t.hull,t.hullBlueprint],[t.turret,t.turretBlueprint]];for(const[i,s]of n)for(let r=0;r<i.cells.length&&e<Fl;r++){if(i.cells[r])continue;const o=s.cells[r];o&&(i.cells[r]={type:o.type,hp:o.hp},i.rev++,e++)}}e&&(t.systems=void 0)}function Ab(t){if(t.tick%30===0)for(const e of t.bases)for(const n of t.tanks)!n.alive||n.team!==e.team||Tr(t,n)||Math.hypot(n.x-e.repairX,n.z-e.repairZ)>e.repairRadius||bb(n);for(const e of t.bases){const n=t.captures.find(o=>o.baseTeam===e.team);if(!n||n.stage>=e.stages.length)continue;const i=e.stages[n.stage];let s=0,r=0;for(const o of t.tanks)o.alive&&(Tr(t,o)||Math.hypot(o.x-i.x,o.z-i.z)>i.radius||(o.team===e.team?r++:s++));if(n.attackers=s,n.defenders=r,s>0&&r===0?n.progress+=ln/ep*(1+.7*(s-1)):r>0&&(n.progress-=ln/(ep*2)),n.progress=Math.max(0,Math.min(1,n.progress)),n.progress>=1){const o=s>0?e.team===0?1:0:null;o!==null?(n.stage+=1,n.progress=0,t.events.push({kind:"baseStageCaptured",team:o,baseTeam:e.team,stage:n.stage,stages:e.stages.length}),n.stage>=e.stages.length&&(t.matchWinner=o,t.phase="over",t.events.push({kind:"baseCaptured",team:o,baseTeam:e.team}))):n.progress=0}}}function Rb(t,e){const n=t.droneShots;let i=0;for(let r=0;r<n.length;r++){const o=n[r];if(o.life-=1,o.pos[0]+=o.dir[0]*o.speed/60,o.pos[1]+=o.dir[1]*o.speed/60,o.pos[2]+=o.dir[2]*o.speed/60,o.life<=0)continue;let a=!1;for(const c of t.tanks){if(!c.alive||c.team===o.team||Tr(t,c)||Math.hypot(c.x-o.pos[0],1-o.pos[1],c.z-o.pos[2])>1.8)continue;const l={g:c.hull,tank:c,part:"hull"},d=[];for(let f=0;f<c.hull.size.z;f++)for(let u=0;u<c.hull.size.y;u++)for(let h=0;h<c.hull.size.x;h++)Wt(c.hull,h,u,f)&&d.push([h,u,f]);if(d.length){const f=d[Math.floor(t.rng.next()*d.length)];Xo(t,l,f,2,e,null,"drone")}t.events.push({kind:"explosion",pos:[...o.pos],radius:.5,damage:0,source:"airburst"}),a=!0;break}a||(n[i++]=o)}n.length=i;for(const r of t.drones)if(r.alive){for(const o of t.shells)if(o.alive&&!(Math.hypot(o.pos[0]-r.x,o.pos[1]-r.y,o.pos[2]-r.z)>2.4)){if(o.alive=!1,r.hp-=1,r.hp<=0){r.alive=!1;const a=t.tanks.find(c=>c.id===o.owner);a&&a.team!==r.team&&(t.teamScores[a.team]+=1),o.owner!==void 0&&a&&a.team!==r.team&&(yc(t,o.owner)?H0(t,o.owner):t.hardMode&&a.human!==!0&&!a.stationary&&B0(t,o.owner)),t.events.push({kind:"droneKilled",id:r.id,team:r.team,by:o.owner,pos:[r.x,r.y,r.z]}),t.events.push({kind:"explosion",pos:[r.x,r.y,r.z],radius:2,damage:0,source:"airburst"})}break}}for(const r of t.drones){if(!r.alive)continue;const o=t.bases.find(y=>y.team===r.baseTeam),a=t.captures.find(y=>y.baseTeam===r.baseTeam);if(!o||!a)continue;if(!r.active){if(a.stage<r.stage||!o.stages[r.stage]||!t.tanks.some(R=>R.alive&&R.team!==r.baseTeam&&!Tr(t,R)&&Math.hypot(R.x-o.x,R.z-o.z)<=62))continue;r.active=!0,r.cooldown=t.tick+30,t.events.push({kind:"droneLaunched",id:r.id,team:r.team,pos:[r.x,r.y,r.z]})}let c=null,l=25;for(const y of t.tanks){if(!y.alive||y.team===r.baseTeam||!ys(t,y)||Tr(t,y))continue;const M=Math.hypot(y.x-r.x,y.z-r.z);M>=l||zs(t,[r.x,r.y,r.z],[y.x,1.2,y.z])&&(l=M,c=y)}r.targetId=c?.id??null,r.angle+=r.orbitDir*.45/60;const d=o.stages[Math.min(r.stage,o.stages.length-1)],f=c??d,u=c?26:16,h=f.x+Math.sin(r.angle)*u,m=f.z+Math.cos(r.angle)*u,v=h-r.x,x=m-r.z,p=Math.hypot(v,x),S=Math.min(p,14/60);if(p>1e-6&&(r.dirX=v/p,r.dirZ=x/p,r.x+=r.dirX*S,r.z+=r.dirZ*S),r.x=Math.max(-190,Math.min(190,r.x)),r.z=Math.max(-190,Math.min(190,r.z)),r.y+=((c?9:8)-r.y)*.05,c&&t.tick>=r.cooldown&&l<=25){const y=Math.hypot(c.x-r.x,1.2-r.y,c.z-r.z)||1;t.droneShots.push({id:t.nextId++,droneId:r.id,team:r.team,pos:[r.x,r.y,r.z],dir:[(c.x-r.x)/y,(1.2-r.y)/y,(c.z-r.z)/y],speed:60,life:90}),r.cooldown=t.tick+90+Math.floor(t.rng.next()*60)}}let s=0;for(const r of t.drones)r.alive&&(t.drones[s++]=r);t.drones.length=s}function Y0(t){return t.kind==="baseWallX"||t.kind==="baseWallZ"}function rp(t){return Math.max(t.hull.size.x,t.hull.size.z)*ue*.45}function Cb(t){for(let e=0;e<t.tanks.length;e++){const n=t.tanks[e];if(n.alive)for(let i=e+1;i<t.tanks.length;i++){const s=t.tanks[i];if(!s.alive||n.stationary&&s.stationary)continue;const r=rp(n),o=rp(s),a=r+o;let c=s.x-n.x,l=s.z-n.z,d=Math.hypot(c,l);if(d>=a)continue;if(d<1e-5){const x=(n.id*37+s.id*91)%360*(Math.PI/180);c=Math.sin(x),l=Math.cos(x),d=1}const f=c/d,u=l/d,h=a-d,m=n.stationary?0:s.stationary?1:.5,v=s.stationary?0:n.stationary?1:.5;n.x=Math.max(-t.arenaHalf+1.5,Math.min(t.arenaHalf-1.5,n.x-f*h*m)),n.z=Math.max(-t.arenaHalf+1.5,Math.min(t.arenaHalf-1.5,n.z-u*h*m)),s.x=Math.max(-t.arenaHalf+1.5,Math.min(t.arenaHalf-1.5,s.x+f*h*v)),s.z=Math.max(-t.arenaHalf+1.5,Math.min(t.arenaHalf-1.5,s.z+u*h*v))}}}function wb(t,e){const n=e.hull.size.x*ue/2,i=e.hull.size.z*ue/2,s=Math.hypot(n,i)*.9,r=ue/2,o=e.hull.size.y*ue,a=Math.sin(e.heading),c=Math.cos(e.heading);for(let l=0;l<6;l++){let d=0,f=0,u=0;for(const m of t.structures){if(!Y0(m)&&!m.indestructible||!m.grid.cells.some(R=>R))continue;const v=m.grid.size.x*ue/2,x=m.grid.size.z*ue/2;if(e.x<m.x-v-s||e.x>m.x+v+s||e.z<m.z-x-s||e.z>m.z+x+s)continue;const p=Math.max(0,Math.floor((e.x-s-m.x)/ue+m.grid.size.x/2)),S=Math.min(m.grid.size.x-1,Math.floor((e.x+s-m.x)/ue+m.grid.size.x/2)),y=Math.max(0,Math.floor((e.z-s-m.z)/ue+m.grid.size.z/2)),M=Math.min(m.grid.size.z-1,Math.floor((e.z+s-m.z)/ue+m.grid.size.z/2));for(let R=y;R<=M;R++)for(let C=p;C<=S;C++){let P=!1;for(let W=0;W<m.grid.size.y&&W*ue<o;W++)if(Wt(m.grid,C,W,R)){P=!0;break}if(!P)continue;const I=m.x+(C-m.grid.size.x/2+.5)*ue,T=m.z+(R-m.grid.size.z/2+.5)*ue,b=Math.max(I-r,Math.min(e.x,I+r)),N=Math.max(T-r,Math.min(e.z,T+r)),H=e.x-b,w=e.z-N,D=Math.hypot(H,w);if(D>=s)continue;let O,G,Z;if(D>1e-6)O=H/D,G=w/D,Z=s-D;else{const W=r+s-Math.abs(e.x-I),ie=r+s-Math.abs(e.z-T);W<ie?(O=e.x>=I?1:-1,G=0,Z=W):(O=0,G=e.z>=T?1:-1,Z=ie)}Z>d&&(d=Z,f=O,u=G)}}if(d<=0)break;e.x+=f*d,e.z+=u*d,a*f+c*u<-.995&&(e.speed*=.5)}}function K0(t,e=[]){if(t.events.length=0,t.phase==="over")return;t.tick+=1;const n=new Map;if(t.mode==="tdm")for(const s of t.tanks){if(!s.human||!s.alive)continue;const r=e[s.id]?.aiOrder;r&&(t.teamOrders.set(s.team,{order:r,sourceId:s.id,tick:t.tick}),t.events.push({kind:"aiOrder",team:s.team,order:r,by:s.id}))}if(t.phase==="play")for(let s=0;s<t.tanks.length;s++){const r=t.tanks[s];if(!r.human||r.alive)continue;const o=lb(t,r.id);if(o<=0||t.tick<o)continue;const a=e[r.id];if(t.mode==="ffa"&&!a?.firePressed)continue;let c,l,d;if(t.mode==="tdm"){const u=p0(t,r.team);c=u.x,l=u.z,d=u.heading}else if(t.ffaEdgeSpawns){const u=g0(t);c=u.x,l=u.z,d=u.heading}else{const u=t.rng.next()*Math.PI*2;c=Math.sin(u)*120,l=Math.cos(u)*120,d=t.rng.next()*Math.PI*2}const f=pr(r.id,c,l,d,r.team,!0);f.spawnTick=t.tick,t.tanks[s]=f,t.abilities.set(r.id,Ur(t.abilities.get(r.id)?.id??"mines")),ic(t,r.id,0)}if(t.mode==="tdm")for(const s of t.tanks){if(!s.stationary||s.defenseBaseTeam===void 0)continue;const r=t.captures.find(o=>o.baseTeam===s.defenseBaseTeam);s.dormant&&(!r||r.stage>=(s.defenseStage??0))&&(s.dormant=!1,s.warmupUntil=t.tick+90)}for(const s of t.tanks){if(!s.human||!s.alive)continue;const r=e[s.id],o=t.bomber?.playerControlled===!0&&t.bomber.owner===s.id,a=sc(t,s.id)!==null||t.tick<np(t,s.id);r?.powerup&&!o&&!a&&mo(t,s,r.powerup)}for(const s of t.tanks){if(!s.human)continue;const r=sc(t,s.id);if(!r)continue;const o=e[s.id]??Ci();if(!s.alive||o.artilleryCancel){Sc(t,s.id,null);continue}if(o.artilleryAim){const a=t.arenaHalf-(Ps+ko);r.x=Math.max(-a,Math.min(a,o.artilleryAim.x)),r.z=Math.max(-a,Math.min(a,o.artilleryAim.z))}o.artilleryFire&&(q0(t,s.id,r.x,r.z),Sc(t,s.id,null))}const i=t.bomber?.playerControlled===!0?t.bomber.owner:void 0;t.bomberCommand=i!==void 0?e[i]??Ci():null;for(let s=0;s<t.tanks.length;s++){const r=t.tanks[s];if(!r.alive||r.dormant||r.warmupUntil!==void 0&&t.tick<r.warmupUntil)continue;const o=t.brains.get(r.id),a=t.bomber?.playerControlled===!0&&t.bomber.owner===r.id,c=sc(t,r.id)!==null||t.tick<np(t,r.id),l=r.human?a||c?Ci():e[r.id]??Ci():o?y0(t,o,r):Ci();if(r.human&&l.selfDestruct&&r.selfDestructTick===null&&_c(r).drive<=0&&(r.selfDestructTick=t.tick+u0,t.events.push({kind:"selfDestructArmed",id:r.id,pos:[r.x,1,r.z],seconds:10})),l.deployPressed){const d=t.abilities.get(r.id);d?.id==="caltrops"?N0(t,r):d?.id==="scanner"?F0(t,r):d?.id==="shield"?O0(t,r):U0(t,r)}if(t0(r,l,ln,t.arenaHalf),r.cooldown=Math.max(0,r.cooldown-ln),l.fire&&r.cooldown===0&&i0(r.turret,"turret").length>0){const d=l.aimDir??Xu(r),f=Wr(r,[0,ue,r.turret.size.z/2*ue+.15]);t.shells.push({id:t.nextId++,owner:r.id,pos:f,dir:d,budget:h1,alive:!0,spawnedTick:t.tick});const u=t.brains.get(r.id)?.kind,h=u?Ui[u].cooldown:null,m=VE(_c(r).weapon);r.cooldown=(h?h[0]+t.rng.next()*(h[1]-h[0]):s0)*m*r.stats.fireRateMul,t.events.push({kind:"fire",pos:f,dir:d,owner:r.id})}}if(gb(t,n),yT(t),oT(t),VT(t),t.scanOutages.length&&t.tick%60===0&&(t.scanOutages=t.scanOutages.filter(s=>s.untilTick>t.tick)),yb(t),Sb(t),Tb(t),t.tick%600===0){for(const s of t.structures)if(s.kind==="scan"&&s.grid.cells.some(r=>r)){t.events.push({kind:"scanPing",pos:[s.x,.5,s.z]});break}}xb(t,n),Cb(t);for(const s of t.tanks)s.alive&&wb(t,s);for(const s of t.tanks){if(!s.alive||Math.abs(s.speed)<.5)continue;const r=s.hull.size.x*ue/2,o=s.hull.size.z*ue/2,a=Math.hypot(r,o)+ue,c=s.hull.size.y*ue;for(const l of t.structures){if(Y0(l)||l.indestructible)continue;const d=l.grid.size.x*ue/2+a,f=l.grid.size.z*ue/2+a;if(Math.abs(s.x-l.x)>d||Math.abs(s.z-l.z)>f)continue;const u=s.x-l.x,h=s.z-l.z,m=Math.max(0,Math.floor((u-a)/ue+l.grid.size.x/2)),v=Math.min(l.grid.size.x-1,Math.ceil((u+a)/ue+l.grid.size.x/2)),x=Math.max(0,Math.floor((h-a)/ue+l.grid.size.z/2)),p=Math.min(l.grid.size.z-1,Math.ceil((h+a)/ue+l.grid.size.z/2)),S=[];for(let C=x;C<=p;C++)for(let P=m;P<=v;P++)for(let I=0;I<l.grid.size.y&&!(I*ue>=c);I++){if(!Wt(l.grid,P,I,C))continue;const T=l.x+(P-l.grid.size.x/2+.5)*ue,b=l.z+(C-l.grid.size.z/2+.5)*ue,N=Nc(s,[T,0,b]);Math.abs(N[0])<=r+ue*.5&&Math.abs(N[2])<=o+ue*.5&&S.push([P,I,C])}if(!S.length)continue;const y={g:l.grid,structure:l},M=[],R=[];for(const C of S){const P=Wt(l.grid,C[0],C[1],C[2]);P?.type==="ammo"?t.pendingExplosions.push({pos:Wo(y,C),radius:r0,damage:o0,source:"ammo",by:s.id}):(R.push(C),M.push(P?.type??"hull")),ts(l.grid,C[0],C[1],C[2],null)}n.set(l.grid,y),Eo(t,y,R,M),s.speed*=.85}for(const l of t.fences){if(!ki(t,l)||l.owner===s.id||l.passTeam!==void 0&&s.team===l.passTeam)continue;const d=k1(l,s.x,s.z,s.hull.size.z*ue/2);d&&(s.x+=d.x,s.z+=d.z,s.speed*=.5)}}if(t.tick%30===0){for(const r of t.lavaPools)if(!(t.tick>=r.untilTick))for(const o of t.tanks){if(!o.alive||Math.hypot(o.x-r.x,o.z-r.z)>r.radius)continue;const a=[];for(let c=0;c<o.hull.size.z;c++)for(let l=0;l<o.hull.size.y;l++)for(let d=0;d<o.hull.size.x;d++)Wt(o.hull,d,l,c)&&a.push([d,l,c]);if(a.length)for(let c=0;c<E1&&a.length;c++){const l=a.splice(Math.floor(t.rng.next()*a.length),1)[0];Xo(t,{g:o.hull,tank:o,part:"hull"},l,S1,n,null,"volcano")}}let s=0;for(const r of t.lavaPools)t.tick<r.untilTick&&(t.lavaPools[s++]=r);t.lavaPools.length=s}Eb(t,n),Rb(t,n),vb(t,n),_b(t,n),Mb(t),h0(t),t.mode==="tdm"&&Ab(t);for(const s of t.events)s.kind==="blockDestroyed"&&s.by!==null&&yc(t,s.by)?Qu(t,s.by,So.block):s.kind==="kill"&&s.by!==null&&yc(t,s.by)&&Qu(t,s.by,s.what==="bomber"?So.bomber:So.missile);for(const s of t.tanks)if(s.human)for(;ob(t,s.id)>=tp(t,s.id);){if(t.mode==="coop"){t.lives++;for(const r of t.players.values())r.lives=t.lives}else{const r=t.players.get(s.id);r&&r.lives++,s.id===0&&t.lives++}ub(t,s.id,tp(t,s.id)+1e4)}for(;t.rubble.length>a0;)t.rubble.shift(),t.rubbleRev++;t.phase==="play"&&t.tick>=t.matchTicks&&(t.phase="over",t.events.push({kind:"matchEnd"}))}const Pb=6;function Db(t){const e=t.toUpperCase();let n=2166136261;for(let i=0;i<e.length;i++)n^=e.charCodeAt(i),n=Math.imul(n,16777619);return n>>>0||42}const G2=[3800939,3531007,16755251,16739286,10320895,16769899,7077808,16743275],Lb=["missile","supertank","bomber","artillery"];function Da(t){return typeof t!="number"||!Number.isFinite(t)?0:Math.max(-1,Math.min(1,t))}function fs(t){return t===!0}function V2(t){const e=Lb.includes(t.powerup)?t.powerup:void 0,n=t.artilleryAim,i=n&&Number.isFinite(n.x)&&Number.isFinite(n.z)?{x:n.x,z:n.z}:void 0,s=t.aimDir;let r;if(s&&s.every(o=>Number.isFinite(o))){const o=Math.hypot(s[0],s[1],s[2]);o>1e-4&&(r=[s[0]/o,s[1]/o,s[2]/o])}return{throttle:Da(t.throttle),turn:Da(t.turn),turretYaw:Da(t.turretYaw),gunPitch:Da(t.gunPitch),fire:fs(t.fire),firePressed:fs(t.firePressed),deploy:fs(t.deploy),deployPressed:fs(t.deployPressed),selfDestruct:fs(t.selfDestruct),powerup:e,artilleryAim:i,artilleryFire:fs(t.artilleryFire),artilleryCancel:fs(t.artilleryCancel),aiOrder:t.aiOrder==="follow"||t.aiOrder==="capture"||t.aiOrder==="defend"?t.aiOrder:void 0,aimDir:r}}const Ib=t=>{const e=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/e,t[1]/e,t[2]/e]};class zb{shells=[];nextVolley;recent=[];explosions=0;constructor(e=Math.random){this.nextVolley=.15+e()*.35}get activeCount(){return this.shells.length}get recentEvents(){return this.recent}get explosionCount(){return this.explosions}clear(){this.shells=[],this.recent=[]}forceVolley(e=Math.random,n=0){this.spawnVolley(e,n)}update(e,n=Math.random,i=0){this.nextVolley-=e;const s=[],r=[];for(const o of this.shells)o.age+=e,o.pos[0]+=o.dir[0]*o.speed*e,o.pos[1]+=o.dir[1]*o.speed*e,o.pos[2]+=o.dir[2]*o.speed*e,s.push({kind:"tracer",pos:[...o.pos],dir:[...o.dir]}),o.age>=o.life?(this.explosions++,s.push({kind:"explosion",pos:[...o.pos]})):r.push(o);return this.shells=r,this.nextVolley<=0&&this.spawnVolley(n,i),this.recent=s,s}spawnVolley(e,n){const i=2+Math.floor(e()*2),s=n+(e()-.5)*1.2;for(let r=0;r<i;r++){const o=s+(e()-.5)*.3,a=700+e()*100,c=[Math.sin(o)*a,.6+e()*.8,Math.cos(o)*a],l=o+(e()-.5)*.35,d=a+(e()-.5)*80,f=[Math.sin(l)*d,160+e()*80,Math.cos(l)*d],u=Ib([f[0]-c[0],f[1]-c[1],f[2]-c[2]]),h=85+e()*35;this.shells.push({pos:c,dir:u,speed:h,age:0,life:.9+e()*.3})}this.nextVolley=.7+e()*1.1}}const Kt=(t,e,n)=>t<e?e:t>n?n:t,kb=(t,e)=>Math.hypot(t.x-e.x,t.z-e.z);class Ub{ctx=null;master=null;sfx=null;noiseBuffer=null;reverbSend=null;masterValue;sfxValue;hidden=!1;listener=null;localEngine=null;localTread=null;localServo=null;localRepair=null;volcano=null;storm=null;bomber=null;gateHum=null;enemyEngines=new Map;droneLoops=new Map;missileLoops=new Map;lastAt=new Map;blockPending={n:0,x:0,y:0,z:0,wood:0,metal:0,stone:0};chunkPending={n:0,x:0,y:0,z:0,wood:0,metal:0,stone:0};shellPrev=new Map;flybyDone=new Set;liveFences=new Map;fencesSeeded=!1;selfDestructBeep=0;hoverAt=0;duckUntil=0;constructor(e,n){this.masterValue=Kt(e,0,1),this.sfxValue=Kt(n,0,1)}get started(){return this.ctx!==null}unlock(){if(this.ctx){if(this.hidden)return;this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext??window.webkitAudioContext;if(!e)return;let n;try{n=new e({latencyHint:"interactive"})}catch{return}this.ctx=n;const i=n.createGain(),s=n.createGain(),r=n.createDynamicsCompressor();r.threshold.value=-12,r.knee.value=8,r.ratio.value=12,r.attack.value=.003,r.release.value=.25,i.connect(r),r.connect(n.destination),s.connect(i),this.master=i,this.sfx=s;const o=Math.floor(n.sampleRate*2),a=n.createBuffer(1,o,n.sampleRate),c=a.getChannelData(0);for(let l=0;l<o;l++)c[l]=Math.random()*2-1;this.noiseBuffer=a,this.applyVolumes(),this.buildReverb(n),this.buildContinuousLoops(),n.state==="suspended"&&n.resume()}setVolumes(e,n){this.masterValue=Kt(e,0,1),this.sfxValue=Kt(n,0,1),this.applyVolumes()}setHidden(e){this.hidden=e,this.ctx&&(e?this.ctx.state==="running"&&this.ctx.suspend():this.ctx.state==="suspended"&&this.ctx.resume())}applyVolumes(){if(!this.ctx||!this.master||!this.sfx)return;const e=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.masterValue,e,.04),this.sfx.gain.setTargetAtTime(this.sfxValue,e,.04)}now(){return this.ctx?.currentTime??0}can(e,n){const i=this.now()*1e3,s=this.lastAt.get(e)??-1/0;return i-s<n?!1:(this.lastAt.set(e,i),!0)}buildReverb(e){if(!this.master)return;const i=Math.floor(e.sampleRate*1.5),s=e.createBuffer(2,i,e.sampleRate);for(let c=0;c<2;c++){const l=s.getChannelData(c);let d=0;for(let f=0;f<i;f++){const u=f/i,h=Math.random()*2-1;d=d*.55+h*.45,l[f]=d*Math.pow(1-u,2.6)*(c===0?.92:1)}}const r=e.createConvolver();r.buffer=s;const o=e.createGain();o.gain.value=.5;const a=e.createGain();a.gain.value=1,a.connect(r),r.connect(o),o.connect(this.master),this.reverbSend=a}distanceTo(e){const n=this.listener;return n?Math.hypot(e[0]-n.x,e[1]-n.y,e[2]-n.z):0}panner(e,n=12,i=260,s="HRTF"){const o=this.ctx.createPanner();return o.panningModel=s,o.distanceModel="inverse",o.refDistance=n,o.maxDistance=i,o.rolloffFactor=1.25,typeof o.positionX<"u"?(o.positionX.value=e[0],o.positionY.value=e[1],o.positionZ.value=e[2]):o.setPosition(e[0],e[1],e[2]),o}route(e,n={}){const i=this.ctx,s=this.sfx;if(!i||!s)return[];const r=[];let o=e,a=e;if(n.pos){if(n.air!==!1){const l=this.distanceTo(n.pos);if(l>14){const d=i.createBiquadFilter();d.type="lowpass",d.frequency.value=Kt(17e3*Math.exp(-l/85),600,17e3),d.Q.value=.4,o.connect(d),o=d,r.push(d)}}const c=this.panner(n.pos,n.ref??12,n.max??260,n.model??"HRTF");if(n.coneDir){const l=n.coneDir;typeof c.orientationX<"u"?(c.orientationX.value=l[0],c.orientationY.value=l[1],c.orientationZ.value=l[2]):c.setOrientation(l[0],l[1],l[2]),c.coneInnerAngle=70,c.coneOuterAngle=165,c.coneOuterGain=.3}o.connect(c),c.connect(s),a=c,r.push(c)}else o.connect(s);if(n.reverb&&this.reverbSend){const c=i.createGain();c.gain.value=n.reverb,a.connect(c),c.connect(this.reverbSend),r.push(c)}return r}tone(e,n,i,s={}){const r=this.ctx;if(!r||i<=0||this.hidden||s.pos&&this.distanceTo(s.pos)>(s.max??260)*1.1)return;const o=r.currentTime,a=Math.max(.004,s.attack??.008),c=r.createOscillator();c.type=s.type??"sine",c.frequency.setValueAtTime(Math.max(20,e),o),s.endFreq!==void 0&&c.frequency.exponentialRampToValueAtTime(Math.max(20,s.endFreq),o+n);const l=r.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(i,o+a),l.gain.exponentialRampToValueAtTime(1e-4,o+n);let d=l;if(c.connect(l),s.filter){const u=r.createBiquadFilter();u.type=s.filter.type,u.frequency.value=s.filter.freq,u.Q.value=s.filter.q??.7,l.connect(u),d=u}const f=this.route(d,{pos:s.pos,ref:s.ref??12,max:s.max??260,air:s.air,coneDir:s.cone,reverb:s.reverb});c.start(o),c.stop(o+n+.03),c.onended=()=>{try{c.disconnect(),l.disconnect(),d.disconnect();for(const u of f)u.disconnect()}catch{}}}noiseBurst(e,n,i){const s=this.ctx,r=this.noiseBuffer;if(!s||!r||n<=0||this.hidden||i.pos&&this.distanceTo(i.pos)>(i.max??260)*1.1)return;const o=s.currentTime,a=s.createBufferSource();a.buffer=r,a.loop=!0;const c=s.createBiquadFilter();c.type=i.type??"lowpass",c.frequency.setValueAtTime(Math.max(40,i.freq),o),i.endFreq!==void 0&&c.frequency.exponentialRampToValueAtTime(Math.max(40,i.endFreq),o+e),c.Q.value=i.q??.8;const l=s.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(n,o+.006),l.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(c).connect(l);const d=this.route(l,{pos:i.pos,ref:i.ref??12,max:i.max??260,model:i.model??"HRTF",air:i.air,coneDir:i.cone,reverb:i.reverb});a.start(o),a.stop(o+e+.03),a.onended=()=>{try{a.disconnect(),c.disconnect(),l.disconnect();for(const f of d)f.disconnect()}catch{}}}buildContinuousLoops(){!this.ctx||!this.sfx||!this.noiseBuffer||(this.localEngine=this.createEngineLoop(),this.localTread=this.createNoiseLoop("bandpass",700,.8,0),this.localServo=this.createServoLoop(),this.localRepair=this.createServoLoop(160),this.volcano=this.createNoiseLoop("lowpass",95,.7,0),this.storm=this.createNoiseLoop("highpass",1300,.9,0),this.gateHum=this.createNoiseLoop("bandpass",105,12,0,[0,1.2,0]),this.setLoopGain(this.localEngine,0),this.setLoopGain(this.localTread,0),this.setLoopGain(this.localServo,0),this.setLoopGain(this.localRepair,0),this.setLoopGain(this.volcano,0),this.setLoopGain(this.storm,0),this.setLoopGain(this.gateHum,0))}createEngineLoop(e){const n=this.ctx,i=n.createOscillator();i.type="sawtooth",i.frequency.value=52;const s=n.createOscillator();s.type="triangle",s.frequency.value=79,s.detune.value=9;const r=n.createBiquadFilter();r.type="lowpass",r.frequency.value=260,r.Q.value=.9;const o=n.createGain();o.gain.value=0,i.connect(r),s.connect(r),r.connect(o);let a;return e?(a=this.panner(e,9,110,"HRTF"),o.connect(a),a.connect(this.sfx)):o.connect(this.sfx),i.start(),s.start(),{a:i,b:s,filter:r,gain:o,panner:a}}createNoiseLoop(e,n,i,s,r){const o=this.ctx,a=o.createBufferSource();a.buffer=this.noiseBuffer,a.loop=!0;const c=o.createBiquadFilter();c.type=e,c.frequency.value=n,c.Q.value=i;const l=o.createGain();l.gain.value=s,a.connect(c).connect(l);let d;return r?(d=this.panner(r,10,100),l.connect(d),d.connect(this.sfx)):l.connect(this.sfx),a.start(),{source:a,filter:c,gain:l,panner:d}}createServoLoop(e=420){const n=this.ctx,i=n.createOscillator();i.type="triangle",i.frequency.value=e;const s=n.createBiquadFilter();s.type="bandpass",s.frequency.value=e,s.Q.value=3;const r=n.createGain();return r.gain.value=0,i.connect(s).connect(r).connect(this.sfx),i.start(),{osc:i,filter:s,gain:r}}setLoopGain(e,n){!this.ctx||!e||e.gain.gain.setTargetAtTime(n,this.ctx.currentTime,.06)}createRotorLoop(e){const n=this.ctx,i=n.createOscillator();i.type="sawtooth",i.frequency.value=185;const s=n.createBiquadFilter();s.type="bandpass",s.frequency.value=760,s.Q.value=1.7;const r=n.createGain();r.gain.value=.5;const o=n.createOscillator();o.type="square",o.frequency.value=21;const a=n.createGain();a.gain.value=.46,o.connect(a),a.connect(r.gain),i.connect(s),s.connect(r);const c=n.createGain();c.gain.value=0,r.connect(c);const l=this.panner(e,7,150);return c.connect(l),l.connect(this.sfx),i.start(),o.start(),{osc:i,lfo:o,lfoGain:a,filter:s,gain:c,panner:l}}killRotor(e){try{e.osc.stop(),e.lfo.stop(),e.osc.disconnect(),e.lfo.disconnect(),e.lfoGain.disconnect(),e.filter.disconnect(),e.gain.disconnect(),e.panner.disconnect()}catch{}}createMissileLoop(e){const n=this.ctx,i=n.createBufferSource();i.buffer=this.noiseBuffer,i.loop=!0;const s=n.createBiquadFilter();s.type="bandpass",s.frequency.value=1100,s.Q.value=.9;const r=n.createOscillator();r.type="sawtooth",r.frequency.value=120;const o=n.createBiquadFilter();o.type="lowpass",o.frequency.value=520,o.Q.value=1.1;const a=n.createGain();a.gain.value=0,i.connect(s).connect(a),r.connect(o).connect(a);const c=this.panner(e,14,220);return a.connect(c),c.connect(this.sfx),i.start(),r.start(),{noise:i,osc:r,noiseFilter:s,oscFilter:o,gain:a,panner:c,prevDist:0}}killMissile(e){try{e.noise.stop(),e.osc.stop(),e.noise.disconnect(),e.osc.disconnect(),e.noiseFilter.disconnect(),e.oscFilter.disconnect(),e.gain.disconnect(),e.panner.disconnect()}catch{}}setPannerPos(e,n,i=.03){const s=this.now();typeof e.positionX<"u"?(e.positionX.setTargetAtTime(n[0],s,i),e.positionY.setTargetAtTime(n[1],s,i),e.positionZ.setTargetAtTime(n[2],s,i)):e.setPosition(n[0],n[1],n[2])}killEngine(e){try{e.a.stop(),e.b.stop(),e.a.disconnect(),e.b.disconnect(),e.filter.disconnect(),e.gain.disconnect(),e.panner?.disconnect()}catch{}}updateListener(e){this.listener=e;const n=this.ctx;if(!n)return;const i=n.listener;if(typeof i.positionX<"u"){const s=n.currentTime;i.positionX.setTargetAtTime(e.x,s,.01),i.positionY.setTargetAtTime(e.y,s,.01),i.positionZ.setTargetAtTime(e.z,s,.01),i.forwardX.setTargetAtTime(e.fx,s,.01),i.forwardY.setTargetAtTime(e.fy,s,.01),i.forwardZ.setTargetAtTime(e.fz,s,.01),i.upX.setTargetAtTime(e.ux,s,.01),i.upY.setTargetAtTime(e.uy,s,.01),i.upZ.setTargetAtTime(e.uz,s,.01)}else i.setPosition(e.x,e.y,e.z),i.setOrientation(e.fx,e.fy,e.fz,e.ux,e.uy,e.uz)}update(e,n){if(!this.ctx)return;this.updateListener(n.listener);const{active:i,localAttached:s,local:r,command:o,world:a}=n,c=this.ctx.currentTime,l=Kt(Math.abs(r.speed)/Math.max(8,r.stats.topSpeed),0,1),d=i&&s&&r.alive&&a.bomber?.playerControlled!==!0;if(this.flushBlocks(),this.flushChunks(),this.updateFences(a),this.updateShellFlybys(e,a,i),s&&i&&r.selfDestructTick!==null&&r.selfDestructTick!==void 0){const u=Math.max(0,Math.ceil((r.selfDestructTick-a.tick)/60));u>0&&u!==this.selfDestructBeep&&(this.selfDestructBeep=u,this.tone(520+(10-Math.min(10,u))*38,.09,.03,{type:"square"}))}else this.selfDestructBeep=0;if(this.localEngine){const u=Kt(Math.abs(o.throttle),0,1),h=34+l*52+u*6;this.localEngine.a.frequency.setTargetAtTime(h,c,.08),this.localEngine.b.frequency.setTargetAtTime(h*1.5+2,c,.08),this.localEngine.filter.frequency.setTargetAtTime(180+l*520+u*220,c,.08),this.setLoopGain(this.localEngine,d?.018+l*.03+u*.01:0)}if(this.localTread){const u=Kt(Math.abs(r.speed)/Math.max(8,r.stats.topSpeed),0,1),h=Kt(Math.abs(o.turn),0,1);this.localTread.filter.frequency.setTargetAtTime(420+u*720,c,.08),this.setLoopGain(this.localTread,d?u*.018+h*.012:0)}if(this.localServo){const u=Kt(Math.abs(o.turretYaw),0,1),h=Kt(Math.abs(o.gunPitch),0,1);this.localServo.osc.frequency.setTargetAtTime(430+u*280+h*90,c,.04),this.localServo.filter.frequency.setTargetAtTime(500+u*380,c,.04),this.setLoopGain(this.localServo,d?u*.012+h*.007:0)}if(this.localRepair){const u=a.bases.find(m=>m.team===r.team),h=a.mode==="tdm"&&d&&!!u&&Math.hypot(r.x-u.repairX,r.z-u.repairZ)<=u.repairRadius;if(this.setLoopGain(this.localRepair,h?.012:0),h&&(this.localRepair.osc.frequency.setTargetAtTime(155,c,.2),this.can("repair",240))){const m=[u.repairX,.3,u.repairZ];this.noiseBurst(.06,.022,{type:"highpass",freq:2600,endFreq:1200,pos:m,ref:4,max:30,air:!1}),this.tone(980,.05,.012,{type:"sine",endFreq:1320,pos:m,ref:4,max:30,air:!1})}}const f=[];if(i)for(const u of a.tanks){if(!u.alive||u.stationary||s&&u.id===r.id)continue;const h=kb(u,r);if(!(h>110))if(f.length<4)f.push({id:u.id,tank:u,dist:h});else{let m=0;for(let v=1;v<f.length;v++)f[v].dist>f[m].dist&&(m=v);h<f[m].dist&&(f[m]={id:u.id,tank:u,dist:h})}}for(const[u,h]of this.enemyEngines)f.some(m=>m.id===u)||(this.killEngine(h),this.enemyEngines.delete(u));for(const u of f){let h=this.enemyEngines.get(u.id);h||(h=this.createEngineLoop([u.tank.x,.8,u.tank.z]),this.enemyEngines.set(u.id,h)),h.panner&&(typeof h.panner.positionX<"u"?(h.panner.positionX.setTargetAtTime(u.tank.x,c,.03),h.panner.positionY.setTargetAtTime(.8,c,.03),h.panner.positionZ.setTargetAtTime(u.tank.z,c,.03)):h.panner.setPosition(u.tank.x,.8,u.tank.z));const m=Kt(Math.abs(u.tank.speed)/Math.max(8,u.tank.stats.topSpeed),0,1);h.a.frequency.setTargetAtTime(36+m*50,c,.1),h.b.frequency.setTargetAtTime(60+m*72,c,.1),h.filter.frequency.setTargetAtTime(220+m*380,c,.1),this.setLoopGain(h,.022+m*.02)}if(this.updateDrones(i,a),this.updateMissiles(i,e,a),this.updateGateHum(i,a),a.bomber?.alive&&i){const u=a.bomber;this.bomber||(this.bomber=this.createMissileLoop([u.pos[0],u.pos[1],u.pos[2]])),this.setPannerPos(this.bomber.panner,u.pos);const h=Math.abs(u.speed);this.bomber.osc.frequency.setTargetAtTime(60+h*.85,c,.1),this.bomber.oscFilter.frequency.setTargetAtTime(380,c,.1),this.bomber.osc.detune.setTargetAtTime(0,c,.1),this.bomber.noiseFilter.frequency.setTargetAtTime(700+h*5,c,.1),this.bomber.noise.playbackRate.setTargetAtTime(Kt(.55+h/110,.55,1.4),c,.1),this.setLoopGain(this.bomber,u.playerControlled?.02:.038)}else this.bomber&&this.setLoopGain(this.bomber,0);if(this.volcano){const u=a.volcano.state,h=c<this.duckUntil?.45:1,m=u==="erupt"?.055:u==="rumble"?.03:u==="cooldown"?.012:.006;this.setLoopGain(this.volcano,i?m*h:0)}if(this.storm){const u=c<this.duckUntil?.45:1;this.setLoopGain(this.storm,i&&a.stormUntil>a.tick?.022*u:0)}}updateDrones(e,n){const i=this.listener;if(!i)return;const s=this.now(),r=[];if(e)for(const o of n.drones){if(!o.alive||!o.active)continue;const a=Math.hypot(o.x-i.x,o.y-i.y,o.z-i.z);if(!(a>130))if(r.length<3)r.push({id:o.id,x:o.x,y:o.y,z:o.z,dist:a});else{let c=0;for(let l=1;l<r.length;l++)r[l].dist>r[c].dist&&(c=l);a<r[c].dist&&(r[c]={id:o.id,x:o.x,y:o.y,z:o.z,dist:a})}}for(const[o,a]of this.droneLoops)r.some(c=>c.id===o)||(this.killRotor(a),this.droneLoops.delete(o));for(const o of r){let a=this.droneLoops.get(o.id);a||(a=this.createRotorLoop([o.x,o.y,o.z]),this.droneLoops.set(o.id,a)),this.setPannerPos(a.panner,[o.x,o.y,o.z]),a.osc.frequency.setTargetAtTime(168+o.id%6*7,s,.1),a.filter.frequency.setTargetAtTime(700+80/(1+o.dist*.02),s,.1),this.setLoopGain(a,.013)}}updateMissiles(e,n,i){const s=this.listener;if(!s)return;const r=this.now(),o=[];if(e)for(const a of i.missiles){if(!a.alive)continue;const c=Math.hypot(a.pos[0]-s.x,a.pos[1]-s.y,a.pos[2]-s.z);if(!(c>170))if(o.length<3)o.push({id:a.id,x:a.pos[0],y:a.pos[1],z:a.pos[2],speed:a.speed,dist:c});else{let l=0;for(let d=1;d<o.length;d++)o[d].dist>o[l].dist&&(l=d);c<o[l].dist&&(o[l]={id:a.id,x:a.pos[0],y:a.pos[1],z:a.pos[2],speed:a.speed,dist:c})}}for(const[a,c]of this.missileLoops)o.some(l=>l.id===a)||(this.killMissile(c),this.missileLoops.delete(a));for(const a of o){let c=this.missileLoops.get(a.id);c||(c=this.createMissileLoop([a.x,a.y,a.z]),c.prevDist=a.dist,this.missileLoops.set(a.id,c)),this.setPannerPos(c.panner,[a.x,a.y,a.z]);const l=(a.dist-c.prevDist)/Math.max(n,1/240);c.prevDist=a.dist;const d=Kt(-l*4.5,-480,620);c.osc.detune.setTargetAtTime(d,r,.05),c.osc.frequency.setTargetAtTime(92+a.speed*1.1,r,.08),c.noise.playbackRate.setTargetAtTime(Kt(.65+a.speed/80,.65,1.7),r,.08),c.noiseFilter.frequency.setTargetAtTime(900+a.speed*7,r,.08),this.setLoopGain(c,.03)}}updateGateHum(e,n){const i=this.gateHum;if(!i?.panner)return;const s=this.listener;if(!s||!e){this.setLoopGain(i,0);return}let r=null;for(const o of n.fences){if(o.kind==="shield"||!ki(n,o))continue;const a=(o.ax+o.bx)/2,c=(o.az+o.bz)/2,l=Math.hypot(a-s.x,c-s.z);(!r||l<r.dist)&&(r={x:a,z:c,dist:l})}if(!r||r.dist>90){this.setLoopGain(i,0);return}this.setPannerPos(i.panner,[r.x,1.2,r.z]),i.filter.frequency.setTargetAtTime(96+(1-r.dist/90)*26,this.now(),.12),this.setLoopGain(i,this.now()<this.duckUntil?.009:.02)}updateFences(e){const n=new Set;for(const i of e.fences){n.add(i.id);const s=ki(e,i),r=this.liveFences.get(i.id);if(this.liveFences.set(i.id,s),!this.fencesSeeded)continue;const o=[(i.ax+i.bx)/2,1.2,(i.az+i.bz)/2];r===!0&&!s?this.fenceBreak(o,i.kind==="shield"):r===void 0&&s&&i.kind==="shield"&&this.shieldDeploy(o)}for(const i of this.liveFences.keys())n.has(i)||this.liveFences.delete(i);this.fencesSeeded=!0}updateShellFlybys(e,n,i){const s=this.listener,r=new Set;for(const o of n.shells){r.add(o.id);const a=this.shellPrev.get(o.id);if(this.shellPrev.set(o.id,[o.pos[0],o.pos[1],o.pos[2]]),!s||!i||!a||this.flybyDone.has(o.id))continue;const c=o.pos[0]-a[0],l=o.pos[1]-a[1],d=o.pos[2]-a[2],f=c*c+l*l+d*d;if(f<.01)continue;const u=Kt(((s.x-a[0])*c+(s.y-a[1])*l+(s.z-a[2])*d)/f,0,1),h=a[0]+c*u,m=a[1]+l*u,v=a[2]+d*u,x=Math.hypot(h-s.x,m-s.y,v-s.z);x>3&&x<16&&(this.flybyDone.add(o.id),this.shellWhizz([h,m,v],x))}for(const o of this.shellPrev.keys())r.has(o)||this.shellPrev.delete(o);for(const o of this.flybyDone)r.has(o)||this.flybyDone.delete(o)}flushBlocks(){const e=this.blockPending;if(e.n===0||!this.can("crunch",40))return;const n=e.n,i=[e.x/n,e.y/n,e.z/n],s=Math.min(.15,.022+n*.006),r=e.wood/n,o=e.stone/n,a=e.metal/n;r>.2&&(this.noiseBurst(.11,s*(.65+r*.35),{type:"bandpass",freq:1050,endFreq:260,q:1.1,pos:i}),this.tone(128,.1,s*.35,{type:"triangle",endFreq:82,pos:i})),o>.2&&this.noiseBurst(.1,s*(.75+o*.25),{type:"lowpass",freq:680,endFreq:150,pos:i}),a>.2&&(this.noiseBurst(.08,s*(.55+a*.3),{type:"highpass",freq:2200,endFreq:650,pos:i}),this.tone(760+a*260,.13,s*.42,{type:"sine",endFreq:430,pos:i,reverb:.12})),e.n=0,e.x=0,e.y=0,e.z=0,e.wood=0,e.metal=0,e.stone=0}flushChunks(){const e=this.chunkPending;if(e.n===0||!this.can("chunk",110))return;const n=e.n,i=[e.x/n,e.y/n,e.z/n],s=Math.min(.13,.02+n*.009),r=e.wood/n,o=e.stone/n,a=e.metal/n;r>.2&&(this.noiseBurst(.35,s,{type:"bandpass",freq:620,endFreq:150,q:.8,pos:i,reverb:.2}),this.tone(112,.28,s*.4,{type:"triangle",endFreq:64,pos:i})),o>.2&&this.noiseBurst(.3,s*.9,{type:"lowpass",freq:420,endFreq:90,pos:i,reverb:.28}),a>.2&&(this.noiseBurst(.24,s*.8,{type:"bandpass",freq:1700,endFreq:480,q:1,pos:i,reverb:.2}),this.tone(640,.3,s*.35,{type:"sine",endFreq:260,pos:i})),e.n=0,e.x=0,e.y=0,e.z=0,e.wood=0,e.metal=0,e.stone=0}shellWhizz(e,n){const i=Kt(1-n/16,0,1);this.noiseBurst(.12,.025+i*.07,{type:"highpass",freq:2800,endFreq:650,pos:e,ref:2.5,max:50,air:!1}),this.tone(1750,.11,.012+i*.02,{type:"sine",endFreq:880,pos:e,ref:2.5,max:50,air:!1})}fenceBreak(e,n){this.noiseBurst(.32,n?.07:.09,{type:"bandpass",freq:1700,endFreq:220,q:.9,pos:e,reverb:.28}),this.tone(n?280:150,.42,n?.055:.07,{type:"sawtooth",endFreq:42,pos:e,filter:{type:"lowpass",freq:700}}),n||this.noiseBurst(.8,.06,{type:"lowpass",freq:320,endFreq:60,pos:e,reverb:.35})}shieldDeploy(e){this.tone(130,.38,.045,{type:"sawtooth",endFreq:560,pos:e}),this.noiseBurst(.35,.035,{type:"bandpass",freq:500,endFreq:2400,q:.7,pos:e})}event(e,n,i,s,r=!0){if(this.ctx)switch(e.kind){case"fire":this.cannon(e.pos,r&&e.owner===n,e.dir);break;case"defenseFire":this.tone(1150,.045,.035,{type:"square",endFreq:720,pos:e.pos});break;case"defenseVolley":this.beepSequence([880,1040,1280],.035,.025);break;case"shellImpact":this.impact(e.pos,e.surface);break;case"tankHit":this.tankHit(e.pos,r&&e.id===n);break;case"blockDestroyed":{const o=this.blockPending;o.n++,o.x+=e.pos[0],o.y+=e.pos[1],o.z+=e.pos[2],e.material==="wood"?o.wood++:e.material==="stone"?o.stone++:o.metal++;break}case"explosion":this.explosion(e.pos,e.source,e.radius);break;case"tankKilled":this.explosion(e.pos,"tank",5),r&&e.id===n&&this.deathTone();break;case"selfDestructArmed":r&&e.id===n?this.warningBeeps(3):this.tone(620,.12,.03,{type:"square",pos:e.pos});break;case"kill":e.what==="missile"?(this.noiseBurst(.16,.07,{type:"highpass",freq:2600,endFreq:700,reverb:.2}),this.tone(150,.2,.05,{type:"sine",endFreq:48})):(this.noiseBurst(.5,.08,{type:"lowpass",freq:900,endFreq:120,reverb:.4}),this.tone(70,.55,.05,{type:"sine",endFreq:30}));break;case"scanPing":this.ping(e.pos,e.owner===void 0||r&&e.owner===n);break;case"bomberInbound":this.siren(e.pos);break;case"superSpawn":this.superHorn(e.pos);break;case"volcanoRumble":this.noiseBurst(2.2,.05,{freq:70,type:"lowpass",max:800,reverb:.5}),this.tone(33,2.4,.035,{endFreq:24,type:"sine",reverb:.4});break;case"volcanoErupt":this.explosion([0,3,0],"volcano",30),this.noiseBurst(3.5,.08,{freq:55,type:"lowpass",max:1e3,reverb:.7});break;case"waveStart":this.cadence([262,330,392,523],.14,.08);break;case"waveCleared":this.cadence([523,659,784],.12,.07);break;case"ionStorm":this.stormBurst();break;case"radarDown":this.tone(320,.16,.05,{type:"square",endFreq:90,pos:e.pos,max:260,reverb:.2}),this.tone(120,.4,.04,{type:"sawtooth",endFreq:48,pos:e.pos,max:260});break;case"meteorInbound":this.tone(1400,.7,.045,{endFreq:280,type:"sine",pos:e.pos,max:400,reverb:.25});break;case"missileLock":r&&e.targetId===n?this.warningBeeps(2):this.tone(980,.08,.018,{type:"square",pos:e.pos});break;case"matchEnd":s===i?this.cadence([392,523,659,784],.16,.09):s===null?this.cadence([330,294,247],.18,.07):this.cadence([330,277,220],.18,.07);break;case"bombTelegraph":this.tone(900,.6,.03,{endFreq:220,type:"sine",pos:e.pos,max:350,reverb:.15});break;case"powerupEarned":{const o=e.powerup==="artillery"?[440,554,659,880]:e.powerup==="supertank"?[220,330,440]:e.powerup==="bomber"?[330,392,494]:[392,523,659];this.cadence(o,.09,r&&e.owner===n?.07:.03);break}case"powerupUsed":(e.owner===void 0||r&&e.owner===n)&&(e.powerup==="missile"?this.missileLaunch([0,1,0]):e.powerup==="supertank"?this.superHorn([0,1,0]):e.powerup==="bomber"&&this.siren([0,10,0]));break;case"artilleryCalled":this.siren(e.pos);break;case"baseCaptured":this.cadence(e.team===i?[392,523,659,784]:[330,277,220],.18,.08);break;case"baseStageCaptured":this.cadence(e.team===i?[392,523,659]:[330,294,247],.12,.06);break;case"droneLaunched":this.tone(260,.18,.035,{type:"sawtooth",endFreq:520,pos:e.pos}),this.noiseBurst(.25,.025,{type:"bandpass",freq:900,endFreq:1800,pos:e.pos});break;case"droneKilled":this.noiseBurst(.12,.07,{type:"bandpass",freq:1400,endFreq:500,pos:e.pos}),this.tone(180,.22,.025,{type:"sawtooth",endFreq:60,pos:e.pos});break;case"aiOrder":e.team===i&&this.beepSequence(e.order==="defend"?[330,330]:[520,660],.06,.03);break;case"chunkDetached":{if(!e.pos)break;const o=this.chunkPending;o.n++,o.x+=e.pos[0],o.y+=e.pos[1],o.z+=e.pos[2],e.material==="wood"?o.wood++:e.material==="stone"?o.stone++:o.metal++;break}}}ui(e){if(this.ctx)switch(e){case"click":this.tone(760,.045,.025,{type:"square"});break;case"hover":{const n=this.now()*1e3;if(n-this.hoverAt<55)return;this.hoverAt=n,this.tone(1040,.025,.012,{type:"sine"});break}case"select":this.beepSequence([620,880],.04,.025);break;case"error":this.beepSequence([220,196],.09,.04);break;case"ready":this.beepSequence([520,660],.05,.025);break;case"countdown":this.tone(660,.08,.03,{type:"square"});break;case"start":this.cadence([392,523,659],.1,.05);break;case"win":this.cadence([392,523,659,784],.16,.08);break;case"lose":this.cadence([330,277,220],.18,.07);break;case"join":this.beepSequence([440,528,660],.045,.024);break;case"leave":this.beepSequence([440,370,294],.055,.02);break}}cannon(e,n,i){const s=n?void 0:e,r=n?void 0:i;this.noiseBurst(.13,n?.22:.09,{type:"lowpass",freq:2400,endFreq:500,pos:s,ref:18,cone:r,reverb:n?.12:.22}),this.tone(n?92:80,.18,n?.18:.07,{type:"sine",endFreq:42,pos:s,ref:18,cone:r}),this.noiseBurst(.035,n?.06:.025,{type:"highpass",freq:1800,pos:s,ref:18,cone:r})}impact(e,n){if(this.can("impact",22)){if(n==="fence"){this.noiseBurst(.1,.06,{type:"highpass",freq:3200,endFreq:900,pos:e,reverb:.15}),this.tone(1450,.12,.03,{type:"sawtooth",endFreq:420,pos:e});return}if(n==="tank"){this.noiseBurst(.06,.03,{type:"bandpass",freq:900,endFreq:260,pos:e});return}if(n==="structure"){this.noiseBurst(.09,.07,{type:"lowpass",freq:900,endFreq:220,pos:e}),this.tone(220,.08,.03,{endFreq:90,pos:e});return}this.noiseBurst(.08,.05,{type:"lowpass",freq:1100,endFreq:260,pos:e}),this.tone(150,.07,.02,{endFreq:70,pos:e})}}tankHit(e,n){if(!this.can("tankHit",55))return;const i=n?.16:.13;this.noiseBurst(.22,i,{type:"bandpass",freq:1900,endFreq:260,q:.9,pos:e,reverb:.22}),this.tone(n?72:82,.28,i*.9,{type:"sine",endFreq:32,pos:e,reverb:.18}),this.tone(430,.36,i*.42,{type:"triangle",endFreq:130,pos:e,filter:{type:"lowpass",freq:1500},reverb:.15}),this.noiseBurst(.1,i*.65,{type:"highpass",freq:2800,endFreq:900,pos:e}),this.noiseBurst(.35,i*.5,{type:"lowpass",freq:320,endFreq:55,pos:e,reverb:.25}),n&&this.tone(65,.5,.05,{type:"sawtooth",endFreq:30,pos:e,reverb:.2})}explosion(e,n,i){const s=n==="volcano"||n==="meteor"||n==="artillery"||n==="bomb"||n==="selfDestruct"||n==="crush",r=n==="airburst"||n==="drone"||n==="caltrops",o=n==="mine",a=n==="caltrops"||n==="drone";s&&(this.duckUntil=Math.max(this.duckUntil,this.now()+1.2));const c=s?1.1:r?.22:.55,l=Kt((s?.16:r?.07:.11)+i*.004,.05,.22);this.noiseBurst(c,l,{type:s?"lowpass":a?"highpass":"lowpass",freq:s?480:o?600:a?2600:1500,endFreq:s?60:o?90:a?700:180,pos:e,ref:s?22:14,max:s?500:280,reverb:s?.5:o?.12:.2}),this.tone(s?46:o?55:72,c*.9,l*.7,{type:"sine",endFreq:22,pos:e,ref:s?22:14,max:s?500:280,reverb:s?.4:0}),(n==="ammo"||n==="volcano")&&this.noiseBurst(c*1.2,l*.45,{type:"lowpass",freq:300,endFreq:80,pos:e,reverb:.35}),a&&this.noiseBurst(.18,l*.25,{type:"bandpass",freq:2200,endFreq:700,pos:e})}missileLaunch(e){this.noiseBurst(.45,.055,{type:"bandpass",freq:900,endFreq:240,pos:e,max:400,reverb:.2}),this.tone(160,.5,.035,{type:"sawtooth",endFreq:70,pos:e,max:400})}siren(e){const n=this.ctx;if(!n)return;const i=n.currentTime;for(let s=0;s<4;s++){const r=i+s*.18,o=n.createOscillator();o.type="square",o.frequency.value=s%2?660:440;const a=n.createGain();a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(.045,r+.01),a.gain.exponentialRampToValueAtTime(1e-4,r+.16),o.connect(a);const c=this.route(a,{pos:e,ref:10,max:300});o.start(r),o.stop(r+.17),o.onended=()=>{try{o.disconnect(),a.disconnect();for(const l of c)l.disconnect()}catch{}}}}superHorn(e){this.tone(70,.7,.07,{type:"sawtooth",endFreq:52,pos:e,filter:{type:"lowpass",freq:300},reverb:.25}),this.tone(105,.7,.045,{type:"triangle",endFreq:78,pos:e})}ping(e,n){this.tone(n?980:760,.12,n?.04:.025,{type:"sine",endFreq:560,pos:n?void 0:e})}warningBeeps(e){const n=Array.from({length:e},(i,s)=>s%2?760:620);this.beepSequence(n,.08,.035)}beepSequence(e,n,i){const s=this.ctx;if(!s)return;const r=s.currentTime;e.forEach((o,a)=>{const c=r+a*n,l=s.createOscillator(),d=s.createGain();l.type="square",l.frequency.value=o,d.gain.setValueAtTime(1e-4,c),d.gain.linearRampToValueAtTime(i,c+.006),d.gain.exponentialRampToValueAtTime(1e-4,c+n*.8),l.connect(d).connect(this.sfx),l.start(c),l.stop(c+n),l.onended=()=>{try{l.disconnect(),d.disconnect()}catch{}}})}cadence(e,n,i){const s=this.ctx;if(!s)return;const r=s.currentTime;e.forEach((o,a)=>{const c=r+a*n,l=s.createOscillator(),d=s.createGain();l.type=a===e.length-1?"sine":"triangle",l.frequency.value=o,d.gain.setValueAtTime(1e-4,c),d.gain.linearRampToValueAtTime(i,c+.008),d.gain.exponentialRampToValueAtTime(1e-4,c+n*1.6),l.connect(d).connect(this.sfx),l.start(c),l.stop(c+n*1.8),l.onended=()=>{try{l.disconnect(),d.disconnect()}catch{}}})}deathTone(){this.cadence([196,147,98],.22,.07),this.noiseBurst(.7,.08,{type:"lowpass",freq:260,endFreq:60})}stormBurst(){this.noiseBurst(.8,.035,{type:"highpass",freq:1500,endFreq:700}),this.tone(180,.6,.025,{type:"sawtooth",endFreq:90})}}function Nb(t,e){return new Ub(t,e)}const Fb=[{d:[1,0,0],corners:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{d:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]},{d:[0,1,0],corners:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{d:[0,-1,0],corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{d:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{d:[0,0,-1],corners:[[0,0,0],[0,1,0],[1,1,0],[1,0,0]]}];function Qd(t,e,n="cells",i=!1){const s=[],r=new Map,o=ue,a=p=>(p-t.size.x/2)*o,c=p=>p*o,l=p=>(p-t.size.z/2)*o,d=(p,S,y,M)=>[a(S+p[0]),c(y+p[1]),l(M+p[2])],f=128,u=f*f*f,h=(p,S,y)=>(p*f+S)*f+y;for(let p=e.z0;p<=e.z1;p++)for(let S=e.y0;S<=e.y1;S++)for(let y=e.x0;y<=e.x1;y++)if(Wt(t,y,S,p))for(const{d:M,corners:R}of Fb){if(Wt(t,y+M[0],S+M[1],p+M[2]))continue;const C=R.map(P=>d(P,y,S,p));if(!i)for(const P of[0,1,2,0,2,3])s.push(...C[P]);for(let P=0;P<4;P++){const I=R[P],T=R[(P+1)%4];if(n==="silhouette"){const ie=I[0]!==T[0]?0:I[1]!==T[1]?1:2,te=M[0]!==0?0:M[1]!==0?1:2,se=3-ie-te,ye=[0,0,0];if(ye[se]=I[se]===1?1:-1,Wt(t,y+ye[0],S+ye[1],p+ye[2])&&!Wt(t,y+ye[0]+M[0],S+ye[1]+M[1],p+ye[2]+M[2]))continue}const b=y+I[0],N=S+I[1],H=p+I[2],w=y+T[0],D=S+T[1],O=p+T[2],G=h(b,N,H),Z=h(w,D,O),W=G<Z?G*u+Z:Z*u+G;r.has(W)||r.set(W,[a(b),c(N),l(H),a(w),c(D),l(O)])}}const m=new pt;m.setAttribute("position",new at(s,3));const v=[];for(const p of r.values())v.push(...p);const x=new pt;return x.setAttribute("position",new at(v,3)),{faces:m,edges:x}}function ef(t,e="cells",n=!1){return Qd(t,{x0:0,y0:0,z0:0,x1:t.size.x-1,y1:t.size.y-1,z1:t.size.z-1},e,n)}const To=[200,140,90,50,30],Ob=To[0],Hb=4e3;function Bb(t,e){const n=To.indexOf(t),i=n<0?0:n,s=Math.max(0,Math.min(To.length-1,i+(e?1:-1)));return To[s]}function Gb(t,e,n,i=200,s=38){const r=Math.cos(n),o=Math.sin(n);let a=(-t*r+e*o)*(s/i),c=-(t*o+e*r)*(s/i);const l=Math.hypot(a,c),d=l>s;return d&&(a*=s/l,c*=s/l),{x:a,y:c,clamped:d}}function op(t,e){return{x:Math.sin(t)*e,y:-Math.cos(t)*e}}function tf(t,e){return t+e}function Wi(t,e=0){return e-t}function Vb(t,e,n=1200){const i=t-e;return i>=0&&i<n?i/n:null}function Wb(t,e,n){return n-Math.atan2(t,e)}const bn=58,$0=12,ap=$0+bn*2+18,Xb=62,cp=[16729139,16723245,13840175,12986408,12000284];function qb(t,e=255,n=!1){return"#"+(n?16723245:cp[Math.abs(t)%cp.length]).toString(16).padStart(6,"0")+Math.max(0,Math.min(255,e)).toString(16).padStart(2,"0")}function Yb(t){return t>1?`MISSILE LOCK ×${t}`:"MISSILE LOCK"}function Kb(t){return .35+.65*(.5+.5*Math.sin(t/120))}function $b(t,e){return t&&e>0}function Zb(){const t=document.createElement("canvas");t.id="hud",document.body.append(t);const e=t.getContext("2d"),n=document.createElement("div");n.id="alerts",document.body.append(n);const i=document.createElement("button");i.id="self-destruct",i.type="button",i.textContent="SELF-DESTRUCT [B]",document.body.append(i);const s=()=>{t.width=window.innerWidth,t.height=window.innerHeight};s(),window.addEventListener("resize",s);function r(c){const l=document.createElement("div");for(l.className="alert",l.textContent=c,n.append(l),setTimeout(()=>l.remove(),4200);n.children.length>3;)n.firstChild?.remove()}function o(c,l,d,f,u){e.fillStyle=u,e.beginPath(),e.moveTo(c+Math.sin(d)*f,l-Math.cos(d)*f),e.lineTo(c+Math.sin(d+2.55)*f*.75,l-Math.cos(d+2.55)*f*.75),e.lineTo(c+Math.sin(d-2.55)*f*.75,l-Math.cos(d-2.55)*f*.75),e.closePath(),e.fill()}function a(c){const l=t.width,d=t.height;e.clearRect(0,0,l,d);const f=c.palette,u=f.hud,h=c.directorFree?0:tf(c.heading,c.turretYaw);c.artilleryAim&&(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.shadowColor="#ffaa33",e.shadowBlur=12,e.fillText("ARTILLERY BOMBARD",l/2,40),e.font="bold 11px monospace",e.fillText("MOVE CURSOR · CLICK TO FIRE 4 SHELLS · ESC TO CANCEL",l/2,60),e.shadowBlur=0,e.textAlign="left");const m=l/2,v=$0+bn;e.save(),e.beginPath(),e.arc(m,v,bn+1,0,Math.PI*2),e.fillStyle="#000",e.fill(),e.restore(),e.strokeStyle=u+"aa",e.beginPath(),e.arc(m,v,bn,0,Math.PI*2),e.stroke(),e.strokeStyle=u+"44",e.beginPath(),e.arc(m,v,bn*30/c.radarRange,0,Math.PI*2),e.stroke();const x=Wi(h,h),p=op(x,bn);e.strokeStyle=u+"55",e.beginPath(),e.moveTo(m,v),e.lineTo(m+p.x,v+p.y),e.stroke();const S=(w,D)=>{const O=Gb(w-c.x,D-c.z,h,c.radarRange,bn-3);return{x:m+O.x,y:v+O.y}},y=c.team===0?"#39ff6b":"#ff4433",M=c.team===0?"#ff4433":"#39ff6b";if(c.storm){e.fillStyle=u+"66";for(let w=0;w<60;w++){const D=Math.random()*Math.PI*2,O=Math.random()*bn;e.fillRect(m+Math.sin(D)*O,v-Math.cos(D)*O,1.5,1.5)}}else{for(const w of c.bases){if(Math.hypot(w.x-c.x,w.z-c.z)>c.radarRange)continue;const D=S(w.x,w.z),O=w.team===c.team?y:M;e.fillStyle=O+"22",e.fillRect(D.x-4,D.y-4,8,8),e.strokeStyle=O+"cc",e.lineWidth=2,e.strokeRect(D.x-4,D.y-4,8,8)}for(const w of c.allies){const D=S(w.x,w.z),O=Wi(w.heading,h),G=Wi(w.heading+w.turretYaw,h);o(D.x,D.y,O,w.super?8.5:6,y),e.strokeStyle=y+"cc",e.beginPath(),e.moveTo(D.x,D.y),e.lineTo(D.x+Math.sin(G)*11,D.y-Math.cos(G)*11),e.stroke()}if(c.known)for(const[w,D]of c.known){const O=S(D.x,D.z),G=c.tick-D.tick,Z=D.source==="gunfire"||D.source==="ping"?Math.max(0,1-G/180):1,W=Math.floor(Z*255),ie=c.superIds.has(w),te=c.contactColors.get(w),se=te!==void 0?`#${te.toString(16).padStart(6,"0")}${W.toString(16).padStart(2,"0")}`:qb(w,W,ie),ye=c.tankHeadings.get(w)??D.heading,qe=c.tankTurrets.get(w)??D.turretYaw??0;o(O.x,O.y,Wi(ye,h),ie?8.5:6,se);const ge=Wi(ye+qe,h);e.strokeStyle=se,e.beginPath(),e.moveTo(O.x,O.y),e.lineTo(O.x+Math.sin(ge)*11,O.y-Math.cos(ge)*11),e.stroke()}e.fillStyle="#35e0ff";for(const w of c.scanners){const D=S(w.x,w.z);e.beginPath(),e.moveTo(D.x,D.y-6),e.lineTo(D.x+6,D.y),e.lineTo(D.x,D.y+6),e.lineTo(D.x-6,D.y),e.closePath(),e.fill()}if(c.scanPulses.length){e.save(),e.beginPath(),e.arc(m,v,bn,0,Math.PI*2),e.clip(),e.lineWidth=2;for(const w of c.scanPulses){const D=S(w.x,w.z),O=Math.max(0,Math.min(1,w.progress));e.strokeStyle=`rgba(53,224,255,${(1-O).toFixed(3)})`,e.beginPath(),e.arc(D.x,D.y,5+O*26,0,Math.PI*2),e.stroke()}e.restore()}if(!c.directorFree){for(const w of c.mineBlips){const D=S(w.x,w.z);e.fillStyle=w.armed?f.worldCss:f.worldCss+"55",e.fillRect(D.x-2.5,D.y-2.5,5,5)}for(const w of c.caltropBlips){const D=S(w.x,w.z);e.strokeStyle=f.worldCss+"cc",e.strokeRect(D.x-3,D.y-3,6,6)}e.strokeStyle=f.worldCss+"bb",e.lineWidth=1.5;for(const w of c.shieldLines){const D=S(w.ax,w.az),O=S(w.bx,w.bz);e.beginPath(),e.moveTo(D.x,D.y),e.lineTo(O.x,O.y),e.stroke()}}for(const w of c.missiles){const D=S(w.x,w.z),O=(w.targeted?7+Math.sin(c.tick*.4)*2:5)*w.scale,G=w.owned?f.worldCss:"#ff4433";o(D.x,D.y,Wi(w.heading,h),O,G)}if(c.bomber&&c.bomberBlip){const w=S(c.bomber.x,c.bomber.z);o(w.x,w.y,Wi(c.bomber.heading,h),8,c.bomberRun?f.worldCss:"#ff4433")}}if(c.threatBearing){const w=c.threatBearing.angle,D=bn-5,O=m+Math.sin(w)*D,G=v-Math.cos(w)*D,Z=Math.max(0,Math.min(1,c.threatBearing.progress)),W=Z<.55?1:Math.max(0,(1-Z)/.45),ie=11+Math.sin(c.now/110)*2;o(O,G,w,ie+4,`rgba(0,0,0,${(W*.75).toFixed(3)})`),o(O,G,w,ie,`rgba(255,204,0,${W.toFixed(3)})`)}o(m,v,Wi(c.heading,h),8,f.worldCss);const R=op(0,14);e.strokeStyle=f.worldCss,e.beginPath(),e.moveTo(m,v),e.lineTo(m+R.x,v+R.y),e.stroke(),e.font="13px monospace",e.textAlign="left",c.mode==="tdm"?(e.fillStyle="#39ff6b",e.fillText(`GREEN ${String(c.teamScores[0]).padStart(3,"0")}`,12,32),e.fillStyle="#ff4433",e.fillText(`RED ${String(c.teamScores[1]).padStart(3,"0")}`,12,52)):c.mode==="coop"?(e.fillStyle=u,e.fillText(`SCORE ${String(c.score).padStart(6,"0")}`,12,32),e.fillText(`LIVES ${c.lives}`,12,52),e.fillText(`WAVE ${Math.max(1,c.wave)}${c.waveState==="cleared"?" · CLEAR":""}`,12,72)):(e.fillStyle=u,e.fillText(`SCORE ${String(c.score).padStart(6,"0")}`,12,32),e.fillText(`LIVES ${c.lives}`,12,52));const C=Math.floor(c.secondsLeft/60),P=Math.floor(c.secondsLeft%60);e.textAlign="right",e.fillStyle=u,e.fillText(`T-${String(C).padStart(2,"0")}:${String(P).padStart(2,"0")}`,m-bn-14,32),e.font="10px monospace",e.fillStyle=u+"99",e.fillText(`RADAR ${Math.round(c.radarRange)}M`,m-bn-14,48),c.hazard!=="calm"&&e.fillText(c.hazard==="storm"?"ION RISK":"VOLCANIC",m-bn-14,62),c.mode==="tdm"&&c.squadOrder&&(e.textAlign="left",e.fillStyle=y,e.fillText(`SQUAD · ${c.squadOrder==="follow"?"FOLLOW ME":c.squadOrder==="capture"?"CAPTURE POINT":"DEFEND BASE"}`,12,72)),e.textAlign="left";const I=c.mode==="tdm"?c.captures.filter(w=>w.progress>0||w.attackers>0):[];if(I.length){e.font="bold 11px monospace",e.textAlign="center";let w=ap;for(const D of I){const O=D.baseTeam===c.team,G=D.attackers>0&&D.defenders>0,Z=G?"#ffaa33":O?M:y,W=O?G?"BASE CONTESTED":"BASE UNDER ATTACK":G?"ENEMY BASE CONTESTED":"ENEMY BASE";e.fillStyle=Z,e.fillText(`${W} · STAGE ${Math.min(D.stage+1,3)}/3 · ${Math.round(D.progress*100)}%`,l/2,w),e.fillStyle=Z+"33",e.fillRect(l/2-120,w+5,240,5),e.fillStyle=Z,e.fillRect(l/2-120,w+5,240*D.progress,5),w+=24}e.textAlign="left"}const T=`${ap+I.length*24+8}px`;if(n.style.top!==T&&(n.style.top=T),c.alive&&!c.bomberRun&&!c.directorFree){const w=c.aim?Math.max(24,Math.min(l-24,c.aim.x*l)):l/2,D=c.aim?Math.max(24,Math.min(d-54,c.aim.y*d)):d/2;e.strokeStyle=f.worldCss+"cc",e.beginPath(),e.moveTo(w-10,D),e.lineTo(w-4,D),e.moveTo(w+4,D),e.lineTo(w+10,D),e.moveTo(w,D-10),e.lineTo(w,D-4),e.moveTo(w,D+4),e.lineTo(w,D+10),e.stroke(),e.strokeStyle=u+"aa",e.beginPath(),e.arc(w,D,15,-Math.PI/2,-Math.PI/2+Math.PI*2*c.cooldownFrac),e.stroke();const O=D-c.elevation*40;if(e.strokeStyle=f.worldCss+"88",e.beginPath(),e.moveTo(w-6,O),e.lineTo(w+6,O),e.stroke(),c.aim){const G=c.aim.moon?"MOON · 384,400 km":c.aim.hit?`${Math.round(c.aim.distance)}m`:"---";e.font="bold 11px monospace",e.textAlign="left",e.textBaseline="top";const Z=e.measureText(G).width;let W=w+20;W+Z>l-8&&(W=w-20-Z),e.fillStyle="rgba(0,0,0,0.6)",e.fillRect(W-2,D+14,Z+4,14),e.fillStyle=c.aim.moon?f.hud:f.worldCss+"dd",e.fillText(G,W,D+15),e.textBaseline="alphabetic",e.textAlign="left"}if(c.threatBearing){const G=Math.max(0,Math.min(1,c.threatBearing.progress)),Z=G<.55?1:Math.max(0,(1-G)/.45),W=c.threatBearing.angle,ie=27,te=w+Math.sin(W)*ie,se=D-Math.cos(W)*ie,ye=w+Math.sin(W)*(ie-8),qe=D-Math.cos(W)*(ie-8),ge=Math.cos(W)*6,oe=Math.sin(W)*6;e.strokeStyle=`rgba(0,0,0,${(Z*.8).toFixed(3)})`,e.lineWidth=6,e.beginPath(),e.moveTo(ye+ge,qe+oe),e.lineTo(te,se),e.lineTo(ye-ge,qe-oe),e.stroke(),e.strokeStyle=`rgba(255,204,0,${Z.toFixed(3)})`,e.lineWidth=3,e.beginPath(),e.moveTo(ye+ge,qe+oe),e.lineTo(te,se),e.lineTo(ye-ge,qe-oe),e.stroke()}}if(c.deathcam){const w=Math.max(120,d*.24);e.font="bold 16px monospace",e.textAlign="center";const D=e.measureText(c.deathcam).width;e.fillStyle=u+"20",e.fillRect(l/2-D/2-16,w-22,D+32,32),e.fillStyle=u,e.fillText(c.deathcam,l/2,w),e.textAlign="left"}if(c.bomberRun){if(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.fillText("BOMBER RUN",l/2,d*.28),c.bomberSecondsLeft!==null){const w=Math.max(0,Math.ceil(c.bomberSecondsLeft));e.font="bold 14px monospace",e.fillStyle=w<=5?"#ff4433":"#ffcc66",e.fillText(`CONTROL ${w}s`,l/2,d*.28+20)}e.font="11px monospace",e.fillStyle=u+"cc",e.fillText("W/S THROTTLE · A/D STEER · C CAMERA · SPACE BOMB",l/2,d*.28+38),e.textAlign="left"}if(c.alive&&c.missileLocks>0){const w=d*.82,D=Kb(c.now),O=Yb(c.missileLocks);e.font="bold 16px monospace",e.textAlign="center";const G=e.measureText(O).width;e.fillStyle=u+Math.floor(D*32).toString(16).padStart(2,"0"),e.fillRect(l/2-G/2-16,w-22,G+32,32),e.strokeStyle=u+Math.floor(D*220).toString(16).padStart(2,"0"),e.lineWidth=1.5,e.strokeRect(l/2-G/2-16,w-22,G+32,32),e.fillStyle=u+Math.floor(D*255).toString(16).padStart(2,"0"),e.fillText(O,l/2,w),e.textAlign="left"}if(c.alive&&$b(c.pointDefense,c.missileLocks)){const w=.7+.3*(.5+.5*Math.sin(c.now/170));e.font="bold 12px monospace",e.textAlign="center",e.fillStyle="#ffaa33"+Math.floor(w*255).toString(16).padStart(2,"0"),e.fillText("POINT DEFENSE ACTIVE",l/2,d*.82+30),e.textAlign="left"}const b=d*.68,N=w=>{e.font="bold 13px monospace",e.textAlign="center";const D=e.measureText(w).width;e.fillStyle=u+"18",e.fillRect(l/2-D/2-12,b-19,D+24,28),e.fillStyle=u,e.fillText(w,l/2,b),e.textAlign="left"};if(c.spectator?N(c.respawnReady?`SPECTATING ${c.spectator.label} · ←/→ CYCLE · PRESS SPACE TO RESPAWN`:`SPECTATING ${c.spectator.label} · ←/→ CYCLE · RESPAWN ${Math.ceil(c.spectator.secondsLeft)}s`):c.respawnReady&&N("PRESS SPACE TO RESPAWN"),c.alive&&!c.bomberRun&&!c.directorFree&&c.status.drive<=0){const w=c.selfDestructSeconds!==null?`SELF-DESTRUCT ${Math.ceil(c.selfDestructSeconds)}s`:"SELF-DESTRUCT [B]";i.textContent!==w&&(i.textContent=w),i.style.display="block"}else i.style.display="none";if(c.alive&&!c.directorFree&&c.selfDestructSeconds!==null&&c.status.drive>0&&(e.font="bold 16px monospace",e.textAlign="center",e.fillStyle=u,e.fillText(`SELF-DESTRUCT ${Math.ceil(c.selfDestructSeconds)}s`,l/2,d-96),e.textAlign="left"),!c.directorFree){const w=[["HULL",c.status.hull],["CORE",c.status.core],["DRIVE",c.status.drive],["WEAPON",c.status.weapon]],D=50,O=78,G=c.mobile?62:d-78;e.font="10px monospace",w.forEach(([Z,W],ie)=>{const te=G+ie*14;e.fillStyle=u+"cc",e.fillText(Z,12,te+4),e.fillStyle=u+"22",e.fillRect(D,te-3,O,7),e.fillStyle=W<.35?u:f.worldCss,e.fillRect(D,te-3,O*W,7),e.strokeStyle=u+"77",e.strokeRect(D+.5,te-2.5,O-1,6),e.fillStyle=u+"cc",e.fillText(`${Math.round(W*100)}%`,D+O+7,te+4)})}if(!c.mobile&&!c.directorFree){e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=u+"cc",e.fillText(`STREAK ${c.streak}`,l-12,d-108);const w=[];if(c.powerups.missile&&w.push("1 MISSILE"),c.powerups.supertank&&w.push("2 SUPERTANK"),c.powerups.bomber&&w.push("3 BOMBER"),c.powerups.artillery&&w.push("4 ARTILLERY"),w.length&&(e.fillStyle="#ffaa33",e.fillText(w.join(" · "),l-12,d-94)),e.textAlign="left",c.ability){const D=c.ability.charges!==null,O=c.ability.charges??0,G=c.ability.cooldownFrac>=1&&(!D||O>0);e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=G?u:u+"77";const Z=D&&O<=0?" · EMPTY":c.ability.cooldownFrac<1?` · ${c.ability.cooldownSeconds}s`:" · [E]",W=D?` ×${O}`:"";e.fillText(`${c.ability.code}${W}${Z}`,l-12,d-80),e.textAlign="left"}}c.repairing&&!c.directorFree&&(e.font="bold 11px monospace",e.textAlign="center",e.fillStyle="#39ff6b",e.fillText("REPAIR AREA",l/2,d-64),e.textAlign="left"),e.font="11px monospace",e.textAlign="right",c.killfeed.slice(-4).forEach((w,D)=>{const O=c.now-w.born,G=Math.max(0,1-O/6e3);e.fillStyle=u+Math.floor(G*220).toString(16).padStart(2,"0"),e.fillText(w.text,l-12,Xb+D*14)}),e.textAlign="left"}return{canvas:t,selfDestructButton:i,draw:a,alert:r}}const Bc={forward:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",turretLeft:"ArrowLeft",turretRight:"ArrowRight",pitchUp:"ArrowUp",pitchDown:"ArrowDown",fire:"Space",deploy:"KeyE",selfDestruct:"KeyB",orderFollow:"KeyF",orderCapture:"KeyG",orderDefend:"KeyH",missile:`Digit${Pa.missile}`,supertank:`Digit${Pa.supertank}`,bomber:`Digit${Pa.bomber}`,artillery:`Digit${Pa.artillery}`},ed=[{id:"forward",label:"forward"},{id:"back",label:"reverse"},{id:"left",label:"turn left"},{id:"right",label:"turn right"},{id:"turretLeft",label:"turret left"},{id:"turretRight",label:"turret right"},{id:"pitchUp",label:"gun up"},{id:"pitchDown",label:"gun down"},{id:"fire",label:"fire"},{id:"deploy",label:"deploy ability"},{id:"selfDestruct",label:"self-destruct"},{id:"orderFollow",label:"squad: follow"},{id:"orderCapture",label:"squad: capture"},{id:"orderDefend",label:"squad: defend"},...["missile","supertank","bomber","artillery"].map(t=>({id:t,label:wT[t].toLowerCase()}))],jb=new Set(["Escape","Tab","KeyV","KeyU","KeyC","KeyX","BracketLeft","BracketRight","F1","F2","F3","F4","F5","F11","F12"]);function Rn(t){if(!t)return"—";const e={Space:"SPACE",ArrowLeft:"←",ArrowRight:"→",ArrowUp:"↑",ArrowDown:"↓",ShiftLeft:"L-SHIFT",ShiftRight:"R-SHIFT",ControlLeft:"L-CTRL",ControlRight:"R-CTRL",AltLeft:"L-ALT",AltRight:"R-ALT",Enter:"ENTER",Backspace:"BKSP"};return e[t]?e[t]:t.startsWith("Key")?t.slice(3):t.startsWith("Digit")?t.slice(5):t.startsWith("Numpad")?`NUM ${t.slice(6)}`:t.toUpperCase()}const Ki={palette:0,bloom:.9,crt:.6,wireframe:!1,safe:!1,shake:!0,fov:60,res:1,map:"classic",mode:"ffa",ability:"mines",devMode:!1,director:!1,directorFirstPerson:!1,showUi:!0,startChase:!1,mouseAim:!1,mouseSens:1,hardMode:!1,bindings:{...Bc},volMaster:.8,volSfx:.8},Z0="vectorzone-settings";function Jb(t){const e={...Ki,...t??{}};vE.includes(e.ability)||(e.ability=Ki.ability),kc.includes(e.ability)||(e.ability=Ki.ability),C0.includes(e.map)||(e.map=Ki.map),e.mode==="solo"&&(e.mode="ffa"),e.mode!=="ffa"&&e.mode!=="tdm"&&e.mode!=="coop"&&(e.mode="ffa"),Number.isFinite(e.mouseSens)||(e.mouseSens=Ki.mouseSens),e.mouseSens=Math.max(.4,Math.min(2,e.mouseSens)),typeof e.startChase!="boolean"&&(e.startChase=Ki.startChase),typeof e.hardMode!="boolean"&&(e.hardMode=t?.accurateAi===!0);const n=t?.bindings;if(e.bindings={...Bc},n&&typeof n=="object")for(const{id:i}of ed){const s=n[i];typeof s=="string"&&(e.bindings[i]=s)}return e}function Qb(){try{const t=localStorage.getItem(Z0);return t?Jb(JSON.parse(t)):{...Ki}}catch{return{...Ki}}}function br(t){try{localStorage.setItem(Z0,JSON.stringify(t))}catch{}}function eA(t,e,n,i=!1){const s=document.createElement("div");s.id="panel";const r=()=>{br(t),n(t)},o=(O,G)=>{const Z=document.createElement("label");Z.className="row";const W=document.createElement("span");W.textContent=O,Z.append(W,G),s.append(Z)},a=document.createElement("button"),c=()=>{a.textContent=e[t.palette%e.length]};c(),a.onclick=()=>{t.palette=(t.palette+1)%e.length,c(),r()},o("phosphor",a);const l=document.createElement("input");l.type="checkbox",l.checked=t.wireframe,l.onchange=()=>{t.wireframe=l.checked,r()},o("wireframe",l);const d=document.createElement("input");d.type="checkbox",d.checked=t.safe,d.onchange=()=>{t.safe=d.checked,r()},o("safe mode",d);const f=document.createElement("input");f.type="range",f.min="0",f.max="2",f.step="0.1",f.value=String(t.bloom),f.oninput=()=>{t.bloom=Number(f.value),r()},o("bloom",f);const u=document.createElement("input");u.type="range",u.min="0",u.max="1",u.step="0.1",u.value=String(t.crt),u.oninput=()=>{t.crt=Number(u.value),r()},o("crt",u);const h=document.createElement("input");h.type="checkbox",h.checked=t.shake,h.onchange=()=>{t.shake=h.checked,r()},o("shake",h);const m=document.createElement("input");m.type="range",m.min="50",m.max="90",m.step="5",m.value=String(t.fov),m.oninput=()=>{t.fov=Number(m.value),r()},o("fov",m);const v=document.createElement("input");v.type="range",v.min="0.5",v.max="1",v.step="0.25",v.value=String(t.res),v.oninput=()=>{t.res=Number(v.value),r()},o("res",v);const x=document.createElement("button");x.type="button",x.id="setting-fullscreen";const p=()=>{x.textContent=document.fullscreenElement?"EXIT":"ENTER"};typeof document.documentElement.requestFullscreen!="function"?(x.textContent="N/A",x.disabled=!0):(x.onclick=()=>{if(document.fullscreenElement){document.exitFullscreen?.();return}document.documentElement.requestFullscreen?.({navigationUI:"hide"}).catch(()=>{})},document.addEventListener("fullscreenchange",p),p()),o("fullscreen",x);const S=document.createElement("input");if(S.type="checkbox",S.checked=t.devMode,S.onchange=()=>{t.devMode=S.checked,r()},o("dev mode",S),i){const O=document.createElement("input");O.type="checkbox",O.id="setting-director",O.checked=t.director,O.onchange=()=>{t.director=O.checked,r()},o("director cam",O);const G=document.createElement("input");G.type="checkbox",G.id="setting-director-first",G.checked=t.directorFirstPerson,G.onchange=()=>{t.directorFirstPerson=G.checked,r()},o("director 1P",G)}const y=document.createElement("input");y.type="checkbox",y.id="setting-ui",y.checked=t.showUi,y.onchange=()=>{t.showUi=y.checked,r()},o("ui",y);const M=document.createElement("input");M.type="checkbox",M.id="setting-mouse-aim",M.checked=t.mouseAim;const R=document.createElement("input");R.type="range",R.min="0.4",R.max="2",R.step="0.1",R.value=String(t.mouseSens),R.disabled=!t.mouseAim,R.oninput=()=>{t.mouseSens=Number(R.value),r()},M.onchange=()=>{t.mouseAim=M.checked,R.disabled=!t.mouseAim,r()},o("mouse aim (slower)",M),o("mouse sens",R);const C=document.createElement("input");C.type="checkbox",C.id="setting-start-chase",C.checked=t.startChase,C.onchange=()=>{t.startChase=C.checked,r()},o("start in chase",C);const P=document.createElement("input");P.type="checkbox",P.id="setting-hard-mode",P.checked=t.hardMode,P.onchange=()=>{t.hardMode=P.checked,r()},o("hard mode",P);const I=document.createElement("div");I.className="panel-section",I.textContent="CONTROLS",s.append(I);const T=document.createElement("p");T.className="panel-capture-note",T.hidden=!0,s.append(T);const b=new Map;let N=null;const H=()=>{for(const[O,G]of b)G.textContent=Rn(t.bindings[O])};for(const{id:O,label:G}of ed){const Z=document.createElement("button");Z.type="button",Z.className="bind-key",Z.dataset.bind=O,Z.textContent=Rn(t.bindings[O]),Z.onclick=()=>{N?.(),T.hidden=!1,T.textContent=`PRESS A KEY FOR ${G.toUpperCase()} · ESC CANCELS`,Z.textContent="…";const W=te=>{const se=te.code||(/^[a-z]$/i.test(te.key)?`Key${te.key.toUpperCase()}`:/^[0-9]$/.test(te.key)?`Digit${te.key}`:te.key===" "?"Space":te.key);if(se==="Escape"){te.preventDefault(),te.stopImmediatePropagation(),ie();return}if(!se||se==="Unidentified"){te.preventDefault(),te.stopImmediatePropagation();return}if(jb.has(se)){te.preventDefault(),te.stopImmediatePropagation(),T.textContent=`${Rn(se)} IS RESERVED — TRY ANOTHER KEY`;return}te.preventDefault(),te.stopImmediatePropagation();for(const ye of ed)ye.id!==O&&t.bindings[ye.id]===se&&(t.bindings[ye.id]="");t.bindings[O]=se,H(),ie(),r()},ie=()=>{window.removeEventListener("keydown",W,!0),T.hidden=!0,N=null,H()};window.addEventListener("keydown",W,!0),N=ie},b.set(O,Z),o(G,Z)}const w=document.createElement("input");w.type="range",w.min="0",w.max="1",w.step="0.1",w.value=String(t.volMaster),w.oninput=()=>{t.volMaster=Number(w.value),r()},o("vol",w);const D=document.createElement("input");return D.type="range",D.min="0",D.max="1",D.step="0.1",D.value=String(t.volSfx),D.oninput=()=>{t.volSfx=Number(D.value),r()},o("sfx",D),s}function tA(t,e){return(t?1:0)-(e?1:0)}function nA(t,e){return(t?1:0)-(e?1:0)}function lp(t,e,n,i=3.2,s=9){const o=(e===0||t!==0&&Math.sign(e)!==Math.sign(t)?s:i)*Math.max(0,Math.min(n,.1));return t+Math.max(-o,Math.min(o,e-t))}const Gc=new Set;let up=!1,dp=!1,fp=!1,hp=!1,Ar=!1,Rr=!1,Es=null,Cr=null,Vc=!1;const nn={throttle:0,turn:0,turretYaw:0,gunPitch:0};let Ec=!1,Tc=!1,io=0,so=0,mn={...Bc};const td=new Set(Object.values(mn).filter(Boolean));function iA(t){mn={...Bc,...t},td.clear();for(const e of Object.values(mn))e&&td.add(e)}function ai(t){const e=mn[t];return!!e&&Gc.has(e)}function sA(t){const e=t.target;e&&(e.tagName==="INPUT"||e.tagName==="SELECT"||e.tagName==="TEXTAREA")||td.has(t.code)&&(t.preventDefault(),Gc.add(t.code),t.repeat||(t.code===mn.fire?Ar=!0:t.code===mn.deploy?Rr=!0:t.code===mn.missile?Es="missile":t.code===mn.supertank?Es="supertank":t.code===mn.bomber?Es="bomber":t.code===mn.artillery?Es="artillery":t.code===mn.selfDestruct?Vc=!0:t.code===mn.orderFollow?Cr="follow":t.code===mn.orderCapture?Cr="capture":t.code===mn.orderDefend&&(Cr="defend")))}function rA(t){Gc.delete(t.code)}function oA(){Gc.clear(),nn.throttle=0,nn.turn=0,nn.turretYaw=0,nn.gunPitch=0,Ec=!1,Tc=!1}function La(t){const e=n=>Math.max(-1,Math.min(1,n));t.throttle!==void 0&&(nn.throttle=e(t.throttle)),t.turn!==void 0&&(nn.turn=e(t.turn)),t.turretYaw!==void 0&&(nn.turretYaw=e(t.turretYaw)),t.gunPitch!==void 0&&(nn.gunPitch=e(t.gunPitch))}function Ia(t,e){t==="fire"?(e&&!Ec&&(Ar=!0),Ec=e):(e&&!Tc&&(Rr=!0),Tc=e)}function aA(){window.addEventListener("keydown",sA),window.addEventListener("keyup",rA),window.addEventListener("blur",oA)}function cA(){Vc=!0}function j0(t=1/60){const e=Ci();e.throttle=(ai("forward")?1:0)-(ai("back")?1:0),e.turn=nA(ai("left"),ai("right"));const n=tA(ai("turretLeft"),ai("turretRight")),i=(ai("pitchUp")?1:0)-(ai("pitchDown")?1:0);io=lp(io,n,t),so=lp(so,i,t),e.turretYaw=io,e.gunPitch=so,(nn.throttle!==0||nn.turn!==0||nn.turretYaw!==0||nn.gunPitch!==0)&&(e.throttle=nn.throttle,e.turn=nn.turn,e.turretYaw=nn.turretYaw,e.gunPitch=nn.gunPitch,io=e.turretYaw,so=e.gunPitch);const s=ai("fire")||Ec;s&&!up&&(Ar=!0),up=s,e.fire=s;const r=ai("deploy")||Tc;r&&!dp&&(Rr=!0),dp=r,e.deploy=r;const o=navigator.getGamepads?navigator.getGamepads():[];for(const a of o){if(!a)continue;const c=v=>Math.abs(v)>.15?v:0,l=c(a.axes[0]??0),d=c(a.axes[1]??0),f=c(a.axes[2]??0),u=c(a.axes[3]??0),h=!!a.buttons[0]?.pressed||!!a.buttons[7]?.pressed,m=!!a.buttons[2]?.pressed;if(h&&!fp&&(Ar=!0),m&&!hp&&(Rr=!0),fp=h,hp=m,l||d||f||u||h||m){e.throttle=-d,e.turn=-l,e.turretYaw=-f,e.gunPitch=-u,io=e.turretYaw,so=e.gunPitch,e.fire=h,e.deploy=m;break}}return e.firePressed=Ar,e.deployPressed=Rr,Es&&(e.powerup=Es),Vc&&(e.selfDestruct=!0),Cr&&(e.aiOrder=Cr),e}function Us(t){Ar=!1,Rr=!1,Es=null,Cr=null,Vc=!1,t&&(t.firePressed=!1,t.deployPressed=!1,t.powerup=void 0,t.selfDestruct=!1,t.aiOrder=void 0)}const Qn=[{id:"green",label:"P1 green",world:3800939,worldCss:"#39ff6b",dim:1931834,grid:668441,gridCenter:1002788,rubble:1931834,moon:10485696,hud:"#ff4433",hazard:[1,.35,.1],skyTop:198405,skyHorizon:726800,ground:593418,mountain:1055251,volcano:1445643},{id:"amber",label:"P3 amber",world:16756736,worldCss:"#ffb000",dim:9064960,grid:3350528,gridCenter:5058560,rubble:9064960,moon:16769184,hud:"#ffcc55",hazard:[1,.25,.1],skyTop:591362,skyHorizon:1642758,ground:1117189,mountain:2037514,volcano:2363657},{id:"cyan",label:"P4 cyan",world:3531007,worldCss:"#35e0ff",dim:1927802,grid:665651,gridCenter:997965,rubble:1927802,moon:10547455,hud:"#77ffff",hazard:[1,.35,.1],skyTop:132874,skyHorizon:596e3,ground:396818,mountain:858656,volcano:1904395},{id:"bw",label:"B&W",world:16777215,worldCss:"#ffffff",dim:10066329,grid:2236962,gridCenter:3355443,rubble:10066329,moon:16777215,hud:"#ffffff",hazard:[1,1,1],skyTop:263172,skyHorizon:1381653,ground:921102,mountain:1907997,volcano:1775381}];class lA{object;max;pos;col;p;cursor=0;constructor(e=1024,n=!0){this.max=e,this.pos=new Float32Array(e*6),this.col=new Float32Array(e*6),this.p=new Float32Array(e*15);const i=new pt;i.setAttribute("position",new zn(this.pos,3).setUsage(yf)),i.setAttribute("color",new zn(this.col,3).setUsage(yf));const s=new Pd({vertexColors:!0,blending:Ro,depthWrite:!1,transparent:!0,fog:n});this.object=new wm(i,s),this.object.frustumCulled=!1}spawn(e,n,i,s,r,o,a,c,l,d,f=.5,u=0,h=0,m=0){const v=this.cursor++%this.max*15,x=this.p;x[v]=e,x[v+1]=n,x[v+2]=i,x[v+3]=s,x[v+4]=r,x[v+5]=o,x[v+6]=a,x[v+7]=a,x[v+8]=f,x[v+9]=c,x[v+10]=l,x[v+11]=d,x[v+12]=u,x[v+13]=h,x[v+14]=m}update(e){const n=this.p;for(let i=0;i<this.max;i++){const s=i*15,r=i*6;if(n[s+6]<=0){this.pos[r]=this.pos[r+3]=0,this.pos[r+1]=this.pos[r+4]=-1e3,this.pos[r+2]=this.pos[r+5]=0,this.col[r]=this.col[r+1]=this.col[r+2]=0,this.col[r+3]=this.col[r+4]=this.col[r+5]=0;continue}n[s+6]-=e,n[s]+=n[s+3]*e,n[s+1]+=n[s+4]*e,n[s+2]+=n[s+5]*e;let o=n[s+12],a=n[s+13],c=n[s+14];o===0&&a===0&&c===0&&(o=n[s+3],a=n[s+4],c=n[s+5]);const l=Math.hypot(o,a,c)||1,d=n[s+8]/l;this.pos[r]=n[s],this.pos[r+1]=n[s+1],this.pos[r+2]=n[s+2],this.pos[r+3]=n[s]-o*d,this.pos[r+4]=n[s+1]-a*d,this.pos[r+5]=n[s+2]-c*d;const f=Math.max(n[s+6],0)/n[s+7];this.col[r]=this.col[r+3]=n[s+9]*f,this.col[r+1]=this.col[r+4]=n[s+10]*f,this.col[r+2]=this.col[r+5]=n[s+11]*f}this.object.geometry.attributes.position.needsUpdate=!0,this.object.geometry.attributes.color.needsUpdate=!0}}const oc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class qo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const uA=new Lm(-1,1,1,-1,0,1);class dA extends pt{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}}const fA=new dA;class J0{constructor(e){this._mesh=new Nt(fA,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,uA)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class nd extends qo{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof dn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=kr.clone(e.uniforms),this.material=new dn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new J0(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class pp extends qo{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class hA extends qo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class pA{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new ke);this._width=i.width,this._height=i.height,n=new In(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Li}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nd(oc),this.copyPass.material.blending=Di,this.clock=new Rv}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}pp!==void 0&&(o instanceof pp?i=!0:o instanceof hA&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new ke);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class mA extends qo{constructor(e,n,i=null,s=null,r=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new je}render(e,n,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const gA={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new je(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Fr extends qo{constructor(e,n=1,i,s){super(),this.strength=n,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ke(e.x,e.y):new ke(256,256),this.clearColor=new je(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new In(r,o,{type:Li}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new In(r,o,{type:Li});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const u=new In(r,o,{type:Li});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}const a=gA;this.highPassUniforms=kr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new dn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new ke(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=kr.clone(oc.uniforms),this.blendMaterial=new dn({uniforms:this.copyUniforms,vertexShader:oc.vertexShader,fragmentShader:oc.fragmentShader,blending:Ro,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new je,this._oldClearAlpha=1,this._basic=new Wn,this._fsQuad=new J0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),s=Math.round(n/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ke(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,n,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Fr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Fr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const n=[];for(let i=0;i<e;i++)n.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new dn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ke(.5,.5)},direction:{value:new ke(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new dn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Fr.BlurDirectionX=new ke(1,0);Fr.BlurDirectionY=new ke(0,1);const xA={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new ke(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`},vA={uniforms:{tDiffuse:{value:null},tPrev:{value:null},uTime:{value:0},uRes:{value:new ke(1,1)},uScan:{value:.2},uVignette:{value:.4},uBarrel:{value:.04},uPersist:{value:.4},uRoll:{value:.08},uSafe:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    varying vec2 vUv;
    uniform sampler2D tDiffuse;
    uniform sampler2D tPrev;
    uniform float uTime, uScan, uVignette, uBarrel, uPersist, uRoll, uSafe;
    uniform vec2 uRes;

    void main() {
      // subtle barrel distortion: push pixels outward with radius^2
      vec2 c = vUv - 0.5;
      vec2 uv = 0.5 + c * (1.0 + uBarrel * dot(c, c));
      if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
        gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
        return;
      }

      vec3 col = texture2D(tDiffuse, uv).rgb;
      // phosphor afterglow: keep the brighter of now and decaying previous frame
      col = max(col, texture2D(tPrev, uv).rgb * uPersist);

      // scanlines: one dark row per two pixel rows
      float lines = 0.5 + 0.5 * sin(uv.y * uRes.y * 1.5708);
      col *= 1.0 - uScan * lines;

      // slow rolling bright band (CRT refresh), disabled in safe mode
      float roll = 0.5 + 0.5 * sin(uv.y * 6.2831 - uTime * 1.3);
      col *= 1.0 - uRoll * roll * 0.5;

      // vignette: darken toward the tube's corners
      float vig = smoothstep(0.85, 0.25, length(c) * 1.35);
      col *= mix(1.0, vig, uVignette);

      // mains flicker (~57 Hz beat), disabled in safe mode. Kept very low:
      // at high refresh rates a strong flicker reads as edge shimmer.
      col *= 1.0 - (1.0 - uSafe) * 0.008 * (0.5 + 0.5 * sin(uTime * 57.0));

      gl_FragColor = vec4(col, 1.0);
    }
  `};function _A(t,e,n){const i=t.getDrawingBufferSize(new ke),s=new In(i.x,i.y,{type:ni,samples:8}),r=new pA(t,s);r.addPass(new mA(e,n));const o=new Fr(new ke(i.x,i.y),.9,.5,0);r.addPass(o);const a=new nd(xA);a.uniforms.resolution.value.set(1/i.x,1/i.y),r.addPass(a);const c=new nd(vA);c.uniforms.uRes.value.set(i.x,i.y),r.addPass(c);let l=new Yf(i.x,i.y);return c.uniforms.tPrev.value=l,{composer:r,bloom:o,crt:c,render(d){c.uniforms.uTime.value=d,r.render(),t.copyFramebufferToTexture(l)},resize(d,f){r.setSize(d,f);const u=t.getDrawingBufferSize(new ke);c.uniforms.uRes.value.set(u.x,u.y),a.uniforms.resolution.value.set(1/u.x,1/u.y),l.dispose(),l=new Yf(u.x,u.y),c.uniforms.tPrev.value=l}}}const mp=1931834,hs=Math.PI*2,id=-350,sd=210,rd=-520,Q0=14;function MA(t){const e=(ge,oe)=>new Lv(400,80,ge,oe),n=new Id(900,32,16);n.setAttribute("color",new at(new Float32Array(n.attributes.position.count*3),3));const i=new Wn({vertexColors:!0,side:fn,depthWrite:!1,depthTest:!1,fog:!1}),s=new Nt(n,i);s.renderOrder=-100,s.frustumCulled=!1,t.add(s);const r=(ge,oe)=>{const K=n.attributes.position,ee=n.attributes.color,pe=new je(ge),be=new je(oe),he=new je;for(let Ue=0;Ue<K.count;Ue++){const mt=Math.max(0,Math.min(1,K.getY(Ue)/900));he.copy(be).lerp(pe,Math.pow(mt,.55)),ee.setXYZ(Ue,he.r,he.g,he.b)}ee.needsUpdate=!0};r(198405,726800);const o=new Wn({color:593418}),a=new Nt(new Bo(1600,1600),o);a.rotation.x=-Math.PI/2,a.position.y=-.06,a.renderOrder=-90,t.add(a);const c=[],l=256;for(let ge=0;ge<l;ge++){const oe=ge/l*hs,K=14+22*Math.abs(Math.sin(oe*3.1))+12*Math.abs(Math.sin(oe*7.3+1.7))+6*Math.sin(oe*13.7);c.push(Math.sin(oe)*620,K,Math.cos(oe)*620)}new pt().setAttribute("position",new at(c,3));const f=[];for(let ge=0;ge<l;ge++){const oe=ge*3,K=(ge+1)%l*3;f.push(c[oe],c[oe+1],c[oe+2],c[K],c[K+1],c[K+2])}const u=lt(mp,1.1,{fog:!1});t.add(Zt(f,u));const h=[];for(let ge=0;ge<l;ge++){const oe=ge*3,K=(ge+1)%l*3;h.push(c[oe],-2,c[oe+2],c[K],-2,c[K+2],c[K],c[K+1],c[K+2],c[oe],-2,c[oe+2],c[K],c[K+1],c[K+2],c[oe],c[oe+1],c[oe+2])}const m=new pt;m.setAttribute("position",new at(h,3));const v=new Wn({color:1055251,side:un,fog:!1}),x=new Nt(m,v);t.add(x);const p=.9,S=Math.sin(p)*620,y=Math.cos(p)*620,M=[[0,95],[22,64],[44,40],[64,24],[76,15]],R=10,C=[];for(const[ge,oe]of M)for(let K=0;K<R;K++){const ee=K/R*hs,pe=(K+1)/R*hs;C.push(S+Math.sin(ee)*oe,ge,y+Math.cos(ee)*oe,S+Math.sin(pe)*oe,ge,y+Math.cos(pe)*oe)}const P=[];for(let ge=0;ge<M.length-1;ge++){const[oe,K]=M[ge],[ee,pe]=M[ge+1];for(let be=0;be<R;be++){const he=be/R*hs,Ue=(be+1)/R*hs,mt=[S+Math.sin(he)*K,oe,y+Math.cos(he)*K],k=[S+Math.sin(Ue)*K,oe,y+Math.cos(Ue)*K],ct=[S+Math.sin(Ue)*pe,ee,y+Math.cos(Ue)*pe],Be=[S+Math.sin(he)*pe,ee,y+Math.cos(he)*pe];P.push(...mt,...k,...ct,...mt,...ct,...Be)}}for(let ge=0;ge<R;ge++){const oe=ge/R*hs;for(let K=0;K<M.length-1;K++){const[ee,pe]=M[K],[be,he]=M[K+1];C.push(S+Math.sin(oe)*pe,ee,y+Math.cos(oe)*pe,S+Math.sin(oe)*he,be,y+Math.cos(oe)*he)}}const I=new pt;I.setAttribute("position",new at(P,3));const T=new Wn({color:1445643,side:un,fog:!1});t.add(new Nt(I,T));const b=lt(mp,1.2,{fog:!1});t.add(Zt(C,b));const N=new B(S,78,y),H=[],w=id,D=sd,O=rd,G=Q0;for(let ge=0;ge<=40;ge++){const oe=Math.PI*.25+ge/40*Math.PI*1.5;H.push(w+Math.cos(oe)*G,D+Math.sin(oe)*G,O)}for(let ge=40;ge>=0;ge--){const oe=Math.PI*.25+ge/40*Math.PI*1.5;H.push(w+6+Math.cos(oe)*G*.92,D+Math.sin(oe)*G*.92,O)}const Z=[];for(let ge=0;ge<H.length/3-1;ge++){const oe=ge*3,K=oe+3;Z.push(H[oe],H[oe+1],H[oe+2],H[K],H[K+1],H[K+2])}const W=lt(10485696,1.2,{fog:!1});t.add(Zt(Z,W));const ie=[];let te=1592594996;const se=()=>(te=te*1664525+1013904223>>>0,te/4294967296);for(let ge=0;ge<720;ge++){const oe=40+se()*760,K=Math.sqrt(840*840-oe*oe),ee=se()*hs,pe=Math.sin(ee)*K,be=Math.cos(ee)*K,he=1.2+se()*2.4,Ue=(se()-.5)*he,mt=(se()-.5)*he,k=(se()-.5)*he;ie.push(pe-Ue,oe-mt,be-k,pe+Ue,oe+mt,be+k)}const ye=lt(10485696,1.1,{transparent:!0,opacity:.6,fog:!1}),qe=Zt(ie,ye);return qe.renderOrder=-99,t.add(qe),{crater:N,mountainMat:u,mountainFaceMat:v,volcanoMat:b,volcanoFaceMat:T,moonMat:W,starMat:ye,setSky:r,groundMat:o,makeGrid:e}}function yA(t){const e=[],n=[],i=ue;for(const o of t){const a=o.x-i/2,c=o.x+i/2,l=0,d=i,f=o.z-i/2,u=o.z+i/2,h=[[a,l,f],[c,l,f],[c,l,u],[a,l,u],[a,d,f],[c,d,f],[c,d,u],[a,d,u]],m=[[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];for(const v of m)for(const x of[0,1,2,0,2,3])e.push(...h[v[x]]);for(let v=0;v<4;v++)n.push(...h[4+v],...h[4+(v+1)%4]);for(let v=0;v<4;v++)n.push(...h[v],...h[4+v])}const s=new pt;s.setAttribute("position",new at(e,3));const r=new pt;return r.setAttribute("position",new at(n,3)),{faces:s,edges:r}}function SA(t){const e=ue/2;if(t.length>96){let s=1/0,r=1/0,o=1/0,a=-1/0,c=-1/0,l=-1/0;const d=[];for(const{off:h}of t){const m=Math.round(h[0]/ue),v=Math.round(h[1]/ue),x=Math.round(h[2]/ue);d.push([m,v,x]),s=Math.min(s,m),a=Math.max(a,m),r=Math.min(r,v),c=Math.max(c,v),o=Math.min(o,x),l=Math.max(l,x)}const f=Uc({x:a-s+1,y:c-r+1,z:l-o+1});for(let h=0;h<t.length;h++){const[m,v,x]=d[h];ts(f,m-s,v-r,x-o,{type:t[h].type??"hull",hp:1})}const u=ef(f,"silhouette",!0);return u.faces.dispose(),u.edges.translate((s-.5+f.size.x/2)*ue,(r-.5)*ue,(o-.5+f.size.z/2)*ue),u.edges}const n=[];for(const{off:s}of t){const[r,o,a]=s,c=[[r-e,o-e,a-e],[r+e,o-e,a-e],[r+e,o-e,a+e],[r-e,o-e,a+e],[r-e,o+e,a-e],[r+e,o+e,a-e],[r+e,o+e,a+e],[r-e,o+e,a+e]],l=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];for(const[d,f]of l)n.push(...c[d],...c[f])}const i=new pt;return i.setAttribute("position",new at(n,3)),i}function EA(t,e,n,i){const s=document.createElement("div");s.id="start-menu";const r=document.createElement("div");r.className="menu-panel",s.append(r);const o=document.createElement("h1");o.textContent="VECTORZONE";const a=document.createElement("p");a.className="menu-sub",a.textContent="V1.0 · SELECT MODE, MAP AND LOADOUT",r.append(o,a);const c=document.createElement("div");c.className="mode-row";const l=document.createElement("button");l.type="button",l.className="mode-card",l.textContent="FFA";const d=document.createElement("button");d.type="button",d.className="mode-card",d.textContent="TDM";const f=document.createElement("button");f.type="button",f.className="mode-card",f.textContent="CO-OP";const u=()=>{l.classList.toggle("active",t.mode==="ffa"),d.classList.toggle("active",t.mode==="tdm"),f.classList.toggle("active",t.mode==="coop")};l.onclick=()=>{t.mode!=="ffa"&&(t.mode="ffa",e(t),u())},d.onclick=()=>{t.mode!=="tdm"&&(t.mode="tdm",e(t),u())},f.onclick=()=>{t.mode!=="coop"&&(t.mode="coop",e(t),u())},u(),c.append(l,d,f),r.append(c);const h=document.createElement("div");h.className="mode-row map-row";const m=new Map,v=()=>{for(const[re,g]of m)g.classList.toggle("active",t.map===re)};for(const re of C0){const g=document.createElement("button");g.type="button",g.className="mode-card",g.textContent=Ju[re].label,g.onclick=()=>{t.map!==re&&(t.map=re,e(t),v())},m.set(re,g),h.append(g)}v(),r.append(h);const x=document.createElement("div");x.className="ability-grid";const p=new Map;for(const re of $m){const g=kc.includes(re.id),L=document.createElement("button");L.type="button",L.className="ability-card",L.disabled=!g;const F=document.createElement("strong");F.textContent=g?re.code:`${re.code}·LOCK`;const E=document.createElement("span");E.textContent=re.label;const _=document.createElement("small");_.textContent=g?re.description:`${re.description} Coming soon.`,L.append(F,E,_),L.onclick=()=>{if(g){t.ability=re.id,e(t);for(const[z,Y]of p)Y.classList.toggle("selected",z===re.id)}},p.set(re.id,L),x.append(L)}r.append(x);const S=document.createElement("div");S.className="mp-block";const y=document.createElement("div");y.className="mp-head",y.textContent="ONLINE MULTIPLAYER · WEBRTC";const M=document.createElement("div");M.className="mp-row",M.style.gridTemplateColumns="1fr 1fr 0.7fr";const R=(re,g,L,F=M)=>{const E=document.createElement("label"),_=document.createElement("span");_.textContent=re;const z=document.createElement("input");return z.type="text",z.value=g,z.placeholder=L,z.spellcheck=!1,E.append(_,z),F.append(E),z};let C="PILOT";try{C=localStorage.getItem("vectorzone-mp-name")||C}catch{}const P=R("JOIN CODE","","ABCDE");P.maxLength=8;const I=R("NAME",C,"PILOT"),T=document.createElement("label"),b=document.createElement("span");b.textContent="PLAYERS";const N=document.createElement("select");for(let re=2;re<=8;re++){const g=document.createElement("option");g.value=String(re),g.textContent=String(re),N.append(g)}N.value="2",T.append(b,N),M.append(T);const H=document.createElement("div");H.className="mp-row",H.style.gridTemplateColumns="0.8fr 1.1fr 1.1fr";const w=(re,g,L)=>{const F=document.createElement("label"),E=document.createElement("span");E.textContent=re;const _=document.createElement("select");for(const[z,Y]of g){const Q=document.createElement("option");Q.value=z,Q.textContent=Y,_.append(Q)}return _.value=L,F.append(E,_),H.append(F),_},D=w("MODE",[["ffa","FFA"],["tdm","TDM"],["coop","CO-OP"]],"ffa"),O=w("MAP",[["battleground","BATTLEGROUND"],["classic","FOREST"],["maze","MAZE"]],"battleground"),G=w("ABILITY",[["mines","MINES"],["caltrops","CALTROPS"],["scanner","SCANNER"],["shield","SHIELD"]],"mines");let Z="",W="",ie="";try{Z=localStorage.getItem("vectorzone-turn")||"",W=localStorage.getItem("vectorzone-turn-user")||"",ie=localStorage.getItem("vectorzone-turn-pass")||""}catch{}const te=document.createElement("details");te.className="mp-turn";const se=document.createElement("summary");se.textContent="TURN / RELAY (OPTIONAL)";const ye=document.createElement("div");ye.className="mp-row",ye.style.gridTemplateColumns="1.4fr 0.8fr 0.8fr";const qe=R("TURN URL",Z,"turns:turn.example.com:5349?transport=tcp",ye),ge=R("USER",W,"vz",ye),oe=R("PASS",ie,"secret",ye),K=document.createElement("p");K.className="mp-note",K.textContent="Self-hosted TURN is shared in the join link/QR. Leave blank to use the public dev relay.",te.append(se,ye,K);const ee=document.createElement("div");ee.className="mp-actions";const pe=document.createElement("button");pe.type="button",pe.className="mp-join",pe.textContent="HOST ONLINE";const be=document.createElement("button");be.type="button",be.className="mp-join",be.textContent="JOIN ONLINE";const he=()=>I.value.trim().slice(0,24)||"PILOT",Ue=(re,g)=>{const L=he();try{localStorage.setItem("vectorzone-mp-name",L)}catch{}const F=new URL(window.location.href);F.search="",F.searchParams.set("webrtc",re),F.searchParams.set("code",g),F.searchParams.set("name",L),F.searchParams.set("players",N.value),F.searchParams.set("mode",D.value),F.searchParams.set("map",O.value),F.searchParams.set("ability",G.value);const E=qe.value.trim(),_=ge.value.trim(),z=oe.value;if(E&&_&&z){F.searchParams.set("turn",E),F.searchParams.set("turnUser",_),F.searchParams.set("turnPass",z);try{localStorage.setItem("vectorzone-turn",E),localStorage.setItem("vectorzone-turn-user",_),localStorage.setItem("vectorzone-turn-pass",z)}catch{}}return F.toString()};pe.onclick=()=>{const re="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let g="";for(let L=0;L<5;L++)g+=re[Math.floor(Math.random()*re.length)];window.location.assign(Ue("host",g))},be.onclick=()=>{const re=P.value.trim().toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8);if(re.length<4){P.focus();return}window.location.assign(Ue("join",re))},ee.append(pe,be);const mt=document.createElement("p");mt.className="mp-note",mt.textContent="Host keeps the tab open. WebRTC connects peers directly; some strict NATs still need a relay.",S.append(y,M,H,ee,mt,te),r.append(S);const k=document.createElement("p");k.className="menu-hint",k.textContent=`${Rn(t.bindings.forward)}${Rn(t.bindings.left)}${Rn(t.bindings.back)}${Rn(t.bindings.right)} DRIVE · ${Rn(t.bindings.pitchUp)}${Rn(t.bindings.pitchDown)}${Rn(t.bindings.turretLeft)}${Rn(t.bindings.turretRight)} AIM · ${Rn(t.bindings.fire)} FIRE · ${Rn(t.bindings.deploy)} DEPLOY`,r.append(k);const ct=document.createElement("div");ct.className="menu-footer";const Be=document.createElement("span");Be.textContent=`MODE: ${t.mode.toUpperCase()} · MAP: ${Ju[t.map].label}`;const Ne=document.createElement("button");Ne.type="button",Ne.id="start-match",Ne.textContent="START MATCH",Ne.onclick=n;const Te=document.createElement("button");Te.type="button",Te.id="menu-options",Te.textContent="OPTIONS",Te.onclick=i;const gt=document.createElement("div");gt.className="menu-actions",gt.append(Te,Ne),ct.append(Be,gt),r.append(ct);for(const[re,g]of p)g.classList.toggle("selected",re===t.ability);return s}function Fn(t,e,n){return t+(e-t)*n}function gp(t,e,n){const i=Math.atan2(Math.sin(e-t),Math.cos(e-t));return t+i*n}function TA(t){let e;return t.kind==="turret"?(e=n0(t.id,t.team,t.x,t.z,t.heading),e.dormant=!1):t.kind==="player"?e=pr(t.id,t.x,t.z,t.heading,t.team,!0):e=Vd(t.id,t.kind,t.x,t.z,t.heading,t.team,t.human),e.spawnTick=-1e3,e}function Hl(t,e){e.reset&&(t.size.x=e.reset.size[0],t.size.y=e.reset.size[1],t.size.z=e.reset.size[2],t.cells=e.reset.cells.map(n=>n?{type:n.type,hp:n.hp}:null),t.rev++)}function bA(t,e){if(e.kind==="tank"){const i=t.tanks.find(r=>r.id===e.id);if(!i)return;const s=e.part==="turret"?i.turret:i.hull;if(e.reset){Hl(s,e);return}for(const r of e.changes??[])s.cells[r.index]=r.remove?null:r.type?{type:r.type,hp:r.hp??1}:s.cells[r.index];s.rev++;return}let n=t.structures.find(i=>i.id===e.id);if(!n&&e.structure&&e.reset){const i={size:{x:1,y:1,z:1},cells:[],rev:0};Hl(i,e),n={id:e.id,kind:e.structure.kind,x:e.structure.x,z:e.structure.z,grid:i},t.structures.push(n);return}if(n){if(e.reset){Hl(n.grid,e);return}for(const i of e.changes??[])n.grid.cells[i.index]=i.remove?null:i.type?{type:i.type,hp:i.hp??1}:n.grid.cells[i.index];n.grid.rev++}}function AA(t,e,n={}){const i=n.previous??null,s=n.alpha??1,r=n.localTankId,o=i?new Map(i.tanks.map(u=>[u.id,u])):null;t.tick=e.tick,t.phase=e.phase,t.teamScores=[e.teamScores[0],e.teamScores[1]],t.matchWinner=e.matchWinner,t.stormUntil=e.stormUntil,t.volcano.state=e.volcanoState,t.wave=e.wave,t.waveState=e.waveState,t.captures=e.captures.map(u=>({...u}));const a=new Map,c=new Set;for(const u of e.tanks){c.add(u.id),a.set(u.id,u.kind);let h=t.tanks.find(S=>S.id===u.id);const m=h?h.mpKind:void 0,v=h!==void 0&&!h.alive&&u.alive;if(!h||m!==u.kind||v){h=TA(u),h.mpKind=u.kind,!u.human&&u.kind!=="player"&&t.brains.set(u.id,Fc(u.kind));const S=t.tanks.findIndex(y=>y.id===u.id);S>=0?t.tanks[S]=h:t.tanks.push(h)}const x=o?.get(u.id),p=x&&x.alive&&u.alive&&u.id!==r?s:1;h.x=x?Fn(x.x,u.x,p):u.x,h.z=x?Fn(x.z,u.z,p):u.z,h.heading=x?gp(x.heading,u.heading,p):u.heading,h.speed=u.speed,h.turretYaw=x?gp(x.turretYaw,u.turretYaw,p):u.turretYaw,h.gunPitch=x?Fn(x.gunPitch,u.gunPitch,p):u.gunPitch,h.alive=u.alive}t.tanks=t.tanks.filter(u=>c.has(u.id));const l=i?new Map(i.missiles.map(u=>[u.id,u])):null;t.missiles=e.missiles.map(u=>{const h=l?.get(u.id),m=h?Fn(h.x,u.x,s):u.x,v=h?Fn(h.y,u.y,s):u.y,x=h?Fn(h.z,u.z,s):u.z;return{id:u.id,pos:[m,v,x],dir:[u.dirX,u.dirY,u.dirZ],speed:0,age:0,maxAge:1e9,alive:!0,targetKind:u.targetKind,targetId:u.targetId,owner:u.owner,mode:u.mode,acquireRange:0,scale:u.scale,tracking:!1,turnRate:0,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:0}});const d=i?new Map(i.shells.map(u=>[u.id,u])):null;t.shells=e.shells.map(u=>{const h=d?.get(u.id);return{id:u.id,owner:u.owner,pos:h?[Fn(h.x,u.x,s),Fn(h.y,u.y,s),Fn(h.z,u.z,s)]:[u.x,u.y,u.z],dir:[u.dirX,u.dirY,u.dirZ],budget:1,alive:!0}}),e.mines&&(t.mines=e.mines.map(u=>({id:u.id,owner:u.owner,x:u.x,z:u.z,armedTick:0,untilTick:u.untilTick,armed:u.armed}))),e.caltrops&&(t.caltrops=e.caltrops.map(u=>({id:u.id,owner:u.owner,x:u.x,z:u.z,radius:u.radius,untilTick:u.untilTick}))),t.fences=e.fences.map(u=>({id:u.id,owner:u.owner,ax:u.ax,az:u.az,bx:u.bx,bz:u.bz,pylonA:0,pylonB:0,height:u.height,kind:u.kind,charges:u.charges,untilTick:u.untilTick,passTeam:u.passTeam})),t.drones=e.drones.map(u=>({id:u.id,team:u.team,baseTeam:u.team,stage:0,x:u.x,y:u.y,z:u.z,dirX:u.dirX,dirZ:u.dirZ,hp:1,alive:u.alive,active:u.active,cooldown:0,angle:0,orbitDir:1,targetId:null})),t.telegraphs=e.telegraphs.map(u=>({x:u.x,z:u.z,impactTick:u.impactTick,radius:u.radius,kind:u.kind,ownerId:u.ownerId,sx:u.sx,sy:u.sy,sz:u.sz,startTick:u.startTick})),t.lavaPools=e.lavaPools.map(u=>({x:u.x,z:u.z,radius:u.radius,markerRadius:u.markerRadius,untilTick:u.untilTick}));const f=i?.bomber??null;t.bomber=e.bomber?{id:e.bomber.id,pos:f?.id===e.bomber.id?[Fn(f.x,e.bomber.x,s),Fn(f.y,e.bomber.y,s),Fn(f.z,e.bomber.z,s)]:[e.bomber.x,e.bomber.y,e.bomber.z],dir:[e.bomber.dirX,0,e.bomber.dirZ],speed:0,hp:1,alive:e.bomber.alive,nextBomb:1e9,targetId:0,owner:e.bomber.owner??void 0,playerControlled:e.bomber.playerControlled,runUntilTick:e.bomber.runUntilTick}:null,t.bomberAim=e.bomber&&e.bomber.aimX!==null&&e.bomber.aimZ!==null?{x:e.bomber.aimX,z:e.bomber.aimZ}:null;for(const u of e.players)u.ability?t.abilities.set(u.id,{...u.ability}):t.abilities.delete(u.id);for(const u of e.gridDeltas)bA(t,u);t.events=e.events,h0(t);for(const u of e.players)u.threat?t.threats.set(u.id,{tick:u.threat.tick,from:u.threat.from}):t.threats.delete(u.id),u.lastHitSource?t.lastHitSource.set(u.id,u.lastHitSource):t.lastHitSource.delete(u.id);return new Map(e.tanks.map(u=>[u.id,u.status]))}class W2{connected=!1;playerId=0;started=!1;lobby=null;latest=null;previous=null;latestAt=0;intervalMs=1e3/60;events=[];seq=0;lastSentAt=0;pendingCommand=null;onWelcome=null;onLobby=null;onStarted=null;onRematch=null;onRehost=null;onClose=null;onError=null;connectionInfo(){return Promise.resolve(null)}rematch(){}setReady(e){}rehost(e){}resetSession(){this.connected=!1,this.started=!1,this.lobby=null,this.latest=null,this.previous=null,this.events=[],this.pendingCommand=null,this.lastSentAt=0}receiveSnapshot(e){const n=performance.now();if(this.latest){const i=e.tick-this.latest.tick;i>0&&(this.intervalMs=Math.max(8,Math.min(200,i*1e3/60))),this.previous=this.latest}this.latest=e,this.latestAt=n,this.events.push(...e.events)}handleMessage(e){if(e.type==="welcome"){if(e.protocol!==Pb){this.onError?.("PROTOCOL MISMATCH"),this.closeRaw();return}this.connected=!0,this.playerId=e.playerId,this.onWelcome?.(e.playerId)}else e.type==="lobby"?(this.lobby=e.lobby,this.onLobby?.(e.lobby)):e.type==="started"?(this.started=!0,this.onStarted?.()):e.type==="rematch"?this.onRematch?.():e.type==="rehost"?this.onRehost?.({mode:e.mode,map:e.map,ability:e.ability,players:e.players}):e.type==="snapshot"?this.receiveSnapshot(e.snapshot):e.type==="error"&&this.onError?.(e.message)}consume(){if(!this.latest)return null;const e=this.latest,n=this.events,i=this.previous?Math.max(0,Math.min(1,(performance.now()-this.latestAt)/this.intervalMs)):1;return this.events=[],{snapshot:e,previous:this.previous,alpha:i,events:n}}sendCommand(e){if(!this.connected)return;const n=this.pendingCommand,i={...e,firePressed:e.firePressed||n?.firePressed===!0,deployPressed:e.deployPressed||n?.deployPressed===!0,selfDestruct:e.selfDestruct||n?.selfDestruct===!0,artilleryFire:e.artilleryFire||n?.artilleryFire===!0,artilleryCancel:e.artilleryCancel||n?.artilleryCancel===!0,powerup:e.powerup??n?.powerup,aiOrder:e.aiOrder??n?.aiOrder};this.pendingCommand=i;const s=performance.now();s-this.lastSentAt<1e3/60||(this.lastSentAt=s,this.pendingCommand=null,this.seq++,this.sendRaw(JSON.stringify({type:"input",seq:this.seq,command:i})))}}function xp(t,e){return e<=0?0:Math.max(0,Math.min(1,t/e))}function RA(t){const e=_c(t);return{hull:xp(Gn(t.hull,"hull")+Gn(t.turret,"hull"),t.maxHp.hull),core:xp(Gn(t.hull,"core"),t.maxHp.core),drive:e.drive,weapon:e.weapon}}function eg(t,e=0){return t.filter(n=>n.id!==e&&n.alive).sort((n,i)=>n.id-i.id)}function CA(t,e,n){if(t.length===0)return null;const i=t.findIndex(r=>r.id===e),s=i<0?0:(i+n+t.length)%t.length;return t[s].id}function wA(t,e){return e==="super"?"SUPERTANK":`LIGHT TANK ${t.id}`}function PA(t,e,n){if(n==="airburst")return 0;const i=Math.max(14,e*3.5);if(t>=i)return 0;const s=1-t/i;return Math.min(.85,s*(.25+e*.07))}function DA(t){return t<5?(1-t/5)*.18:0}const LA=900,IA=1400,zA=2200;function kA(t){return t.cause==="selfDestruct"||t.source==="selfDestruct"?t.by!==null?t.killerKind==="super"?`SUPERTANK AI-${t.by}`:`AI-${t.by}`:"SELF-DESTRUCT":t.source==="missile"?"MISSILE":t.source==="bomb"?"BOMBER":t.source==="volcano"?"VOLCANO":t.source==="meteor"?"METEOR":t.source==="artillery"?"ARTILLERY":t.source==="crush"?"CRUSHED":t.source==="ammo"?"AMMO EXPLOSION":t.source==="mine"?"MINE":t.source==="caltrops"?"CALTROPS":t.source==="drone"?"BASE DRONE":t.by!==null?t.killerKind==="super"?`SUPERTANK AI-${t.by}`:`AI-${t.by}`:"THE ZONE"}function UA(t,e,n,i){return{stage:"explosion",startedAt:t,pos:[...e],killerId:n,bomberId:i}}function NA(t,e,n){const i=e-t.startedAt;if(t.stage==="explosion"){const s=t.killerId!==null&&n;if(i>=(s?LA:zA))return{...t,stage:s?"killer":"spectator",startedAt:e}}else if(t.stage==="killer"&&(!n||i>=IA))return{...t,stage:"spectator",startedAt:e};return t}const nf=3800939,st=new mE({antialias:!0});st.setPixelRatio(Math.min(window.devicePixelRatio,2));st.setSize(window.innerWidth,window.innerHeight);st.info.autoReset=!1;document.body.appendChild(st.domElement);const et=new mv;et.background=new je(0);et.fog=new wd(0,60,260);const go=et.fog,He=new Bn(60,window.innerWidth/window.innerHeight,.1,2e3),za=new B,ka=new B,ro=new B,ft={x:.5,y:.5,distance:0,hit:!1,moon:!1,active:!1,missFrames:0,moonFrames:0};function FA(t,e){const n=id-t[0],i=sd-t[1],s=rd-t[2],r=n*e[0]+i*e[1]+s*e[2];if(r<=0)return!1;const o=t[0]+e[0]*r-id,a=t[1]+e[1]*r-sd,c=t[2]+e[2]*r-rd,l=Q0+5;return o*o+a*a+c*c<=l*l}const bo=document.getElementById("stats"),sf=new Wn({color:0,side:un}),Uo=lt(nf,2.7),ac=lt(3800939,2.7),oo=lt(16729139,2.7),OA=lt(1534772,2.4),HA=lt(8002070,2.4),tg=lt(nf,1.6),ng=lt(nf,2),BA=lt(16755251,2.8,{fog:!1}),GA=new Wn({color:16739115,fog:!1,depthWrite:!1}),VA=lt(16729139,2),WA=lt(3531007,2),Ee=Qb(),$t=Nb(Ee.volMaster,Ee.volSfx),St=new URLSearchParams(window.location.search);let Wc=St.get("perf")==="1";const At=St.get("demo")==="1"||St.get("ai")==="1",XA=Math.max(1,Math.min(10,Number(St.get("minutes")??5)||5)),qA=Math.round(XA*60*w0),YA=St.get("seed")?Math.abs(Math.floor(Number(St.get("seed"))||0))>>>0:11827170,ig=t=>t==="maze"?"maze":t==="battleground"?"battleground":"classic",KA=ig(St.get("map")),$A=St.get("mode")==="tdm"?"tdm":St.get("mode")==="coop"?"coop":"ffa";At&&(Ee.map=KA,Ee.mode=$A,Ee.ability="mines",Ee.director=!0,Ee.directorFirstPerson=!1);const vi=St.get("webrtc"),ei=(St.get("code")||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8),sg=!At&&(vi==="host"||vi==="join")&&ei.length>=4,No=ei||"LOBBY",Ts=St.get("mode")==="tdm"?"tdm":St.get("mode")==="coop"?"coop":"ffa",bs=Math.max(2,Math.min(8,Number(St.get("players")??2)||2)),As=ig(St.get("map")),Ua=St.get("ability"),Rs=Ua==="scanner"||Ua==="shield"||Ua==="caltrops"?Ua:"mines",vp=(St.get("turn")??"").split(",").map(t=>t.trim()).filter(Boolean),_p=St.get("turnUser")??"",Mp=St.get("turnPass")??"",ZA=vp.length&&_p&&Mp?{urls:vp,username:_p,credential:Mp}:void 0,rg=St.get("seed")?Math.abs(Math.floor(Number(St.get("seed"))||0))>>>0:Db(ei||No),jA=St.get("seed")?Math.abs(Math.floor(Number(St.get("seed"))||0))>>>0:Math.floor(Math.random()*4294967295)>>>0,JA=(St.get("name")||`PILOT ${Math.floor(Math.random()*900+100)}`).slice(0,24),QA=(()=>{try{const t="vectorzone-peer-token";let e=sessionStorage.getItem(t);return e||(e=crypto.randomUUID?.()??`${Date.now()}-${Math.random().toString(36).slice(2)}`,sessionStorage.setItem(t,e)),e}catch{return`${Date.now()}-${Math.random().toString(36).slice(2)}`}})(),U=sg?Ol(rg,As,Rs,Ts,{humanCount:bs,ffaEdgeSpawns:Ts!=="tdm"}):At?Ol(YA,Ee.map,Ee.ability,Ee.mode,{humanCount:1,ffaEdgeSpawns:!0,matchTicks:qA}):Ol(jA,Ee.map,Ee.ability,Ee.mode,{denseForest:Ee.map==="classic",ffaEdgeSpawns:!0});if(At&&Ee.mode==="ffa"){U.lives=999;const t=U.players.get(0);t&&(t.lives=999)}const yp=At?Fc("slow"):null;let fe=U.tanks[0],Ye=0,Xe=null,On=null,xs=null,ui=null,Na=null,Sp=new Set,ao=-1,cn=null,cc=!1,Hn=new Map,Ht=null,xo=0,Ep=-1,bc=null,od=!1;const ur=new Map;function ad(t){return Wr(t,[0,ue,t.turret.size.z/2*ue+.15])}function e2(){if(!bc)return null;const t=ad(fe),e={...fe,...bc},n=ad(e);return[t[0]-n[0],t[1]-n[1],t[2]-n[2]]}let Tp="",wr=null,Ds="",co="",An=null,Dn=null,cd=null,lo=null,bp=0,Bl=!1;function ld(t){Ht={x:t.x,z:t.z,heading:t.heading,speed:t.speed,turretYaw:t.turretYaw,gunPitch:t.gunPitch},xo=0}function Ac(t,e){return Math.atan2(Math.sin(t-e),Math.cos(t-e))}let ji=1;const wt={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},Bt={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},Ap={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},Ke={x:0,y:0,z:0},Kn=t=>t,vn=(t,e)=>t+(e-t)*ji,Rp=(t,e)=>t+Ac(e,t)*ji;function t2(t){for(const e of t.tanks){if(!e.alive)continue;const n=Kn(e);n._px=e.x,n._pz=e.z,n._ph=e.heading,n._pt=e.turretYaw,n._pg=e.gunPitch}for(const e of t.shells){const n=Kn(e);n._px=e.pos[0],n._py=e.pos[1],n._pz=e.pos[2]}for(const e of t.defenseShots){const n=Kn(e);n._px=e.pos[0],n._py=e.pos[1],n._pz=e.pos[2]}for(const e of t.missiles){const n=Kn(e);n._px=e.pos[0],n._py=e.pos[1],n._pz=e.pos[2]}if(t.bomber){const e=Kn(t.bomber);e._px=t.bomber.pos[0],e._py=t.bomber.pos[1],e._pz=t.bomber.pos[2]}for(const e of t.drones){const n=Kn(e);n._px=e.x,n._py=e.y,n._pz=e.z}for(const e of t.chunks){const n=Kn(e);n._px=e.pos[0],n._py=e.pos[1],n._pz=e.pos[2],n._pa=e.angle}}function ar(t,e){const n=Kn(t);if(Xe||n._px===void 0||ji>=1){e.x=t.x,e.z=t.z,e.heading=t.heading,e.turretYaw=t.turretYaw,e.gunPitch=t.gunPitch;return}e.x=vn(n._px,t.x),e.z=vn(n._pz,t.z),e.heading=Rp(n._ph,t.heading),e.turretYaw=Rp(n._pt,t.turretYaw),e.gunPitch=vn(n._pg,t.gunPitch)}function uo(t,e){const n=Kn(t);if(Xe||n._px===void 0||ji>=1){e.x=t.pos[0],e.y=t.pos[1],e.z=t.pos[2];return}e.x=vn(n._px,t.pos[0]),e.y=vn(n._py,t.pos[1]),e.z=vn(n._pz,t.pos[2])}function n2(t,e){if(!e.alive){ld(e);return}const n=e.x-t.x,i=e.z-t.z,s=Math.hypot(n,i),r=Ac(e.heading,t.heading),o=Ac(e.turretYaw,t.turretYaw),a=e.gunPitch-t.gunPitch;if(s>5||Math.abs(r)>1.2){ld(e);return}(s>.6||Math.abs(r)>.3)&&(t.x+=n*.35,t.z+=i*.35,t.heading+=r*.35,t.speed+=(e.speed-t.speed)*.35),Math.abs(o)>.25&&(t.turretYaw+=o*.35),Math.abs(a)>.15&&(t.gunPitch+=a*.35)}function og(){if(!ui)return;if(od){ui.textContent="RECONNECTING…",ao=-1;return}if(!xs){ui.textContent="CONNECTING…",ao=-1;return}if(xs.countdownEndsAt){const n=Math.max(0,xs.countdownEndsAt-Date.now()),i=Math.ceil(n/1e3);i>0&&i<=3&&i!==ao&&(ao=i,$t.ui("countdown")),ui.textContent=n>0?`STARTING IN ${(n/1e3).toFixed(1)}S`:"STARTING…";return}ao=-1;const t=xs.players.length;if(t<2){ui.textContent="WAITING FOR PLAYERS";return}const e=xs.ready.length;ui.textContent=e<t?`${e} / ${t} READY`:"READY"}async function i2(){const t=`webrtc|${ei}|${bs}|${As}|${Rs}`;if(Tp===t&&wr){An&&(An.src=wr);return}if(co!==t){co=t,An&&(An.classList.add("mp-qr-loading"),An.alt="BUILDING QR…");try{const e=new URL(window.location.href);e.search="",e.searchParams.set("webrtc","join"),e.searchParams.set("code",ei),e.searchParams.set("players",String(bs)),e.searchParams.set("mode",Ts),e.searchParams.set("map",As),e.searchParams.set("ability",Rs);for(const s of["turn","turnUser","turnPass","relay"]){const r=St.get(s);r&&e.searchParams.set(s,r)}Ds=e.toString(),cd&&(cd.value=Ds);const{renderJoinQr:n}=await sm(async()=>{const{renderJoinQr:s}=await import("./qr-BPPBriOl.js");return{renderJoinQr:s}},[],import.meta.url),i=n(Ds);if(co!==t)return;Tp=t,wr=i,An&&(An.src=i,An.alt=`JOIN ${ei}`,An.classList.remove("mp-qr-loading")),Dn&&(Dn.textContent=`SCAN TO JOIN · ${ei}`)}catch{Dn&&(Dn.textContent="QR UNAVAILABLE"),An&&(An.classList.remove("mp-qr-loading"),An.alt="QR UNAVAILABLE")}finally{co===t&&(co="")}}}async function s2(){if(!wr)return;try{if(navigator.clipboard?.write&&typeof ClipboardItem<"u"){const e=await(await fetch(wr)).blob();await navigator.clipboard.write([new ClipboardItem({"image/png":e})]),Dn&&(Dn.textContent="QR IMAGE COPIED");return}}catch{}const t=document.createElement("a");t.href=wr,t.download=`vectorzone-${No}.png`,t.click(),Dn&&(Dn.textContent="QR IMAGE DOWNLOADED")}async function r2(){if(Ds)try{await navigator.clipboard.writeText(Ds),Dn&&(Dn.textContent="JOIN LINK COPIED")}catch{Dn&&(Dn.textContent=Ds)}}function o2(){if(!cn)return;const t=[...Hn.values()].sort((s,r)=>r.score-s.score||r.kills-s.kills||s.id-r.id);cn.replaceChildren();const e=document.createElement("h2");e.textContent=`FFA ROOM ${No}`;const n=document.createElement("div");n.className="mp-score-head",n.textContent="PLAYER · SCORE · K / D · STREAK · PWR";const i=document.createElement("ol");i.className="mp-score-list";for(const s of t){const r=document.createElement("li"),o=document.createElement("i");o.style.background=`#${s.color.toString(16).padStart(6,"0")}`;const a=document.createElement("span");a.className="mp-score-name",a.textContent=s.id===Ye?`${s.name} (YOU)`:s.name;const c=document.createElement("span");c.textContent=String(s.score).padStart(6,"0");const l=document.createElement("span");l.textContent=`${s.kills} / ${s.deaths}`;const d=document.createElement("span");d.textContent=s.streak>0?`x${s.streak}`:"—";const f=document.createElement("span");f.className="mp-score-tokens";const u=[s.powerups.missile&&"M",s.powerups.supertank&&"S",s.powerups.bomber&&"B",s.powerups.artillery&&"A"].filter(Boolean).join("");f.textContent=u||"—",r.append(o,a,c,l,d,f),i.append(r)}cn.append(e,n,i)}let Cp=new Map,li=null,wp=null,dt=null,lc=null;function mr(t,e=Uo,n="silhouette"){const i=ef(t,n),s=new Nt(i.faces,sf),r=yo(i.edges,e),o=new Ms;return o.add(s,r),{group:o,mesh:s,lines:r,rev:t.rev,grid:t,edgeStyle:n}}const Ls=[];let Or=1/0;function Fa(t,e,n=""){if(t.rev===e.rev&&t.grid===e||Or<=0)return;const i=performance.now(),s=ef(e,t.edgeStyle);t.mesh.geometry.dispose(),t.lines.geometry.dispose(),t.mesh.geometry=s.faces,Ud(t.lines,s.edges),t.rev=e.rev,t.grid=e,Xc++,Or-=performance.now()-i,Wc&&(Ls.push({label:n,size:[e.size.x,e.size.y,e.size.z],ms:performance.now()-i,t:i}),Ls.length>300&&Ls.shift())}function a2(t){const e={x0:0,y0:0,z0:0,x1:t.x-1,y1:t.y-1,z1:t.z-1},n=Math.max(t.x,t.y,t.z);if(n<24)return[e];const i=Math.floor(n/2),s={...e},r={...e};return t.x===n?(s.x1=i-1,r.x0=i):t.y===n?(s.y1=i-1,r.y0=i):(s.z1=i-1,r.z0=i),[s,r]}function ag(t,e){let n=2166136261,i=!1;const s=t.size.x,r=t.size.y;for(let o=e.z0;o<=e.z1;o++)for(let a=e.y0;a<=e.y1;a++){const c=a*s+o*s*r;for(let l=e.x0;l<=e.x1;l++){const d=c+l;t.cells[d]&&(i=!0,n=Math.imul(n^d+1,16777619))}}return{sig:n|0,hasCells:i}}function c2(t,e,n,i){const s=Qd(t,e,i),r=new Nt(s.faces,sf),o=yo(s.edges,n),a=new Ms;a.add(r,o);const c=ag(t,e);return a.visible=c.hasCells,{group:a,mesh:r,lines:o,bounds:e,sig:c.sig,edgeStyle:i}}function cg(t,e,n=!1,i="cells"){const s=new Ms,r={x0:0,y0:0,z0:0,x1:t.size.x-1,y1:t.size.y-1,z1:t.size.z-1},o=(n?[r]:a2(t.size)).map(a=>{const c=c2(t,a,e,i);return s.add(c.group),c});return{group:s,chunks:o,rev:t.rev,grid:t}}function l2(t,e,n){Xc++,Wc&&(Ls.push({label:t,size:[e.x1-e.x0+1,e.y1-e.y0+1,e.z1-e.z0+1],ms:performance.now()-n,t:n}),Ls.length>300&&Ls.shift())}function u2(t,e,n){if(Or<=0)return;const i=performance.now(),s=Qd(e,t.bounds,t.edgeStyle);t.mesh.geometry.dispose(),t.lines.geometry.dispose(),t.mesh.geometry=s.faces,Ud(t.lines,s.edges),Or-=performance.now()-i,l2(n,t.bounds,i)}function d2(t,e,n){if(!(t.rev===e.rev&&t.grid===e)){for(const i of t.chunks){if(Or<=0)return;const s=ag(e,i.bounds);i.group.visible=s.hasCells,s.sig!==i.sig&&(u2(i,e,n),i.sig=s.sig)}t.rev=e.rev,t.grid=e}}const Rc=U.mode!=="ffa"?ac:Uo,gr=mr(fe.hull,Rc),gn=mr(fe.turret,Rc),Pp=new Map;function Dp(t){let e=Pp.get(t);return e||(e=lt(t,2.4),Pp.set(t,e)),e}gn.group.position.set(fe.turretPivot.x,fe.turretPivot.y,fe.turretPivot.z);gn.group.rotation.order="YXZ";gr.group.add(gn.group);et.add(gr.group);let Xc=0;const ud=new Map,lg=t=>t==="depot"?VA:t==="scan"||t==="beacon"?WA:tg,ug=t=>t==="rocks"?"cells":"silhouette";for(const t of U.structures){const e=cg(t.grid,lg(t.kind),t.indestructible===!0,ug(t.kind));e.group.position.set(t.x,0,t.z),et.add(e.group),ud.set(t.id,e)}const dg=new Wn({color:0,side:un}),rf=lt(1931834,1.2);let Cc=new Nt(new pt,dg),wc=Zt(new Float32Array(6),rf);Cc.frustumCulled=!1;wc.frustumCulled=!1;et.add(Cc,wc);let Lp=-1,Ip=0;const Oa=new Map,zp=lt(3800939,1.4,{transparent:!0,opacity:.4}),kp=lt(16755251,2),f2=(()=>{const t=[],e=[0,.8,0],n=[[.62,.1,0],[0,.1,.62],[-.62,.1,0],[0,.1,-.62]];for(const i of n)t.push(e[0],e[1],e[2],i[0],i[1],i[2]);for(let i=0;i<n.length;i++){const s=n[i],r=n[(i+1)%n.length];t.push(s[0],s[1],s[2],r[0],r[1],r[2])}return new Float32Array(t)})(),Ha=new Map,Gl=new Map,Up=lt(3800939,1.2,{transparent:!0,opacity:.6}),Np=lt(3531007,1.5,{transparent:!0,opacity:.55}),fg=lt(16726831,3.6,{transparent:!0,opacity:.8}),hg=new Wn({color:16726831,transparent:!0,opacity:.12,side:un,depthWrite:!1,fog:!1}),dd=Zt(new Float32Array(6),fg),xr=new Nt(new pt,hg);xr.frustumCulled=!1;et.add(dd,xr);let Fp="",Vl=0;const pg=lt(16758861,2,{transparent:!0,opacity:.85,fog:!1}),mg=new Wn({color:16758861,transparent:!0,opacity:.02,side:un,depthWrite:!1,fog:!1}),fd=Zt(new Float32Array(6),pg),vr=new Nt(new pt,mg);vr.frustumCulled=!1;et.add(fd,vr);let Op="";const Hp=t=>{const e=Math.sin(t*12.9898)*43758.5453;return e-Math.floor(e)},h2=lt(3800939,2.2,{transparent:!0,opacity:.5,fog:!1}),p2=lt(16729139,2.2,{transparent:!0,opacity:.5,fog:!1}),m2=lt(3800939,1.6,{transparent:!0,opacity:.3,fog:!1}),g2=lt(16729139,1.6,{transparent:!0,opacity:.3,fog:!1});for(const t of U.bases){const e=[];for(const r of t.stages){const o=r.radius;for(let a=0;a<48;a++){const c=a/48*Math.PI*2,l=(a+1)/48*Math.PI*2;e.push(r.x+Math.sin(c)*o,.08,r.z+Math.cos(c)*o,r.x+Math.sin(l)*o,.08,r.z+Math.cos(l)*o)}}const n=t.stages[t.stages.length-1];e.push(n.x,.08,n.z,n.x,12,n.z),e.push(n.x-1,12,n.z,n.x+1,12,n.z),e.push(n.x,12,n.z-1,n.x,12,n.z+1),et.add(Zt(new Float32Array(e),t.team===0?h2:p2));const i=[],s=t.repairRadius;for(let r=0;r<32;r++){const o=r/32*Math.PI*2,a=(r+1)/32*Math.PI*2;i.push(t.repairX+Math.sin(o)*s,.07,t.repairZ+Math.cos(o)*s,t.repairX+Math.sin(a)*s,.07,t.repairZ+Math.cos(a)*s)}i.push(t.repairX-1.4,.09,t.repairZ,t.repairX+1.4,.09,t.repairZ,t.repairX,.09,t.repairZ-1.4,t.repairX,.09,t.repairZ+1.4),et.add(Zt(new Float32Array(i),t.team===0?m2:g2))}let Tn=0;const Xi=new Float32Array(432),gg=lt(3531007,1.1,{transparent:!0,opacity:.5,fog:!1}),Pc=Zt(Xi,gg);Pc.visible=!1;et.add(Pc);let Wl=0;const vo=new Map,Ba=new Map,Ga=new Map,x2=new Float32Array([-1.4,0,0,1.4,0,0,0,0,-1.4,0,0,1.4,-1.4,0,.8,0,.5,1.4,1.4,0,.8,0,.5,1.4,0,0,0,0,1,0]);let bi=null;const v2=(()=>{const t=[];for(let n=0;n<24;n++){const i=n/24*Math.PI*2,s=(n+1)/24*Math.PI*2;t.push(Math.sin(i)*2,0,Math.cos(i)*2,Math.sin(s)*2,0,Math.cos(s)*2)}return t.push(-2.8,0,0,2.8,0,0,0,0,-2.8,0,0,2.8),new Float32Array(t)})(),_2=lt(16729139,2.4,{transparent:!0,opacity:.9,fog:!1}),_r=Zt(v2,_2);_r.visible=!1;et.add(_r);const M2=new Float32Array([-.35,.15,0,.35,.15,0,0,.15,-.35,0,.15,.35,0,.55,0,0,-.85,0]),y2=lt(16755251,2.2,{fog:!1}),Va=new Map,S2=Ps+ko,E2=340,T2=(()=>{const t=[],e=(n,i,s,r)=>{for(let o=0;o<r;o++){const a=o/r*Math.PI*2,c=(o+1)/r*Math.PI*2;t.push(n+Math.sin(a)*s,0,i+Math.cos(a)*s,n+Math.sin(c)*s,0,i+Math.cos(c)*s)}};e(0,0,S2,48);for(let n=0;n<4;n++){const i=n/4*Math.PI*2;e(Math.sin(i)*Ps,Math.cos(i)*Ps,ko,20)}return t.push(-3,0,0,3,0,0,0,0,-3,0,0,3),new Float32Array(t)})(),xg=lt(16755251,2.2,{transparent:!0,opacity:.9,fog:!1}),Mr=Zt(T2,xg);Mr.visible=!1;et.add(Mr);const wn={x:0,y:0,has:!1,click:!1,cancel:!1};st.domElement.addEventListener("pointermove",t=>{wn.x=t.clientX/window.innerWidth*2-1,wn.y=-(t.clientY/window.innerHeight)*2+1,wn.has=!0});st.domElement.addEventListener("pointerdown",t=>{t.button===0&&(wn.click=!0)});window.addEventListener("keydown",t=>{t.code==="Escape"&&(wn.cancel=!0)});let Xl=!1;const Bp=new Cv,Gp=new ke,b2=new Yi(new B(0,1,0),0),ql=new B;let Fo=!1;window.addEventListener("keydown",t=>{t.code==="KeyX"&&(Fo=!Fo)});const Vp=new Float32Array(4096),Dc=Zt(new Float32Array(6),lt(16729139,1,{transparent:!0,opacity:.7}));Dc.visible=!1;et.add(Dc);const vg=lt(1931834,.9,{transparent:!0,opacity:.5}),Ot=new Float32Array(18),uc=Zt(Ot,vg);et.add(uc);const vt=Zb();vt.selfDestructButton.addEventListener("click",cA);let Wp=-1e9;const cr=[];let Xp=!1;const qi=[],qp=Math.ceil(Hb/1e3*60);function _g(){if(!fe.alive)return null;const t=U.threats.get(Ye);if(!t||t.from===Ye)return null;const e=U.tick-t.tick;if(e<0||e>qp)return null;const n=U.lastHitSource.get(Ye);if(n!=="shell"&&n!=="missile"&&n!=="bomb")return null;const i=U.tanks.find(a=>a.id===t.from),s=U.awareness.get(Ye)?.get(t.from),r=i?.x??s?.x,o=i?.z??s?.z;return r===void 0||o===void 0?null:{angle:Wb(r-fe.x,o-fe.z,tf(fe.heading,fe.turretYaw)),progress:e/qp}}const Mg="vectorzone-scores";function A2(){try{return JSON.parse(localStorage.getItem(Mg)??"[]")}catch{return[]}}function R2(){const t=Qn[Ee.palette%Qn.length],e=document.createElement("div");if(e.id="gameover",Xe&&U.mode==="tdm"){const r=U.teamScores[0],o=U.teamScores[1],a=U.matchWinner!==null,c=a?U.matchWinner:r>o?0:o>r?1:-1;e.style.color=c===1?"#ff4433":"#39ff6b";const l=document.createElement("h1");l.textContent=a?`${c===0?"GREEN":"RED"} CAPTURED ${c===0?"RED":"GREEN"} BASE`:c===0?"GREEN TEAM WINS":c===1?"RED TEAM WINS":"DRAW";const d=document.createElement("p");if(d.className="final",d.textContent=`GREEN ${r} · RED ${o}`,e.append(l,d),vi==="host"){const f=document.createElement("button");f.type="button",f.textContent="REMATCH",f.onclick=()=>Xe?.rematch(),e.append(f)}else{const f=document.createElement("p");f.className="hint",f.textContent="WAITING FOR HOST TO REMATCH",e.append(f)}document.body.append(e);return}if(Xe){const r=[...Hn.values()].sort((l,d)=>d.score-l.score||d.kills-l.kills||l.id-d.id),o=document.createElement("h1");o.textContent="MATCH COMPLETE",e.append(o);const a=document.createElement("table"),c=document.createElement("tr");for(const l of["PLAYER","SCORE","K / D","STREAK"]){const d=document.createElement("th");d.textContent=l,c.append(d)}a.append(c);for(const l of r){const d=document.createElement("tr");l.id===Ye&&(d.className="me");const f=document.createElement("td");f.textContent=l.id===Ye?`${l.name} (YOU)`:l.name;const u=document.createElement("td");u.textContent=String(l.score).padStart(6,"0");const h=document.createElement("td");h.textContent=`${l.kills} / ${l.deaths}`;const m=document.createElement("td");m.textContent=l.streak>0?`x${l.streak}`:"—",d.append(f,u,h,m),a.append(d)}if(e.append(a),vi==="host"){const l=document.createElement("button");l.type="button",l.textContent="REMATCH",l.onclick=()=>Xe?.rematch(),e.append(l)}else{const l=document.createElement("p");l.className="hint",l.textContent="WAITING FOR HOST TO REMATCH",e.append(l)}document.body.append(e);return}if(U.mode==="tdm"){const r=U.teamScores[0],o=U.teamScores[1],a=U.matchWinner!==null,c=a?U.matchWinner:r>o?0:o>r?1:-1;e.style.color=c===1?"#ff4433":"#39ff6b";const l=a?`${c===0?"GREEN":"RED"} CAPTURED ${c===0?"RED":"GREEN"} BASE`:c===0?"GREEN TEAM WINS":c===1?"RED TEAM WINS":"DRAW";e.innerHTML=`<h1>${l}</h1><p class="final"><span style="color:#39ff6b">GREEN ${r}</span> · <span style="color:#ff4433">RED ${o}</span></p><p class="hint">PRESS R TO RESTART</p>`,document.body.append(e);return}const n=A2();n.push({score:U.score,date:new Date().toISOString().slice(0,10)}),n.sort((r,o)=>o.score-r.score);const i=n.slice(0,5);try{localStorage.setItem(Mg,JSON.stringify(i))}catch{}e.style.color=t.hud;const s=U.mode==="coop"?U.lives<=0?`OVERRUN AT WAVE ${U.wave}`:`SURVIVED TO WAVE ${U.wave}`:U.lives<=0?"GAME OVER":"MATCH COMPLETE";e.innerHTML=`<h1>${s}</h1><p class="final">SCORE ${String(U.score).padStart(6,"0")}</p><table><tr><th>#</th><th>SCORE</th><th>DATE</th></tr>`+i.map((r,o)=>`<tr${r.score===U.score&&r.date===new Date().toISOString().slice(0,10)?' class="me"':""}><td>${o+1}</td><td>${String(r.score).padStart(6,"0")}</td><td>${r.date}</td></tr>`).join("")+'</table><p class="hint">PRESS R TO RESTART</p>',document.body.append(e)}window.addEventListener("keydown",t=>{t.code!=="KeyR"||U.phase!=="over"||(Xe?vi==="host"&&Xe.rematch():location.reload())});function C2(){const t=[0,0,2.2,0,0,-1.6,0,0,2.2,-.45,0,1.2,0,0,2.2,.45,0,1.2,0,0,2.2,0,.45,1.2,0,0,2.2,0,-.45,1.2,-.45,0,1.2,-.9,0,.2,.45,0,1.2,.9,0,.2,0,.45,1.2,0,.9,.2,0,-.45,1.2,0,-.9,.2,-.9,0,.2,-.9,0,-.7,.9,0,.2,.9,0,-.7,0,.9,.2,0,.9,-.7,0,-.9,.2,0,-.9,-.7,0,0,-1.6,0,0,-2.6],e=new pt;return e.setAttribute("position",new at(t,3)),e}const yg=new Ld(.28,1.4,4);yg.rotateX(Math.PI/2);function w2(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d");e.clearRect(0,0,64,64),e.strokeStyle="#ffaa33",e.lineWidth=5,e.beginPath(),e.moveTo(32,5),e.lineTo(59,32),e.lineTo(32,59),e.lineTo(5,32),e.closePath(),e.stroke(),e.fillStyle="#fff3c4",e.fillRect(27,27,10,10);const n=new yv(t);return n.colorSpace=Cn,n}const P2=new Am({map:w2(),transparent:!0,fog:!1,depthWrite:!1,blending:Ro});function D2(){const t=[0,0,-2.4,0,0,2.4,0,.25,1.5,0,.25,2.1,-3.2,0,.2,3.2,0,.2,-3.2,0,.2,-3.2,.3,0,3.2,0,.2,3.2,.3,0,-1.2,0,-2.1,1.2,0,-2.1,0,0,-2.2,0,.9,-2.3,0,.9,-2.3,0,.5,-1.7],e=new pt;return e.setAttribute("position",new at(t,3)),e}const Wa=new B(0,fe.turret.size.y*ue+.25,-.9),Yp=new Fs().setFromAxisAngle(new B(0,1,0),Math.PI);aA();window.addEventListener("pointerdown",()=>$t.unlock(),{passive:!0});window.addEventListener("keydown",()=>$t.unlock());document.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("button")&&$t.ui("click")});document.addEventListener("pointerover",t=>{const e=t.target instanceof Element?t.target.closest("button"):null;e&&!e.disabled&&$t.ui("hover")},{passive:!0});document.addEventListener("change",t=>{t.target instanceof HTMLSelectElement&&$t.ui("select")});document.addEventListener("visibilitychange",()=>$t.setHidden(document.hidden));const ns=document.createElement("div");ns.id="touch-controls";ns.hidden=!0;const hd=St.get("touch")==="1"||window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0,Sg=[];let dr=null;const Kp=t=>{const e=document.createElement("div");e.className=`touch-stick touch-${t}`;const n=document.createElement("div");n.className="touch-knob",e.append(n);let i=!1,s=-1;const r=c=>{const l=e.getBoundingClientRect(),d=Math.max(1,l.width/2);let f=(c.clientX-(l.left+d))/d,u=(c.clientY-(l.top+d))/d;const h=Math.hypot(f,u);h>1&&(f/=h,u/=h);const m=.12;f=Math.abs(f)<m?0:f,u=Math.abs(u)<m?0:u,n.style.transform=`translate(${f*d*.55}px, ${u*d*.55}px)`,La(t==="drive"?{throttle:-u,turn:-f}:{turretYaw:-f,gunPitch:-u})},o=()=>{i=!1,s=-1,n.style.transform="translate(0, 0)",La(t==="drive"?{throttle:0,turn:0}:{turretYaw:0,gunPitch:0})};e.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),i=!0,s=c.pointerId;try{e.setPointerCapture(c.pointerId)}catch{}r(c)}),e.addEventListener("pointermove",c=>{!i||c.pointerId!==s||(c.preventDefault(),r(c))});const a=c=>{c.pointerId===s&&(c.preventDefault(),o())};return e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("lostpointercapture",a),e},pd=(t,e,n,i)=>{const s=document.createElement("button");s.type="button",s.textContent=t,s.className=e,s.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation();try{s.setPointerCapture(o.pointerId)}catch{}n()});const r=o=>{o.preventDefault(),o.stopPropagation(),i()};return s.addEventListener("pointerup",r),s.addEventListener("pointercancel",r),s.addEventListener("lostpointercapture",r),s},fo=(t,e,n="")=>pd(t,n,()=>window.dispatchEvent(new KeyboardEvent("keydown",{code:e,bubbles:!0})),()=>window.dispatchEvent(new KeyboardEvent("keyup",{code:e,bubbles:!0})));if(hd){document.body.classList.add("touch");const t=Kp("drive"),e=Kp("aim"),n=document.createElement("div");n.className="touch-powerups";const i=["MISSILE","SUPER","BOMBER","ARTY"];for(let v=1;v<=4;v++){const x=fo(i[v-1],`Digit${v}`,"touch-power");x.title=`${v}: ${i[v-1]}`,Sg.push(x),n.append(x)}const s=document.createElement("div");s.className="touch-cluster",s.append(n,t);const r=pd("FIRE","touch-fire",()=>Ia("fire",!0),()=>Ia("fire",!1)),o=pd("DEPLOY","touch-deploy",()=>Ia("deploy",!0),()=>Ia("deploy",!1));dr=o;const a=fo("VIEW","KeyC","touch-view"),c=document.createElement("div");c.className="touch-action-row",c.append(o,a);const l=document.createElement("button");l.type="button",l.className="touch-menu",l.textContent="MENU",l.title="Pause / options",l.onclick=()=>qc("pause");const d=document.createElement("button");d.type="button",d.className="touch-fullscreen",d.textContent="⛶",d.title="Fullscreen",typeof document.documentElement.requestFullscreen!="function"?(d.textContent="HOME",d.title="Add to Home Screen for fullscreen",d.onclick=()=>vt.alert("ADD TO HOME SCREEN FOR FULLSCREEN")):d.onclick=()=>{if(document.fullscreenElement){document.exitFullscreen?.();return}document.documentElement.requestFullscreen?.({navigationUI:"hide"}).then(()=>{screen.orientation?.lock?.("landscape").catch(()=>{})}).catch(()=>{})};const f=document.createElement("div");f.className="touch-top-row",f.append(l,d);const u=document.createElement("div");u.className="touch-orders",u.hidden=U.mode!=="tdm",u.append(fo("FOLLOW","KeyF","touch-order"),fo("CAPTURE","KeyG","touch-order"),fo("DEFEND","KeyH","touch-order"));const h=document.createElement("div");h.className="touch-cluster",h.append(f,c,r,e),ns.append(s,u,h),document.body.append(ns);const m=document.createElement("div");m.id="rotate-hint",m.textContent="ROTATE TO LANDSCAPE",document.body.append(m)}const xn=MA(et);let fr=xn.makeGrid(Qn[0].gridCenter,Qn[0].grid);et.add(fr);const Ut=new lA(1024,!1);et.add(Ut.object);let Yl=0;const hi=_A(st,et,He),Ce={tracer:[.6,1,.7],spark:[.2,.9,.4],hazard:[1,.35,.1],scorch:[.45,.22,.08],smoke:[.1,.35,.16]},dc=new zb;let $p=Ee.map,Zp=Ee.mode,jp=Ee.ability,wi=Ee.startChase,Jp=Ee.startChase,Tt=!1,Qp=null;function of(t){if(iA(t.bindings),t.map!==$p){$p=t.map,br(t),location.reload();return}if(t.mode!==Zp){Zp=t.mode,br(t),location.reload();return}if(t.ability!==jp){jp=t.ability,!Tt&&kc.includes(t.ability)&&U.abilities.set(0,Ur(t.ability)),br(t);return}const e=Qn[t.palette%Qn.length];t.startChase!==Jp&&(Jp=t.startChase,wi=t.startChase),U.hardMode=t.hardMode||At&&t.director,$t.setVolumes(t.volMaster,t.volSfx),He.fov=t.fov,He.updateProjectionMatrix(),st.setPixelRatio(Math.min(window.devicePixelRatio,2)*t.res),st.setSize(window.innerWidth,window.innerHeight),hi.resize(window.innerWidth,window.innerHeight);const n=st.getDrawingBufferSize(new ke);Gm(n.x,n.y,st.getPixelRatio()),Uo.color.setHex(e.world),tg.color.setHex(e.world),ng.color.setHex(e.world),rf.color.setHex(e.rubble),vg.color.setHex(e.dim),xn.mountainMat.color.setHex(e.dim),xn.volcanoMat.color.setHex(e.dim),xn.moonMat.color.setHex(e.moon),xn.starMat.color.setHex(e.moon),xn.setSky(e.skyTop,e.skyHorizon),xn.groundMat.color.setHex(e.ground),xn.mountainFaceMat.color.setHex(e.mountain),xn.volcanoFaceMat.color.setHex(e.volcano),go.color.setHex(e.skyHorizon),et.background.setHex(e.skyTop),et.remove(fr),fr.geometry.dispose(),fr.material.dispose(),fr=xn.makeGrid(e.gridCenter,e.grid),et.add(fr);const i=new je(e.world);Ce.tracer=[i.r*.7+.2,i.g*.7+.2,i.b*.7+.2],Ce.spark=[i.r*.4,i.g*.9,i.b*.5],Ce.hazard=e.hazard,Ce.scorch=[e.hazard[0]*.45,e.hazard[1]*.45,e.hazard[2]*.45];const s=new je(e.dim);Ce.smoke=[s.r*.6,s.g*.6,s.b*.6],bo.style.color=e.hud,bo.style.textShadow=`0 0 6px ${e.hud}99`,document.getElementById("alerts").style.color=e.hud,hi.bloom.strength=t.bloom;const r=hi.crt.uniforms;r.uScan.value=.22*t.crt,r.uVignette.value=.6*t.crt,r.uBarrel.value=.06*t.crt,r.uPersist.value=t.safe?0:.3*t.crt,r.uRoll.value=t.safe?0:.08*t.crt,r.uSafe.value=t.safe?1:0,sf.visible=!t.wireframe,dg.visible=!t.wireframe,!t.mouseAim&&!(At&&t.director&&!t.directorFirstPerson)&&document.pointerLockElement&&document.exitPointerLock(),bo.style.display=t.showUi&&t.devMode?"":"none",Fo=t.devMode,Wc=t.devMode||St.get("perf")==="1",Ag()}const Xr=document.createElement("div");Xr.id="pause-menu";Xr.hidden=!0;const af=document.createElement("div");af.className="pause-panel";const Eg=document.createElement("h2"),cf=document.createElement("p");cf.className="pause-sub";const L2=eA(Ee,Qn.map(t=>t.label),of,At),lf=document.createElement("div");lf.className="pause-actions";const Yo=document.createElement("button");Yo.type="button";Yo.textContent="RESUME";const Ko=document.createElement("button");Ko.type="button";Ko.textContent="MAIN MENU";const $o=document.createElement("button");$o.type="button";$o.textContent="BACK";lf.append(Yo,Ko,$o);af.append(Eg,cf,L2,lf);Xr.append(af);document.body.append(Xr);let ti=!1,Tg="pause",bg=0;function I2(){const t=Tt&&U.phase==="play",e=Tg==="options";Eg.textContent=e?"OPTIONS":Xe?"MENU":"PAUSED",cf.textContent=e?"SETTINGS":Xe?"MULTIPLAYER · GAME CONTINUES":"SIMULATION PAUSED",Yo.hidden=e||!t,Ko.hidden=e||!t,$o.hidden=!e}function qc(t="pause"){t==="pause"&&(!Tt||U.phase!=="play")||(Tg=t,ti=!0,bg=performance.now(),Xr.hidden=!1,I2(),window.dispatchEvent(new Event("blur")),Us(),wn.cancel=!0,document.pointerLockElement&&document.exitPointerLock(),Xe||(Zn=0,Ns=performance.now()))}function Qi(){ti&&(ti=!1,Xr.hidden=!0,Us(),window.dispatchEvent(new Event("blur")),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),Zn=0,Ns=performance.now())}Yo.onclick=Qi;$o.onclick=Qi;Ko.onclick=()=>{const t=new URL(window.location.href);t.search="",window.location.assign(t.toString())};let Kl=!1;document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===st.domElement){Kl=!0;return}Kl&&(Kl=!1,Tt&&U.phase==="play"&&!ti&&qc("pause"))});window.addEventListener("keydown",t=>{if(t.code==="Escape"){if(document.pointerLockElement===st.domElement){document.exitPointerLock();return}if(U.artilleryAim!==null){wn.cancel=!0;return}if(!Tt){ti&&Qi();return}if(U.phase==="play"){if(ti){performance.now()-bg>250&&Qi();return}t.preventDefault(),qc("pause")}}});of(Ee);let md=!1;const rt={active:!1,pos:new B,yaw:0,pitch:0,keys:new Set,dragging:!1},z2=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight"]);let Lc=0,Oo=0,fc=!1;const em=.0022,Xa=.6;function k2(){rt.active=!0,rt.pos.copy(He.position);const t=new ii().setFromQuaternion(He.quaternion,"YXZ");rt.yaw=t.y,rt.pitch=t.x}function U2(t){if(ti)return;rt.active||k2();const e=(rt.keys.has("ShiftLeft")||rt.keys.has("ShiftRight")?70:22)*t,n=new Fs().setFromEuler(new ii(rt.pitch,rt.yaw,0,"YXZ")),i=new B(0,0,-1).applyQuaternion(n).normalize(),s=new B(1,0,0).applyAxisAngle(new B(0,1,0),rt.yaw);rt.keys.has("KeyW")&&rt.pos.addScaledVector(i,e),rt.keys.has("KeyS")&&rt.pos.addScaledVector(i,-e),rt.keys.has("KeyD")&&rt.pos.addScaledVector(s,e),rt.keys.has("KeyA")&&rt.pos.addScaledVector(s,-e),rt.keys.has("KeyE")&&(rt.pos.y+=e),rt.keys.has("KeyQ")&&(rt.pos.y-=e),He.position.copy(rt.pos),He.quaternion.copy(n)}function tm(t){const e=t.heading+t.turretYaw,n=Math.cos(t.gunPitch);He.position.set(t.x-Math.sin(e)*12.5,3.8,t.z-Math.cos(e)*12.5),He.lookAt(He.position.x+Math.sin(e)*n,He.position.y+Math.sin(t.gunPitch),He.position.z+Math.cos(e)*n)}function Ag(){const t=At&&Ee.director&&(!Ee.directorFirstPerson||!fe.alive),e=Ee.showUi;vt.canvas&&(vt.canvas.style.display=e?"":"none");const n=document.getElementById("alerts");n&&(n.style.display=e?"":"none"),vt.selfDestructButton&&(vt.selfDestructButton.style.display=e?"":"none"),typeof ns<"u"&&(ns.hidden=!e||!Tt||U.phase==="over"||t||ti),bo.style.display=e&&Ee.devMode?"":"none"}function Rg(){const t=document.getElementById("setting-director"),e=document.getElementById("setting-director-first"),n=document.getElementById("setting-ui");t&&(t.checked=Ee.director),e&&(e.checked=Ee.directorFirstPerson),n&&(n.checked=Ee.showUi)}function N2(){Ee.showUi=!Ee.showUi,br(Ee),Rg(),Ag()}function F2(){!At||!Ee.director||(Ee.directorFirstPerson=!Ee.directorFirstPerson,br(Ee),Rg(),Ee.directorFirstPerson&&document.pointerLockElement&&document.exitPointerLock())}function O2(t){const n=t.target?.tagName;return n==="INPUT"||n==="SELECT"||n==="TEXTAREA"}window.addEventListener("keydown",t=>{if(!O2(t)){if(t.code==="KeyU"){N2();return}if(t.code==="KeyV"){F2();return}At&&Ee.director&&!Ee.directorFirstPerson&&z2.has(t.code)&&(rt.keys.add(t.code),t.preventDefault())}});window.addEventListener("keyup",t=>{rt.keys.delete(t.code)});window.addEventListener("blur",()=>rt.keys.clear());st.domElement.addEventListener("click",()=>{if(At){if(!Ee.director||Ee.directorFirstPerson)return;st.domElement.requestPointerLock?.();return}!Ee.mouseAim||!Tt||U.artilleryAim!==null||U.bomber?.playerControlled||st.domElement.requestPointerLock?.()});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===st.domElement&&(Lc=fe.heading+fe.turretYaw,Oo=fe.gunPitch,fc=!0)});document.addEventListener("mousemove",t=>{!Ee.mouseAim||At||document.pointerLockElement===st.domElement&&(Lc-=t.movementX*em*Ee.mouseSens,Oo=Math.max(Zm,Math.min(jm,Oo-t.movementY*em*Ee.mouseSens)))});st.domElement.addEventListener("pointerdown",t=>{if(!(!At||!Ee.director||Ee.directorFirstPerson)){rt.dragging=!0;try{st.domElement.setPointerCapture(t.pointerId)}catch{}}});window.addEventListener("pointerup",()=>{rt.dragging=!1});st.domElement.addEventListener("pointermove",t=>{if(!At||!Ee.director||Ee.directorFirstPerson||!rt.dragging||document.pointerLockElement===st.domElement)return;const e=.0025;rt.yaw-=t.movementX*e,rt.pitch=Math.max(-1.5,Math.min(1.5,rt.pitch-t.movementY*e))});document.addEventListener("mousemove",t=>{if(!At||!Ee.director||Ee.directorFirstPerson||document.pointerLockElement!==st.domElement)return;const e=.0022;rt.yaw-=t.movementX*e,rt.pitch=Math.max(-1.5,Math.min(1.5,rt.pitch-t.movementY*e))});const Cg="vectorzone-radar-range";let Cs=Ob;try{const t=Number(localStorage.getItem(Cg));To.some(e=>e===t)&&(Cs=t)}catch{}function gd(t){const e=Bb(Cs,t);if(e!==Cs){Cs=e;try{localStorage.setItem(Cg,String(Cs))}catch{}}}window.addEventListener("wheel",t=>{!Tt||t.ctrlKey||t.metaKey||t.deltaY===0||(t.preventDefault(),gd(t.deltaY<0))},{passive:!1});window.addEventListener("keydown",t=>{Tt&&(t.code==="BracketLeft"?gd(!1):t.code==="BracketRight"&&gd(!0))});window.addEventListener("keydown",t=>{t.code==="KeyC"&&(U.bomber?.playerControlled?md=!md:wi=!wi),!fe.alive&&(t.code==="ArrowLeft"||t.code==="ArrowRight")&&(li=CA(eg(U.tanks,Ye),li,t.code==="ArrowRight"?1:-1))});function $l(t,e,n){for(let i=0;i<16;i++){const s=i/16*Math.PI*2;Ut.spawn(t+Math.sin(s)*n,.02,e+Math.cos(s)*n,0,0,0,20,Ce.scorch[0],Ce.scorch[1],Ce.scorch[2],.5,Math.cos(s),0,-Math.sin(s))}}const hc={cam:null},wg=4e3,Ao=[];function H2(t){Ao.push(t),Ao.length>wg&&Ao.shift()}const B2={samples:Ao,limit:wg,reset:()=>{Ao.length=0}};window.__vz={world:U,renderer:st,debug:hc,perf:B2,hud:vt,audio:$t,get radarRange(){return Cs},get threatBearing(){return _g()},get killfeed(){return qi},get mpShellOffsets(){return ur},get mpPrediction(){return Ht},get mpAuthTank(){return bc},get chase(){return wi},get aimReticle(){return ft.active?{...ft}:null},get mpSession(){return Xe},get mpPlayers(){return Hn},get enemyBodies(){return vo},get rebuildLog(){return Ls},aa:dc,camera:He,turretObj:gn.group,step:(t,e)=>{for(let n=0;n<e;n++)K0(U,t)},get rebuilds(){return Xc},get spectatorId(){return li},get deathStage(){return dt?.stage??null},get deathLabel(){return lc},post:hi,scene:et,command:j0,sample:t=>{const n=st.getDrawingBufferSize(new ke),i=Math.floor(n.x/2-96/2),s=Math.floor(n.y/2-96/2);if(t){hi.composer.renderToScreen=!1,hi.composer.render();const a=new Uint8Array(9216*4);return st.readRenderTargetPixels(hi.composer.readBuffer,i,s,96,96,a),hi.composer.renderToScreen=!0,nm(a,96)}const r=new In(n.x,n.y,{type:ni});st.setRenderTarget(r),st.render(et,He);const o=new Uint8Array(9216*4);return st.readRenderTargetPixels(r,i,s,96,96,o),st.setRenderTarget(null),r.dispose(),nm(o,96)}};function nm(t,e){let n=0;const i=[0,0,0],s=new Array(e).fill(0);for(let a=0;a<e;a++)for(let c=0;c<e;c++){const l=(a*e+c)*4,d=t[l]+t[l+1]+t[l+2];s[a]+=d,d>60&&(n++,i[0]+=t[l],i[1]+=t[l+1],i[2]+=t[l+2])}n&&(i[0]/=n,i[1]/=n,i[2]/=n);const r=s.reduce((a,c)=>a+c,0)/e,o=s.reduce((a,c)=>a+(c-r)*(c-r),0)/e;return{lit:n,mean:i.map(a=>Math.round(a)),rowVar:Math.round(o)}}let Zn=0,Ns=performance.now(),Zl=0,qa=0,im=0;const xd=EA(Ee,of,()=>{$t.unlock(),$t.ui("start"),Qi(),Tt=!0,Us(),Zn=0,Ns=performance.now(),xd.remove()},()=>qc("options"));if(At)Tt=!0,Us(),Zn=0,Ns=performance.now(),xd.remove();else if(!sg)document.body.append(xd);else{const t=document.createElement("div");t.id="mp-connect",t.style.cssText=["position:fixed","inset:0","z-index:20","display:flex","align-items:center","justify-content:center","background:rgba(0,0,0,0.82)","color:#39ff6b","font:bold 15px monospace","letter-spacing:2px","text-align:center","padding:24px","text-shadow:0 0 10px rgba(57,255,107,0.55)"].join(";"),document.body.append(t),cn=document.createElement("div"),cn.id="mp-scoreboard",cn.hidden=!0,document.body.append(cn),window.addEventListener("keydown",i=>{i.code==="Tab"&&(i.preventDefault(),cc=!0,cn&&(cn.hidden=!Tt))}),window.addEventListener("keyup",i=>{i.code==="Tab"&&(i.preventDefault(),cc=!1,cn&&(cn.hidden=!0))}),window.addEventListener("blur",()=>{cc=!1,cn&&(cn.hidden=!0)});const e=(i,s="")=>{xs=i,t.replaceChildren();const r=document.createElement("div");r.className="mp-lobby";const o=document.createElement("h2");o.textContent=`ROOM ${No}`;const a=document.createElement("p");a.className="mp-lobby-sub";const c=i?.mode??Ts,l=i?.map??As,d=i?.ability??Rs,f=i?.capacity??bs;a.textContent=`${f} PLAYER ${c.toUpperCase()} · ${l.toUpperCase()} · ${d.toUpperCase()}`;const u=document.createElement("ul");if(u.className="mp-lobby-list",i?.players.length)for(const x of i.players){const p=document.createElement("li"),S=document.createElement("i");S.style.background=`#${x.color.toString(16).padStart(6,"0")}`;const y=document.createElement("span");y.textContent=x.id===Ye?`${x.name} (YOU)`:x.name;const M=document.createElement("span");M.className="mp-ready-mark",M.textContent=i.ready.includes(x.id)?"READY":"—",p.append(S,y,M),u.append(p)}else{const x=document.createElement("li");x.textContent=s||"WAITING FOR PLAYERS",u.append(x)}const h=document.createElement("p");h.className="mp-lobby-status",h.textContent="CONNECTING…",ui=h;const m=document.createElement("div");if(m.className="mp-lobby-ready",i&&i.players.some(x=>x.id===Ye)){const x=i.ready.includes(Ye),p=document.createElement("button");p.type="button",p.textContent=x?"CANCEL READY":"READY",p.onclick=()=>Xe?.setReady(!x),m.append(p)}const v=()=>{const x=document.createElement("div");x.className="mp-lobby-qr";const p=document.createElement("img");p.width=190,p.height=190,p.alt="BUILDING QR…",p.className="mp-qr-loading",An=p;const S=document.createElement("p");S.className="mp-qr-note",S.textContent="SCAN TO JOIN",Dn=S;const y=document.createElement("input");y.type="text",y.readOnly=!0,y.className="mp-qr-link",y.placeholder="BUILDING JOIN LINK…",y.value=Ds,cd=y;const M=document.createElement("div");M.className="mp-qr-actions";const R=document.createElement("button");R.type="button",R.textContent="COPY QR",R.onclick=()=>{s2()};const C=document.createElement("button");return C.type="button",C.textContent="COPY LINK",C.onclick=()=>{r2()},M.append(R,C),x.append(p,S,y,M),x};if(vi==="host"){const x=document.createElement("div");x.className="mp-host-settings";const p=document.createElement("p");p.className="mp-qr-note",p.textContent="HOST SETTINGS",x.append(p);const S=document.createElement("div");S.className="mp-host-setting-row";const y=(O,G,Z)=>{const W=document.createElement("label"),ie=document.createElement("span");ie.textContent=O;const te=document.createElement("select");for(const[se,ye]of G){const qe=document.createElement("option");qe.value=se,qe.textContent=ye,te.append(qe)}return te.value=Z,W.append(ie,te),S.append(W),te},M=y("MODE",[["ffa","FFA"],["tdm","TDM"],["coop","CO-OP"]],i?.mode??Ts),R=y("MAP",[["battleground","BATTLEGROUND"],["classic","FOREST"],["maze","MAZE"]],i?.map??As),C=y("ABILITY",[["mines","MINES"],["caltrops","CALTROPS"],["scanner","SCANNER"],["shield","SHIELD"]],i?.ability??Rs),P=Math.max(2,i?.players.length??2),I=y("PLAYERS",Array.from({length:9-P},(O,G)=>{const Z=G+P;return[String(Z),String(Z)]}),String(Math.max(P,i?.capacity??bs))),T=document.createElement("button");T.type="button",T.textContent="APPLY & RESTART LOBBY",T.onclick=()=>{Xe?.rehost({mode:M.value==="tdm"?"tdm":M.value==="coop"?"coop":"ffa",map:R.value==="maze"?"maze":R.value==="classic"?"classic":"battleground",ability:C.value,players:Number(I.value)})};const b=document.createElement("p");b.className="mp-qr-note",b.textContent="Changing settings restarts the lobby and clears ready state.",x.append(S,T,b);const N=document.createElement("div");N.className="mp-lobby-code";const H=document.createElement("p");H.className="mp-qr-note",H.textContent="SHARE THIS CODE · KEEP THIS TAB ACTIVE";const w=document.createElement("input");w.type="text",w.readOnly=!0,w.className="mp-online-code",w.value=ei;const D=document.createElement("button");D.type="button",D.textContent="COPY CODE",D.onclick=()=>{navigator.clipboard.writeText(ei).then(()=>{H.textContent="JOIN CODE COPIED"}).catch(()=>{w.select()})},N.append(H,w,D),r.append(o,a,u,x,m,N,v(),h),i2()}else r.append(o,a,u,m,h);t.append(r),og()};e(null,`CONNECTING TO ${No}…`);const n=i=>{Xe=i,i.onWelcome=s=>{od=!1,Ye=s,fe=U.tanks.find(r=>r.id===s)??U.tanks[0],e(Xe?.lobby??null,"CONNECTED")},i.onLobby=s=>{if(vi==="join"&&(s.mode!==Ts||s.map!==As||s.ability!==Rs||s.capacity!==bs)){const a=new URL(window.location.href);a.searchParams.set("players",String(s.capacity)),a.searchParams.set("mode",s.mode),a.searchParams.set("map",s.map),a.searchParams.set("ability",s.ability),setTimeout(()=>window.location.assign(a.toString()),120);return}const r=new Set(s.players.map(a=>a.id));if(Na){for(const a of r)Na.has(a)||$t.ui("join");for(const a of Na)r.has(a)||$t.ui("leave")}Na=r;const o=new Set(s.ready);for(const a of o)Sp.has(a)||$t.ui("ready");Sp=o,e(s)},i.onStarted=()=>{xs=null,ui=null,Qi(),$t.unlock(),$t.ui("start"),Tt=!0,Us(),Zn=0,Ns=performance.now(),t.remove()},i.onRematch=()=>{setTimeout(()=>window.location.reload(),300)},i.onRehost=s=>{const r=new URL(window.location.href);r.searchParams.set("players",String(s.players)),r.searchParams.set("mode",s.mode),r.searchParams.set("map",s.map),r.searchParams.set("ability",s.ability),window.location.assign(r.toString())},i.onError=s=>{Qi(),t.isConnected||document.body.append(t),t.replaceChildren();const r=document.createElement("div");r.className="mp-lobby",r.textContent=`MULTIPLAYER ERROR: ${s}`,t.append(r)},i.onClose=s=>{Qi(),s&&(od=!0,Ht=null,Tt=!1,t.isConnected||document.body.append(t),e(null,"CONNECTION LOST"),ui&&(ui.textContent="RECONNECTING…"))}};{t.replaceChildren();const i=document.createElement("div");i.className="mp-lobby",i.textContent=vi==="host"?"STARTING ONLINE ROOM…":`CONNECTING TO ${ei}…`,t.append(i),sm(async()=>{const{HostSession:s,PeerClient:r}=await import("./webrtc-DV20U_8g.js");return{HostSession:s,PeerClient:r}},[],import.meta.url).then(({HostSession:s,PeerClient:r})=>{const o={code:ei,name:JA,players:bs,map:As,ability:Rs,mode:Ts,seed:rg,relayOnly:St.get("relay")==="1",turn:ZA,token:QA};n(vi==="host"?new s(o):new r(o))}).catch(()=>{t.replaceChildren();const s=document.createElement("div");s.className="mp-lobby",s.textContent="ONLINE MULTIPLAYER UNAVAILABLE",t.append(s)})}}function Pg(t){requestAnimationFrame(Pg);const e=performance.now(),n=Math.min((t-Ns)/1e3,.25);Ns=t,Zn+=n;const i=At&&Ee.director&&(!Ee.directorFirstPerson||!fe.alive),s=!i,r=ti&&!Xe&&Tt&&U.phase==="play";(!At||!Ee.director)&&rt.active&&(rt.active=!1,rt.keys.clear());let o=j0(n);if(At){const g=o.aiOrder,L=U.tanks.find(F=>F.id===Ye);L?.alive&&yp?o=y0(U,yp,L):o={...Ci(),firePressed:!0},g&&(o.aiOrder=g)}if(ti&&(o=Ci()),fe.alive||(fc=!1),Ee.mouseAim&&!At&&Tt&&fe.alive&&!U.artilleryAim&&!U.bomber?.playerControlled&&document.pointerLockElement===st.domElement){fc||(Lc=fe.heading+fe.turretYaw,Oo=fe.gunPitch,fc=!0);const g=Ac(Lc,fe.heading+fe.turretYaw),L=Oo-fe.gunPitch;o.turretYaw=Math.max(-Xa,Math.min(Xa,g*2.6)),o.gunPitch=Math.max(-Xa,Math.min(Xa,L*2.6))}if(document.pointerLockElement===st.domElement&&(U.artilleryAim!==null||U.bomber?.playerControlled||U.phase==="over")&&document.exitPointerLock(),vi==="host"&&Tt&&(document.hidden?Bl=!0:Bl&&(Bl=!1,vt.alert("HOST TAB WAS BACKGROUNDED — GUESTS MAY HAVE LAGGED"))),ns&&(ns.hidden=!Ee.showUi||!Tt||U.phase==="over"||i||ti),hd){const g=Xe?On?.powerups:U.powerups;if(g){const F=[g.missile,g.supertank,g.bomber,g.artillery];Sg.forEach((E,_)=>{E.disabled=!F[_],E.classList.toggle("ready",F[_])})}const L=U.abilities.get(Ye);dr&&(L?L.cooldownUntil>U.tick?dr.textContent=`DEPLOY ${Math.ceil((L.cooldownUntil-U.tick)/60)}s`:Gu(L.id)?dr.textContent=`DEPLOY ${L.charges}`:dr.textContent="DEPLOY":dr.textContent="DEPLOY")}Xe&&!Tt&&og(),Xe&&cn&&cc&&Tt&&(cn.hidden=!1,o2()),Tt&&U.artilleryAim&&Xl&&(Gp.set(wn.x,wn.y),Bp.setFromCamera(Gp,He),Bp.ray.intersectPlane(b2,ql)&&(o.artilleryAim={x:ql.x,z:ql.z}),wn.click&&(o.artilleryFire=!0),wn.cancel&&(o.artilleryCancel=!0));const a=[];let c=0,l=0;if(Xe){if(Tt){const g=Xe.consume();if(g){Cp=AA(U,g.snapshot,{previous:g.previous,alpha:g.alpha,localTankId:Ye}),Hn=new Map(g.snapshot.players.map(z=>[z.id,z])),On=Hn.get(Ye)??null;const L=On?.color;U.mode!=="ffa"?Rc.color.setHex(fe.team===0?3800939:16729139):L!==void 0&&Rc.color.setHex(L),U.artilleryAim=On?.artilleryAim??null,U.artilleryWatchUntil=On?.artilleryWatchUntil??0;const F=g.snapshot.tanks.find(z=>z.id===Ye);bc=F??null;const E=U.artilleryAim!==null||U.tick<U.artilleryWatchUntil;if(!F||!F.alive||E||U.bomber?.playerControlled===!0)Ht=null;else if(Ht?g.snapshot.tick!==Ep&&n2(Ht,F):ld(F),Ep=g.snapshot.tick,Ht){for(xo=Math.min(xo+n,ln*4);xo>=ln;){const z={...fe,...Ht};t0(z,o,ln,U.arenaHalf),Ht.x=z.x,Ht.z=z.z,Ht.heading=z.heading,Ht.speed=z.speed,Ht.turretYaw=z.turretYaw,Ht.gunPitch=z.gunPitch,xo-=ln}fe.x=Ht.x,fe.z=Ht.z,fe.heading=Ht.heading,fe.speed=Ht.speed,fe.turretYaw=Ht.turretYaw,fe.gunPitch=Ht.gunPitch}const _=new Set(U.shells.map(z=>z.id));for(const z of ur.keys())_.has(z)||ur.delete(z);for(const z of U.shells)if(z.owner===Ye&&!ur.has(z.id)){const Y=e2();Y&&ur.set(z.id,Y)}a.push(...g.events),l=1}}Tt&&Xe.connected&&(o.aimDir=Xu(fe),Xe.sendCommand(o),Us(o)),Tt&&performance.now()-bp>2e3&&(bp=performance.now(),Xe.connectionInfo().then(g=>{lo=g})),Zn=0}else if(Tt&&U.phase!=="over"&&!r){if(!At&&U.tick>0){const g=wt.heading+wt.turretYaw,L=Math.cos(wt.gunPitch);o.aimDir=[L*Math.sin(g),Math.sin(wt.gunPitch),L*Math.cos(g)]}for(;Zn>=ln;){const g=performance.now();Xe||t2(U),K0(U,[o]),Us(o),c+=performance.now()-g,a.push(...U.events),Zn-=ln,l++}Xe||(ji=Math.max(0,Math.min(1,Zn/ln)))}else Zn=0,ji=1;(l>0||U.artilleryAim===null)&&(wn.click=!1,wn.cancel=!1);const d=performance.now();Or=4,fe=U.tanks.find(g=>g.id===Ye)??U.tanks[0],ar(fe,wt),fe.alive&&(dt=null,lc=null),Fa(gr,fe.hull,"player-hull"),Fa(gn,fe.turret,"player-turret");const f=U.volcano.state,u=f==="erupt"?50:f==="rumble"?18:f==="cooldown"?10:3;for(Yl+=n;Yl>=1/u;){Yl-=1/u;const g=f==="erupt",L=g?45:f==="rumble"?28:12,F=g&&Math.random()<.4;Ut.spawn(xn.crater.x+(Math.random()-.5)*L,xn.crater.y+(Math.random()-.5)*8,xn.crater.z+(Math.random()-.5)*L,(Math.random()-.5)*(g?12:4)+(g?6:0),(g?16:6)+Math.random()*(g?14:5),(Math.random()-.5)*(g?12:4),(g?10:5)+Math.random()*(g?8:4),F?Ce.hazard[0]:Ce.smoke[0]*1.4,F?Ce.hazard[1]:Ce.smoke[1]*1.4,F?Ce.hazard[2]:Ce.smoke[2]*1.4,(g?12:f==="rumble"?6:2.5)+Math.random()*(g?18:5))}if(xn.volcanoMat.color.setHex(f==="erupt"?16739115:f==="rumble"?9062944:Qn[Ee.palette%Qn.length].dim),Tt&&U.phase==="play")for(const g of dc.update(n,Math.random,tf(fe.heading,fe.turretYaw)))if(g.kind==="tracer")Ut.spawn(g.pos[0],g.pos[1],g.pos[2],g.dir[0]*80,g.dir[1]*80,g.dir[2]*80,.18,Ce.tracer[0],Ce.tracer[1],Ce.tracer[2],7);else{for(let L=0;L<10;L++){const F=Math.random()*Math.PI*2,E=(Math.random()-.5)*2,_=Math.hypot(Math.sin(F),E,Math.cos(F))||1;Ut.spawn(g.pos[0],g.pos[1],g.pos[2],0,0,0,.28,1,.9,.55,3+Math.random()*2,Math.sin(F)/_,E/_,Math.cos(F)/_)}for(let L=0;L<24;L++){const F=Math.random()*Math.PI*2,E=(Math.random()-.5)*2,_=12+Math.random()*10;Ut.spawn(g.pos[0],g.pos[1],g.pos[2],Math.sin(F)*_,E*_,Math.cos(F)*_,1+Math.random()*.6,Ce.hazard[0],Ce.hazard[1],Ce.hazard[2],1.5+Math.random()*1.5)}}else dc.clear();Ut.update(n);const h=U.bomber?.playerControlled?U.bomber:null,m=h?h.pos[0]:wt.x,v=h?h.pos[2]:wt.z,x=At&&Ee.director||U.artilleryAim!==null||U.tick<U.artilleryWatchUntil,p=x?1/0:260,S=h?300:p,y=h?320:p,M=S+(x?0:28),R=y+(x?0:32);gr.group.visible=fe.alive&&!U.bomber?.playerControlled;let C=0;for(const g of U.structures){let L=ud.get(g.id);L||(L=cg(g.grid,lg(g.kind),g.indestructible===!0,ug(g.kind)),L.group.position.set(g.x,0,g.z),et.add(L.group),ud.set(g.id,L)),d2(L,g.grid,`${g.kind}#${g.id}`);const F=Math.hypot(g.x-m,g.z-v),E=L.shown??!1;L.shown=E?F<M:F<S,L.group.visible=L.shown,L.group.visible&&C++}if(U.rubbleRev!==Lp&&t>=Ip){Lp=U.rubbleRev,Ip=t+120;const g=yA(U.rubble);Cc.geometry.dispose(),wc.geometry.dispose(),Cc.geometry=g.faces,Ud(wc,g.edges),Xc++}for(const g of U.chunks){let L=Oa.get(g.id);L||(L=yo(SA(g.cells),rf),Oa.set(g.id,L),et.add(L));const F=Kn(g);!Xe&&F._px!==void 0&&ji<1?(Ke.x=vn(F._px,g.pos[0]),Ke.y=vn(F._py,g.pos[1]),Ke.z=vn(F._pz,g.pos[2]),L.position.set(Ke.x,Ke.y,Ke.z),L.rotation.set(vn(F._pa,g.angle)*.7,vn(F._pa,g.angle),0)):(L.position.set(g.pos[0],g.pos[1],g.pos[2]),L.rotation.set(g.angle*.7,g.angle,0))}for(const[g,L]of Oa)U.chunks.some(F=>F.id===g)||(et.remove(L),L.geometry.dispose(),Oa.delete(g));for(const g of U.mines){let L=Ha.get(g.id);if(!L){const F=Zt(f2,g.armed?kp:zp);et.add(F),L={lines:F,armed:g.armed},Ha.set(g.id,L)}L.armed!==g.armed&&(L.armed=g.armed,L.lines.material=g.armed?kp:zp),L.lines.position.set(g.x,0,g.z),L.lines.visible=g.armed||Math.floor(U.tick/8)%2===0}for(const[g,L]of Ha)U.mines.some(F=>F.id===g)||(et.remove(L.lines),L.lines.geometry.dispose(),Ha.delete(g));for(const g of U.shells){const L=ur.get(g.id),F=L?.[0]??0,E=L?.[1]??0,_=L?.[2]??0;uo(g,Ke),Ut.spawn(Ke.x+F,Ke.y+E,Ke.z+_,g.dir[0]*60,g.dir[1]*60,g.dir[2]*60,.06,Ce.tracer[0],Ce.tracer[1],Ce.tracer[2],2.5)}for(const g of U.droneShots)Ut.spawn(g.pos[0],g.pos[1],g.pos[2],g.dir[0]*45,g.dir[1]*45,g.dir[2]*45,.06,Ce.hazard[0],Ce.hazard[1],Ce.hazard[2],2);for(const g of U.tanks){if(g.id===Ye)continue;let L=vo.get(g.id);if(!L){if(g.stationary){const _=lt(g.team===0?3800939:16729139,2.4),z=g.team===0?OA:HA,Y=g.dormant?z:_;L={hull:mr(g.hull,Y),turret:mr(g.turret,Y),turretMats:{active:_,dim:z}}}else{const _=Xe&&g.human?Hn.get(g.id)?.color:void 0,z=Xe?_!==void 0?Dp(_):oo:U.mode!=="ffa"?g.team===0?ac:oo:Uo;L={hull:mr(g.hull,z),turret:mr(g.turret,z)}}L.turret.group.position.set(g.turretPivot.x,g.turretPivot.y,g.turretPivot.z),L.turret.group.rotation.order="YXZ",L.hull.group.add(L.turret.group),et.add(L.hull.group),vo.set(g.id,L)}if(Fa(L.hull,g.hull,`tank${g.id}-hull`),Fa(L.turret,g.turret,`tank${g.id}-turret`),!L.turretMats){const _=Xe&&g.human?Hn.get(g.id)?.color:void 0,z=U.mode!=="ffa"&&!Xe?g.team===fe.team?ac:oo:Xe?_!==void 0?Dp(_):oo:Uo;L.hull.lines.material!==z&&(L.hull.lines.material=z,L.turret.lines.material=z)}if(L.turretMats){const _=!g.dormant&&g.warmupUntil!==void 0&&U.tick<g.warmupUntil,z=Math.floor(U.tick/5)%2===0,Y=g.dormant||_&&!z?L.turretMats.dim:L.turretMats.active;L.hull.lines.material!==Y&&(L.hull.lines.material=Y,L.turret.lines.material=Y)}ar(g,Bt);const F=Math.hypot(Bt.x-m,Bt.z-v),E=L.shown??!1;L.shown=g.alive&&(E?F<R:F<y),L.hull.group.visible=L.shown,L.hull.group.position.set(Bt.x,0,Bt.z),L.hull.group.rotation.y=Bt.heading,L.turret.group.rotation.y=Bt.turretYaw,L.turret.group.rotation.x=-Bt.gunPitch}for(const[g,L]of vo)U.tanks.some(F=>F.id===g)||(et.remove(L.hull.group),vo.delete(g));for(const g of U.missiles){let L=Ba.get(g.id);if(!L){L=yo(C2(),BA);const E=new Nt(yg,GA);E.position.z=.25,L.add(E);const _=new gv(P2);_.scale.set(1.6,1.6,1.6),L.add(_),Ba.set(g.id,L),et.add(L)}uo(g,Ke),L.position.set(Ke.x,Ke.y,Ke.z),L.scale.setScalar(g.scale);const F=new B(g.dir[0],g.dir[1],g.dir[2]).normalize();L.quaternion.setFromUnitVectors(new B(0,0,1),F);for(let E=0;E<2;E++){const _=(2.2+E*.8)*g.scale;Ut.spawn(Ke.x-F.x*_,Ke.y-F.y*_,Ke.z-F.z*_,-F.x*2+(Math.random()-.5),Math.random()-.5,-F.z*2+(Math.random()-.5),.45+E*.15,Ce.hazard[0],Ce.hazard[1],Ce.hazard[2],1.3*g.scale,F.x,F.y,F.z)}}for(const[g,L]of Ba)U.missiles.some(F=>F.id===g)||(et.remove(L),L.geometry.dispose(),Ba.delete(g));for(const g of U.defenseShots)uo(g,Ke),Ut.spawn(Ke.x,Ke.y,Ke.z,g.dir[0]*60,g.dir[1]*60,g.dir[2]*60,.06,Ce.tracer[0],Ce.tracer[1],Ce.tracer[2],1.3);U.bomber?(bi||(bi=yo(D2(),ng),et.add(bi)),uo(U.bomber,Ke),bi.position.set(Ke.x,Ke.y,Ke.z),bi.rotation.y=Math.atan2(U.bomber.dir[0],U.bomber.dir[2])):bi&&(et.remove(bi),bi.geometry.dispose(),bi=null),U.bomber?.playerControlled&&U.bomberAim?(_r.visible=!0,_r.position.set(U.bomberAim.x,.1,U.bomberAim.z),_r.rotation.y=Math.atan2(U.bomber.dir[0],U.bomber.dir[2])):_r.visible=!1,U.artilleryAim?(Mr.visible=!0,Mr.position.set(U.artilleryAim.x,.15,U.artilleryAim.z),Mr.rotation.y=t/4e3,xg.opacity=.55+.45*(.5+.5*Math.sin(t/160))):Mr.visible=!1;for(const g of U.drones){if(!g.active||!g.alive)continue;let L=Ga.get(g.id);L||(L=Zt(x2,g.team===0?ac:oo),et.add(L),Ga.set(g.id,L));const F=Kn(g);!Xe&&F._px!==void 0&&ji<1?(Ke.x=vn(F._px,g.x),Ke.y=vn(F._py,g.y),Ke.z=vn(F._pz,g.z)):(Ke.x=g.x,Ke.y=g.y,Ke.z=g.z),L.position.set(Ke.x,Ke.y+Math.sin(t/180+g.id)*.25,Ke.z),L.rotation.y=Math.atan2(g.dirX,g.dirZ)}for(const[g,L]of Ga){const F=U.drones.find(E=>E.id===g);F&&F.active&&F.alive||(et.remove(L),L.geometry.dispose(),Ga.delete(g))}const P=new Set;for(const g of U.telegraphs){const L=.5+.5*Math.sin(t/90),F=g.kind==="volcano"?32:g.kind==="artillery"?24:16;for(let E=0;E<F;E++){const _=E/F*Math.PI*2;Ut.spawn(g.x+Math.sin(_)*g.radius,.05,g.z+Math.cos(_)*g.radius,0,0,0,.12,Ce.hazard[0]*L,Ce.hazard[1]*L,Ce.hazard[2]*L,g.kind==="volcano"?1.2:g.kind==="artillery"?.9:.5,Math.cos(_),0,-Math.sin(_))}if(g.kind==="volcano"||g.kind==="meteor"||g.kind==="artillery"){const _=1-Math.max(0,g.impactTick-U.tick)/90,z=85*(1-_)*(1-_)+1;for(let Y=0;Y<7;Y++)Ut.spawn(g.x+Math.sin(Y*.7+t/200)*.5,z+Y*1.4,g.z+Math.cos(Y*.7+t/200)*.5,-1.5,-22,-1.5,.25,Ce.hazard[0],Ce.hazard[1],Ce.hazard[2],2.2)}if(g.kind==="bomb"){const E=`${g.impactTick}:${g.x.toFixed(2)}:${g.z.toFixed(2)}`;P.add(E);let _=Va.get(E);_||(_=Zt(M2,y2),et.add(_),Va.set(E,_));const z=g.startTick??g.impactTick-90,Y=Math.max(1,g.impactTick-z),Q=Math.max(0,Math.min(1,(U.tick-z)/Y)),$=g.sx??g.x,we=g.sy??22,me=g.sz??g.z,Pe=$+(g.x-$)*Q,Le=me+(g.z-me)*Q,ae=we*(1-Q*Q)+.25;_.position.set(Pe,ae,Le),_.rotation.set(t/90+g.x,t/140+g.z,t/110),Ut.spawn(Pe,ae+.15,Le,0,-3,0,.12,Ce.hazard[0],Ce.hazard[1],Ce.hazard[2],.7)}}for(const[g,L]of Va)P.has(g)||(et.remove(L),L.geometry.dispose(),Va.delete(g));for(const g of U.fences){const L=ki(U,g);let F=Gl.get(g.id);if(L&&!F){const E=[],_=Math.hypot(g.bx-g.ax,g.bz-g.az),z=Math.max(2,Math.floor(_/.6));for(let Y=0;Y<=z;Y++){const Q=Y/z,$=g.ax+(g.bx-g.ax)*Q,we=g.az+(g.bz-g.az)*Q;E.push($,0,we,$,g.height,we)}E.push(g.ax,g.height,g.az,g.bx,g.height,g.bz),E.push(g.ax,.05,g.az,g.bx,.05,g.bz),F=Zt(E,g.kind==="gate"?Np:Up),Gl.set(g.id,F),et.add(F)}else!L&&F&&(et.remove(F),F.geometry.dispose(),Gl.delete(g.id))}const I=.45+.25*Math.sin(t/180);Up.opacity=I,Np.opacity=I;const T=U.stormUntil>U.tick;if(Pc.visible=T,T){let g=0;for(let L=0;L<3;L++)for(let F=0;F<24;F++){const E=F/24*Math.PI*2,_=(F+1)/24*Math.PI*2,z=130+L*18+Math.sin(E*3+t/400+L)*10,Y=130+L*18+Math.sin(_*3+t/400+L)*10;Xi[g++]=Math.sin(E)*520,Xi[g++]=z,Xi[g++]=Math.cos(E)*520,Xi[g++]=Math.sin(_)*520,Xi[g++]=Y,Xi[g++]=Math.cos(_)*520}to(Pc,Xi),gg.opacity=.3+.25*Math.sin(t/300)}if(U.sky.meteors)for(Wl+=n;Wl>.35;){Wl-=.35;const g=Math.random()*Math.PI*2;Ut.spawn(Math.sin(g)*400,150+Math.random()*60,Math.cos(g)*400,-Math.sin(g)*60-20,-35,-Math.cos(g)*60,1.2,Ce.tracer[0],Ce.tracer[1],Ce.tracer[2],6)}Tn*=Math.exp(-n*6);const b=U.lavaPools.map(g=>`${g.x.toFixed(1)},${g.z.toFixed(1)},${g.markerRadius.toFixed(1)},${g.untilTick}`).join("|");if(b!==Fp){Fp=b;const g=[],L=[];for(const F of U.lavaPools){const E=F.markerRadius;for(let _=0;_<32;_++){const z=_/32*Math.PI*2,Y=(_+1)/32*Math.PI*2;g.push(F.x+Math.sin(z)*E,.07,F.z+Math.cos(z)*E,F.x+Math.sin(Y)*E,.07,F.z+Math.cos(Y)*E),L.push(F.x,.03,F.z,F.x+Math.sin(z)*E,.03,F.z+Math.cos(z)*E,F.x+Math.sin(Y)*E,.03,F.z+Math.cos(Y)*E)}}to(dd,g.length?g:new Float32Array(6)),dd.visible=U.lavaPools.length>0,xr.geometry.dispose(),xr.geometry=new pt,xr.geometry.setAttribute("position",new at(L,3)),xr.visible=L.length>0}for(fg.opacity=.65+.35*(.5+.5*Math.sin(t/180)),hg.opacity=.1+.06*(.5+.5*Math.sin(t/180)),Vl+=n;Vl>.12&&U.lavaPools.length;){Vl-=.12;const g=U.lavaPools[Math.floor(Math.random()*U.lavaPools.length)];Ut.spawn(g.x+(Math.random()-.5)*g.radius,.1,g.z+(Math.random()-.5)*g.radius,(Math.random()-.5)*1.5,3+Math.random()*4,(Math.random()-.5)*1.5,.8,Ce.hazard[0],Ce.hazard[1],Ce.hazard[2],.7)}const N=U.caltrops.map(g=>`${g.id}:${g.x.toFixed(1)}:${g.z.toFixed(1)}`).join("|");if(N!==Op){Op=N;const g=[],L=[];for(const F of U.caltrops){const E=F.radius;for(let _=0;_<16;_+=2){const z=_/16*Math.PI*2,Y=(_+1)/16*Math.PI*2;g.push(F.x+Math.sin(z)*E,.09,F.z+Math.cos(z)*E,F.x+Math.sin(Y)*E,.09,F.z+Math.cos(Y)*E)}for(let _=0;_<16;_++){const z=_/16*Math.PI*2,Y=(_+1)/16*Math.PI*2;L.push(F.x,.03,F.z,F.x+Math.sin(z)*E,.03,F.z+Math.cos(z)*E,F.x+Math.sin(Y)*E,.03,F.z+Math.cos(Y)*E)}for(let _=0;_<24;_++){const z=Hp(F.id*31+_)*Math.PI*2,Y=Math.sqrt(Hp(F.id*57+_+7))*E*.82,Q=F.x+Math.sin(z)*Y,$=F.z+Math.cos(z)*Y;g.push(Q-.26,.16,$,Q+.26,.16,$,Q,.16,$-.26,Q,.16,$+.26,Q,.02,$,Q,.46,$,Q-.2,.04,$,Q+.2,.34,$,Q+.2,.04,$,Q-.2,.34,$,Q,.04,$-.2,Q,.34,$+.2,Q,.04,$+.2,Q,.34,$-.2)}}to(fd,g.length?g:new Float32Array(6)),fd.visible=U.caltrops.length>0,vr.geometry.dispose(),vr.geometry=new pt,vr.geometry.setAttribute("position",new at(L,3)),vr.visible=L.length>0}if(pg.opacity=.8+.2*(.5+.5*Math.sin(t/220)),mg.opacity=.04+.03*(.5+.5*Math.sin(t/220)),Dc.visible=Fo,Fo){let g=0;const L=(...F)=>{for(const E of F)Vp[g++]=E};for(const F of U.tanks){const E=U.brains.get(F.id);if(!(!E||!F.alive)&&(E.debug.intent&&L(F.x,1.4,F.z,E.debug.intent[0],1.4,E.debug.intent[2]),E.aim)){const _=F.heading+F.turretYaw,z=E.debug.err||.05;for(const Y of[-1,1])L(F.x,1.4,F.z,F.x+Math.sin(_+z*Y)*20,1.4,F.z+Math.cos(_+z*Y)*20)}}to(Dc,Vp.subarray(0,g))}for(const g of a){if($t.event(g,Ye,fe.team,U.matchWinner,s),g.kind==="superSpawn")vt.alert("SUPERTANK INBOUND");else if(g.kind==="bomberInbound")vt.alert("BOMBER RUN");else if(g.kind==="waveStart")vt.alert(`WAVE ${g.wave} — ${g.enemies} HOSTILES`);else if(g.kind==="waveCleared")vt.alert(`WAVE ${g.wave} CLEARED`);else if(g.kind==="volcanoRumble")vt.alert("VOLCANO RUMBLING — ERUPTION IMMINENT");else if(g.kind==="volcanoErupt")vt.alert("ERUPTION");else if(g.kind==="matchEnd")vt.alert("MATCH COMPLETE");else if(g.kind==="kill"&&g.what==="bomber")vt.alert("BOMBER DOWN");else if(g.kind==="scanPing")g.owner===void 0?(vt.alert("SCAN PING"),g.pos&&cr.push({x:g.pos[0],z:g.pos[2],born:t})):g.owner===Ye&&g.pos&&cr.push({x:g.pos[0],z:g.pos[2],born:t});else if(g.kind==="powerupEarned"&&g.owner===Ye){const L=g.powerup==="missile"?"MISSILE STRIKE [1]":g.powerup==="supertank"?"SUPERTANK [2]":g.powerup==="bomber"?"BOMBER RUN [3]":"ARTILLERY BOMBARD [4]";vt.alert(`${L} READY`)}else if(g.kind==="powerupUsed"&&g.powerup!=="artillery"&&g.owner===Ye){const L=g.powerup==="missile"?"MISSILE AWAY":g.powerup==="supertank"?"SUPERTANK ONLINE":"BOMBER RUN STARTED";vt.alert(L)}else g.kind==="baseCaptured"?vt.alert(`${g.team===0?"GREEN":"RED"} CAPTURED THE ${g.baseTeam===0?"GREEN":"RED"} BASE`):g.kind==="baseStageCaptured"?vt.alert(`${g.team===0?"GREEN":"RED"} TOOK ${g.baseTeam===0?"GREEN":"RED"} BASE STAGE ${g.stage}/${g.stages}`):g.kind==="droneLaunched"?vt.alert(g.team===1?"ENEMY BASE DRONES DEPLOYED":"DEFENSE DRONES DEPLOYED"):g.kind==="aiOrder"&&g.team===fe.team?(Qp=g.order,vt.alert(g.order==="follow"?"SQUAD: FOLLOW ME":g.order==="capture"?"SQUAD: CAPTURE THE POINT":"SQUAD: DEFEND THE BASE")):g.kind==="ionStorm"?vt.alert("ION STORM — RADAR DOWN"):g.kind==="radarDown"?vt.alert("RADAR DISH DESTROYED — ENEMY AIM DEGRADED"):g.kind==="meteorInbound"?vt.alert("METEOR INBOUND"):g.kind==="missileLock"||(g.kind==="selfDestructArmed"&&g.id===Ye?vt.alert("SELF-DESTRUCT ARMED — 10s"):g.kind==="bombTelegraph"?Wp=t:g.kind==="artilleryCalled"&&vt.alert("ARTILLERY INBOUND — 4 SHELLS"));if(g.kind==="fire"&&g.owner===Ye&&(Tn=Math.min(.35,Tn+.035)),g.kind==="explosion"){const L=Math.hypot(g.pos[0]-fe.x,g.pos[2]-fe.z);Tn=Math.min(1,Tn+PA(L,g.radius,g.source))}if(g.kind==="tankKilled"&&g.id===Ye&&(Tn=Math.min(.8,Tn+.3)),g.kind==="tankKilled"){if(g.id===Ye){wp=g.by,dt=UA(t,g.pos,g.by,U.bomber?.id??null),lc=`KILLED BY: ${kA({by:g.by,cause:g.cause,source:g.source,killerKind:g.by===null?void 0:U.brains.get(g.by)?.kind})}`,li=null;const L=g.by!==null?Hn.get(g.by)?.name:null;qi.push({text:g.cause==="selfDestruct"?"YOU SELF-DESTRUCTED":g.by===null?"THE ZONE KILLED YOU":L?`${L} KILLED YOU`:"ENEMY KILLED YOU",born:t})}else if(g.by===Ye){const L=Hn.get(g.id)?.name;qi.push({text:L?`YOU KILLED ${L}`:`YOU KILLED ${U.brains.get(g.id)?.kind==="super"?"SUPERTANK":"TANK"}`,born:t})}else if(g.cause==="selfDestruct")qi.push({text:"ENEMY SELF-DESTRUCTED",born:t});else if(Xe){const L=g.by!==null?Hn.get(g.by)?.name:null,F=Hn.get(g.id)?.name;L?qi.push({text:`${L} KILLED ${F??"TANK"}`,born:t}):F&&qi.push({text:`${F} DESTROYED`,born:t})}}else g.kind==="kill"&&g.by===Ye&&qi.push({text:g.what==="bomber"?"YOU DOWNED BOMBER":"YOU DOWNED MISSILE",born:t});if(g.kind==="blockDestroyed"&&g.by!==Ye&&Math.hypot(g.pos[0]-fe.x,g.pos[2]-fe.z)<4&&(Tn=Math.min(.5,Tn+DA(Math.hypot(g.pos[0]-fe.x,g.pos[2]-fe.z)))),g.kind==="fire"){const L=g.owner===Ye?ad(fe):null,F=L?.[0]??g.pos[0],E=L?.[1]??g.pos[1],_=L?.[2]??g.pos[2];for(let z=0;z<8;z++)Ut.spawn(F,E,_,g.dir[0]*12+(Math.random()-.5)*6,g.dir[1]*12+(Math.random()-.5)*6,g.dir[2]*12+(Math.random()-.5)*6,.15,Ce.tracer[0],Ce.tracer[1],Ce.tracer[2],.6)}else if(g.kind==="blockDestroyed")for(let L=0;L<6;L++)Ut.spawn(g.pos[0],g.pos[1],g.pos[2],(Math.random()-.5)*8,Math.random()*6,(Math.random()-.5)*8,.4,Ce.spark[0],Ce.spark[1],Ce.spark[2],.4);else if(g.kind==="shellImpact"){$l(g.pos[0],g.pos[2],1.2);for(let L=0;L<10;L++)Ut.spawn(g.pos[0],g.pos[1]+.1,g.pos[2],(Math.random()-.5)*7,Math.random()*5,(Math.random()-.5)*7,.35,Ce.spark[0],Ce.spark[1],Ce.spark[2],.4)}else if(g.kind==="explosion"){g.pos[1]<5&&$l(g.pos[0],g.pos[2],g.radius);for(let L=0;L<40;L++){const F=Math.random()*Math.PI*2,E=4+Math.random()*8;Ut.spawn(g.pos[0],g.pos[1]+.2,g.pos[2],Math.sin(F)*E,Math.random()*9,Math.cos(F)*E,.7,Ce.hazard[0],Ce.hazard[1],Ce.hazard[2],.8)}}else if(g.kind==="tankKilled"){$l(g.pos[0],g.pos[2],2.5);for(let L=0;L<60;L++){const F=Math.random()*Math.PI*2,E=3+Math.random()*10;Ut.spawn(g.pos[0],g.pos[1],g.pos[2],Math.sin(F)*E,Math.random()*12,Math.cos(F)*E,1,Ce.hazard[0],Ce.hazard[1],Ce.hazard[2],.9)}}}const H=fe.alive||Xe?[]:eg(U.tanks,Ye);if(!fe.alive&&dt){const g=dt.stage,L=dt.killerId,F=L!==null&&(U.bomber?.alive===!0&&U.bomber.id===L||H.some(E=>E.id===L));dt=NA(dt,t,F),g==="explosion"&&dt.stage==="killer"&&!dt.focusPos&&(dt={...dt,focusPos:[He.position.x,He.position.y,He.position.z]})}const w=!dt||dt.stage==="spectator";fe.alive?li=null:w&&H.length&&(li===null?li=H.find(g=>g.id===wp)?.id??H[0].id:H.some(g=>g.id===li)||(li=H[0].id));const D=w?H.find(g=>g.id===li)??null:null;U.phase==="over"&&!Xp&&w&&(Xp=!0,R2()),gr.group.position.set(wt.x,0,wt.z),gr.group.rotation.y=wt.heading,gn.group.position.set(fe.turretPivot.x,fe.turretPivot.y,fe.turretPivot.z),gn.group.rotation.y=wt.turretYaw,gn.group.rotation.x=-wt.gunPitch;const O=U.artilleryAim!==null||U.tick<U.artilleryWatchUntil;if(go.near=O?300:60,go.far=O?900:260,Xl=!1,At&&Ee.director&&(!Ee.directorFirstPerson||!fe.alive))U2(n),go.near=300,go.far=1200;else if(At&&Ee.director&&Ee.directorFirstPerson)Wa.set(0,fe.turret.size.y*ue+.25,-.9),gn.group.updateWorldMatrix(!0,!1),He.position.copy(Wa).applyMatrix4(gn.group.matrixWorld),He.quaternion.setFromRotationMatrix(gn.group.matrixWorld).multiply(Yp);else if(hc.cam)He.position.set(...hc.cam.p),He.lookAt(...hc.cam.l);else if(O)Xl=!0,He.position.set(0,E2,.01),He.lookAt(0,0,0);else if(!Xe&&dt?.stage==="explosion"){const L=(t-dt.startedAt)/1e3*.25;He.position.set(dt.pos[0]+Math.sin(L)*7,dt.pos[1]+3.5,dt.pos[2]+Math.cos(L)*7),He.lookAt(dt.pos[0],dt.pos[1],dt.pos[2])}else if(!Xe&&dt?.stage==="killer"){dt.focusPos&&He.position.set(...dt.focusPos);const g=dt.killerId,L=U.bomber?.alive&&U.bomber.id===g?U.bomber:null,F=U.tanks.find(E=>E.alive&&E.id===g);L?He.lookAt(L.pos[0],L.pos[1],L.pos[2]):F?(ar(F,Bt),He.lookAt(Bt.x,1.2,Bt.z)):He.lookAt(dt.pos[0],dt.pos[1],dt.pos[2])}else if(!fe.alive&&D)ar(D,Ap),tm(Ap);else if(!fe.alive)He.position.set(wt.x+6,4,wt.z+6),He.lookAt(wt.x,1,wt.z);else if(U.bomber?.playerControlled){const g=U.bomber;uo(g,Ke),md&&U.bomberAim?(He.position.set(Ke.x-g.dir[0]*1.5,Ke.y-4,Ke.z-g.dir[2]*1.5),He.lookAt(U.bomberAim.x,.3,U.bomberAim.z)):(He.position.set(Ke.x-g.dir[0]*18,Ke.y+6,Ke.z-g.dir[2]*18),He.lookAt(Ke.x+g.dir[0]*20,Ke.y-2,Ke.z+g.dir[2]*20))}else wi?tm(wt):(Wa.set(0,fe.turret.size.y*ue+.25,-.9),gn.group.updateWorldMatrix(!0,!1),He.position.copy(Wa).applyMatrix4(gn.group.matrixWorld),He.quaternion.setFromRotationMatrix(gn.group.matrixWorld).multiply(Yp));Ee.shake&&!r&&!(At&&Ee.director&&!Ee.directorFirstPerson)&&Tn>.001&&dt?.stage!=="killer"&&(He.position.x+=(Math.random()-.5)*Tn,He.position.y+=(Math.random()-.5)*Tn,He.position.z+=(Math.random()-.5)*Tn),He.getWorldDirection(za),ka.set(0,1,0).applyQuaternion(He.quaternion),$t.update(n,{active:Tt&&U.phase==="play"&&!r,localAttached:s,local:fe,command:o,world:U,listener:{x:He.position.x,y:He.position.y,z:He.position.z,fx:za.x,fy:za.y,fz:za.z,ux:ka.x,uy:ka.y,uz:ka.z}});const G=performance.now()-d;st.info.reset();const Z=performance.now();hi.render(t/1e3);const W=performance.now()-Z,ie=st.info.render.calls,te=st.info.render.triangles;let se=null;const ye=performance.now();if(fe.alive&&!i){const g=Xu(fe),L=Wr(fe,[0,ue,fe.turret.size.z/2*ue+.15]),F=L1(U,L,g,400,0);Ot[0]=L[0],Ot[1]=L[1],Ot[2]=L[2],Ot[3]=F.pos[0],Ot[4]=F.pos[1],Ot[5]=F.pos[2];const E=.5;Ot[6]=F.pos[0]-E,Ot[7]=F.pos[1],Ot[8]=F.pos[2],Ot[9]=F.pos[0]+E,Ot[10]=F.pos[1],Ot[11]=F.pos[2],Ot[12]=F.pos[0],Ot[13]=F.pos[1],Ot[14]=F.pos[2]-E,Ot[15]=F.pos[0],Ot[16]=F.pos[1],Ot[17]=F.pos[2]+E,to(uc,Ot),uc.visible=!0,!O&&!U.bomber?.playerControlled&&(He.updateMatrixWorld(),ro.set(F.pos[0],F.pos[1],F.pos[2]).project(He),ro.z>-1&&ro.z<1&&(se={x:ro.x*.5+.5,y:.5-ro.y*.5,distance:Math.hypot(F.pos[0]-L[0],F.pos[1]-L[1],F.pos[2]-L[2]),hit:F.hit!=="max",moon:F.hit==="max"&&FA(L,g)}))}else uc.visible=!1;if(se){if(!ft.active)ft.x=se.x,ft.y=se.y,ft.distance=se.distance,ft.hit=se.hit,ft.moon=se.moon,ft.missFrames=0,ft.moonFrames=0,ft.active=!0;else{const g=1-Math.exp(-n/(wi?.11:.04)),L=1-Math.exp(-n/(wi?.3:.12));ft.x+=(se.x-ft.x)*g,ft.y+=(se.y-ft.y)*g,ft.distance+=(se.distance-ft.distance)*L,se.hit?(ft.hit=!0,ft.missFrames=0):++ft.missFrames>(wi?6:2)&&(ft.hit=!1),se.moon?(ft.moon=!0,ft.moonFrames=6):ft.moonFrames>0?ft.moonFrames--:ft.moon=!1}se={x:ft.x,y:ft.y,distance:ft.distance,hit:ft.hit,moon:ft.moon}}else ft.active=!1;const qe=performance.now()-ye,ge=performance.now(),oe=new Set,K=new Map,ee=new Map;for(const g of U.tanks)ar(g,Bt),K.set(g.id,Bt.heading),ee.set(g.id,Bt.turretYaw),(U.brains.get(g.id)?.kind==="super"||g.variant==="super")&&oe.add(g.id);const pe=U.structures.filter(g=>(g.kind==="scan"||g.kind==="beacon"&&g.owner===Ye)&&g.grid.cells.some(L=>L)).map(g=>({x:g.x,z:g.z}));for(;cr.length&&t-cr[0].born>=1200;)cr.shift();const be=cr.map(g=>({x:g.x,z:g.z,progress:Vb(t,g.born)})).filter(g=>g.progress!==null),he=U.abilities.get(Ye),Ue=U.bases.find(g=>g.team===fe.team),mt=U.mode==="tdm"&&fe.alive&&Ue!==void 0&&Math.hypot(fe.x-Ue.repairX,fe.z-Ue.repairZ)<=Ue.repairRadius,k=he?Math.max(0,he.cooldownUntil-U.tick):0,ct=he?Math.max(1,UE(he.id)):1,Be=he?Gu(he.id):!1,Ne=U.mode!=="ffa"?U.tanks.filter(g=>g.id!==Ye&&g.alive&&g.team===fe.team).map(g=>(ar(g,Bt),{id:g.id,x:Bt.x,z:Bt.z,heading:Bt.heading,turretYaw:Bt.turretYaw,super:U.brains.get(g.id)?.kind==="super"})):[],Te=he?$m.find(g=>g.id===he.id):void 0,gt=he&&Te&&kc.includes(he.id)?{code:Te.code,charges:Be?he.charges:null,cooldownFrac:k<=0?1:1-k/ct,cooldownSeconds:Math.ceil(k/60)}:null;vt.draw({tick:U.tick,heading:wt.heading,turretYaw:wt.turretYaw,x:wt.x,z:wt.z,radarRange:Cs,known:U.awareness.get(Ye),contactColors:Xe?new Map([...Hn.values()].filter(g=>g.id!==Ye).map(g=>[g.id,U.mode!=="ffa"?g.team===fe.team?3800939:16729139:g.color])):new Map,tankHeadings:K,tankTurrets:ee,missiles:U.missiles.map(g=>({id:g.id,x:g.pos[0],z:g.pos[2],heading:Math.atan2(g.dir[0],g.dir[2]),targeted:g.targetId===Ye,scale:g.scale,mode:g.mode,owner:g.owner,owned:g.owner===Ye})),missileLocks:U.missiles.filter(g=>g.alive&&g.targetId===Ye).length,pointDefense:fe.pointDefense===!0,scanners:pe,scanPulses:be,bomber:U.bomber?{x:U.bomber.pos[0],z:U.bomber.pos[2],heading:Math.atan2(U.bomber.dir[0],U.bomber.dir[2])}:null,bomberBlip:U.bomber?.playerControlled===!0||t-Wp<3e3,superIds:oe,storm:U.stormUntil>U.tick,hazard:U.hazard,score:Xe?On?.score??0:U.score,lives:Xe?On?.lives??0:U.lives,mode:U.mode,wave:U.wave,waveState:U.waveState,team:fe.team,teamScores:U.teamScores,allies:Ne,bases:U.bases.flatMap(g=>g.stages.map(L=>({team:g.team,x:L.x,z:L.z,radius:L.radius}))),captures:U.captures,squadOrder:Qp,repairing:mt,cooldownFrac:1-Math.min(1,fe.cooldown/(s0*fe.stats.fireRateMul)),secondsLeft:Math.max(0,(U.matchTicks-U.tick)/60),palette:Qn[Ee.palette%Qn.length],alive:fe.alive,status:Cp.get(Ye)??RA(fe),killfeed:qi,threatBearing:_g(),elevation:wt.gunPitch,aim:se,directorFree:i,selfDestructSeconds:Xe||fe.selfDestructTick===null?null:Math.max(0,(fe.selfDestructTick-U.tick)/60),spectator:!Xe&&D?{label:wA(D,U.brains.get(D.id)?.kind),secondsLeft:Math.max(0,(U.respawnTick-U.tick)/60)}:null,deathcam:!Xe&&dt&&dt.stage!=="spectator"?lc:null,respawnReady:Xe?!fe.alive&&On!==null&&On.respawnTick>0&&U.tick>=On.respawnTick:w&&!fe.alive&&U.respawnTick>0&&U.tick>=U.respawnTick,ability:gt,mineBlips:U.mines.filter(g=>g.owner===Ye).map(g=>({x:g.x,z:g.z,armed:g.armed})),caltropBlips:U.caltrops.filter(g=>g.owner===Ye).map(g=>({x:g.x,z:g.z})),shieldLines:U.fences.filter(g=>g.owner===Ye&&ki(U,g)).map(g=>({ax:g.ax,az:g.az,bx:g.bx,bz:g.bz})),streak:Xe?On?.streak??0:U.playerStreak,powerups:Xe?On?.powerups??{missile:!1,supertank:!1,bomber:!1,artillery:!1}:U.powerups,artilleryAim:U.artilleryAim!==null,bomberRun:U.bomber?.playerControlled===!0,bomberSecondsLeft:U.bomber?.playerControlled===!0?Math.max(0,((U.bomber.runUntilTick??U.tick)-U.tick)/60):null,now:t,mobile:hd});const re=performance.now()-ge;if(Wc&&H2({t,total:performance.now()-e,sim:c,sync:G,render:W,trace:qe,hud:re,calls:ie,tris:te,structs:U.structures.length,visibleStructs:C,tanks:U.tanks.length,shells:U.shells.length,drones:U.drones.filter(g=>g.alive&&g.active).length,x:wt.x,z:wt.z,tick:U.tick}),Zl++,qa+=n,qa>=.5&&(im=Math.round(Zl/qa),Zl=0,qa=0),Ee.devMode){const g=lo?` · ${lo.relay?"RELAY":"DIRECT"}${lo.rttMs!==null?` ${lo.rttMs}ms`:""}`:"";bo.textContent=`FPS ${im} · calls ${st.info.render.calls} · tick ${U.tick} · v ${fe.speed.toFixed(1)} m/s · aa ${dc.activeCount} · ${Ee.mode}/${Ee.ability} · ${wi?"chase":"scope"} [C]${g}`}}requestAnimationFrame(Pg);window.addEventListener("resize",()=>{He.aspect=window.innerWidth/window.innerHeight,He.updateProjectionMatrix(),st.setSize(window.innerWidth,window.innerHeight),hi.resize(window.innerWidth,window.innerHeight);const t=st.getDrawingBufferSize(new ke);Gm(t.x,t.y,st.getPixelRatio())});export{W2 as M,G2 as P,K0 as a,Gn as b,Ol as c,Pb as d,ki as f,Ci as n,V2 as s,_c as t};
