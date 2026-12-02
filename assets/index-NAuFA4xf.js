(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const om="modulepreload",am=function(n,e){return new URL(n,e).href},Pu={},$f=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let c=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");s=c(t.map(f=>{if(f=am(f,i),f in Pu)return;Pu[f]=!0;const d=f.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(i)for(let _=o.length-1;_>=0;_--){const x=o[_];if(x.href===f&&(!d||x.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${u}`))return;const p=document.createElement("link");if(p.rel=d?"stylesheet":om,d||(p.as="script"),p.crossOrigin="",p.href=f,l&&p.setAttribute("nonce",l),document.head.appendChild(p),d)return new Promise((_,x)=>{p.addEventListener("load",_),p.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${f}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};const Oc="180",lm=0,Du=1,cm=2,Zf=1,um=2,Jn=3,Ei=0,nn=1,tn=2,si=0,Ds=1,br=2,Lu=3,Iu=4,dm=5,Ni=100,fm=101,hm=102,pm=103,mm=104,gm=200,_m=201,xm=202,vm=203,wl=204,Pl=205,Mm=206,Sm=207,ym=208,Em=209,Tm=210,bm=211,Am=212,Rm=213,Cm=214,Dl=0,Ll=1,Il=2,Ns=3,Ul=4,zl=5,Nl=6,kl=7,jf=0,wm=1,Pm=2,yi=0,Dm=1,Lm=2,Im=3,Um=4,zm=5,Nm=6,km=7,Jf=300,ks=301,Hs=302,Hl=303,Fl=304,Ta=306,Ol=1e3,Bi=1001,Bl=1002,hn=1003,Hm=1004,Kr=1005,Gn=1006,Ia=1007,Gi=1008,zn=1009,Qf=1010,eh=1011,Ar=1012,Bc=1013,ji=1014,ni=1015,ri=1016,Gc=1017,Vc=1018,Rr=1020,th=35902,nh=35899,ih=1021,sh=1022,Ln=1023,Cr=1026,wr=1027,rh=1028,Wc=1029,oh=1030,Xc=1031,Yc=1033,Oo=33776,Bo=33777,Go=33778,Vo=33779,Gl=35840,Vl=35841,Wl=35842,Xl=35843,Yl=36196,ql=37492,Kl=37496,$l=37808,Zl=37809,jl=37810,Jl=37811,Ql=37812,ec=37813,tc=37814,nc=37815,ic=37816,sc=37817,rc=37818,oc=37819,ac=37820,lc=37821,cc=36492,uc=36494,dc=36495,fc=36283,hc=36284,pc=36285,mc=36286,Fm=3200,Om=3201,Bm=0,Gm=1,Si="",dn="srgb",Fs="srgb-linear",sa="linear",ut="srgb",Qi=7680,Uu=519,Vm=512,Wm=513,Xm=514,ah=515,Ym=516,qm=517,Km=518,$m=519,gc=35044,zu=35048,Nu="300 es",Vn=2e3,ra=2001;class $s{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ku=1234567;const _r=Math.PI/180,Pr=180/Math.PI;function oi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]).toLowerCase()}function Ge(n,e,t){return Math.max(e,Math.min(t,n))}function qc(n,e){return(n%e+e)%e}function Zm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function jm(n,e,t){return n!==e?(t-n)/(e-n):0}function xr(n,e,t){return(1-t)*n+t*e}function Jm(n,e,t,i){return xr(n,e,1-Math.exp(-t*i))}function Qm(n,e=1){return e-Math.abs(qc(n,e*2)-e)}function e0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function t0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function n0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function i0(n,e){return n+Math.random()*(e-n)}function s0(n){return n*(.5-Math.random())}function r0(n){n!==void 0&&(ku=n);let e=ku+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function o0(n){return n*_r}function a0(n){return n*Pr}function l0(n){return(n&n-1)===0&&n!==0}function c0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function u0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function d0(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),f=o((e+i)/2),d=r((e-i)/2),u=o((e-i)/2),p=r((i-e)/2),_=o((i-e)/2);switch(s){case"XYX":n.set(a*f,l*d,l*u,a*c);break;case"YZY":n.set(l*u,a*f,l*d,a*c);break;case"ZXZ":n.set(l*d,l*u,a*f,a*c);break;case"XZX":n.set(a*f,l*_,l*p,a*c);break;case"YXY":n.set(l*p,a*f,l*_,a*c);break;case"ZYZ":n.set(l*_,l*p,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function at(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const f0={DEG2RAD:_r,RAD2DEG:Pr,generateUUID:oi,clamp:Ge,euclideanModulo:qc,mapLinear:Zm,inverseLerp:jm,lerp:xr,damp:Jm,pingpong:Qm,smoothstep:e0,smootherstep:t0,randInt:n0,randFloat:i0,randFloatSpread:s0,seededRandom:r0,degToRad:o0,radToDeg:a0,isPowerOfTwo:l0,ceilPowerOfTwo:c0,floorPowerOfTwo:u0,setQuaternionFromProperEuler:d0,normalize:at,denormalize:Dn};class ze{constructor(e=0,t=0){ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zs{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],f=i[s+2],d=i[s+3];const u=r[o+0],p=r[o+1],_=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=_,e[t+3]=x;return}if(d!==x||l!==u||c!==p||f!==_){let g=1-a;const h=l*u+c*p+f*_+d*x,T=h>=0?1:-1,b=1-h*h;if(b>Number.EPSILON){const C=Math.sqrt(b),R=Math.atan2(C,h*T);g=Math.sin(g*R)/C,a=Math.sin(a*R)/C}const y=a*T;if(l=l*g+u*y,c=c*g+p*y,f=f*g+_*y,d=d*g+x*y,g===1-a){const C=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=C,c*=C,f*=C,d*=C}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],f=i[s+3],d=r[o],u=r[o+1],p=r[o+2],_=r[o+3];return e[t]=a*_+f*d+l*p-c*u,e[t+1]=l*_+f*u+c*d-a*p,e[t+2]=c*_+f*p+a*u-l*d,e[t+3]=f*_-a*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(s/2),d=a(r/2),u=l(i/2),p=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=u*f*d+c*p*_,this._y=c*p*d-u*f*_,this._z=c*f*_+u*p*d,this._w=c*f*d-u*p*_;break;case"YXZ":this._x=u*f*d+c*p*_,this._y=c*p*d-u*f*_,this._z=c*f*_-u*p*d,this._w=c*f*d+u*p*_;break;case"ZXY":this._x=u*f*d-c*p*_,this._y=c*p*d+u*f*_,this._z=c*f*_+u*p*d,this._w=c*f*d-u*p*_;break;case"ZYX":this._x=u*f*d-c*p*_,this._y=c*p*d+u*f*_,this._z=c*f*_-u*p*d,this._w=c*f*d+u*p*_;break;case"YZX":this._x=u*f*d+c*p*_,this._y=c*p*d+u*f*_,this._z=c*f*_-u*p*d,this._w=c*f*d-u*p*_;break;case"XZY":this._x=u*f*d-c*p*_,this._y=c*p*d-u*f*_,this._z=c*f*_+u*p*d,this._w=c*f*d+u*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],d=t[10],u=i+a+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>d){const p=2*Math.sqrt(1+i-a-d);this._w=(f-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){const p=2*Math.sqrt(1+a-i-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+f)/p}else{const p=2*Math.sqrt(1+d-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-i*c,this._z=r*f+o*c+i*l-s*a,this._w=o*f-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,a),d=Math.sin((1-t)*f)/c,u=Math.sin(t*f)/c;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,i=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),f=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*f,this.y=i+l*f+a*c-r*d,this.z=s+l*d+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ua.copy(this).projectOnVector(e),this.sub(Ua)}reflect(e){return this.sub(Ua.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ua=new F,Hu=new Zs;class We{constructor(e,t,i,s,r,o,a,l,c){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],d=i[7],u=i[2],p=i[5],_=i[8],x=s[0],g=s[3],h=s[6],T=s[1],b=s[4],y=s[7],C=s[2],R=s[5],U=s[8];return r[0]=o*x+a*T+l*C,r[3]=o*g+a*b+l*R,r[6]=o*h+a*y+l*U,r[1]=c*x+f*T+d*C,r[4]=c*g+f*b+d*R,r[7]=c*h+f*y+d*U,r[2]=u*x+p*T+_*C,r[5]=u*g+p*b+_*R,r[8]=u*h+p*y+_*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-i*r*f+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],d=f*o-a*c,u=a*l-f*r,p=c*r-o*l,_=t*d+i*u+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=d*x,e[1]=(s*c-f*i)*x,e[2]=(a*i-s*o)*x,e[3]=u*x,e[4]=(f*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(za.makeScale(e,t)),this}rotate(e){return this.premultiply(za.makeRotation(-e)),this}translate(e,t){return this.premultiply(za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const za=new We;function lh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function h0(){const n=oa("canvas");return n.style.display="block",n}const Fu={};function Dr(n){n in Fu||(Fu[n]=!0,console.warn(n))}function p0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Ou=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bu=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m0(){const n={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ut&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Dr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Dr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fs]:{primaries:e,whitePoint:i,transfer:sa,toXYZ:Ou,fromXYZ:Bu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:Ou,fromXYZ:Bu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),n}const nt=m0();function ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ls(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let es;class g0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{es===void 0&&(es=oa("canvas")),es.width=e.width,es.height=e.height;const s=es.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=es}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=oa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ai(t[i]/255)*255):t[i]=ai(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _0=0;class Kc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Na(s[o].image)):r.push(Na(s[o]))}else r=Na(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Na(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?g0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let x0=0;const ka=new F;class Wt extends $s{constructor(e=Wt.DEFAULT_IMAGE,t=Wt.DEFAULT_MAPPING,i=Bi,s=Bi,r=Gn,o=Gi,a=Ln,l=zn,c=Wt.DEFAULT_ANISOTROPY,f=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=oi(),this.name="",this.source=new Kc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ka).x}get height(){return this.source.getSize(ka).y}get depth(){return this.source.getSize(ka).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ol:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case Bl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ol:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case Bl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Jf;Wt.DEFAULT_ANISOTROPY=1;class pt{constructor(e=0,t=0,i=0,s=1){pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],f=l[4],d=l[8],u=l[1],p=l[5],_=l[9],x=l[2],g=l[6],h=l[10];if(Math.abs(f-u)<.01&&Math.abs(d-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+x)<.1&&Math.abs(_+g)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,y=(p+1)/2,C=(h+1)/2,R=(f+u)/4,U=(d+x)/4,N=(_+g)/4;return b>y&&b>C?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=R/i,r=U/i):y>C?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=R/s,r=N/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=U/r,s=N/r),this.set(i,s,r,t),this}let T=Math.sqrt((g-_)*(g-_)+(d-x)*(d-x)+(u-f)*(u-f));return Math.abs(T)<.001&&(T=1),this.x=(g-_)/T,this.y=(d-x)/T,this.z=(u-f)/T,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class v0 extends $s{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new Wt(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Kc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pn extends v0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ch extends Wt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class M0 extends Wt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bi{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$r.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$r.copy(i.boundingBox)),$r.applyMatrix4(e.matrixWorld),this.union($r)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tr),Zr.subVectors(this.max,tr),ts.subVectors(e.a,tr),ns.subVectors(e.b,tr),is.subVectors(e.c,tr),di.subVectors(ns,ts),fi.subVectors(is,ns),Ci.subVectors(ts,is);let t=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Ci.z,Ci.y,di.z,0,-di.x,fi.z,0,-fi.x,Ci.z,0,-Ci.x,-di.y,di.x,0,-fi.y,fi.x,0,-Ci.y,Ci.x,0];return!Ha(t,ts,ns,is,Zr)||(t=[1,0,0,0,1,0,0,0,1],!Ha(t,ts,ns,is,Zr))?!1:(jr.crossVectors(di,fi),t=[jr.x,jr.y,jr.z],Ha(t,ts,ns,is,Zr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Yn=[new F,new F,new F,new F,new F,new F,new F,new F],En=new F,$r=new bi,ts=new F,ns=new F,is=new F,di=new F,fi=new F,Ci=new F,tr=new F,Zr=new F,jr=new F,wi=new F;function Ha(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){wi.fromArray(n,r);const a=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),l=e.dot(wi),c=t.dot(wi),f=i.dot(wi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const S0=new bi,nr=new F,Fa=new F;class js{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):S0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);const t=nr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(nr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(Fa)),this.expandByPoint(nr.copy(e.center).sub(Fa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const qn=new F,Oa=new F,Jr=new F,hi=new F,Ba=new F,Qr=new F,Ga=new F;class $c{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Oa.copy(e).add(t).multiplyScalar(.5),Jr.copy(t).sub(e).normalize(),hi.copy(this.origin).sub(Oa);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Jr),a=hi.dot(this.direction),l=-hi.dot(Jr),c=hi.lengthSq(),f=Math.abs(1-o*o);let d,u,p,_;if(f>0)if(d=o*l-a,u=o*a-l,_=r*f,d>=0)if(u>=-_)if(u<=_){const x=1/f;d*=x,u*=x,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Oa).addScaledVector(Jr,u),p}intersectSphere(e,t){qn.subVectors(e.center,this.origin);const i=qn.dot(this.direction),s=qn.dot(qn)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),f>=0?(r=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,i,s,r){Ba.subVectors(t,e),Qr.subVectors(i,e),Ga.crossVectors(Ba,Qr);let o=this.direction.dot(Ga),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,e);const l=a*this.direction.dot(Qr.crossVectors(hi,Qr));if(l<0)return null;const c=a*this.direction.dot(Ba.cross(hi));if(c<0||l+c>o)return null;const f=-a*hi.dot(Ga);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Mt{constructor(e,t,i,s,r,o,a,l,c,f,d,u,p,_,x,g){Mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,f,d,u,p,_,x,g)}set(e,t,i,s,r,o,a,l,c,f,d,u,p,_,x,g){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=f,h[10]=d,h[14]=u,h[3]=p,h[7]=_,h[11]=x,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/ss.setFromMatrixColumn(e,0).length(),r=1/ss.setFromMatrixColumn(e,1).length(),o=1/ss.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=o*f,p=o*d,_=a*f,x=a*d;t[0]=l*f,t[4]=-l*d,t[8]=c,t[1]=p+_*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=_+p*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*f,p=l*d,_=c*f,x=c*d;t[0]=u+x*a,t[4]=_*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*f,t[9]=-a,t[2]=p*a-_,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*f,p=l*d,_=c*f,x=c*d;t[0]=u-x*a,t[4]=-o*d,t[8]=_+p*a,t[1]=p+_*a,t[5]=o*f,t[9]=x-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*f,p=o*d,_=a*f,x=a*d;t[0]=l*f,t[4]=_*c-p,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=p*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,p=o*c,_=a*l,x=a*c;t[0]=l*f,t[4]=x-u*d,t[8]=_*d+p,t[1]=d,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=p*d+_,t[10]=u-x*d}else if(e.order==="XZY"){const u=o*l,p=o*c,_=a*l,x=a*c;t[0]=l*f,t[4]=-d,t[8]=c*f,t[1]=u*d+x,t[5]=o*f,t[9]=p*d-_,t[2]=_*d-p,t[6]=a*f,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(y0,e,E0)}lookAt(e,t,i){const s=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),pi.crossVectors(i,on),pi.lengthSq()===0&&(Math.abs(i.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),pi.crossVectors(i,on)),pi.normalize(),eo.crossVectors(on,pi),s[0]=pi.x,s[4]=eo.x,s[8]=on.x,s[1]=pi.y,s[5]=eo.y,s[9]=on.y,s[2]=pi.z,s[6]=eo.z,s[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],d=i[5],u=i[9],p=i[13],_=i[2],x=i[6],g=i[10],h=i[14],T=i[3],b=i[7],y=i[11],C=i[15],R=s[0],U=s[4],N=s[8],E=s[12],M=s[1],P=s[5],z=s[9],Y=s[13],q=s[2],L=s[6],I=s[10],W=s[14],H=s[3],ee=s[7],ie=s[11],ge=s[15];return r[0]=o*R+a*M+l*q+c*H,r[4]=o*U+a*P+l*L+c*ee,r[8]=o*N+a*z+l*I+c*ie,r[12]=o*E+a*Y+l*W+c*ge,r[1]=f*R+d*M+u*q+p*H,r[5]=f*U+d*P+u*L+p*ee,r[9]=f*N+d*z+u*I+p*ie,r[13]=f*E+d*Y+u*W+p*ge,r[2]=_*R+x*M+g*q+h*H,r[6]=_*U+x*P+g*L+h*ee,r[10]=_*N+x*z+g*I+h*ie,r[14]=_*E+x*Y+g*W+h*ge,r[3]=T*R+b*M+y*q+C*H,r[7]=T*U+b*P+y*L+C*ee,r[11]=T*N+b*z+y*I+C*ie,r[15]=T*E+b*Y+y*W+C*ge,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],d=e[6],u=e[10],p=e[14],_=e[3],x=e[7],g=e[11],h=e[15];return _*(+r*l*d-s*c*d-r*a*u+i*c*u+s*a*p-i*l*p)+x*(+t*l*p-t*c*u+r*o*u-s*o*p+s*c*f-r*l*f)+g*(+t*c*d-t*a*p-r*o*d+i*o*p+r*a*f-i*c*f)+h*(-s*a*f-t*l*d+t*a*u+s*o*d-i*o*u+i*l*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],d=e[9],u=e[10],p=e[11],_=e[12],x=e[13],g=e[14],h=e[15],T=d*g*c-x*u*c+x*l*p-a*g*p-d*l*h+a*u*h,b=_*u*c-f*g*c-_*l*p+o*g*p+f*l*h-o*u*h,y=f*x*c-_*d*c+_*a*p-o*x*p-f*a*h+o*d*h,C=_*d*l-f*x*l-_*a*u+o*x*u+f*a*g-o*d*g,R=t*T+i*b+s*y+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/R;return e[0]=T*U,e[1]=(x*u*r-d*g*r-x*s*p+i*g*p+d*s*h-i*u*h)*U,e[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*h+i*l*h)*U,e[3]=(d*l*r-a*u*r-d*s*c+i*u*c+a*s*p-i*l*p)*U,e[4]=b*U,e[5]=(f*g*r-_*u*r+_*s*p-t*g*p-f*s*h+t*u*h)*U,e[6]=(_*l*r-o*g*r-_*s*c+t*g*c+o*s*h-t*l*h)*U,e[7]=(o*u*r-f*l*r+f*s*c-t*u*c-o*s*p+t*l*p)*U,e[8]=y*U,e[9]=(_*d*r-f*x*r-_*i*p+t*x*p+f*i*h-t*d*h)*U,e[10]=(o*x*r-_*a*r+_*i*c-t*x*c-o*i*h+t*a*h)*U,e[11]=(f*a*r-o*d*r-f*i*c+t*d*c+o*i*p-t*a*p)*U,e[12]=C*U,e[13]=(f*x*s-_*d*s+_*i*u-t*x*u-f*i*g+t*d*g)*U,e[14]=(_*a*s-o*x*s-_*i*l+t*x*l+o*i*g-t*a*g)*U,e[15]=(o*d*s-f*a*s+f*i*l-t*d*l-o*i*u+t*a*u)*U,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+i,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,f=o+o,d=a+a,u=r*c,p=r*f,_=r*d,x=o*f,g=o*d,h=a*d,T=l*c,b=l*f,y=l*d,C=i.x,R=i.y,U=i.z;return s[0]=(1-(x+h))*C,s[1]=(p+y)*C,s[2]=(_-b)*C,s[3]=0,s[4]=(p-y)*R,s[5]=(1-(u+h))*R,s[6]=(g+T)*R,s[7]=0,s[8]=(_+b)*U,s[9]=(g-T)*U,s[10]=(1-(u+x))*U,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=ss.set(s[0],s[1],s[2]).length();const o=ss.set(s[4],s[5],s[6]).length(),a=ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Tn.copy(this);const c=1/r,f=1/o,d=1/a;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=f,Tn.elements[5]*=f,Tn.elements[6]*=f,Tn.elements[8]*=d,Tn.elements[9]*=d,Tn.elements[10]*=d,t.setFromRotationMatrix(Tn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Vn,l=!1){const c=this.elements,f=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s);let _,x;if(l)_=r/(o-r),x=o*r/(o-r);else if(a===Vn)_=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ra)_=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Vn,l=!1){const c=this.elements,f=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s);let _,x;if(l)_=1/(o-r),x=o/(o-r);else if(a===Vn)_=-2/(o-r),x=-(o+r)/(o-r);else if(a===ra)_=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ss=new F,Tn=new Mt,y0=new F(0,0,0),E0=new F(1,1,1),pi=new F,eo=new F,on=new F,Gu=new Mt,Vu=new Zs;class ci{constructor(e=0,t=0,i=0,s=ci.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ci.DEFAULT_ORDER="XYZ";class Zc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let T0=0;const Wu=new F,rs=new Zs,Kn=new Mt,to=new F,ir=new F,b0=new F,A0=new Zs,Xu=new F(1,0,0),Yu=new F(0,1,0),qu=new F(0,0,1),Ku={type:"added"},R0={type:"removed"},os={type:"childadded",child:null},Va={type:"childremoved",child:null};class Zt extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zt.DEFAULT_UP.clone();const e=new F,t=new ci,i=new Zs,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new We}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=Zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.multiply(rs),this}rotateOnWorldAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.premultiply(rs),this}rotateX(e){return this.rotateOnAxis(Xu,e)}rotateY(e){return this.rotateOnAxis(Yu,e)}rotateZ(e){return this.rotateOnAxis(qu,e)}translateOnAxis(e,t){return Wu.copy(e).applyQuaternion(this.quaternion),this.position.add(Wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xu,e)}translateY(e){return this.translateOnAxis(Yu,e)}translateZ(e){return this.translateOnAxis(qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?to.copy(e):to.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(ir,to,this.up):Kn.lookAt(to,ir,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(Kn),this.quaternion.premultiply(rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ku),os.child=e,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(R0),Va.child=e,this.dispatchEvent(Va),Va.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ku),os.child=e,this.dispatchEvent(os),os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,b0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,A0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),d=o(e.shapes),u=o(e.skeletons),p=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Zt.DEFAULT_UP=new F(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new F,$n=new F,Wa=new F,Zn=new F,as=new F,ls=new F,$u=new F,Xa=new F,Ya=new F,qa=new F,Ka=new pt,$a=new pt,Za=new pt;class yn{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),bn.subVectors(e,t),s.cross(bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){bn.subVectors(s,t),$n.subVectors(i,t),Wa.subVectors(e,t);const o=bn.dot(bn),a=bn.dot($n),l=bn.dot(Wa),c=$n.dot($n),f=$n.dot(Wa),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,p=(c*l-a*f)*u,_=(o*f-a*l)*u;return r.set(1-p-_,_,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(o,Zn.y),l.addScaledVector(a,Zn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ka.setScalar(0),$a.setScalar(0),Za.setScalar(0),Ka.fromBufferAttribute(e,t),$a.fromBufferAttribute(e,i),Za.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ka,r.x),o.addScaledVector($a,r.y),o.addScaledVector(Za,r.z),o}static isFrontFacing(e,t,i,s){return bn.subVectors(i,t),$n.subVectors(e,t),bn.cross($n).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),bn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return yn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;as.subVectors(s,i),ls.subVectors(r,i),Xa.subVectors(e,i);const l=as.dot(Xa),c=ls.dot(Xa);if(l<=0&&c<=0)return t.copy(i);Ya.subVectors(e,s);const f=as.dot(Ya),d=ls.dot(Ya);if(f>=0&&d<=f)return t.copy(s);const u=l*d-f*c;if(u<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(as,o);qa.subVectors(e,r);const p=as.dot(qa),_=ls.dot(qa);if(_>=0&&p<=_)return t.copy(r);const x=p*c-l*_;if(x<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(i).addScaledVector(ls,a);const g=f*_-p*d;if(g<=0&&d-f>=0&&p-_>=0)return $u.subVectors(r,s),a=(d-f)/(d-f+(p-_)),t.copy(s).addScaledVector($u,a);const h=1/(g+x+u);return o=x*h,a=u*h,t.copy(i).addScaledVector(as,o).addScaledVector(ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},no={h:0,s:0,l:0};function ja(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=nt.workingColorSpace){if(e=qc(e,1),t=Ge(t,0,1),i=Ge(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ja(o,r,e+1/3),this.g=ja(o,r,e),this.b=ja(o,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=dn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){const i=uh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return nt.workingToColorSpace(Gt.copy(this),e),Math.round(Ge(Gt.r*255,0,255))*65536+Math.round(Ge(Gt.g*255,0,255))*256+Math.round(Ge(Gt.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Gt.copy(this),t);const i=Gt.r,s=Gt.g,r=Gt.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=f<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=dn){nt.workingToColorSpace(Gt.copy(this),e);const t=Gt.r,i=Gt.g,s=Gt.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(no);const i=xr(mi.h,no.h,t),s=xr(mi.s,no.s,t),r=xr(mi.l,no.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gt=new qe;qe.NAMES=uh;let C0=0;class Js extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=Ds,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wl,this.blendDst=Pl,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(i.blending=this.blending),this.side!==Ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wl&&(i.blendSrc=this.blendSrc),this.blendDst!==Pl&&(i.blendDst=this.blendDst),this.blendEquation!==Ni&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ui extends Js{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=jf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const At=new F,io=new ze;let w0=0;class mn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:w0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gc,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXY(t,io.x,io.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Dn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=at(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array),s=at(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array),s=at(s,this.array),r=at(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gc&&(e.usage=this.usage),e}}class dh extends mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class fh extends mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class rt extends mn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let P0=0;const xn=new Mt,Ja=new Zt,cs=new F,an=new bi,sr=new bi,Ut=new F;class lt extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lh(e)?fh:dh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new We().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,i){return xn.makeTranslation(e,t,i),this.applyMatrix4(xn),this}scale(e,t,i){return xn.makeScale(e,t,i),this.applyMatrix4(xn),this}lookAt(e){return Ja.lookAt(e),Ja.updateMatrix(),this.applyMatrix4(Ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new js);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];sr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(an.min,sr.min),an.expandByPoint(Ut),Ut.addVectors(an.max,sr.max),an.expandByPoint(Ut)):(an.expandByPoint(sr.min),an.expandByPoint(sr.max))}an.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ut.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ut));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Ut.fromBufferAttribute(a,c),l&&(cs.fromBufferAttribute(e,c),Ut.add(cs)),s=Math.max(s,i.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<i.count;N++)a[N]=new F,l[N]=new F;const c=new F,f=new F,d=new F,u=new ze,p=new ze,_=new ze,x=new F,g=new F;function h(N,E,M){c.fromBufferAttribute(i,N),f.fromBufferAttribute(i,E),d.fromBufferAttribute(i,M),u.fromBufferAttribute(r,N),p.fromBufferAttribute(r,E),_.fromBufferAttribute(r,M),f.sub(c),d.sub(c),p.sub(u),_.sub(u);const P=1/(p.x*_.y-_.x*p.y);isFinite(P)&&(x.copy(f).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(P),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(P),a[N].add(x),a[E].add(x),a[M].add(x),l[N].add(g),l[E].add(g),l[M].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let N=0,E=T.length;N<E;++N){const M=T[N],P=M.start,z=M.count;for(let Y=P,q=P+z;Y<q;Y+=3)h(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}const b=new F,y=new F,C=new F,R=new F;function U(N){C.fromBufferAttribute(s,N),R.copy(C);const E=a[N];b.copy(E),b.sub(C.multiplyScalar(C.dot(E))).normalize(),y.crossVectors(R,E);const P=y.dot(l[N])<0?-1:1;o.setXYZW(N,b.x,b.y,b.z,P)}for(let N=0,E=T.length;N<E;++N){const M=T[N],P=M.start,z=M.count;for(let Y=P,q=P+z;Y<q;Y+=3)U(e.getX(Y+0)),U(e.getX(Y+1)),U(e.getX(Y+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,f=new F,d=new F;if(e)for(let u=0,p=e.count;u<p;u+=3){const _=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(f),l.add(f),c.add(f),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,d=a.normalized,u=new c.constructor(l.length*f);let p=0,_=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*f;for(let h=0;h<f;h++)u[_++]=c[p++]}return new mn(u,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new lt,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let f=0,d=c.length;f<d;f++){const u=c[f],p=e(u,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let d=0,u=c.length;d<u;d++){const p=c[d];f.push(p.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(t))}const r=e.morphAttributes;for(const c in r){const f=[],d=r[c];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zu=new Mt,Pi=new $c,so=new js,ju=new F,ro=new F,oo=new F,ao=new F,Qa=new F,lo=new F,Ju=new F,co=new F;class zt extends Zt{constructor(e=new lt,t=new ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const f=a[l],d=r[l];f!==0&&(Qa.fromBufferAttribute(d,e),o?lo.addScaledVector(Qa,f):lo.addScaledVector(Qa.sub(t),f))}t.add(lo)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),so.copy(i.boundingSphere),so.applyMatrix4(r),Pi.copy(e.ray).recast(e.near),!(so.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(so,ju)===null||Pi.origin.distanceToSquared(ju)>(e.far-e.near)**2))&&(Zu.copy(r).invert(),Pi.copy(e.ray).applyMatrix4(Zu),!(i.boundingBox!==null&&Pi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=u.length;_<x;_++){const g=u[_],h=o[g.materialIndex],T=Math.max(g.start,p.start),b=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let y=T,C=b;y<C;y+=3){const R=a.getX(y),U=a.getX(y+1),N=a.getX(y+2);s=uo(this,h,e,i,c,f,d,R,U,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=_,h=x;g<h;g+=3){const T=a.getX(g),b=a.getX(g+1),y=a.getX(g+2);s=uo(this,o,e,i,c,f,d,T,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,x=u.length;_<x;_++){const g=u[_],h=o[g.materialIndex],T=Math.max(g.start,p.start),b=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=T,C=b;y<C;y+=3){const R=y,U=y+1,N=y+2;s=uo(this,h,e,i,c,f,d,R,U,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=_,h=x;g<h;g+=3){const T=g,b=g+1,y=g+2;s=uo(this,o,e,i,c,f,d,T,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function D0(n,e,t,i,s,r,o,a){let l;if(e.side===nn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Ei,a),l===null)return null;co.copy(a),co.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(co);return c<t.near||c>t.far?null:{distance:c,point:co.clone(),object:n}}function uo(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,ro),n.getVertexPosition(l,oo),n.getVertexPosition(c,ao);const f=D0(n,e,t,i,ro,oo,ao,Ju);if(f){const d=new F;yn.getBarycoord(Ju,ro,oo,ao,d),s&&(f.uv=yn.getInterpolatedAttribute(s,a,l,c,d,new ze)),r&&(f.uv1=yn.getInterpolatedAttribute(r,a,l,c,d,new ze)),o&&(f.normal=yn.getInterpolatedAttribute(o,a,l,c,d,new F),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new F,materialIndex:0};yn.getNormal(ro,oo,ao,u.normal),f.face=u,f.barycoord=d}return f}class Or extends lt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],f=[],d=[];let u=0,p=0;_("z","y","x",-1,-1,i,t,e,o,r,0),_("z","y","x",1,-1,i,t,-e,o,r,1),_("x","z","y",1,1,e,i,t,s,o,2),_("x","z","y",1,-1,e,i,-t,s,o,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(d,2));function _(x,g,h,T,b,y,C,R,U,N,E){const M=y/U,P=C/N,z=y/2,Y=C/2,q=R/2,L=U+1,I=N+1;let W=0,H=0;const ee=new F;for(let ie=0;ie<I;ie++){const ge=ie*P-Y;for(let be=0;be<L;be++){const Ke=be*M-z;ee[x]=Ke*T,ee[g]=ge*b,ee[h]=q,c.push(ee.x,ee.y,ee.z),ee[x]=0,ee[g]=0,ee[h]=R>0?1:-1,f.push(ee.x,ee.y,ee.z),d.push(be/U),d.push(1-ie/N),W+=1}}for(let ie=0;ie<N;ie++)for(let ge=0;ge<U;ge++){const be=u+ge+L*ie,Ke=u+ge+L*(ie+1),Ze=u+(ge+1)+L*(ie+1),$e=u+(ge+1)+L*ie;l.push(be,Ke,$e),l.push(Ke,Ze,$e),H+=6}a.addGroup(p,H,E),p+=H,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Or(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Os(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function qt(n){const e={};for(let t=0;t<n.length;t++){const i=Os(n[t]);for(const s in i)e[s]=i[s]}return e}function L0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function hh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const Bs={clone:Os,merge:qt};var I0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $t extends Js{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I0,this.fragmentShader=U0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=L0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class ph extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const gi=new F,Qu=new ze,ed=new ze;class Mn extends ph{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gi.x,gi.y).multiplyScalar(-e/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gi.x,gi.y).multiplyScalar(-e/gi.z)}getViewSize(e,t){return this.getViewBounds(e,Qu,ed),t.subVectors(ed,Qu)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(_r*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const us=-90,ds=1;class z0 extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(us,ds,e,t);s.layers=this.layers,this.add(s);const r=new Mn(us,ds,e,t);r.layers=this.layers,this.add(r);const o=new Mn(us,ds,e,t);o.layers=this.layers,this.add(o);const a=new Mn(us,ds,e,t);a.layers=this.layers,this.add(a);const l=new Mn(us,ds,e,t);l.layers=this.layers,this.add(l);const c=new Mn(us,ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Vn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,f),e.setRenderTarget(d,u,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class mh extends Wt{constructor(e=[],t=ks,i,s,r,o,a,l,c,f){super(e,t,i,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class N0 extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new mh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Or(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:si});r.uniforms.tEquirect.value=t;const o=new zt(s,r),a=t.minFilter;return t.minFilter===Gi&&(t.minFilter=Gn),new z0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}class Vi extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const k0={type:"move"};class el{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,i),h=this._getHandJoint(c,x);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}const f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,_=.005;c.inputState.pinching&&u>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(k0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Vi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class jc{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=i}clone(){return new jc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class H0 extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class gh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gc,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Yt=new F;class Wn{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Dn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=at(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Dn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),i=at(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),i=at(i,this.array),s=at(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),i=at(i,this.array),s=at(s,this.array),r=at(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Wn(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class _h extends Js{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let fs;const rr=new F,hs=new F,ps=new F,ms=new ze,or=new ze,xh=new Mt,fo=new F,ar=new F,ho=new F,td=new ze,tl=new ze,nd=new ze;class F0 extends Zt{constructor(e=new _h){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new lt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new gh(t,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new Wn(i,3,0,!1)),fs.setAttribute("uv",new Wn(i,2,3,!1))}this.geometry=fs,this.material=e,this.center=new ze(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hs.setFromMatrixScale(this.matrixWorld),xh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hs.multiplyScalar(-ps.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;po(fo.set(-.5,-.5,0),ps,o,hs,s,r),po(ar.set(.5,-.5,0),ps,o,hs,s,r),po(ho.set(.5,.5,0),ps,o,hs,s,r),td.set(0,0),tl.set(1,0),nd.set(1,1);let a=e.ray.intersectTriangle(fo,ar,ho,!1,rr);if(a===null&&(po(ar.set(-.5,.5,0),ps,o,hs,s,r),tl.set(0,1),a=e.ray.intersectTriangle(fo,ho,ar,!1,rr),a===null))return;const l=e.ray.origin.distanceTo(rr);l<e.near||l>e.far||t.push({distance:l,point:rr.clone(),uv:yn.getInterpolation(rr,fo,ar,ho,td,tl,nd,new ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function po(n,e,t,i,s,r){ms.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(or.x=r*ms.x-s*ms.y,or.y=s*ms.x+r*ms.y):or.copy(ms),n.copy(e),n.x+=or.x,n.y+=or.y,n.applyMatrix4(xh)}const nl=new F,O0=new F,B0=new We;class Mi{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=nl.subVectors(i,t).cross(O0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(nl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||B0.getNormalMatrix(e),s=this.coplanarPoint(nl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Di=new js,G0=new ze(.5,.5),mo=new F;class vh{constructor(e=new Mi,t=new Mi,i=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vn,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],d=r[5],u=r[6],p=r[7],_=r[8],x=r[9],g=r[10],h=r[11],T=r[12],b=r[13],y=r[14],C=r[15];if(s[0].setComponents(c-o,p-f,h-_,C-T).normalize(),s[1].setComponents(c+o,p+f,h+_,C+T).normalize(),s[2].setComponents(c+a,p+d,h+x,C+b).normalize(),s[3].setComponents(c-a,p-d,h-x,C-b).normalize(),i)s[4].setComponents(l,u,g,y).normalize(),s[5].setComponents(c-l,p-u,h-g,C-y).normalize();else if(s[4].setComponents(c-l,p-u,h-g,C-y).normalize(),t===Vn)s[5].setComponents(c+l,p+u,h+g,C+y).normalize();else if(t===ra)s[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){Di.center.set(0,0,0);const t=G0.distanceTo(e.center);return Di.radius=.7071067811865476+t,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(mo.x=s.normal.x>0?e.max.x:e.min.x,mo.y=s.normal.y>0?e.max.y:e.min.y,mo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Jc extends Js{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const aa=new F,la=new F,id=new Mt,lr=new $c,go=new js,il=new F,sd=new F;class V0 extends Zt{constructor(e=new lt,t=new Jc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)aa.fromBufferAttribute(t,s-1),la.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=aa.distanceTo(la);e.setAttribute("lineDistance",new rt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),go.copy(i.boundingSphere),go.applyMatrix4(s),go.radius+=r,e.ray.intersectsSphere(go)===!1)return;id.copy(s).invert(),lr.copy(e.ray).applyMatrix4(id);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){const p=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let x=p,g=_-1;x<g;x+=c){const h=f.getX(x),T=f.getX(x+1),b=_o(this,e,lr,l,h,T,x);b&&t.push(b)}if(this.isLineLoop){const x=f.getX(_-1),g=f.getX(p),h=_o(this,e,lr,l,x,g,_-1);h&&t.push(h)}}else{const p=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let x=p,g=_-1;x<g;x+=c){const h=_o(this,e,lr,l,x,x+1,x);h&&t.push(h)}if(this.isLineLoop){const x=_o(this,e,lr,l,_-1,p,_-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function _o(n,e,t,i,s,r,o){const a=n.geometry.attributes.position;if(aa.fromBufferAttribute(a,s),la.fromBufferAttribute(a,r),t.distanceSqToSegment(aa,la,il,sd)>i)return;il.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(il);if(!(c<e.near||c>e.far))return{distance:c,point:sd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const rd=new F,od=new F;class Mh extends V0{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)rd.fromBufferAttribute(t,s),od.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+rd.distanceTo(od);e.setAttribute("lineDistance",new rt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ad extends Wt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=hn,this.minFilter=hn,this.generateMipmaps=!1,this.needsUpdate=!0}}class W0 extends Wt{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sh extends Wt{constructor(e,t,i=ji,s,r,o,a=hn,l=hn,c,f=Cr,d=1){if(f!==Cr&&f!==wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,s,r,o,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class yh extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Qc extends lt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const f=[],d=[],u=[],p=[];let _=0;const x=[],g=i/2;let h=0;T(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(p,2));function T(){const y=new F,C=new F;let R=0;const U=(t-e)/i;for(let N=0;N<=r;N++){const E=[],M=N/r,P=M*(t-e)+e;for(let z=0;z<=s;z++){const Y=z/s,q=Y*l+a,L=Math.sin(q),I=Math.cos(q);C.x=P*L,C.y=-M*i+g,C.z=P*I,d.push(C.x,C.y,C.z),y.set(L,U,I).normalize(),u.push(y.x,y.y,y.z),p.push(Y,1-M),E.push(_++)}x.push(E)}for(let N=0;N<s;N++)for(let E=0;E<r;E++){const M=x[E][N],P=x[E+1][N],z=x[E+1][N+1],Y=x[E][N+1];(e>0||E!==0)&&(f.push(M,P,Y),R+=3),(t>0||E!==r-1)&&(f.push(P,z,Y),R+=3)}c.addGroup(h,R,0),h+=R}function b(y){const C=_,R=new ze,U=new F;let N=0;const E=y===!0?e:t,M=y===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,g*M,0),u.push(0,M,0),p.push(.5,.5),_++;const P=_;for(let z=0;z<=s;z++){const q=z/s*l+a,L=Math.cos(q),I=Math.sin(q);U.x=E*I,U.y=g*M,U.z=E*L,d.push(U.x,U.y,U.z),u.push(0,M,0),R.x=L*.5+.5,R.y=I*.5*M+.5,p.push(R.x,R.y),_++}for(let z=0;z<s;z++){const Y=C+z,q=P+z;y===!0?f.push(q,q+1,Y):f.push(q+1,q,Y),N+=3}c.addGroup(h,N,y===!0?1:2),h+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class eu extends Qc{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new eu(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ba extends lt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,f=l+1,d=e/a,u=t/l,p=[],_=[],x=[],g=[];for(let h=0;h<f;h++){const T=h*u-o;for(let b=0;b<c;b++){const y=b*d-r;_.push(y,-T,0),x.push(0,0,1),g.push(b/a),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let T=0;T<a;T++){const b=T+c*h,y=T+c*(h+1),C=T+1+c*(h+1),R=T+1+c*h;p.push(b,y,R),p.push(y,C,R)}this.setIndex(p),this.setAttribute("position",new rt(_,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ba(e.width,e.height,e.widthSegments,e.heightSegments)}}class X0 extends lt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],i=new Set,s=new F,r=new F;if(e.index!==null){const o=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,f=l.length;c<f;++c){const d=l[c],u=d.start,p=d.count;for(let _=u,x=u+p;_<x;_+=3)for(let g=0;g<3;g++){const h=a.getX(_+g),T=a.getX(_+(g+1)%3);s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,T),ld(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){const f=3*a+c,d=3*a+(c+1)%3;s.fromBufferAttribute(o,f),r.fromBufferAttribute(o,d),ld(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new rt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function ld(n,e,t){const i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}class Y0 extends Js{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class q0 extends Js{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Eh extends ph{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class K0 extends lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class $0 extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Z0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class _c extends gh{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const cd=new Mt;class j0{constructor(e,t,i=0,s=1/0){this.ray=new $c(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Zc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cd),this}intersectObject(e,t=!0,i=[]){return xc(e,this,i,t),i.sort(ud),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)xc(e[s],this,i,t);return i.sort(ud),i}}function ud(n,e){return n.distance-e.distance}function xc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)xc(r[o],e,t,!0)}}const dd=new F,xo=new F,gs=new F,_s=new F,sl=new F,J0=new F,Q0=new F;class eg{constructor(e=new F,t=new F){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){dd.subVectors(e,this.start),xo.subVectors(this.end,this.start);const i=xo.dot(xo);let r=xo.dot(dd)/i;return t&&(r=Ge(r,0,1)),r}closestPointToPoint(e,t,i){const s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=J0,i=Q0){const s=10000000000000001e-32;let r,o;const a=this.start,l=e.start,c=this.end,f=e.end;gs.subVectors(c,a),_s.subVectors(f,l),sl.subVectors(a,l);const d=gs.dot(gs),u=_s.dot(_s),p=_s.dot(sl);if(d<=s&&u<=s)return t.copy(a),i.copy(l),t.sub(i),t.dot(t);if(d<=s)r=0,o=p/u,o=Ge(o,0,1);else{const _=gs.dot(sl);if(u<=s)o=0,r=Ge(-_/d,0,1);else{const x=gs.dot(_s),g=d*u-x*x;g!==0?r=Ge((x*p-_*u)/g,0,1):r=0,o=(x*r+p)/u,o<0?(o=0,r=Ge(-_/d,0,1)):o>1&&(o=1,r=Ge((x-_)/d,0,1))}}return t.copy(a).add(gs.multiplyScalar(r)),i.copy(l).add(_s.multiplyScalar(o)),t.sub(i),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class tg extends Mh{constructor(e=10,t=10,i=4473924,s=8947848){i=new qe(i),s=new qe(s);const r=t/2,o=e/t,a=e/2,l=[],c=[];for(let u=0,p=0,_=-a;u<=t;u++,_+=o){l.push(-a,0,_,a,0,_),l.push(_,0,-a,_,0,a);const x=u===r?i:s;x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3}const f=new lt;f.setAttribute("position",new rt(l,3)),f.setAttribute("color",new rt(c,3));const d=new Jc({vertexColors:!0,toneMapped:!1});super(f,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function fd(n,e,t,i){const s=ng(i);switch(t){case ih:return n*e;case rh:return n*e/s.components*s.byteLength;case Wc:return n*e/s.components*s.byteLength;case oh:return n*e*2/s.components*s.byteLength;case Xc:return n*e*2/s.components*s.byteLength;case sh:return n*e*3/s.components*s.byteLength;case Ln:return n*e*4/s.components*s.byteLength;case Yc:return n*e*4/s.components*s.byteLength;case Oo:case Bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Go:case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vl:case Xl:return Math.max(n,16)*Math.max(e,8)/4;case Gl:case Wl:return Math.max(n,8)*Math.max(e,8)/2;case Yl:case ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case jl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ec:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case tc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case nc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ic:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case sc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case rc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case oc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ac:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case lc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case cc:case uc:case dc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case fc:case hc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case pc:case mc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ng(n){switch(n){case zn:case Qf:return{byteLength:1,components:1};case Ar:case eh:case ri:return{byteLength:2,components:1};case Gc:case Vc:return{byteLength:2,components:4};case ji:case Bc:case ni:return{byteLength:4,components:1};case th:case nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oc);function Th(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ig(n){const e=new WeakMap;function t(a,l){const c=a.array,f=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,f),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const f=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,f);else{d.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<d.length;p++){const _=d[u],x=d[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++u,d[u]=x)}d.length=u+1;for(let p=0,_=d.length;p<_;p++){const x=d[p];n.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rg=`#ifdef USE_ALPHAHASH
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
#endif`,og=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ag=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ug=`#ifdef USE_AOMAP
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
#endif`,dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fg=`#ifdef USE_BATCHING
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
#endif`,hg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_g=`#ifdef USE_IRIDESCENCE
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
#endif`,xg=`#ifdef USE_BUMPMAP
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rg=`#define PI 3.141592653589793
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
} // validated`,Cg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wg=`vec3 transformedNormal = objectNormal;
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
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ng=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xg=`#ifdef USE_GRADIENTMAP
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
}`,Yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$g=`uniform bool receiveShadow;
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
#endif`,Zg=`#ifdef USE_ENVMAP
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
#endif`,jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t_=`PhysicalMaterial material;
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
#endif`,n_=`struct PhysicalMaterial {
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
}`,i_=`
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
#endif`,s_=`#if defined( RE_IndirectDiffuse )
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
#endif`,r_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h_=`#if defined( USE_POINTS_UV )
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
#endif`,p_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,__=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,x_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v_=`#ifdef USE_MORPHTARGETS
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
#endif`,M_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,y_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,A_=`#ifdef USE_NORMALMAP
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
#endif`,R_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G_=`float getShadowMask() {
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
}`,V_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W_=`#ifdef USE_SKINNING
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
#endif`,X_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y_=`#ifdef USE_SKINNING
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
#endif`,q_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j_=`#ifdef USE_TRANSMISSION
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
#endif`,J_=`#ifdef USE_TRANSMISSION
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ix=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sx=`uniform sampler2D t2D;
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ox=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`#include <common>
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
}`,ux=`#if DEPTH_PACKING == 3200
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
}`,dx=`#define DISTANCE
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
}`,fx=`#define DISTANCE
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`uniform float scale;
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
}`,gx=`uniform vec3 diffuse;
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
}`,_x=`#include <common>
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
}`,xx=`uniform vec3 diffuse;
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
}`,vx=`#define LAMBERT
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
}`,Mx=`#define LAMBERT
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
}`,Sx=`#define MATCAP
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
}`,yx=`#define MATCAP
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
}`,Ex=`#define NORMAL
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
}`,Tx=`#define NORMAL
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
}`,bx=`#define PHONG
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
}`,Ax=`#define PHONG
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
}`,Rx=`#define STANDARD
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
}`,Cx=`#define STANDARD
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
}`,wx=`#define TOON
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
}`,Px=`#define TOON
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
}`,Dx=`uniform float size;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Ix=`#include <common>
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
}`,Ux=`uniform vec3 color;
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
}`,zx=`uniform float rotation;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:sg,alphahash_pars_fragment:rg,alphamap_fragment:og,alphamap_pars_fragment:ag,alphatest_fragment:lg,alphatest_pars_fragment:cg,aomap_fragment:ug,aomap_pars_fragment:dg,batching_pars_vertex:fg,batching_vertex:hg,begin_vertex:pg,beginnormal_vertex:mg,bsdfs:gg,iridescence_fragment:_g,bumpmap_pars_fragment:xg,clipping_planes_fragment:vg,clipping_planes_pars_fragment:Mg,clipping_planes_pars_vertex:Sg,clipping_planes_vertex:yg,color_fragment:Eg,color_pars_fragment:Tg,color_pars_vertex:bg,color_vertex:Ag,common:Rg,cube_uv_reflection_fragment:Cg,defaultnormal_vertex:wg,displacementmap_pars_vertex:Pg,displacementmap_vertex:Dg,emissivemap_fragment:Lg,emissivemap_pars_fragment:Ig,colorspace_fragment:Ug,colorspace_pars_fragment:zg,envmap_fragment:Ng,envmap_common_pars_fragment:kg,envmap_pars_fragment:Hg,envmap_pars_vertex:Fg,envmap_physical_pars_fragment:Zg,envmap_vertex:Og,fog_vertex:Bg,fog_pars_vertex:Gg,fog_fragment:Vg,fog_pars_fragment:Wg,gradientmap_pars_fragment:Xg,lightmap_pars_fragment:Yg,lights_lambert_fragment:qg,lights_lambert_pars_fragment:Kg,lights_pars_begin:$g,lights_toon_fragment:jg,lights_toon_pars_fragment:Jg,lights_phong_fragment:Qg,lights_phong_pars_fragment:e_,lights_physical_fragment:t_,lights_physical_pars_fragment:n_,lights_fragment_begin:i_,lights_fragment_maps:s_,lights_fragment_end:r_,logdepthbuf_fragment:o_,logdepthbuf_pars_fragment:a_,logdepthbuf_pars_vertex:l_,logdepthbuf_vertex:c_,map_fragment:u_,map_pars_fragment:d_,map_particle_fragment:f_,map_particle_pars_fragment:h_,metalnessmap_fragment:p_,metalnessmap_pars_fragment:m_,morphinstance_vertex:g_,morphcolor_vertex:__,morphnormal_vertex:x_,morphtarget_pars_vertex:v_,morphtarget_vertex:M_,normal_fragment_begin:S_,normal_fragment_maps:y_,normal_pars_fragment:E_,normal_pars_vertex:T_,normal_vertex:b_,normalmap_pars_fragment:A_,clearcoat_normal_fragment_begin:R_,clearcoat_normal_fragment_maps:C_,clearcoat_pars_fragment:w_,iridescence_pars_fragment:P_,opaque_fragment:D_,packing:L_,premultiplied_alpha_fragment:I_,project_vertex:U_,dithering_fragment:z_,dithering_pars_fragment:N_,roughnessmap_fragment:k_,roughnessmap_pars_fragment:H_,shadowmap_pars_fragment:F_,shadowmap_pars_vertex:O_,shadowmap_vertex:B_,shadowmask_pars_fragment:G_,skinbase_vertex:V_,skinning_pars_vertex:W_,skinning_vertex:X_,skinnormal_vertex:Y_,specularmap_fragment:q_,specularmap_pars_fragment:K_,tonemapping_fragment:$_,tonemapping_pars_fragment:Z_,transmission_fragment:j_,transmission_pars_fragment:J_,uv_pars_fragment:Q_,uv_pars_vertex:ex,uv_vertex:tx,worldpos_vertex:nx,background_vert:ix,background_frag:sx,backgroundCube_vert:rx,backgroundCube_frag:ox,cube_vert:ax,cube_frag:lx,depth_vert:cx,depth_frag:ux,distanceRGBA_vert:dx,distanceRGBA_frag:fx,equirect_vert:hx,equirect_frag:px,linedashed_vert:mx,linedashed_frag:gx,meshbasic_vert:_x,meshbasic_frag:xx,meshlambert_vert:vx,meshlambert_frag:Mx,meshmatcap_vert:Sx,meshmatcap_frag:yx,meshnormal_vert:Ex,meshnormal_frag:Tx,meshphong_vert:bx,meshphong_frag:Ax,meshphysical_vert:Rx,meshphysical_frag:Cx,meshtoon_vert:wx,meshtoon_frag:Px,points_vert:Dx,points_frag:Lx,shadow_vert:Ix,shadow_frag:Ux,sprite_vert:zx,sprite_frag:Nx},he={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Qt={basic:{uniforms:qt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:qt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new qe(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:qt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:qt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:qt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new qe(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:qt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:qt([he.points,he.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:qt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:qt([he.common,he.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:qt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:qt([he.sprite,he.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:qt([he.common,he.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:qt([he.lights,he.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Qt.physical={uniforms:qt([Qt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const vo={r:0,b:0,g:0},Li=new ci,kx=new Mt;function Hx(n,e,t,i,s,r,o){const a=new qe(0);let l=r===!0?0:1,c,f,d=null,u=0,p=null;function _(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function x(b){let y=!1;const C=_(b);C===null?h(a,l):C&&C.isColor&&(h(C,1),y=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,y){const C=_(y);C&&(C.isCubeTexture||C.mapping===Ta)?(f===void 0&&(f=new zt(new Or(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Os(Qt.backgroundCube.uniforms),vertexShader:Qt.backgroundCube.vertexShader,fragmentShader:Qt.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(R,U,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Li.copy(y.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),f.material.uniforms.envMap.value=C,f.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(kx.makeRotationFromEuler(Li)),f.material.toneMapped=nt.getTransfer(C.colorSpace)!==ut,(d!==C||u!==C.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,d=C,u=C.version,p=n.toneMapping),f.layers.enableAll(),b.unshift(f,f.geometry,f.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new zt(new ba(2,2),new $t({name:"BackgroundMaterial",uniforms:Os(Qt.background.uniforms),vertexShader:Qt.background.vertexShader,fragmentShader:Qt.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=nt.getTransfer(C.colorSpace)!==ut,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(d!==C||u!==C.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=C,u=C.version,p=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function h(b,y){b.getRGB(vo,hh(n)),i.buffers.color.setClear(vo.r,vo.g,vo.b,y,o)}function T(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,h(a,l)},render:x,addToRenderList:g,dispose:T}}function Fx(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(M,P,z,Y,q){let L=!1;const I=d(Y,z,P);r!==I&&(r=I,c(r.object)),L=p(M,Y,z,q),L&&_(M,Y,z,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,y(M,P,z,Y),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function f(M){return n.deleteVertexArray(M)}function d(M,P,z){const Y=z.wireframe===!0;let q=i[M.id];q===void 0&&(q={},i[M.id]=q);let L=q[P.id];L===void 0&&(L={},q[P.id]=L);let I=L[Y];return I===void 0&&(I=u(l()),L[Y]=I),I}function u(M){const P=[],z=[],Y=[];for(let q=0;q<t;q++)P[q]=0,z[q]=0,Y[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:Y,object:M,attributes:{},index:null}}function p(M,P,z,Y){const q=r.attributes,L=P.attributes;let I=0;const W=z.getAttributes();for(const H in W)if(W[H].location>=0){const ie=q[H];let ge=L[H];if(ge===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ge=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ge=M.instanceColor)),ie===void 0||ie.attribute!==ge||ge&&ie.data!==ge.data)return!0;I++}return r.attributesNum!==I||r.index!==Y}function _(M,P,z,Y){const q={},L=P.attributes;let I=0;const W=z.getAttributes();for(const H in W)if(W[H].location>=0){let ie=L[H];ie===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor));const ge={};ge.attribute=ie,ie&&ie.data&&(ge.data=ie.data),q[H]=ge,I++}r.attributes=q,r.attributesNum=I,r.index=Y}function x(){const M=r.newAttributes;for(let P=0,z=M.length;P<z;P++)M[P]=0}function g(M){h(M,0)}function h(M,P){const z=r.newAttributes,Y=r.enabledAttributes,q=r.attributeDivisors;z[M]=1,Y[M]===0&&(n.enableVertexAttribArray(M),Y[M]=1),q[M]!==P&&(n.vertexAttribDivisor(M,P),q[M]=P)}function T(){const M=r.newAttributes,P=r.enabledAttributes;for(let z=0,Y=P.length;z<Y;z++)P[z]!==M[z]&&(n.disableVertexAttribArray(z),P[z]=0)}function b(M,P,z,Y,q,L,I){I===!0?n.vertexAttribIPointer(M,P,z,q,L):n.vertexAttribPointer(M,P,z,Y,q,L)}function y(M,P,z,Y){x();const q=Y.attributes,L=z.getAttributes(),I=P.defaultAttributeValues;for(const W in L){const H=L[W];if(H.location>=0){let ee=q[W];if(ee===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(ee=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(ee=M.instanceColor)),ee!==void 0){const ie=ee.normalized,ge=ee.itemSize,be=e.get(ee);if(be===void 0)continue;const Ke=be.buffer,Ze=be.type,$e=be.bytesPerElement,j=Ze===n.INT||Ze===n.UNSIGNED_INT||ee.gpuType===Bc;if(ee.isInterleavedBufferAttribute){const ne=ee.data,Ee=ne.stride,m=ee.offset;if(ne.isInstancedInterleavedBuffer){for(let D=0;D<H.locationSize;D++)h(H.location+D,ne.meshPerAttribute);M.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let D=0;D<H.locationSize;D++)g(H.location+D);n.bindBuffer(n.ARRAY_BUFFER,Ke);for(let D=0;D<H.locationSize;D++)b(H.location+D,ge/H.locationSize,Ze,ie,Ee*$e,(m+ge/H.locationSize*D)*$e,j)}else{if(ee.isInstancedBufferAttribute){for(let ne=0;ne<H.locationSize;ne++)h(H.location+ne,ee.meshPerAttribute);M.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ne=0;ne<H.locationSize;ne++)g(H.location+ne);n.bindBuffer(n.ARRAY_BUFFER,Ke);for(let ne=0;ne<H.locationSize;ne++)b(H.location+ne,ge/H.locationSize,Ze,ie,ge*$e,ge/H.locationSize*ne*$e,j)}}else if(I!==void 0){const ie=I[W];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(H.location,ie);break;case 3:n.vertexAttrib3fv(H.location,ie);break;case 4:n.vertexAttrib4fv(H.location,ie);break;default:n.vertexAttrib1fv(H.location,ie)}}}}T()}function C(){N();for(const M in i){const P=i[M];for(const z in P){const Y=P[z];for(const q in Y)f(Y[q].object),delete Y[q];delete P[z]}delete i[M]}}function R(M){if(i[M.id]===void 0)return;const P=i[M.id];for(const z in P){const Y=P[z];for(const q in Y)f(Y[q].object),delete Y[q];delete P[z]}delete i[M.id]}function U(M){for(const P in i){const z=i[P];if(z[M.id]===void 0)continue;const Y=z[M.id];for(const q in Y)f(Y[q].object),delete Y[q];delete z[M.id]}}function N(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:U,initAttributes:x,enableAttribute:g,disableUnusedAttributes:T}}function Ox(n,e,t){let i;function s(c){i=c}function r(c,f){n.drawArrays(i,c,f),t.update(f,i,1)}function o(c,f,d){d!==0&&(n.drawArraysInstanced(i,c,f,d),t.update(f,i,d))}function a(c,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,d);let p=0;for(let _=0;_<d;_++)p+=f[_];t.update(p,i,1)}function l(c,f,d,u){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)o(c[_],f[_],u[_]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,f,0,u,0,d);let _=0;for(let x=0;x<d;x++)_+=f[x]*u[x];t.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Bx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(U){return!(U!==Ln&&i.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(U){const N=U===ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==zn&&i.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==ni&&!N)}function l(U){if(U==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=_>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:C,maxSamples:R}}function Gx(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Mi,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,p){const _=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,h=n.get(d);if(!s||_===null||_.length===0||r&&!g)r?f(null):c();else{const T=r?0:i,b=T*4;let y=h.clippingState||null;l.value=y,y=f(_,u,b,p);for(let C=0;C!==b;++C)y[C]=t[C];h.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,p,_){const x=d!==null?d.length:0;let g=null;if(x!==0){if(g=l.value,_!==!0||g===null){const h=p+x*4,T=u.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<h)&&(g=new Float32Array(h));for(let b=0,y=p;b!==x;++b,y+=4)o.copy(d[b]).applyMatrix4(T,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Vx(n){let e=new WeakMap;function t(o,a){return a===Hl?o.mapping=ks:a===Fl&&(o.mapping=Hs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Hl||a===Fl)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new N0(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const ys=4,hd=[.125,.215,.35,.446,.526,.582],ki=20,rl=new Eh,pd=new qe;let ol=null,al=0,ll=0,cl=!1;const zi=(1+Math.sqrt(5))/2,xs=1/zi,md=[new F(-zi,xs,0),new F(zi,xs,0),new F(-xs,0,zi),new F(xs,0,zi),new F(0,zi,-xs),new F(0,zi,xs),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Wx=new F;class gd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=Wx}=r;ol=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ol,al,ll),this._renderer.xr.enabled=cl,e.scissorTest=!1,Mo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ks||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ol=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:ri,format:Ln,colorSpace:Fs,depthBuffer:!1},s=_d(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_d(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xx(r)),this._blurMaterial=Yx(r,e,t)}return s}_compileMaterial(e){const t=new zt(this._lodPlanes[0],e);this._renderer.compile(t,rl)}_sceneToCubeUV(e,t,i,s,r){const l=new Mn(90,1,t,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(pd),d.toneMapping=yi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const x=new ui({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),g=new zt(new Or,x);let h=!1;const T=e.background;T?T.isColor&&(x.color.copy(T),e.background=null,h=!0):(x.color.copy(pd),h=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[b],r.y,r.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[b]));const C=this._cubeSize;Mo(s,y*C,b>2?C:0,C,C),d.setRenderTarget(s),h&&d.render(g,l),d.render(e,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=p,d.autoClear=u,e.background=T}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===ks||e.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xd());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Mo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,rl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=md[(s-r-1)%md.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,d=new zt(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ki-1),x=r/_,g=isFinite(r)?1+Math.floor(f*x):ki;g>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ki}`);const h=[];let T=0;for(let U=0;U<ki;++U){const N=U/x,E=Math.exp(-N*N/2);h.push(E),U===0?T+=E:U<g&&(T+=2*E)}for(let U=0;U<h.length;U++)h[U]=h[U]/T;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=h,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:b}=this;u.dTheta.value=_,u.mipInt.value=b-i;const y=this._sizeLods[s],C=3*y*(s>b-ys?s-b+ys:0),R=4*(this._cubeSize-y);Mo(t,C,R,3*y,2*y),l.setRenderTarget(t),l.render(d,rl)}}function Xx(n){const e=[],t=[],i=[];let s=n;const r=n-ys+1+hd.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-ys?l=hd[o-n+ys-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),f=-c,d=1+c,u=[f,f,d,f,d,d,f,f,d,d,f,d],p=6,_=6,x=3,g=2,h=1,T=new Float32Array(x*_*p),b=new Float32Array(g*_*p),y=new Float32Array(h*_*p);for(let R=0;R<p;R++){const U=R%3*2/3-1,N=R>2?0:-1,E=[U,N,0,U+2/3,N,0,U+2/3,N+1,0,U,N,0,U+2/3,N+1,0,U,N+1,0];T.set(E,x*_*R),b.set(u,g*_*R);const M=[R,R,R,R,R,R];y.set(M,h*_*R)}const C=new lt;C.setAttribute("position",new mn(T,x)),C.setAttribute("uv",new mn(b,g)),C.setAttribute("faceIndex",new mn(y,h)),e.push(C),s>ys&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function _d(n,e,t){const i=new pn(n,e,t);return i.texture.mapping=Ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Mo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Yx(n,e,t){const i=new Float32Array(ki),s=new F(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tu(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function xd(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tu(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function vd(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function tu(){return`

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
	`}function qx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Hl||l===Fl,f=l===ks||l===Hs;if(c||f){let d=e.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new gd(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const p=a.image;return c&&p&&p.height>0||f&&p&&s(p)?(t===null&&(t=new gd(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Kx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Dr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function $x(n,e,t,i){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const _ in u.attributes)e.remove(u.attributes[_]);u.removeEventListener("dispose",o),delete s[u.id];const p=r.get(u);p&&(e.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const p in u)e.update(u[p],n.ARRAY_BUFFER)}function c(d){const u=[],p=d.index,_=d.attributes.position;let x=0;if(p!==null){const T=p.array;x=p.version;for(let b=0,y=T.length;b<y;b+=3){const C=T[b+0],R=T[b+1],U=T[b+2];u.push(C,R,R,U,U,C)}}else if(_!==void 0){const T=_.array;x=_.version;for(let b=0,y=T.length/3-1;b<y;b+=3){const C=b+0,R=b+1,U=b+2;u.push(C,R,R,U,U,C)}}else return;const g=new(lh(u)?fh:dh)(u,1);g.version=x;const h=r.get(d);h&&e.remove(h),r.set(d,g)}function f(d){const u=r.get(d);if(u){const p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:f}}function Zx(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){n.drawElements(i,p,r,u*o),t.update(p,i,1)}function c(u,p,_){_!==0&&(n.drawElementsInstanced(i,p,r,u*o,_),t.update(p,i,_))}function f(u,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,_);let g=0;for(let h=0;h<_;h++)g+=p[h];t.update(g,i,1)}function d(u,p,_,x){if(_===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let h=0;h<u.length;h++)c(u[h]/o,p[h],x[h]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,x,0,_);let h=0;for(let T=0;T<_;T++)h+=p[T]*x[T];t.update(h,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function jx(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Jx(n,e,t){const i=new WeakMap,s=new pt;function r(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0;let u=i.get(a);if(u===void 0||u.count!==d){let E=function(){U.dispose(),i.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],T=a.morphAttributes.color||[];let b=0;p===!0&&(b=1),_===!0&&(b=2),x===!0&&(b=3);let y=a.attributes.position.count*b,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const R=new Float32Array(y*C*4*d),U=new ch(R,y,C,d);U.type=ni,U.needsUpdate=!0;const N=b*4;for(let M=0;M<d;M++){const P=g[M],z=h[M],Y=T[M],q=y*C*4*M;for(let L=0;L<P.count;L++){const I=L*N;p===!0&&(s.fromBufferAttribute(P,L),R[q+I+0]=s.x,R[q+I+1]=s.y,R[q+I+2]=s.z,R[q+I+3]=0),_===!0&&(s.fromBufferAttribute(z,L),R[q+I+4]=s.x,R[q+I+5]=s.y,R[q+I+6]=s.z,R[q+I+7]=0),x===!0&&(s.fromBufferAttribute(Y,L),R[q+I+8]=s.x,R[q+I+9]=s.y,R[q+I+10]=s.z,R[q+I+11]=Y.itemSize===4?s.w:1)}}u={count:d,texture:U,size:new ze(y,C)},i.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];const _=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Qx(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,f=l.geometry,d=e.get(l,f);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const bh=new Wt,Md=new Sh(1,1),Ah=new ch,Rh=new M0,Ch=new mh,Sd=[],yd=[],Ed=new Float32Array(16),Td=new Float32Array(9),bd=new Float32Array(4);function Qs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Sd[s];if(r===void 0&&(r=new Float32Array(s),Sd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Lt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function It(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Aa(n,e){let t=yd[e];t===void 0&&(t=new Int32Array(e),yd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ev(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function tv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),It(t,e)}}function nv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),It(t,e)}}function iv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(this.addr,e),It(t,e)}}function sv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,i))return;bd.set(i),n.uniformMatrix2fv(this.addr,!1,bd),It(t,i)}}function rv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,i))return;Td.set(i),n.uniformMatrix3fv(this.addr,!1,Td),It(t,i)}}function ov(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,i))return;Ed.set(i),n.uniformMatrix4fv(this.addr,!1,Ed),It(t,i)}}function av(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function lv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),It(t,e)}}function cv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(this.addr,e),It(t,e)}}function uv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),It(t,e)}}function dv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function fv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),It(t,e)}}function hv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),It(t,e)}}function pv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4uiv(this.addr,e),It(t,e)}}function mv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Md.compareFunction=ah,r=Md):r=bh,t.setTexture2D(e||r,s)}function gv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Rh,s)}function _v(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Ch,s)}function xv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ah,s)}function vv(n){switch(n){case 5126:return ev;case 35664:return tv;case 35665:return nv;case 35666:return iv;case 35674:return sv;case 35675:return rv;case 35676:return ov;case 5124:case 35670:return av;case 35667:case 35671:return lv;case 35668:case 35672:return cv;case 35669:case 35673:return uv;case 5125:return dv;case 36294:return fv;case 36295:return hv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return _v;case 36289:case 36303:case 36311:case 36292:return xv}}function Mv(n,e){n.uniform1fv(this.addr,e)}function Sv(n,e){const t=Qs(e,this.size,2);n.uniform2fv(this.addr,t)}function yv(n,e){const t=Qs(e,this.size,3);n.uniform3fv(this.addr,t)}function Ev(n,e){const t=Qs(e,this.size,4);n.uniform4fv(this.addr,t)}function Tv(n,e){const t=Qs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function bv(n,e){const t=Qs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Av(n,e){const t=Qs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Rv(n,e){n.uniform1iv(this.addr,e)}function Cv(n,e){n.uniform2iv(this.addr,e)}function wv(n,e){n.uniform3iv(this.addr,e)}function Pv(n,e){n.uniform4iv(this.addr,e)}function Dv(n,e){n.uniform1uiv(this.addr,e)}function Lv(n,e){n.uniform2uiv(this.addr,e)}function Iv(n,e){n.uniform3uiv(this.addr,e)}function Uv(n,e){n.uniform4uiv(this.addr,e)}function zv(n,e,t){const i=this.cache,s=e.length,r=Aa(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||bh,r[o])}function Nv(n,e,t){const i=this.cache,s=e.length,r=Aa(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Rh,r[o])}function kv(n,e,t){const i=this.cache,s=e.length,r=Aa(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ch,r[o])}function Hv(n,e,t){const i=this.cache,s=e.length,r=Aa(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ah,r[o])}function Fv(n){switch(n){case 5126:return Mv;case 35664:return Sv;case 35665:return yv;case 35666:return Ev;case 35674:return Tv;case 35675:return bv;case 35676:return Av;case 5124:case 35670:return Rv;case 35667:case 35671:return Cv;case 35668:case 35672:return wv;case 35669:case 35673:return Pv;case 5125:return Dv;case 36294:return Lv;case 36295:return Iv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return Hv}}class Ov{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vv(t.type)}}class Bv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fv(t.type)}}class Gv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const ul=/(\w+)(\])?(\[|\.)?/g;function Ad(n,e){n.seq.push(e),n.map[e.id]=e}function Vv(n,e,t){const i=n.name,s=i.length;for(ul.lastIndex=0;;){const r=ul.exec(i),o=ul.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ad(t,c===void 0?new Ov(a,n,e):new Bv(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Gv(a),Ad(t,d)),t=d}}}class Wo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Vv(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function Rd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Wv=37297;let Xv=0;function Yv(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Cd=new We;function qv(n){nt._getMatrix(Cd,nt.workingColorSpace,n);const e=`mat3( ${Cd.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case sa:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function wd(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Yv(n.getShaderSource(e),a)}else return r}function Kv(n,e){const t=qv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $v(n,e){let t;switch(e){case Dm:t="Linear";break;case Lm:t="Reinhard";break;case Im:t="Cineon";break;case Um:t="ACESFilmic";break;case Nm:t="AgX";break;case km:t="Neutral";break;case zm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const So=new F;function Zv(){nt.getLuminanceCoefficients(So);const n=So.x.toFixed(4),e=So.y.toFixed(4),t=So.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function Jv(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Qv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function pr(n){return n!==""}function Pd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const eM=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(n){return n.replace(eM,nM)}const tM=new Map;function nM(n,e){let t=Xe[e];if(t===void 0){const i=tM.get(e);if(i!==void 0)t=Xe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return vc(t)}const iM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ld(n){return n.replace(iM,sM)}function sM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Id(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function rM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Zf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===um?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Jn&&(e="SHADOWMAP_TYPE_VSM"),e}function oM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ks:case Hs:e="ENVMAP_TYPE_CUBE";break;case Ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function aM(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Hs&&(e="ENVMAP_MODE_REFRACTION"),e}function lM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case jf:e="ENVMAP_BLENDING_MULTIPLY";break;case wm:e="ENVMAP_BLENDING_MIX";break;case Pm:e="ENVMAP_BLENDING_ADD";break}return e}function cM(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function uM(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=rM(t),c=oM(t),f=aM(t),d=lM(t),u=cM(t),p=jv(t),_=Jv(r),x=s.createProgram();let g,h,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(pr).join(`
`),g.length>0&&(g+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(pr).join(`
`),h.length>0&&(h+=`
`)):(g=[Id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),h=[Id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?Xe.tonemapping_pars_fragment:"",t.toneMapping!==yi?$v("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Kv("linearToOutputTexel",t.outputColorSpace),Zv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pr).join(`
`)),o=vc(o),o=Pd(o,t),o=Dd(o,t),a=vc(a),a=Pd(a,t),a=Dd(a,t),o=Ld(o),a=Ld(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,h=["#define varying in",t.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const b=T+g+o,y=T+h+a,C=Rd(s,s.VERTEX_SHADER,b),R=Rd(s,s.FRAGMENT_SHADER,y);s.attachShader(x,C),s.attachShader(x,R),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function U(P){if(n.debug.checkShaderErrors){const z=s.getProgramInfoLog(x)||"",Y=s.getShaderInfoLog(C)||"",q=s.getShaderInfoLog(R)||"",L=z.trim(),I=Y.trim(),W=q.trim();let H=!0,ee=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,C,R);else{const ie=wd(s,C,"vertex"),ge=wd(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+ie+`
`+ge)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(I===""||W==="")&&(ee=!1);ee&&(P.diagnostics={runnable:H,programLog:L,vertexShader:{log:I,prefix:g},fragmentShader:{log:W,prefix:h}})}s.deleteShader(C),s.deleteShader(R),N=new Wo(s,x),E=Qv(s,x)}let N;this.getUniforms=function(){return N===void 0&&U(this),N};let E;this.getAttributes=function(){return E===void 0&&U(this),E};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Wv)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=R,this}let dM=0;class fM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new hM(e),t.set(e,i)),i}}class hM{constructor(e){this.id=dM++,this.code=e,this.usedTimes=0}}function pM(n,e,t,i,s,r,o){const a=new Zc,l=new fM,c=new Set,f=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,M,P,z,Y){const q=z.fog,L=Y.geometry,I=E.isMeshStandardMaterial?z.environment:null,W=(E.isMeshStandardMaterial?t:e).get(E.envMap||I),H=W&&W.mapping===Ta?W.image.height:null,ee=_[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const ie=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ge=ie!==void 0?ie.length:0;let be=0;L.morphAttributes.position!==void 0&&(be=1),L.morphAttributes.normal!==void 0&&(be=2),L.morphAttributes.color!==void 0&&(be=3);let Ke,Ze,$e,j;if(ee){const st=Qt[ee];Ke=st.vertexShader,Ze=st.fragmentShader}else Ke=E.vertexShader,Ze=E.fragmentShader,l.update(E),$e=l.getVertexShaderID(E),j=l.getFragmentShaderID(E);const ne=n.getRenderTarget(),Ee=n.state.buffers.depth.getReversed(),m=Y.isInstancedMesh===!0,D=Y.isBatchedMesh===!0,O=!!E.map,Q=!!E.matcap,A=!!W,pe=!!E.aoMap,me=!!E.lightMap,Me=!!E.bumpMap,de=!!E.normalMap,ot=!!E.displacementMap,Ae=!!E.emissiveMap,Oe=!!E.metalnessMap,yt=!!E.roughnessMap,_t=E.anisotropy>0,w=E.clearcoat>0,v=E.dispersion>0,X=E.iridescence>0,J=E.sheen>0,se=E.transmission>0,Z=_t&&!!E.anisotropyMap,Ie=w&&!!E.clearcoatMap,ue=w&&!!E.clearcoatNormalMap,Pe=w&&!!E.clearcoatRoughnessMap,De=X&&!!E.iridescenceMap,ae=X&&!!E.iridescenceThicknessMap,ve=J&&!!E.sheenColorMap,He=J&&!!E.sheenRoughnessMap,Le=!!E.specularMap,_e=!!E.specularColorMap,Ve=!!E.specularIntensityMap,k=se&&!!E.transmissionMap,le=se&&!!E.thicknessMap,fe=!!E.gradientMap,Te=!!E.alphaMap,re=E.alphaTest>0,te=!!E.alphaHash,we=!!E.extensions;let Be=yi;E.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Be=n.toneMapping);const ft={shaderID:ee,shaderType:E.type,shaderName:E.name,vertexShader:Ke,fragmentShader:Ze,defines:E.defines,customVertexShaderID:$e,customFragmentShaderID:j,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:D,batchingColor:D&&Y._colorsTexture!==null,instancing:m,instancingColor:m&&Y.instanceColor!==null,instancingMorph:m&&Y.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Fs,alphaToCoverage:!!E.alphaToCoverage,map:O,matcap:Q,envMap:A,envMapMode:A&&W.mapping,envMapCubeUVHeight:H,aoMap:pe,lightMap:me,bumpMap:Me,normalMap:de,displacementMap:u&&ot,emissiveMap:Ae,normalMapObjectSpace:de&&E.normalMapType===Gm,normalMapTangentSpace:de&&E.normalMapType===Bm,metalnessMap:Oe,roughnessMap:yt,anisotropy:_t,anisotropyMap:Z,clearcoat:w,clearcoatMap:Ie,clearcoatNormalMap:ue,clearcoatRoughnessMap:Pe,dispersion:v,iridescence:X,iridescenceMap:De,iridescenceThicknessMap:ae,sheen:J,sheenColorMap:ve,sheenRoughnessMap:He,specularMap:Le,specularColorMap:_e,specularIntensityMap:Ve,transmission:se,transmissionMap:k,thicknessMap:le,gradientMap:fe,opaque:E.transparent===!1&&E.blending===Ds&&E.alphaToCoverage===!1,alphaMap:Te,alphaTest:re,alphaHash:te,combine:E.combine,mapUv:O&&x(E.map.channel),aoMapUv:pe&&x(E.aoMap.channel),lightMapUv:me&&x(E.lightMap.channel),bumpMapUv:Me&&x(E.bumpMap.channel),normalMapUv:de&&x(E.normalMap.channel),displacementMapUv:ot&&x(E.displacementMap.channel),emissiveMapUv:Ae&&x(E.emissiveMap.channel),metalnessMapUv:Oe&&x(E.metalnessMap.channel),roughnessMapUv:yt&&x(E.roughnessMap.channel),anisotropyMapUv:Z&&x(E.anisotropyMap.channel),clearcoatMapUv:Ie&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:ue&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:He&&x(E.sheenRoughnessMap.channel),specularMapUv:Le&&x(E.specularMap.channel),specularColorMapUv:_e&&x(E.specularColorMap.channel),specularIntensityMapUv:Ve&&x(E.specularIntensityMap.channel),transmissionMapUv:k&&x(E.transmissionMap.channel),thicknessMapUv:le&&x(E.thicknessMap.channel),alphaMapUv:Te&&x(E.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(de||_t),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!L.attributes.uv&&(O||Te),fog:!!q,useFog:E.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ee,skinning:Y.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:be,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Be,decodeVideoTexture:O&&E.map.isVideoTexture===!0&&nt.getTransfer(E.map.colorSpace)===ut,decodeVideoTextureEmissive:Ae&&E.emissiveMap.isVideoTexture===!0&&nt.getTransfer(E.emissiveMap.colorSpace)===ut,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===tn,flipSided:E.side===nn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:we&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&E.extensions.multiDraw===!0||D)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function h(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const P in E.defines)M.push(P),M.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(T(M,E),b(M,E),M.push(n.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function T(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function b(E,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),E.push(a.mask)}function y(E){const M=_[E.type];let P;if(M){const z=Qt[M];P=Bs.clone(z.uniforms)}else P=E.uniforms;return P}function C(E,M){let P;for(let z=0,Y=f.length;z<Y;z++){const q=f[z];if(q.cacheKey===M){P=q,++P.usedTimes;break}}return P===void 0&&(P=new uM(n,M,E,r),f.push(P)),P}function R(E){if(--E.usedTimes===0){const M=f.indexOf(E);f[M]=f[f.length-1],f.pop(),E.destroy()}}function U(E){l.remove(E)}function N(){l.dispose()}return{getParameters:g,getProgramCacheKey:h,getUniforms:y,acquireProgram:C,releaseProgram:R,releaseShaderCache:U,programs:f,dispose:N}}function mM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function gM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ud(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function zd(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,u,p,_,x,g){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:u,material:p,groupOrder:_,renderOrder:d.renderOrder,z:x,group:g},n[e]=h):(h.id=d.id,h.object=d,h.geometry=u,h.material=p,h.groupOrder=_,h.renderOrder=d.renderOrder,h.z=x,h.group=g),e++,h}function a(d,u,p,_,x,g){const h=o(d,u,p,_,x,g);p.transmission>0?i.push(h):p.transparent===!0?s.push(h):t.push(h)}function l(d,u,p,_,x,g){const h=o(d,u,p,_,x,g);p.transmission>0?i.unshift(h):p.transparent===!0?s.unshift(h):t.unshift(h)}function c(d,u){t.length>1&&t.sort(d||gM),i.length>1&&i.sort(u||Ud),s.length>1&&s.sort(u||Ud)}function f(){for(let d=e,u=n.length;d<u;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function _M(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new zd,n.set(i,[o])):s>=r.length?(o=new zd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function xM(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new qe};break;case"SpotLight":t={position:new F,direction:new F,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function vM(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let MM=0;function SM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yM(n){const e=new xM,t=vM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const s=new F,r=new Mt,o=new Mt;function a(c){let f=0,d=0,u=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let p=0,_=0,x=0,g=0,h=0,T=0,b=0,y=0,C=0,R=0,U=0;c.sort(SM);for(let E=0,M=c.length;E<M;E++){const P=c[E],z=P.color,Y=P.intensity,q=P.distance,L=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=z.r*Y,d+=z.g*Y,u+=z.b*Y;else if(P.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(P.sh.coefficients[I],Y);U++}else if(P.isDirectionalLight){const I=e.get(P);if(I.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const W=P.shadow,H=t.get(P);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=L,i.directionalShadowMatrix[p]=P.shadow.matrix,T++}i.directional[p]=I,p++}else if(P.isSpotLight){const I=e.get(P);I.position.setFromMatrixPosition(P.matrixWorld),I.color.copy(z).multiplyScalar(Y),I.distance=q,I.coneCos=Math.cos(P.angle),I.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),I.decay=P.decay,i.spot[x]=I;const W=P.shadow;if(P.map&&(i.spotLightMap[C]=P.map,C++,W.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[x]=W.matrix,P.castShadow){const H=t.get(P);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=L,y++}x++}else if(P.isRectAreaLight){const I=e.get(P);I.color.copy(z).multiplyScalar(Y),I.halfWidth.set(P.width*.5,0,0),I.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=I,g++}else if(P.isPointLight){const I=e.get(P);if(I.color.copy(P.color).multiplyScalar(P.intensity),I.distance=P.distance,I.decay=P.decay,P.castShadow){const W=P.shadow,H=t.get(P);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,H.shadowCameraNear=W.camera.near,H.shadowCameraFar=W.camera.far,i.pointShadow[_]=H,i.pointShadowMap[_]=L,i.pointShadowMatrix[_]=P.shadow.matrix,b++}i.point[_]=I,_++}else if(P.isHemisphereLight){const I=e.get(P);I.skyColor.copy(P.color).multiplyScalar(Y),I.groundColor.copy(P.groundColor).multiplyScalar(Y),i.hemi[h]=I,h++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;const N=i.hash;(N.directionalLength!==p||N.pointLength!==_||N.spotLength!==x||N.rectAreaLength!==g||N.hemiLength!==h||N.numDirectionalShadows!==T||N.numPointShadows!==b||N.numSpotShadows!==y||N.numSpotMaps!==C||N.numLightProbes!==U)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=g,i.point.length=_,i.hemi.length=h,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+C-R,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=U,N.directionalLength=p,N.pointLength=_,N.spotLength=x,N.rectAreaLength=g,N.hemiLength=h,N.numDirectionalShadows=T,N.numPointShadows=b,N.numSpotShadows=y,N.numSpotMaps=C,N.numLightProbes=U,i.version=MM++)}function l(c,f){let d=0,u=0,p=0,_=0,x=0;const g=f.matrixWorldInverse;for(let h=0,T=c.length;h<T;h++){const b=c[h];if(b.isDirectionalLight){const y=i.directional[d];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(b.isSpotLight){const y=i.spot[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),p++}else if(b.isRectAreaLight){const y=i.rectArea[_];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){const y=i.point[u];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){const y=i.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Nd(n){const e=new yM(n),t=[],i=[];function s(f){c.camera=f,t.length=0,i.length=0}function r(f){t.push(f)}function o(f){i.push(f)}function a(){e.setup(t)}function l(f){e.setupView(t,f)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function EM(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Nd(n),e.set(s,[a])):r>=o.length?(a=new Nd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const TM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bM=`uniform sampler2D shadow_pass;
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
}`;function AM(n,e,t){let i=new vh;const s=new ze,r=new ze,o=new pt,a=new Y0({depthPacking:Om}),l=new q0,c={},f=t.maxTextureSize,d={[Ei]:nn,[nn]:Ei,[tn]:tn},u=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:TM,fragmentShader:bM}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const _=new lt;_.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new zt(_,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zf;let h=this.type;this.render=function(R,U,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;const E=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),z=n.state;z.setBlending(si),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const Y=h!==Jn&&this.type===Jn,q=h===Jn&&this.type!==Jn;for(let L=0,I=R.length;L<I;L++){const W=R[L],H=W.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const ee=H.getFrameExtents();if(s.multiply(ee),r.copy(H.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ee.x),s.x=r.x*ee.x,H.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ee.y),s.y=r.y*ee.y,H.mapSize.y=r.y)),H.map===null||Y===!0||q===!0){const ge=this.type!==Jn?{minFilter:hn,magFilter:hn}:{};H.map!==null&&H.map.dispose(),H.map=new pn(s.x,s.y,ge),H.map.texture.name=W.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const ie=H.getViewportCount();for(let ge=0;ge<ie;ge++){const be=H.getViewport(ge);o.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),z.viewport(o),H.updateMatrices(W,ge),i=H.getFrustum(),y(U,N,H.camera,W,this.type)}H.isPointLightShadow!==!0&&this.type===Jn&&T(H,N),H.needsUpdate=!1}h=this.type,g.needsUpdate=!1,n.setRenderTarget(E,M,P)};function T(R,U){const N=e.update(x);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new pn(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(U,null,N,u,x,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(U,null,N,p,x,null)}function b(R,U,N,E){let M=null;const P=N.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)M=P;else if(M=N.isPointLight===!0?l:a,n.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){const z=M.uuid,Y=U.uuid;let q=c[z];q===void 0&&(q={},c[z]=q);let L=q[Y];L===void 0&&(L=M.clone(),q[Y]=L,U.addEventListener("dispose",C)),M=L}if(M.visible=U.visible,M.wireframe=U.wireframe,E===Jn?M.side=U.shadowSide!==null?U.shadowSide:U.side:M.side=U.shadowSide!==null?U.shadowSide:d[U.side],M.alphaMap=U.alphaMap,M.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,M.map=U.map,M.clipShadows=U.clipShadows,M.clippingPlanes=U.clippingPlanes,M.clipIntersection=U.clipIntersection,M.displacementMap=U.displacementMap,M.displacementScale=U.displacementScale,M.displacementBias=U.displacementBias,M.wireframeLinewidth=U.wireframeLinewidth,M.linewidth=U.linewidth,N.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const z=n.properties.get(M);z.light=N}return M}function y(R,U,N,E,M){if(R.visible===!1)return;if(R.layers.test(U.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Jn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,R.matrixWorld);const Y=e.update(R),q=R.material;if(Array.isArray(q)){const L=Y.groups;for(let I=0,W=L.length;I<W;I++){const H=L[I],ee=q[H.materialIndex];if(ee&&ee.visible){const ie=b(R,ee,E,M);R.onBeforeShadow(n,R,U,N,Y,ie,H),n.renderBufferDirect(N,null,Y,ie,R,H),R.onAfterShadow(n,R,U,N,Y,ie,H)}}}else if(q.visible){const L=b(R,q,E,M);R.onBeforeShadow(n,R,U,N,Y,L,null),n.renderBufferDirect(N,null,Y,L,R,null),R.onAfterShadow(n,R,U,N,Y,L,null)}}const z=R.children;for(let Y=0,q=z.length;Y<q;Y++)y(z[Y],U,N,E,M)}function C(R){R.target.removeEventListener("dispose",C);for(const N in c){const E=c[N],M=R.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const RM={[Dl]:Ll,[Il]:Nl,[Ul]:kl,[Ns]:zl,[Ll]:Dl,[Nl]:Il,[kl]:Ul,[zl]:Ns};function CM(n,e){function t(){let k=!1;const le=new pt;let fe=null;const Te=new pt(0,0,0,0);return{setMask:function(re){fe!==re&&!k&&(n.colorMask(re,re,re,re),fe=re)},setLocked:function(re){k=re},setClear:function(re,te,we,Be,ft){ft===!0&&(re*=Be,te*=Be,we*=Be),le.set(re,te,we,Be),Te.equals(le)===!1&&(n.clearColor(re,te,we,Be),Te.copy(le))},reset:function(){k=!1,fe=null,Te.set(-1,0,0,0)}}}function i(){let k=!1,le=!1,fe=null,Te=null,re=null;return{setReversed:function(te){if(le!==te){const we=e.get("EXT_clip_control");te?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),le=te;const Be=re;re=null,this.setClear(Be)}},getReversed:function(){return le},setTest:function(te){te?ne(n.DEPTH_TEST):Ee(n.DEPTH_TEST)},setMask:function(te){fe!==te&&!k&&(n.depthMask(te),fe=te)},setFunc:function(te){if(le&&(te=RM[te]),Te!==te){switch(te){case Dl:n.depthFunc(n.NEVER);break;case Ll:n.depthFunc(n.ALWAYS);break;case Il:n.depthFunc(n.LESS);break;case Ns:n.depthFunc(n.LEQUAL);break;case Ul:n.depthFunc(n.EQUAL);break;case zl:n.depthFunc(n.GEQUAL);break;case Nl:n.depthFunc(n.GREATER);break;case kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=te}},setLocked:function(te){k=te},setClear:function(te){re!==te&&(le&&(te=1-te),n.clearDepth(te),re=te)},reset:function(){k=!1,fe=null,Te=null,re=null,le=!1}}}function s(){let k=!1,le=null,fe=null,Te=null,re=null,te=null,we=null,Be=null,ft=null;return{setTest:function(st){k||(st?ne(n.STENCIL_TEST):Ee(n.STENCIL_TEST))},setMask:function(st){le!==st&&!k&&(n.stencilMask(st),le=st)},setFunc:function(st,Xn,Nn){(fe!==st||Te!==Xn||re!==Nn)&&(n.stencilFunc(st,Xn,Nn),fe=st,Te=Xn,re=Nn)},setOp:function(st,Xn,Nn){(te!==st||we!==Xn||Be!==Nn)&&(n.stencilOp(st,Xn,Nn),te=st,we=Xn,Be=Nn)},setLocked:function(st){k=st},setClear:function(st){ft!==st&&(n.clearStencil(st),ft=st)},reset:function(){k=!1,le=null,fe=null,Te=null,re=null,te=null,we=null,Be=null,ft=null}}}const r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let f={},d={},u=new WeakMap,p=[],_=null,x=!1,g=null,h=null,T=null,b=null,y=null,C=null,R=null,U=new qe(0,0,0),N=0,E=!1,M=null,P=null,z=null,Y=null,q=null;const L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,W=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(H)[1]),I=W>=1):H.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),I=W>=2);let ee=null,ie={};const ge=n.getParameter(n.SCISSOR_BOX),be=n.getParameter(n.VIEWPORT),Ke=new pt().fromArray(ge),Ze=new pt().fromArray(be);function $e(k,le,fe,Te){const re=new Uint8Array(4),te=n.createTexture();n.bindTexture(k,te),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let we=0;we<fe;we++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(le+we,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return te}const j={};j[n.TEXTURE_2D]=$e(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=$e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=$e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=$e(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(n.DEPTH_TEST),o.setFunc(Ns),Me(!1),de(Du),ne(n.CULL_FACE),pe(si);function ne(k){f[k]!==!0&&(n.enable(k),f[k]=!0)}function Ee(k){f[k]!==!1&&(n.disable(k),f[k]=!1)}function m(k,le){return d[k]!==le?(n.bindFramebuffer(k,le),d[k]=le,k===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=le),k===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=le),!0):!1}function D(k,le){let fe=p,Te=!1;if(k){fe=u.get(le),fe===void 0&&(fe=[],u.set(le,fe));const re=k.textures;if(fe.length!==re.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let te=0,we=re.length;te<we;te++)fe[te]=n.COLOR_ATTACHMENT0+te;fe.length=re.length,Te=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,Te=!0);Te&&n.drawBuffers(fe)}function O(k){return _!==k?(n.useProgram(k),_=k,!0):!1}const Q={[Ni]:n.FUNC_ADD,[fm]:n.FUNC_SUBTRACT,[hm]:n.FUNC_REVERSE_SUBTRACT};Q[pm]=n.MIN,Q[mm]=n.MAX;const A={[gm]:n.ZERO,[_m]:n.ONE,[xm]:n.SRC_COLOR,[wl]:n.SRC_ALPHA,[Tm]:n.SRC_ALPHA_SATURATE,[ym]:n.DST_COLOR,[Mm]:n.DST_ALPHA,[vm]:n.ONE_MINUS_SRC_COLOR,[Pl]:n.ONE_MINUS_SRC_ALPHA,[Em]:n.ONE_MINUS_DST_COLOR,[Sm]:n.ONE_MINUS_DST_ALPHA,[bm]:n.CONSTANT_COLOR,[Am]:n.ONE_MINUS_CONSTANT_COLOR,[Rm]:n.CONSTANT_ALPHA,[Cm]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(k,le,fe,Te,re,te,we,Be,ft,st){if(k===si){x===!0&&(Ee(n.BLEND),x=!1);return}if(x===!1&&(ne(n.BLEND),x=!0),k!==dm){if(k!==g||st!==E){if((h!==Ni||y!==Ni)&&(n.blendEquation(n.FUNC_ADD),h=Ni,y=Ni),st)switch(k){case Ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case br:n.blendFunc(n.ONE,n.ONE);break;case Lu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Iu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Lu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Iu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}T=null,b=null,C=null,R=null,U.set(0,0,0),N=0,g=k,E=st}return}re=re||le,te=te||fe,we=we||Te,(le!==h||re!==y)&&(n.blendEquationSeparate(Q[le],Q[re]),h=le,y=re),(fe!==T||Te!==b||te!==C||we!==R)&&(n.blendFuncSeparate(A[fe],A[Te],A[te],A[we]),T=fe,b=Te,C=te,R=we),(Be.equals(U)===!1||ft!==N)&&(n.blendColor(Be.r,Be.g,Be.b,ft),U.copy(Be),N=ft),g=k,E=!1}function me(k,le){k.side===tn?Ee(n.CULL_FACE):ne(n.CULL_FACE);let fe=k.side===nn;le&&(fe=!fe),Me(fe),k.blending===Ds&&k.transparent===!1?pe(si):pe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const Te=k.stencilWrite;a.setTest(Te),Te&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ae(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):Ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function Me(k){M!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),M=k)}function de(k){k!==lm?(ne(n.CULL_FACE),k!==P&&(k===Du?n.cullFace(n.BACK):k===cm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ee(n.CULL_FACE),P=k}function ot(k){k!==z&&(I&&n.lineWidth(k),z=k)}function Ae(k,le,fe){k?(ne(n.POLYGON_OFFSET_FILL),(Y!==le||q!==fe)&&(n.polygonOffset(le,fe),Y=le,q=fe)):Ee(n.POLYGON_OFFSET_FILL)}function Oe(k){k?ne(n.SCISSOR_TEST):Ee(n.SCISSOR_TEST)}function yt(k){k===void 0&&(k=n.TEXTURE0+L-1),ee!==k&&(n.activeTexture(k),ee=k)}function _t(k,le,fe){fe===void 0&&(ee===null?fe=n.TEXTURE0+L-1:fe=ee);let Te=ie[fe];Te===void 0&&(Te={type:void 0,texture:void 0},ie[fe]=Te),(Te.type!==k||Te.texture!==le)&&(ee!==fe&&(n.activeTexture(fe),ee=fe),n.bindTexture(k,le||j[k]),Te.type=k,Te.texture=le)}function w(){const k=ie[ee];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function se(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ue(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pe(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function De(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ae(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ve(k){Ke.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Ke.copy(k))}function He(k){Ze.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),Ze.copy(k))}function Le(k,le){let fe=c.get(le);fe===void 0&&(fe=new WeakMap,c.set(le,fe));let Te=fe.get(k);Te===void 0&&(Te=n.getUniformBlockIndex(le,k.name),fe.set(k,Te))}function _e(k,le){const Te=c.get(le).get(k);l.get(le)!==Te&&(n.uniformBlockBinding(le,Te,k.__bindingPointIndex),l.set(le,Te))}function Ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},ee=null,ie={},d={},u=new WeakMap,p=[],_=null,x=!1,g=null,h=null,T=null,b=null,y=null,C=null,R=null,U=new qe(0,0,0),N=0,E=!1,M=null,P=null,z=null,Y=null,q=null,Ke.set(0,0,n.canvas.width,n.canvas.height),Ze.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:Ee,bindFramebuffer:m,drawBuffers:D,useProgram:O,setBlending:pe,setMaterial:me,setFlipSided:Me,setCullFace:de,setLineWidth:ot,setPolygonOffset:Ae,setScissorTest:Oe,activeTexture:yt,bindTexture:_t,unbindTexture:w,compressedTexImage2D:v,compressedTexImage3D:X,texImage2D:De,texImage3D:ae,updateUBOMapping:Le,uniformBlockBinding:_e,texStorage2D:ue,texStorage3D:Pe,texSubImage2D:J,texSubImage3D:se,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ie,scissor:ve,viewport:He,reset:Ve}}function wM(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,f=new WeakMap;let d;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(w,v){return p?new OffscreenCanvas(w,v):oa("canvas")}function x(w,v,X){let J=1;const se=_t(w);if((se.width>X||se.height>X)&&(J=X/Math.max(se.width,se.height)),J<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const Z=Math.floor(J*se.width),Ie=Math.floor(J*se.height);d===void 0&&(d=_(Z,Ie));const ue=v?_(Z,Ie):d;return ue.width=Z,ue.height=Ie,ue.getContext("2d").drawImage(w,0,0,Z,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Z+"x"+Ie+")."),ue}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),w;return w}function g(w){return w.generateMipmaps}function h(w){n.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(w,v,X,J,se=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Z=v;if(v===n.RED&&(X===n.FLOAT&&(Z=n.R32F),X===n.HALF_FLOAT&&(Z=n.R16F),X===n.UNSIGNED_BYTE&&(Z=n.R8)),v===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.R8UI),X===n.UNSIGNED_SHORT&&(Z=n.R16UI),X===n.UNSIGNED_INT&&(Z=n.R32UI),X===n.BYTE&&(Z=n.R8I),X===n.SHORT&&(Z=n.R16I),X===n.INT&&(Z=n.R32I)),v===n.RG&&(X===n.FLOAT&&(Z=n.RG32F),X===n.HALF_FLOAT&&(Z=n.RG16F),X===n.UNSIGNED_BYTE&&(Z=n.RG8)),v===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.RG8UI),X===n.UNSIGNED_SHORT&&(Z=n.RG16UI),X===n.UNSIGNED_INT&&(Z=n.RG32UI),X===n.BYTE&&(Z=n.RG8I),X===n.SHORT&&(Z=n.RG16I),X===n.INT&&(Z=n.RG32I)),v===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),X===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),X===n.UNSIGNED_INT&&(Z=n.RGB32UI),X===n.BYTE&&(Z=n.RGB8I),X===n.SHORT&&(Z=n.RGB16I),X===n.INT&&(Z=n.RGB32I)),v===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),X===n.UNSIGNED_INT&&(Z=n.RGBA32UI),X===n.BYTE&&(Z=n.RGBA8I),X===n.SHORT&&(Z=n.RGBA16I),X===n.INT&&(Z=n.RGBA32I)),v===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),v===n.RGBA){const Ie=se?sa:nt.getTransfer(J);X===n.FLOAT&&(Z=n.RGBA32F),X===n.HALF_FLOAT&&(Z=n.RGBA16F),X===n.UNSIGNED_BYTE&&(Z=Ie===ut?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(w,v){let X;return w?v===null||v===ji||v===Rr?X=n.DEPTH24_STENCIL8:v===ni?X=n.DEPTH32F_STENCIL8:v===Ar&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ji||v===Rr?X=n.DEPTH_COMPONENT24:v===ni?X=n.DEPTH_COMPONENT32F:v===Ar&&(X=n.DEPTH_COMPONENT16),X}function C(w,v){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==hn&&w.minFilter!==Gn?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function R(w){const v=w.target;v.removeEventListener("dispose",R),N(v),v.isVideoTexture&&f.delete(v)}function U(w){const v=w.target;v.removeEventListener("dispose",U),M(v)}function N(w){const v=i.get(w);if(v.__webglInit===void 0)return;const X=w.source,J=u.get(X);if(J){const se=J[v.__cacheKey];se.usedTimes--,se.usedTimes===0&&E(w),Object.keys(J).length===0&&u.delete(X)}i.remove(w)}function E(w){const v=i.get(w);n.deleteTexture(v.__webglTexture);const X=w.source,J=u.get(X);delete J[v.__cacheKey],o.memory.textures--}function M(w){const v=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let se=0;se<v.__webglFramebuffer[J].length;se++)n.deleteFramebuffer(v.__webglFramebuffer[J][se]);else n.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)n.deleteFramebuffer(v.__webglFramebuffer[J]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const X=w.textures;for(let J=0,se=X.length;J<se;J++){const Z=i.get(X[J]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(X[J])}i.remove(w)}let P=0;function z(){P=0}function Y(){const w=P;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),P+=1,w}function q(w){const v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function L(w,v){const X=i.get(w);if(w.isVideoTexture&&Oe(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&X.__version!==w.version){const J=w.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(X,w,v);return}}else w.isExternalTexture&&(X.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+v)}function I(w,v){const X=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){j(X,w,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+v)}function W(w,v){const X=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){j(X,w,v);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+v)}function H(w,v){const X=i.get(w);if(w.version>0&&X.__version!==w.version){ne(X,w,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+v)}const ee={[Ol]:n.REPEAT,[Bi]:n.CLAMP_TO_EDGE,[Bl]:n.MIRRORED_REPEAT},ie={[hn]:n.NEAREST,[Hm]:n.NEAREST_MIPMAP_NEAREST,[Kr]:n.NEAREST_MIPMAP_LINEAR,[Gn]:n.LINEAR,[Ia]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},ge={[Vm]:n.NEVER,[$m]:n.ALWAYS,[Wm]:n.LESS,[ah]:n.LEQUAL,[Xm]:n.EQUAL,[Km]:n.GEQUAL,[Ym]:n.GREATER,[qm]:n.NOTEQUAL};function be(w,v){if(v.type===ni&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Gn||v.magFilter===Ia||v.magFilter===Kr||v.magFilter===Gi||v.minFilter===Gn||v.minFilter===Ia||v.minFilter===Kr||v.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,ee[v.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,ee[v.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,ee[v.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,ie[v.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,ie[v.minFilter]),v.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,ge[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===hn||v.minFilter!==Kr&&v.minFilter!==Gi||v.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Ke(w,v){let X=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",R));const J=v.source;let se=u.get(J);se===void 0&&(se={},u.set(J,se));const Z=q(v);if(Z!==w.__cacheKey){se[Z]===void 0&&(se[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),se[Z].usedTimes++;const Ie=se[w.__cacheKey];Ie!==void 0&&(se[w.__cacheKey].usedTimes--,Ie.usedTimes===0&&E(v)),w.__cacheKey=Z,w.__webglTexture=se[Z].texture}return X}function Ze(w,v,X){return Math.floor(Math.floor(w/X)/v)}function $e(w,v,X,J){const Z=w.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,X,J,v.data);else{Z.sort((ae,ve)=>ae.start-ve.start);let Ie=0;for(let ae=1;ae<Z.length;ae++){const ve=Z[Ie],He=Z[ae],Le=ve.start+ve.count,_e=Ze(He.start,v.width,4),Ve=Ze(ve.start,v.width,4);He.start<=Le+1&&_e===Ve&&Ze(He.start+He.count-1,v.width,4)===_e?ve.count=Math.max(ve.count,He.start+He.count-ve.start):(++Ie,Z[Ie]=He)}Z.length=Ie+1;const ue=n.getParameter(n.UNPACK_ROW_LENGTH),Pe=n.getParameter(n.UNPACK_SKIP_PIXELS),De=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let ae=0,ve=Z.length;ae<ve;ae++){const He=Z[ae],Le=Math.floor(He.start/4),_e=Math.ceil(He.count/4),Ve=Le%v.width,k=Math.floor(Le/v.width),le=_e,fe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ve),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,Ve,k,le,fe,X,J,v.data)}w.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ue),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pe),n.pixelStorei(n.UNPACK_SKIP_ROWS,De)}}function j(w,v,X){let J=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=n.TEXTURE_3D);const se=Ke(w,v),Z=v.source;t.bindTexture(J,w.__webglTexture,n.TEXTURE0+X);const Ie=i.get(Z);if(Z.version!==Ie.__version||se===!0){t.activeTexture(n.TEXTURE0+X);const ue=nt.getPrimaries(nt.workingColorSpace),Pe=v.colorSpace===Si?null:nt.getPrimaries(v.colorSpace),De=v.colorSpace===Si||ue===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let ae=x(v.image,!1,s.maxTextureSize);ae=yt(v,ae);const ve=r.convert(v.format,v.colorSpace),He=r.convert(v.type);let Le=b(v.internalFormat,ve,He,v.colorSpace,v.isVideoTexture);be(J,v);let _e;const Ve=v.mipmaps,k=v.isVideoTexture!==!0,le=Ie.__version===void 0||se===!0,fe=Z.dataReady,Te=C(v,ae);if(v.isDepthTexture)Le=y(v.format===wr,v.type),le&&(k?t.texStorage2D(n.TEXTURE_2D,1,Le,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,Le,ae.width,ae.height,0,ve,He,null));else if(v.isDataTexture)if(Ve.length>0){k&&le&&t.texStorage2D(n.TEXTURE_2D,Te,Le,Ve[0].width,Ve[0].height);for(let re=0,te=Ve.length;re<te;re++)_e=Ve[re],k?fe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,_e.width,_e.height,ve,He,_e.data):t.texImage2D(n.TEXTURE_2D,re,Le,_e.width,_e.height,0,ve,He,_e.data);v.generateMipmaps=!1}else k?(le&&t.texStorage2D(n.TEXTURE_2D,Te,Le,ae.width,ae.height),fe&&$e(v,ae,ve,He)):t.texImage2D(n.TEXTURE_2D,0,Le,ae.width,ae.height,0,ve,He,ae.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){k&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,Le,Ve[0].width,Ve[0].height,ae.depth);for(let re=0,te=Ve.length;re<te;re++)if(_e=Ve[re],v.format!==Ln)if(ve!==null)if(k){if(fe)if(v.layerUpdates.size>0){const we=fd(_e.width,_e.height,v.format,v.type);for(const Be of v.layerUpdates){const ft=_e.data.subarray(Be*we/_e.data.BYTES_PER_ELEMENT,(Be+1)*we/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,Be,_e.width,_e.height,1,ve,ft)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,_e.width,_e.height,ae.depth,ve,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,Le,_e.width,_e.height,ae.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,_e.width,_e.height,ae.depth,ve,He,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,Le,_e.width,_e.height,ae.depth,0,ve,He,_e.data)}else{k&&le&&t.texStorage2D(n.TEXTURE_2D,Te,Le,Ve[0].width,Ve[0].height);for(let re=0,te=Ve.length;re<te;re++)_e=Ve[re],v.format!==Ln?ve!==null?k?fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,_e.width,_e.height,ve,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,re,Le,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?fe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,_e.width,_e.height,ve,He,_e.data):t.texImage2D(n.TEXTURE_2D,re,Le,_e.width,_e.height,0,ve,He,_e.data)}else if(v.isDataArrayTexture)if(k){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,Le,ae.width,ae.height,ae.depth),fe)if(v.layerUpdates.size>0){const re=fd(ae.width,ae.height,v.format,v.type);for(const te of v.layerUpdates){const we=ae.data.subarray(te*re/ae.data.BYTES_PER_ELEMENT,(te+1)*re/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,ae.width,ae.height,1,ve,He,we)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ve,He,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,ae.width,ae.height,ae.depth,0,ve,He,ae.data);else if(v.isData3DTexture)k?(le&&t.texStorage3D(n.TEXTURE_3D,Te,Le,ae.width,ae.height,ae.depth),fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ve,He,ae.data)):t.texImage3D(n.TEXTURE_3D,0,Le,ae.width,ae.height,ae.depth,0,ve,He,ae.data);else if(v.isFramebufferTexture){if(le)if(k)t.texStorage2D(n.TEXTURE_2D,Te,Le,ae.width,ae.height);else{let re=ae.width,te=ae.height;for(let we=0;we<Te;we++)t.texImage2D(n.TEXTURE_2D,we,Le,re,te,0,ve,He,null),re>>=1,te>>=1}}else if(Ve.length>0){if(k&&le){const re=_t(Ve[0]);t.texStorage2D(n.TEXTURE_2D,Te,Le,re.width,re.height)}for(let re=0,te=Ve.length;re<te;re++)_e=Ve[re],k?fe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ve,He,_e):t.texImage2D(n.TEXTURE_2D,re,Le,ve,He,_e);v.generateMipmaps=!1}else if(k){if(le){const re=_t(ae);t.texStorage2D(n.TEXTURE_2D,Te,Le,re.width,re.height)}fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,He,ae)}else t.texImage2D(n.TEXTURE_2D,0,Le,ve,He,ae);g(v)&&h(J),Ie.__version=Z.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function ne(w,v,X){if(v.image.length!==6)return;const J=Ke(w,v),se=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+X);const Z=i.get(se);if(se.version!==Z.__version||J===!0){t.activeTexture(n.TEXTURE0+X);const Ie=nt.getPrimaries(nt.workingColorSpace),ue=v.colorSpace===Si?null:nt.getPrimaries(v.colorSpace),Pe=v.colorSpace===Si||Ie===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);const De=v.isCompressedTexture||v.image[0].isCompressedTexture,ae=v.image[0]&&v.image[0].isDataTexture,ve=[];for(let te=0;te<6;te++)!De&&!ae?ve[te]=x(v.image[te],!0,s.maxCubemapSize):ve[te]=ae?v.image[te].image:v.image[te],ve[te]=yt(v,ve[te]);const He=ve[0],Le=r.convert(v.format,v.colorSpace),_e=r.convert(v.type),Ve=b(v.internalFormat,Le,_e,v.colorSpace),k=v.isVideoTexture!==!0,le=Z.__version===void 0||J===!0,fe=se.dataReady;let Te=C(v,He);be(n.TEXTURE_CUBE_MAP,v);let re;if(De){k&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Ve,He.width,He.height);for(let te=0;te<6;te++){re=ve[te].mipmaps;for(let we=0;we<re.length;we++){const Be=re[we];v.format!==Ln?Le!==null?k?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,we,0,0,Be.width,Be.height,Le,Be.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,we,Ve,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,we,0,0,Be.width,Be.height,Le,_e,Be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,we,Ve,Be.width,Be.height,0,Le,_e,Be.data)}}}else{if(re=v.mipmaps,k&&le){re.length>0&&Te++;const te=_t(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Ve,te.width,te.height)}for(let te=0;te<6;te++)if(ae){k?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ve[te].width,ve[te].height,Le,_e,ve[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ve,ve[te].width,ve[te].height,0,Le,_e,ve[te].data);for(let we=0;we<re.length;we++){const ft=re[we].image[te].image;k?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,we+1,0,0,ft.width,ft.height,Le,_e,ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,we+1,Ve,ft.width,ft.height,0,Le,_e,ft.data)}}else{k?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Le,_e,ve[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ve,Le,_e,ve[te]);for(let we=0;we<re.length;we++){const Be=re[we];k?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,we+1,0,0,Le,_e,Be.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,we+1,Ve,Le,_e,Be.image[te])}}}g(v)&&h(n.TEXTURE_CUBE_MAP),Z.__version=se.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Ee(w,v,X,J,se,Z){const Ie=r.convert(X.format,X.colorSpace),ue=r.convert(X.type),Pe=b(X.internalFormat,Ie,ue,X.colorSpace),De=i.get(v),ae=i.get(X);if(ae.__renderTarget=v,!De.__hasExternalTextures){const ve=Math.max(1,v.width>>Z),He=Math.max(1,v.height>>Z);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,Z,Pe,ve,He,v.depth,0,Ie,ue,null):t.texImage2D(se,Z,Pe,ve,He,0,Ie,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),Ae(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,se,ae.__webglTexture,0,ot(v)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,se,ae.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function m(w,v,X){if(n.bindRenderbuffer(n.RENDERBUFFER,w),v.depthBuffer){const J=v.depthTexture,se=J&&J.isDepthTexture?J.type:null,Z=y(v.stencilBuffer,se),Ie=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=ot(v);Ae(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,Z,v.width,v.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,Z,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Z,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,w)}else{const J=v.textures;for(let se=0;se<J.length;se++){const Z=J[se],Ie=r.convert(Z.format,Z.colorSpace),ue=r.convert(Z.type),Pe=b(Z.internalFormat,Ie,ue,Z.colorSpace),De=ot(v);X&&Ae(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,De,Pe,v.width,v.height):Ae(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De,Pe,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function D(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(v.depthTexture);J.__renderTarget=v,(!J.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),L(v.depthTexture,0);const se=J.__webglTexture,Z=ot(v);if(v.depthTexture.format===Cr)Ae(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(v.depthTexture.format===wr)Ae(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function O(w){const v=i.get(w),X=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){const J=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),J){const se=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,J.removeEventListener("dispose",se)};J.addEventListener("dispose",se),v.__depthDisposeCallback=se}v.__boundDepthTexture=J}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");const J=w.texture.mipmaps;J&&J.length>0?D(v.__webglFramebuffer[0],w):D(v.__webglFramebuffer,w)}else if(X){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]===void 0)v.__webglDepthbuffer[J]=n.createRenderbuffer(),m(v.__webglDepthbuffer[J],w,!1);else{const se=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,Z)}}else{const J=w.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),m(v.__webglDepthbuffer,w,!1);else{const se=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(w,v,X){const J=i.get(w);v!==void 0&&Ee(J.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&O(w)}function A(w){const v=w.texture,X=i.get(w),J=i.get(v);w.addEventListener("dispose",U);const se=w.textures,Z=w.isWebGLCubeRenderTarget===!0,Ie=se.length>1;if(Ie||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=v.version,o.memory.textures++),Z){X.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(v.mipmaps&&v.mipmaps.length>0){X.__webglFramebuffer[ue]=[];for(let Pe=0;Pe<v.mipmaps.length;Pe++)X.__webglFramebuffer[ue][Pe]=n.createFramebuffer()}else X.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){X.__webglFramebuffer=[];for(let ue=0;ue<v.mipmaps.length;ue++)X.__webglFramebuffer[ue]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let ue=0,Pe=se.length;ue<Pe;ue++){const De=i.get(se[ue]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&Ae(w)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ue=0;ue<se.length;ue++){const Pe=se[ue];X.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[ue]);const De=r.convert(Pe.format,Pe.colorSpace),ae=r.convert(Pe.type),ve=b(Pe.internalFormat,De,ae,Pe.colorSpace,w.isXRRenderTarget===!0),He=ot(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,He,ve,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,X.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),m(X.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),be(n.TEXTURE_CUBE_MAP,v);for(let ue=0;ue<6;ue++)if(v.mipmaps&&v.mipmaps.length>0)for(let Pe=0;Pe<v.mipmaps.length;Pe++)Ee(X.__webglFramebuffer[ue][Pe],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe);else Ee(X.__webglFramebuffer[ue],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);g(v)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let ue=0,Pe=se.length;ue<Pe;ue++){const De=se[ue],ae=i.get(De);let ve=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ve=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,ae.__webglTexture),be(ve,De),Ee(X.__webglFramebuffer,w,De,n.COLOR_ATTACHMENT0+ue,ve,0),g(De)&&h(ve)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ue=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,J.__webglTexture),be(ue,v),v.mipmaps&&v.mipmaps.length>0)for(let Pe=0;Pe<v.mipmaps.length;Pe++)Ee(X.__webglFramebuffer[Pe],w,v,n.COLOR_ATTACHMENT0,ue,Pe);else Ee(X.__webglFramebuffer,w,v,n.COLOR_ATTACHMENT0,ue,0);g(v)&&h(ue),t.unbindTexture()}w.depthBuffer&&O(w)}function pe(w){const v=w.textures;for(let X=0,J=v.length;X<J;X++){const se=v[X];if(g(se)){const Z=T(w),Ie=i.get(se).__webglTexture;t.bindTexture(Z,Ie),h(Z),t.unbindTexture()}}}const me=[],Me=[];function de(w){if(w.samples>0){if(Ae(w)===!1){const v=w.textures,X=w.width,J=w.height;let se=n.COLOR_BUFFER_BIT;const Z=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(w),ue=v.length>1;if(ue)for(let De=0;De<v.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);const Pe=w.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let De=0;De<v.length;De++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[De]);const ae=i.get(v[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,X,J,0,0,X,J,se,n.NEAREST),l===!0&&(me.length=0,Me.length=0,me.push(n.COLOR_ATTACHMENT0+De),w.depthBuffer&&w.resolveDepthBuffer===!1&&(me.push(Z),Me.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Me)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let De=0;De<v.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[De]);const ae=i.get(v[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const v=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function ot(w){return Math.min(s.maxSamples,w.samples)}function Ae(w){const v=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Oe(w){const v=o.render.frame;f.get(w)!==v&&(f.set(w,v),w.update())}function yt(w,v){const X=w.colorSpace,J=w.format,se=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||X!==Fs&&X!==Si&&(nt.getTransfer(X)===ut?(J!==Ln||se!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),v}function _t(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=z,this.setTexture2D=L,this.setTexture2DArray=I,this.setTexture3D=W,this.setTextureCube=H,this.rebindTextures=Q,this.setupRenderTarget=A,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Ae}function PM(n,e){function t(i,s=Si){let r;const o=nt.getTransfer(s);if(i===zn)return n.UNSIGNED_BYTE;if(i===Gc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===th)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===nh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qf)return n.BYTE;if(i===eh)return n.SHORT;if(i===Ar)return n.UNSIGNED_SHORT;if(i===Bc)return n.INT;if(i===ji)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===ri)return n.HALF_FLOAT;if(i===ih)return n.ALPHA;if(i===sh)return n.RGB;if(i===Ln)return n.RGBA;if(i===Cr)return n.DEPTH_COMPONENT;if(i===wr)return n.DEPTH_STENCIL;if(i===rh)return n.RED;if(i===Wc)return n.RED_INTEGER;if(i===oh)return n.RG;if(i===Xc)return n.RG_INTEGER;if(i===Yc)return n.RGBA_INTEGER;if(i===Oo||i===Bo||i===Go||i===Vo)if(o===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gl||i===Vl||i===Wl||i===Xl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yl||i===ql||i===Kl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yl||i===ql)return o===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===$l||i===Zl||i===jl||i===Jl||i===Ql||i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$l)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ql)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ec)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ic)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===oc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ac)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===cc||i===uc||i===dc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===cc)return o===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fc||i===hc||i===pc||i===mc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===fc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const DM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LM=`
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

}`;class IM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new yh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new $t({vertexShader:DM,fragmentShader:LM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new ba(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class UM extends $s{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,d=null,u=null,p=null,_=null;const x=typeof XRWebGLBinding<"u",g=new IM,h={},T=t.getContextAttributes();let b=null,y=null;const C=[],R=[],U=new ze;let N=null;const E=new Mn;E.viewport=new pt;const M=new Mn;M.viewport=new pt;const P=[E,M],z=new $0;let Y=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ne=C[j];return ne===void 0&&(ne=new el,C[j]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(j){let ne=C[j];return ne===void 0&&(ne=new el,C[j]=ne),ne.getGripSpace()},this.getHand=function(j){let ne=C[j];return ne===void 0&&(ne=new el,C[j]=ne),ne.getHandSpace()};function L(j){const ne=R.indexOf(j.inputSource);if(ne===-1)return;const Ee=C[ne];Ee!==void 0&&(Ee.update(j.inputSource,j.frame,c||o),Ee.dispatchEvent({type:j.type,data:j.inputSource}))}function I(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",W);for(let j=0;j<C.length;j++){const ne=R[j];ne!==null&&(R[j]=null,C[j].disconnect(ne))}Y=null,q=null,g.reset();for(const j in h)delete h[j];e.setRenderTarget(b),p=null,u=null,d=null,s=null,y=null,$e.stop(),i.isPresenting=!1,e.setPixelRatio(N),e.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",I),s.addEventListener("inputsourceschange",W),T.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(U),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,m=null,D=null;T.depth&&(D=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=T.stencil?wr:Cr,m=T.stencil?Rr:ji);const O={colorFormat:t.RGBA8,depthFormat:D,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(O),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new pn(u.textureWidth,u.textureHeight,{format:Ln,type:zn,depthTexture:new Sh(u.textureWidth,u.textureHeight,m,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const Ee={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new pn(p.framebufferWidth,p.framebufferHeight,{format:Ln,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$e.setContext(s),$e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(j){for(let ne=0;ne<j.removed.length;ne++){const Ee=j.removed[ne],m=R.indexOf(Ee);m>=0&&(R[m]=null,C[m].disconnect(Ee))}for(let ne=0;ne<j.added.length;ne++){const Ee=j.added[ne];let m=R.indexOf(Ee);if(m===-1){for(let O=0;O<C.length;O++)if(O>=R.length){R.push(Ee),m=O;break}else if(R[O]===null){R[O]=Ee,m=O;break}if(m===-1)break}const D=C[m];D&&D.connect(Ee)}}const H=new F,ee=new F;function ie(j,ne,Ee){H.setFromMatrixPosition(ne.matrixWorld),ee.setFromMatrixPosition(Ee.matrixWorld);const m=H.distanceTo(ee),D=ne.projectionMatrix.elements,O=Ee.projectionMatrix.elements,Q=D[14]/(D[10]-1),A=D[14]/(D[10]+1),pe=(D[9]+1)/D[5],me=(D[9]-1)/D[5],Me=(D[8]-1)/D[0],de=(O[8]+1)/O[0],ot=Q*Me,Ae=Q*de,Oe=m/(-Me+de),yt=Oe*-Me;if(ne.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(yt),j.translateZ(Oe),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),D[10]===-1)j.projectionMatrix.copy(ne.projectionMatrix),j.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const _t=Q+Oe,w=A+Oe,v=ot-yt,X=Ae+(m-yt),J=pe*A/w*_t,se=me*A/w*_t;j.projectionMatrix.makePerspective(v,X,J,se,_t,w),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ge(j,ne){ne===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ne.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ne=j.near,Ee=j.far;g.texture!==null&&(g.depthNear>0&&(ne=g.depthNear),g.depthFar>0&&(Ee=g.depthFar)),z.near=M.near=E.near=ne,z.far=M.far=E.far=Ee,(Y!==z.near||q!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),Y=z.near,q=z.far),z.layers.mask=j.layers.mask|6,E.layers.mask=z.layers.mask&3,M.layers.mask=z.layers.mask&5;const m=j.parent,D=z.cameras;ge(z,m);for(let O=0;O<D.length;O++)ge(D[O],m);D.length===2?ie(z,E,M):z.projectionMatrix.copy(E.projectionMatrix),be(j,z,m)};function be(j,ne,Ee){Ee===null?j.matrix.copy(ne.matrixWorld):(j.matrix.copy(Ee.matrixWorld),j.matrix.invert(),j.matrix.multiply(ne.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ne.projectionMatrix),j.projectionMatrixInverse.copy(ne.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Pr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(j){return h[j]};let Ke=null;function Ze(j,ne){if(f=ne.getViewerPose(c||o),_=ne,f!==null){const Ee=f.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let m=!1;Ee.length!==z.cameras.length&&(z.cameras.length=0,m=!0);for(let A=0;A<Ee.length;A++){const pe=Ee[A];let me=null;if(p!==null)me=p.getViewport(pe);else{const de=d.getViewSubImage(u,pe);me=de.viewport,A===0&&(e.setRenderTargetTextures(y,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(y))}let Me=P[A];Me===void 0&&(Me=new Mn,Me.layers.enable(A),Me.viewport=new pt,P[A]=Me),Me.matrix.fromArray(pe.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(pe.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(me.x,me.y,me.width,me.height),A===0&&(z.matrix.copy(Me.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),m===!0&&z.cameras.push(Me)}const D=s.enabledFeatures;if(D&&D.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const A=d.getDepthInformation(Ee[0]);A&&A.isValid&&A.texture&&g.init(A,s.renderState)}if(D&&D.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let A=0;A<Ee.length;A++){const pe=Ee[A].camera;if(pe){let me=h[pe];me||(me=new yh,h[pe]=me);const Me=d.getCameraImage(pe);me.sourceTexture=Me}}}}for(let Ee=0;Ee<C.length;Ee++){const m=R[Ee],D=C[Ee];m!==null&&D!==void 0&&D.update(m,ne,c||o)}Ke&&Ke(j,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),_=null}const $e=new Th;$e.setAnimationLoop(Ze),this.setAnimationLoop=function(j){Ke=j},this.dispose=function(){}}}const Ii=new ci,zM=new Mt;function NM(n,e){function t(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,hh(n)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function s(g,h,T,b,y){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(g,h):h.isMeshToonMaterial?(r(g,h),d(g,h)):h.isMeshPhongMaterial?(r(g,h),f(g,h)):h.isMeshStandardMaterial?(r(g,h),u(g,h),h.isMeshPhysicalMaterial&&p(g,h,y)):h.isMeshMatcapMaterial?(r(g,h),_(g,h)):h.isMeshDepthMaterial?r(g,h):h.isMeshDistanceMaterial?(r(g,h),x(g,h)):h.isMeshNormalMaterial?r(g,h):h.isLineBasicMaterial?(o(g,h),h.isLineDashedMaterial&&a(g,h)):h.isPointsMaterial?l(g,h,T,b):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,t(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===nn&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,t(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===nn&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,t(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,t(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);const T=e.get(h),b=T.envMap,y=T.envMapRotation;b&&(g.envMap.value=b,Ii.copy(y),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),g.envMapRotation.value.setFromMatrix4(zM.makeRotationFromEuler(Ii)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,g.aoMapTransform))}function o(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform))}function a(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,T,b){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*T,g.scale.value=b*.5,h.map&&(g.map.value=h.map,t(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function f(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function d(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function u(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function p(g,h,T){g.ior.value=h.ior,h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===nn&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,h){h.matcap&&(g.matcap.value=h.matcap)}function x(g,h){const T=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function kM(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,b){const y=b.program;i.uniformBlockBinding(T,y)}function c(T,b){let y=s[T.id];y===void 0&&(_(T),y=f(T),s[T.id]=y,T.addEventListener("dispose",g));const C=b.program;i.updateUBOMapping(T,C);const R=e.render.frame;r[T.id]!==R&&(u(T),r[T.id]=R)}function f(T){const b=d();T.__bindingPointIndex=b;const y=n.createBuffer(),C=T.__size,R=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,C,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function d(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(T){const b=s[T.id],y=T.uniforms,C=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let R=0,U=y.length;R<U;R++){const N=Array.isArray(y[R])?y[R]:[y[R]];for(let E=0,M=N.length;E<M;E++){const P=N[E];if(p(P,R,E,C)===!0){const z=P.__offset,Y=Array.isArray(P.value)?P.value:[P.value];let q=0;for(let L=0;L<Y.length;L++){const I=Y[L],W=x(I);typeof I=="number"||typeof I=="boolean"?(P.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,z+q,P.__data)):I.isMatrix3?(P.__data[0]=I.elements[0],P.__data[1]=I.elements[1],P.__data[2]=I.elements[2],P.__data[3]=0,P.__data[4]=I.elements[3],P.__data[5]=I.elements[4],P.__data[6]=I.elements[5],P.__data[7]=0,P.__data[8]=I.elements[6],P.__data[9]=I.elements[7],P.__data[10]=I.elements[8],P.__data[11]=0):(I.toArray(P.__data,q),q+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(T,b,y,C){const R=T.value,U=b+"_"+y;if(C[U]===void 0)return typeof R=="number"||typeof R=="boolean"?C[U]=R:C[U]=R.clone(),!0;{const N=C[U];if(typeof R=="number"||typeof R=="boolean"){if(N!==R)return C[U]=R,!0}else if(N.equals(R)===!1)return N.copy(R),!0}return!1}function _(T){const b=T.uniforms;let y=0;const C=16;for(let U=0,N=b.length;U<N;U++){const E=Array.isArray(b[U])?b[U]:[b[U]];for(let M=0,P=E.length;M<P;M++){const z=E[M],Y=Array.isArray(z.value)?z.value:[z.value];for(let q=0,L=Y.length;q<L;q++){const I=Y[q],W=x(I),H=y%C,ee=H%W.boundary,ie=H+ee;y+=ee,ie!==0&&C-ie<W.storage&&(y+=C-ie),z.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=W.storage}}}const R=y%C;return R>0&&(y+=C-R),T.__size=y,T.__cache={},this}function x(T){const b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function g(T){const b=T.target;b.removeEventListener("dispose",g);const y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function h(){for(const T in s)n.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:l,update:c,dispose:h}}class HM{constructor(e={}){const{canvas:t=h0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const _=new Uint32Array(4),x=new Int32Array(4);let g=null,h=null;const T=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let C=!1;this._outputColorSpace=dn;let R=0,U=0,N=null,E=-1,M=null;const P=new pt,z=new pt;let Y=null;const q=new qe(0);let L=0,I=t.width,W=t.height,H=1,ee=null,ie=null;const ge=new pt(0,0,I,W),be=new pt(0,0,I,W);let Ke=!1;const Ze=new vh;let $e=!1,j=!1;const ne=new Mt,Ee=new F,m=new pt,D={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let O=!1;function Q(){return N===null?H:1}let A=i;function pe(S,G){return t.getContext(S,G)}try{const S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Oc}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",re,!1),A===null){const G="webgl2";if(A=pe(G,S),A===null)throw pe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let me,Me,de,ot,Ae,Oe,yt,_t,w,v,X,J,se,Z,Ie,ue,Pe,De,ae,ve,He,Le,_e,Ve;function k(){me=new Kx(A),me.init(),Le=new PM(A,me),Me=new Bx(A,me,e,Le),de=new CM(A,me),Me.reversedDepthBuffer&&u&&de.buffers.depth.setReversed(!0),ot=new jx(A),Ae=new mM,Oe=new wM(A,me,de,Ae,Me,Le,ot),yt=new Vx(y),_t=new qx(y),w=new ig(A),_e=new Fx(A,w),v=new $x(A,w,ot,_e),X=new Qx(A,v,w,ot),ae=new Jx(A,Me,Oe),ue=new Gx(Ae),J=new pM(y,yt,_t,me,Me,_e,ue),se=new NM(y,Ae),Z=new _M,Ie=new EM(me),De=new Hx(y,yt,_t,de,X,p,l),Pe=new AM(y,X,Me),Ve=new kM(A,ot,Me,de),ve=new Ox(A,me,ot),He=new Zx(A,me,ot),ot.programs=J.programs,y.capabilities=Me,y.extensions=me,y.properties=Ae,y.renderLists=Z,y.shadowMap=Pe,y.state=de,y.info=ot}k();const le=new UM(y,A);this.xr=le,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const S=me.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=me.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(S){S!==void 0&&(H=S,this.setSize(I,W,!1))},this.getSize=function(S){return S.set(I,W)},this.setSize=function(S,G,K=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=S,W=G,t.width=Math.floor(S*H),t.height=Math.floor(G*H),K===!0&&(t.style.width=S+"px",t.style.height=G+"px"),this.setViewport(0,0,S,G)},this.getDrawingBufferSize=function(S){return S.set(I*H,W*H).floor()},this.setDrawingBufferSize=function(S,G,K){I=S,W=G,H=K,t.width=Math.floor(S*K),t.height=Math.floor(G*K),this.setViewport(0,0,S,G)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(ge)},this.setViewport=function(S,G,K,$){S.isVector4?ge.set(S.x,S.y,S.z,S.w):ge.set(S,G,K,$),de.viewport(P.copy(ge).multiplyScalar(H).round())},this.getScissor=function(S){return S.copy(be)},this.setScissor=function(S,G,K,$){S.isVector4?be.set(S.x,S.y,S.z,S.w):be.set(S,G,K,$),de.scissor(z.copy(be).multiplyScalar(H).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(S){de.setScissorTest(Ke=S)},this.setOpaqueSort=function(S){ee=S},this.setTransparentSort=function(S){ie=S},this.getClearColor=function(S){return S.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(S=!0,G=!0,K=!0){let $=0;if(S){let V=!1;if(N!==null){const oe=N.texture.format;V=oe===Yc||oe===Xc||oe===Wc}if(V){const oe=N.texture.type,xe=oe===zn||oe===ji||oe===Ar||oe===Rr||oe===Gc||oe===Vc,Ce=De.getClearColor(),Se=De.getClearAlpha(),ke=Ce.r,Fe=Ce.g,Ue=Ce.b;xe?(_[0]=ke,_[1]=Fe,_[2]=Ue,_[3]=Se,A.clearBufferuiv(A.COLOR,0,_)):(x[0]=ke,x[1]=Fe,x[2]=Ue,x[3]=Se,A.clearBufferiv(A.COLOR,0,x))}else $|=A.COLOR_BUFFER_BIT}G&&($|=A.DEPTH_BUFFER_BIT),K&&($|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",re,!1),De.dispose(),Z.dispose(),Ie.dispose(),Ae.dispose(),yt.dispose(),_t.dispose(),X.dispose(),_e.dispose(),Ve.dispose(),J.dispose(),le.dispose(),le.removeEventListener("sessionstart",Nn),le.removeEventListener("sessionend",Tu),Ai.stop()};function fe(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const S=ot.autoReset,G=Pe.enabled,K=Pe.autoUpdate,$=Pe.needsUpdate,V=Pe.type;k(),ot.autoReset=S,Pe.enabled=G,Pe.autoUpdate=K,Pe.needsUpdate=$,Pe.type=V}function re(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function te(S){const G=S.target;G.removeEventListener("dispose",te),we(G)}function we(S){Be(S),Ae.remove(S)}function Be(S){const G=Ae.get(S).programs;G!==void 0&&(G.forEach(function(K){J.releaseProgram(K)}),S.isShaderMaterial&&J.releaseShaderCache(S))}this.renderBufferDirect=function(S,G,K,$,V,oe){G===null&&(G=D);const xe=V.isMesh&&V.matrixWorld.determinant()<0,Ce=em(S,G,K,$,V);de.setMaterial($,xe);let Se=K.index,ke=1;if($.wireframe===!0){if(Se=v.getWireframeAttribute(K),Se===void 0)return;ke=2}const Fe=K.drawRange,Ue=K.attributes.position;let je=Fe.start*ke,ct=(Fe.start+Fe.count)*ke;oe!==null&&(je=Math.max(je,oe.start*ke),ct=Math.min(ct,(oe.start+oe.count)*ke)),Se!==null?(je=Math.max(je,0),ct=Math.min(ct,Se.count)):Ue!=null&&(je=Math.max(je,0),ct=Math.min(ct,Ue.count));const St=ct-je;if(St<0||St===1/0)return;_e.setup(V,$,Ce,K,Se);let mt,dt=ve;if(Se!==null&&(mt=w.get(Se),dt=He,dt.setIndex(mt)),V.isMesh)$.wireframe===!0?(de.setLineWidth($.wireframeLinewidth*Q()),dt.setMode(A.LINES)):dt.setMode(A.TRIANGLES);else if(V.isLine){let Ne=$.linewidth;Ne===void 0&&(Ne=1),de.setLineWidth(Ne*Q()),V.isLineSegments?dt.setMode(A.LINES):V.isLineLoop?dt.setMode(A.LINE_LOOP):dt.setMode(A.LINE_STRIP)}else V.isPoints?dt.setMode(A.POINTS):V.isSprite&&dt.setMode(A.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Dr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(me.get("WEBGL_multi_draw"))dt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ne=V._multiDrawStarts,xt=V._multiDrawCounts,et=V._multiDrawCount,sn=Se?w.get(Se).bytesPerElement:1,Ji=Ae.get($).currentProgram.getUniforms();for(let rn=0;rn<et;rn++)Ji.setValue(A,"_gl_DrawID",rn),dt.render(Ne[rn]/sn,xt[rn])}else if(V.isInstancedMesh)dt.renderInstances(je,St,V.count);else if(K.isInstancedBufferGeometry){const Ne=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,xt=Math.min(K.instanceCount,Ne);dt.renderInstances(je,St,xt)}else dt.render(je,St)};function ft(S,G,K){S.transparent===!0&&S.side===tn&&S.forceSinglePass===!1?(S.side=nn,S.needsUpdate=!0,qr(S,G,K),S.side=Ei,S.needsUpdate=!0,qr(S,G,K),S.side=tn):qr(S,G,K)}this.compile=function(S,G,K=null){K===null&&(K=S),h=Ie.get(K),h.init(G),b.push(h),K.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),S!==K&&S.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),h.setupLights();const $=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const oe=V.material;if(oe)if(Array.isArray(oe))for(let xe=0;xe<oe.length;xe++){const Ce=oe[xe];ft(Ce,K,V),$.add(Ce)}else ft(oe,K,V),$.add(oe)}),h=b.pop(),$},this.compileAsync=function(S,G,K=null){const $=this.compile(S,G,K);return new Promise(V=>{function oe(){if($.forEach(function(xe){Ae.get(xe).currentProgram.isReady()&&$.delete(xe)}),$.size===0){V(S);return}setTimeout(oe,10)}me.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let st=null;function Xn(S){st&&st(S)}function Nn(){Ai.stop()}function Tu(){Ai.start()}const Ai=new Th;Ai.setAnimationLoop(Xn),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(S){st=S,le.setAnimationLoop(S),S===null?Ai.stop():Ai.start()},le.addEventListener("sessionstart",Nn),le.addEventListener("sessionend",Tu),this.render=function(S,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(G),G=le.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,G,N),h=Ie.get(S,b.length),h.init(G),b.push(h),ne.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Ze.setFromProjectionMatrix(ne,Vn,G.reversedDepth),j=this.localClippingEnabled,$e=ue.init(this.clippingPlanes,j),g=Z.get(S,T.length),g.init(),T.push(g),le.enabled===!0&&le.isPresenting===!0){const oe=y.xr.getDepthSensingMesh();oe!==null&&Da(oe,G,-1/0,y.sortObjects)}Da(S,G,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(ee,ie),O=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,O&&De.addToRenderList(g,S),this.info.render.frame++,$e===!0&&ue.beginShadows();const K=h.state.shadowsArray;Pe.render(K,S,G),$e===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=g.opaque,V=g.transmissive;if(h.setupLights(),G.isArrayCamera){const oe=G.cameras;if(V.length>0)for(let xe=0,Ce=oe.length;xe<Ce;xe++){const Se=oe[xe];Au($,V,S,Se)}O&&De.render(S);for(let xe=0,Ce=oe.length;xe<Ce;xe++){const Se=oe[xe];bu(g,S,Se,Se.viewport)}}else V.length>0&&Au($,V,S,G),O&&De.render(S),bu(g,S,G);N!==null&&U===0&&(Oe.updateMultisampleRenderTarget(N),Oe.updateRenderTargetMipmap(N)),S.isScene===!0&&S.onAfterRender(y,S,G),_e.resetDefaultState(),E=-1,M=null,b.pop(),b.length>0?(h=b[b.length-1],$e===!0&&ue.setGlobalState(y.clippingPlanes,h.state.camera)):h=null,T.pop(),T.length>0?g=T[T.length-1]:g=null};function Da(S,G,K,$){if(S.visible===!1)return;if(S.layers.test(G.layers)){if(S.isGroup)K=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(G);else if(S.isLight)h.pushLight(S),S.castShadow&&h.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Ze.intersectsSprite(S)){$&&m.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ne);const xe=X.update(S),Ce=S.material;Ce.visible&&g.push(S,xe,Ce,K,m.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Ze.intersectsObject(S))){const xe=X.update(S),Ce=S.material;if($&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),m.copy(S.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),m.copy(xe.boundingSphere.center)),m.applyMatrix4(S.matrixWorld).applyMatrix4(ne)),Array.isArray(Ce)){const Se=xe.groups;for(let ke=0,Fe=Se.length;ke<Fe;ke++){const Ue=Se[ke],je=Ce[Ue.materialIndex];je&&je.visible&&g.push(S,xe,je,K,m.z,Ue)}}else Ce.visible&&g.push(S,xe,Ce,K,m.z,null)}}const oe=S.children;for(let xe=0,Ce=oe.length;xe<Ce;xe++)Da(oe[xe],G,K,$)}function bu(S,G,K,$){const V=S.opaque,oe=S.transmissive,xe=S.transparent;h.setupLightsView(K),$e===!0&&ue.setGlobalState(y.clippingPlanes,K),$&&de.viewport(P.copy($)),V.length>0&&Yr(V,G,K),oe.length>0&&Yr(oe,G,K),xe.length>0&&Yr(xe,G,K),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Au(S,G,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[$.id]===void 0&&(h.state.transmissionRenderTarget[$.id]=new pn(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float")?ri:zn,minFilter:Gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const oe=h.state.transmissionRenderTarget[$.id],xe=$.viewport||P;oe.setSize(xe.z*y.transmissionResolutionScale,xe.w*y.transmissionResolutionScale);const Ce=y.getRenderTarget(),Se=y.getActiveCubeFace(),ke=y.getActiveMipmapLevel();y.setRenderTarget(oe),y.getClearColor(q),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear(),O&&De.render(K);const Fe=y.toneMapping;y.toneMapping=yi;const Ue=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),h.setupLightsView($),$e===!0&&ue.setGlobalState(y.clippingPlanes,$),Yr(S,K,$),Oe.updateMultisampleRenderTarget(oe),Oe.updateRenderTargetMipmap(oe),me.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let ct=0,St=G.length;ct<St;ct++){const mt=G[ct],dt=mt.object,Ne=mt.geometry,xt=mt.material,et=mt.group;if(xt.side===tn&&dt.layers.test($.layers)){const sn=xt.side;xt.side=nn,xt.needsUpdate=!0,Ru(dt,K,$,Ne,xt,et),xt.side=sn,xt.needsUpdate=!0,je=!0}}je===!0&&(Oe.updateMultisampleRenderTarget(oe),Oe.updateRenderTargetMipmap(oe))}y.setRenderTarget(Ce,Se,ke),y.setClearColor(q,L),Ue!==void 0&&($.viewport=Ue),y.toneMapping=Fe}function Yr(S,G,K){const $=G.isScene===!0?G.overrideMaterial:null;for(let V=0,oe=S.length;V<oe;V++){const xe=S[V],Ce=xe.object,Se=xe.geometry,ke=xe.group;let Fe=xe.material;Fe.allowOverride===!0&&$!==null&&(Fe=$),Ce.layers.test(K.layers)&&Ru(Ce,G,K,Se,Fe,ke)}}function Ru(S,G,K,$,V,oe){S.onBeforeRender(y,G,K,$,V,oe),S.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(y,G,K,$,S,oe),V.transparent===!0&&V.side===tn&&V.forceSinglePass===!1?(V.side=nn,V.needsUpdate=!0,y.renderBufferDirect(K,G,$,V,S,oe),V.side=Ei,V.needsUpdate=!0,y.renderBufferDirect(K,G,$,V,S,oe),V.side=tn):y.renderBufferDirect(K,G,$,V,S,oe),S.onAfterRender(y,G,K,$,V,oe)}function qr(S,G,K){G.isScene!==!0&&(G=D);const $=Ae.get(S),V=h.state.lights,oe=h.state.shadowsArray,xe=V.state.version,Ce=J.getParameters(S,V.state,oe,G,K),Se=J.getProgramCacheKey(Ce);let ke=$.programs;$.environment=S.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(S.isMeshStandardMaterial?_t:yt).get(S.envMap||$.environment),$.envMapRotation=$.environment!==null&&S.envMap===null?G.environmentRotation:S.envMapRotation,ke===void 0&&(S.addEventListener("dispose",te),ke=new Map,$.programs=ke);let Fe=ke.get(Se);if(Fe!==void 0){if($.currentProgram===Fe&&$.lightsStateVersion===xe)return wu(S,Ce),Fe}else Ce.uniforms=J.getUniforms(S),S.onBeforeCompile(Ce,y),Fe=J.acquireProgram(Ce,Se),ke.set(Se,Fe),$.uniforms=Ce.uniforms;const Ue=$.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ue.clippingPlanes=ue.uniform),wu(S,Ce),$.needsLights=nm(S),$.lightsStateVersion=xe,$.needsLights&&(Ue.ambientLightColor.value=V.state.ambient,Ue.lightProbe.value=V.state.probe,Ue.directionalLights.value=V.state.directional,Ue.directionalLightShadows.value=V.state.directionalShadow,Ue.spotLights.value=V.state.spot,Ue.spotLightShadows.value=V.state.spotShadow,Ue.rectAreaLights.value=V.state.rectArea,Ue.ltc_1.value=V.state.rectAreaLTC1,Ue.ltc_2.value=V.state.rectAreaLTC2,Ue.pointLights.value=V.state.point,Ue.pointLightShadows.value=V.state.pointShadow,Ue.hemisphereLights.value=V.state.hemi,Ue.directionalShadowMap.value=V.state.directionalShadowMap,Ue.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ue.spotShadowMap.value=V.state.spotShadowMap,Ue.spotLightMatrix.value=V.state.spotLightMatrix,Ue.spotLightMap.value=V.state.spotLightMap,Ue.pointShadowMap.value=V.state.pointShadowMap,Ue.pointShadowMatrix.value=V.state.pointShadowMatrix),$.currentProgram=Fe,$.uniformsList=null,Fe}function Cu(S){if(S.uniformsList===null){const G=S.currentProgram.getUniforms();S.uniformsList=Wo.seqWithValue(G.seq,S.uniforms)}return S.uniformsList}function wu(S,G){const K=Ae.get(S);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function em(S,G,K,$,V){G.isScene!==!0&&(G=D),Oe.resetTextureUnits();const oe=G.fog,xe=$.isMeshStandardMaterial?G.environment:null,Ce=N===null?y.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Fs,Se=($.isMeshStandardMaterial?_t:yt).get($.envMap||xe),ke=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Fe=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ue=!!K.morphAttributes.position,je=!!K.morphAttributes.normal,ct=!!K.morphAttributes.color;let St=yi;$.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(St=y.toneMapping);const mt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,dt=mt!==void 0?mt.length:0,Ne=Ae.get($),xt=h.state.lights;if($e===!0&&(j===!0||S!==M)){const Xt=S===M&&$.id===E;ue.setState($,S,Xt)}let et=!1;$.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==xt.state.version||Ne.outputColorSpace!==Ce||V.isBatchedMesh&&Ne.batching===!1||!V.isBatchedMesh&&Ne.batching===!0||V.isBatchedMesh&&Ne.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ne.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ne.instancing===!1||!V.isInstancedMesh&&Ne.instancing===!0||V.isSkinnedMesh&&Ne.skinning===!1||!V.isSkinnedMesh&&Ne.skinning===!0||V.isInstancedMesh&&Ne.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ne.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ne.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ne.instancingMorph===!1&&V.morphTexture!==null||Ne.envMap!==Se||$.fog===!0&&Ne.fog!==oe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ue.numPlanes||Ne.numIntersection!==ue.numIntersection)||Ne.vertexAlphas!==ke||Ne.vertexTangents!==Fe||Ne.morphTargets!==Ue||Ne.morphNormals!==je||Ne.morphColors!==ct||Ne.toneMapping!==St||Ne.morphTargetsCount!==dt)&&(et=!0):(et=!0,Ne.__version=$.version);let sn=Ne.currentProgram;et===!0&&(sn=qr($,G,V));let Ji=!1,rn=!1,er=!1;const vt=sn.getUniforms(),gn=Ne.uniforms;if(de.useProgram(sn.program)&&(Ji=!0,rn=!0,er=!0),$.id!==E&&(E=$.id,rn=!0),Ji||M!==S){de.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),vt.setValue(A,"projectionMatrix",S.projectionMatrix),vt.setValue(A,"viewMatrix",S.matrixWorldInverse);const jt=vt.map.cameraPosition;jt!==void 0&&jt.setValue(A,Ee.setFromMatrixPosition(S.matrixWorld)),Me.logarithmicDepthBuffer&&vt.setValue(A,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&vt.setValue(A,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,rn=!0,er=!0)}if(V.isSkinnedMesh){vt.setOptional(A,V,"bindMatrix"),vt.setOptional(A,V,"bindMatrixInverse");const Xt=V.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),vt.setValue(A,"boneTexture",Xt.boneTexture,Oe))}V.isBatchedMesh&&(vt.setOptional(A,V,"batchingTexture"),vt.setValue(A,"batchingTexture",V._matricesTexture,Oe),vt.setOptional(A,V,"batchingIdTexture"),vt.setValue(A,"batchingIdTexture",V._indirectTexture,Oe),vt.setOptional(A,V,"batchingColorTexture"),V._colorsTexture!==null&&vt.setValue(A,"batchingColorTexture",V._colorsTexture,Oe));const _n=K.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&ae.update(V,K,sn),(rn||Ne.receiveShadow!==V.receiveShadow)&&(Ne.receiveShadow=V.receiveShadow,vt.setValue(A,"receiveShadow",V.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(gn.envMap.value=Se,gn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(gn.envMapIntensity.value=G.environmentIntensity),rn&&(vt.setValue(A,"toneMappingExposure",y.toneMappingExposure),Ne.needsLights&&tm(gn,er),oe&&$.fog===!0&&se.refreshFogUniforms(gn,oe),se.refreshMaterialUniforms(gn,$,H,W,h.state.transmissionRenderTarget[S.id]),Wo.upload(A,Cu(Ne),gn,Oe)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Wo.upload(A,Cu(Ne),gn,Oe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&vt.setValue(A,"center",V.center),vt.setValue(A,"modelViewMatrix",V.modelViewMatrix),vt.setValue(A,"normalMatrix",V.normalMatrix),vt.setValue(A,"modelMatrix",V.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Xt=$.uniformsGroups;for(let jt=0,La=Xt.length;jt<La;jt++){const Ri=Xt[jt];Ve.update(Ri,sn),Ve.bind(Ri,sn)}}return sn}function tm(S,G){S.ambientLightColor.needsUpdate=G,S.lightProbe.needsUpdate=G,S.directionalLights.needsUpdate=G,S.directionalLightShadows.needsUpdate=G,S.pointLights.needsUpdate=G,S.pointLightShadows.needsUpdate=G,S.spotLights.needsUpdate=G,S.spotLightShadows.needsUpdate=G,S.rectAreaLights.needsUpdate=G,S.hemisphereLights.needsUpdate=G}function nm(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(S,G,K){const $=Ae.get(S);$.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ae.get(S.texture).__webglTexture=G,Ae.get(S.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,G){const K=Ae.get(S);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0};const im=A.createFramebuffer();this.setRenderTarget=function(S,G=0,K=0){N=S,R=G,U=K;let $=!0,V=null,oe=!1,xe=!1;if(S){const Se=Ae.get(S);if(Se.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(A.FRAMEBUFFER,null),$=!1;else if(Se.__webglFramebuffer===void 0)Oe.setupRenderTarget(S);else if(Se.__hasExternalTextures)Oe.rebindTextures(S,Ae.get(S.texture).__webglTexture,Ae.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ue=S.depthTexture;if(Se.__boundDepthTexture!==Ue){if(Ue!==null&&Ae.has(Ue)&&(S.width!==Ue.image.width||S.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(S)}}const ke=S.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(xe=!0);const Fe=Ae.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Fe[G])?V=Fe[G][K]:V=Fe[G],oe=!0):S.samples>0&&Oe.useMultisampledRTT(S)===!1?V=Ae.get(S).__webglMultisampledFramebuffer:Array.isArray(Fe)?V=Fe[K]:V=Fe,P.copy(S.viewport),z.copy(S.scissor),Y=S.scissorTest}else P.copy(ge).multiplyScalar(H).floor(),z.copy(be).multiplyScalar(H).floor(),Y=Ke;if(K!==0&&(V=im),de.bindFramebuffer(A.FRAMEBUFFER,V)&&$&&de.drawBuffers(S,V),de.viewport(P),de.scissor(z),de.setScissorTest(Y),oe){const Se=Ae.get(S.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+G,Se.__webglTexture,K)}else if(xe){const Se=G;for(let ke=0;ke<S.textures.length;ke++){const Fe=Ae.get(S.textures[ke]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+ke,Fe.__webglTexture,K,Se)}}else if(S!==null&&K!==0){const Se=Ae.get(S.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Se.__webglTexture,K)}E=-1},this.readRenderTargetPixels=function(S,G,K,$,V,oe,xe,Ce=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ae.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se){de.bindFramebuffer(A.FRAMEBUFFER,Se);try{const ke=S.textures[Ce],Fe=ke.format,Ue=ke.type;if(!Me.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Me.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=S.width-$&&K>=0&&K<=S.height-V&&(S.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ce),A.readPixels(G,K,$,V,Le.convert(Fe),Le.convert(Ue),oe))}finally{const ke=N!==null?Ae.get(N).__webglFramebuffer:null;de.bindFramebuffer(A.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(S,G,K,$,V,oe,xe,Ce=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ae.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se)if(G>=0&&G<=S.width-$&&K>=0&&K<=S.height-V){de.bindFramebuffer(A.FRAMEBUFFER,Se);const ke=S.textures[Ce],Fe=ke.format,Ue=ke.type;if(!Me.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Me.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const je=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,je),A.bufferData(A.PIXEL_PACK_BUFFER,oe.byteLength,A.STREAM_READ),S.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ce),A.readPixels(G,K,$,V,Le.convert(Fe),Le.convert(Ue),0);const ct=N!==null?Ae.get(N).__webglFramebuffer:null;de.bindFramebuffer(A.FRAMEBUFFER,ct);const St=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await p0(A,St,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,je),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,oe),A.deleteBuffer(je),A.deleteSync(St),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,G=null,K=0){const $=Math.pow(2,-K),V=Math.floor(S.image.width*$),oe=Math.floor(S.image.height*$),xe=G!==null?G.x:0,Ce=G!==null?G.y:0;Oe.setTexture2D(S,0),A.copyTexSubImage2D(A.TEXTURE_2D,K,0,0,xe,Ce,V,oe),de.unbindTexture()};const sm=A.createFramebuffer(),rm=A.createFramebuffer();this.copyTextureToTexture=function(S,G,K=null,$=null,V=0,oe=null){oe===null&&(V!==0?(Dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=V,V=0):oe=0);let xe,Ce,Se,ke,Fe,Ue,je,ct,St;const mt=S.isCompressedTexture?S.mipmaps[oe]:S.image;if(K!==null)xe=K.max.x-K.min.x,Ce=K.max.y-K.min.y,Se=K.isBox3?K.max.z-K.min.z:1,ke=K.min.x,Fe=K.min.y,Ue=K.isBox3?K.min.z:0;else{const _n=Math.pow(2,-V);xe=Math.floor(mt.width*_n),Ce=Math.floor(mt.height*_n),S.isDataArrayTexture?Se=mt.depth:S.isData3DTexture?Se=Math.floor(mt.depth*_n):Se=1,ke=0,Fe=0,Ue=0}$!==null?(je=$.x,ct=$.y,St=$.z):(je=0,ct=0,St=0);const dt=Le.convert(G.format),Ne=Le.convert(G.type);let xt;G.isData3DTexture?(Oe.setTexture3D(G,0),xt=A.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Oe.setTexture2DArray(G,0),xt=A.TEXTURE_2D_ARRAY):(Oe.setTexture2D(G,0),xt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,G.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,G.unpackAlignment);const et=A.getParameter(A.UNPACK_ROW_LENGTH),sn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Ji=A.getParameter(A.UNPACK_SKIP_PIXELS),rn=A.getParameter(A.UNPACK_SKIP_ROWS),er=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,mt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,mt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,ke),A.pixelStorei(A.UNPACK_SKIP_ROWS,Fe),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ue);const vt=S.isDataArrayTexture||S.isData3DTexture,gn=G.isDataArrayTexture||G.isData3DTexture;if(S.isDepthTexture){const _n=Ae.get(S),Xt=Ae.get(G),jt=Ae.get(_n.__renderTarget),La=Ae.get(Xt.__renderTarget);de.bindFramebuffer(A.READ_FRAMEBUFFER,jt.__webglFramebuffer),de.bindFramebuffer(A.DRAW_FRAMEBUFFER,La.__webglFramebuffer);for(let Ri=0;Ri<Se;Ri++)vt&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ae.get(S).__webglTexture,V,Ue+Ri),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ae.get(G).__webglTexture,oe,St+Ri)),A.blitFramebuffer(ke,Fe,xe,Ce,je,ct,xe,Ce,A.DEPTH_BUFFER_BIT,A.NEAREST);de.bindFramebuffer(A.READ_FRAMEBUFFER,null),de.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||Ae.has(S)){const _n=Ae.get(S),Xt=Ae.get(G);de.bindFramebuffer(A.READ_FRAMEBUFFER,sm),de.bindFramebuffer(A.DRAW_FRAMEBUFFER,rm);for(let jt=0;jt<Se;jt++)vt?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,_n.__webglTexture,V,Ue+jt):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,_n.__webglTexture,V),gn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Xt.__webglTexture,oe,St+jt):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Xt.__webglTexture,oe),V!==0?A.blitFramebuffer(ke,Fe,xe,Ce,je,ct,xe,Ce,A.COLOR_BUFFER_BIT,A.NEAREST):gn?A.copyTexSubImage3D(xt,oe,je,ct,St+jt,ke,Fe,xe,Ce):A.copyTexSubImage2D(xt,oe,je,ct,ke,Fe,xe,Ce);de.bindFramebuffer(A.READ_FRAMEBUFFER,null),de.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else gn?S.isDataTexture||S.isData3DTexture?A.texSubImage3D(xt,oe,je,ct,St,xe,Ce,Se,dt,Ne,mt.data):G.isCompressedArrayTexture?A.compressedTexSubImage3D(xt,oe,je,ct,St,xe,Ce,Se,dt,mt.data):A.texSubImage3D(xt,oe,je,ct,St,xe,Ce,Se,dt,Ne,mt):S.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,oe,je,ct,xe,Ce,dt,Ne,mt.data):S.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,oe,je,ct,mt.width,mt.height,dt,mt.data):A.texSubImage2D(A.TEXTURE_2D,oe,je,ct,xe,Ce,dt,Ne,mt);A.pixelStorei(A.UNPACK_ROW_LENGTH,et),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,sn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ji),A.pixelStorei(A.UNPACK_SKIP_ROWS,rn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,er),oe===0&&G.generateMipmaps&&A.generateMipmap(xt),de.unbindTexture()},this.initRenderTarget=function(S){Ae.get(S).__webglFramebuffer===void 0&&Oe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Oe.setTextureCube(S,0):S.isData3DTexture?Oe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Oe.setTexture2DArray(S,0):Oe.setTexture2D(S,0),de.unbindTexture()},this.resetState=function(){R=0,U=0,N=null,de.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}const kd=new bi,yo=new F;class nu extends K0{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new rt(e,3)),this.setAttribute("uv",new rt(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new _c(t,6,1);return this.setAttribute("instanceStart",new Wn(i,3,0)),this.setAttribute("instanceEnd",new Wn(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new _c(t,6,1);return this.setAttribute("instanceColorStart",new Wn(i,3,0)),this.setAttribute("instanceColorEnd",new Wn(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new X0(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),kd.setFromBufferAttribute(t),this.boundingBox.union(kd))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new js),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)yo.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(yo)),yo.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(yo));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}he.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ze(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Qt.line={uniforms:Bs.merge([he.common,he.fog,he.line]),vertexShader:`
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
		`};class wh extends $t{constructor(e){super({type:"LineMaterial",uniforms:Bs.clone(Qt.line.uniforms),vertexShader:Qt.line.vertexShader,fragmentShader:Qt.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const dl=new pt,Hd=new F,Fd=new F,Nt=new pt,kt=new pt,kn=new pt,fl=new F,hl=new Mt,Ht=new eg,Od=new F,Eo=new bi,To=new js,Hn=new pt;let On,qi;function Bd(n,e,t){return Hn.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),Hn.multiplyScalar(1/Hn.w),Hn.x=qi/t.width,Hn.y=qi/t.height,Hn.applyMatrix4(n.projectionMatrixInverse),Hn.multiplyScalar(1/Hn.w),Math.abs(Math.max(Hn.x,Hn.y))}function FM(n,e){const t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,l=o;a<l;a++){Ht.start.fromBufferAttribute(s,a),Ht.end.fromBufferAttribute(r,a),Ht.applyMatrix4(t);const c=new F,f=new F;On.distanceSqToSegment(Ht.start,Ht.end,f,c),f.distanceTo(c)<qi*.5&&e.push({point:f,pointOnLine:c,distance:On.origin.distanceTo(f),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function OM(n,e,t){const i=e.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,f=Math.min(a.instanceCount,l.count),d=-e.near;On.at(1,kn),kn.w=1,kn.applyMatrix4(e.matrixWorldInverse),kn.applyMatrix4(i),kn.multiplyScalar(1/kn.w),kn.x*=r.x/2,kn.y*=r.y/2,kn.z=0,fl.copy(kn),hl.multiplyMatrices(e.matrixWorldInverse,o);for(let u=0,p=f;u<p;u++){if(Nt.fromBufferAttribute(l,u),kt.fromBufferAttribute(c,u),Nt.w=1,kt.w=1,Nt.applyMatrix4(hl),kt.applyMatrix4(hl),Nt.z>d&&kt.z>d)continue;if(Nt.z>d){const b=Nt.z-kt.z,y=(Nt.z-d)/b;Nt.lerp(kt,y)}else if(kt.z>d){const b=kt.z-Nt.z,y=(kt.z-d)/b;kt.lerp(Nt,y)}Nt.applyMatrix4(i),kt.applyMatrix4(i),Nt.multiplyScalar(1/Nt.w),kt.multiplyScalar(1/kt.w),Nt.x*=r.x/2,Nt.y*=r.y/2,kt.x*=r.x/2,kt.y*=r.y/2,Ht.start.copy(Nt),Ht.start.z=0,Ht.end.copy(kt),Ht.end.z=0;const x=Ht.closestPointToPointParameter(fl,!0);Ht.at(x,Od);const g=f0.lerp(Nt.z,kt.z,x),h=g>=-1&&g<=1,T=fl.distanceTo(Od)<qi*.5;if(h&&T){Ht.start.fromBufferAttribute(l,u),Ht.end.fromBufferAttribute(c,u),Ht.start.applyMatrix4(o),Ht.end.applyMatrix4(o);const b=new F,y=new F;On.distanceSqToSegment(Ht.start,Ht.end,y,b),t.push({point:y,pointOnLine:b,distance:On.origin.distanceTo(y),object:n,face:null,faceIndex:u,uv:null,uv1:null})}}}class Ph extends zt{constructor(e=new nu,t=new wh({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,l=t.count;o<l;o++,a+=2)Hd.fromBufferAttribute(t,o),Fd.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Hd.distanceTo(Fd);const r=new _c(s,2,1);return e.setAttribute("instanceDistanceStart",new Wn(r,1,0)),e.setAttribute("instanceDistanceEnd",new Wn(r,1,1)),this}raycast(e,t){const i=this.material.worldUnits,s=e.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;On=e.ray;const o=this.matrixWorld,a=this.geometry,l=this.material;qi=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),To.copy(a.boundingSphere).applyMatrix4(o);let c;if(i)c=qi*.5;else{const d=Math.max(s.near,To.distanceToPoint(On.origin));c=Bd(s,d,l.resolution)}if(To.radius+=c,On.intersectsSphere(To)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Eo.copy(a.boundingBox).applyMatrix4(o);let f;if(i)f=qi*.5;else{const d=Math.max(s.near,Eo.distanceToPoint(On.origin));f=Bd(s,d,l.resolution)}Eo.expandByScalar(f),On.intersectsBox(Eo)!==!1&&(i?FM(this,t):OM(this,s,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(dl),this.material.uniforms.resolution.value.set(dl.z,dl.w))}}const Dh=[];function it(n,e,t={}){const i=new wh({color:n,linewidth:e,transparent:t.transparent??!1,opacity:t.opacity??1,fog:t.fog??!0,depthWrite:!1});return Dh.push(i),i}function Lh(n){return n.attributes.position.array}function vr(n,e){const t=new nu,i=Lh(n);i.length<6?t.setPositions([0,0,0,0,0,0]):t.setPositions(i);const s=new Ph(t,e);return s.frustumCulled=!1,s.visible=i.length>=6,s}function Ft(n,e){const t=new nu;t.setPositions(n);const i=new Ph(t,e);return i.frustumCulled=!1,i}function iu(n,e){const t=Lh(e);if(t.length<6){n.visible=!1;return}n.visible=!0,n.geometry.setPositions(t)}function cr(n,e){if(e.length<6){n.visible=!1;return}n.visible=!0,n.geometry.setPositions(e)}function Ih(n,e){for(const t of Dh)t.resolution.set(n,e)}const BM=["mines","scanner","shield","caltrops"],Gs=["mines","caltrops","scanner","shield"],GM=3,Uh=90,VM=60,WM=3600,XM=1.6,zh=2.2,Nh=3,YM=2,kh=120,qM=2.2,KM=1800,$M=2,ZM=5,jM=.97,JM=1,QM=1800,eS=45,tS=120,nS=1,iS=3,sS=1200,rS=6,oS=2,Gd=5.5;function aS(n){return n==="mines"?GM:n==="caltrops"?YM:n==="scanner"?JM:n==="shield"?nS:0}function lS(n){return n==="mines"?Uh:n==="caltrops"?kh:0}function Vs(n){return{id:n,charges:aS(n),cooldownUntil:0}}const su=[{id:"mines",label:"Mine Layer",code:"MINE",description:"Deploy limited pressure mines with an arming delay."},{id:"scanner",label:"Scanner Beacon",code:"SCAN",description:"Deploy a destructible local scanner pulse."},{id:"shield",label:"Shield Emitter",code:"SHLD",description:"Raise a small temporary shell barrier."},{id:"caltrops",label:"Caltrops",code:"CAL",description:"Scatter ground hazards that slow and damage treads."}];function cS(n){let e=n>>>0;const t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:t,int:(i,s)=>i+Math.floor(t()*(s-i+1)),state:()=>e}}const ye=.3,Ra={hull:3,tread:2,gun:2,engine:2,core:1,ammo:1,scanner:6},uS={hull:1,tread:1.2,gun:.8,engine:1.5,core:1,ammo:1,scanner:3},dS={H:"hull",T:"tread",G:"gun",E:"engine",C:"core",A:"ammo",S:"scanner"};function Hh(n){return{size:n,cells:new Array(n.x*n.y*n.z).fill(null),rev:0}}function ru(n,e,t,i){return e>=0&&t>=0&&i>=0&&e<n.size.x&&t<n.size.y&&i<n.size.z}function ou(n,e,t,i){return e+t*n.size.x+i*n.size.x*n.size.y}function Ot(n,e,t,i){return ru(n,e,t,i)?n.cells[ou(n,e,t,i)]:null}function Ws(n,e,t,i,s){ru(n,e,t,i)&&(n.cells[ou(n,e,t,i)]=s,n.rev++)}function au(n,e){let t=0;for(const i of n.cells)i&&i.type===e&&t++;return t}function gt(n){const e=n.length,t=Math.max(...n.map(r=>r.length)),i=Math.max(...n.map(r=>Math.max(...r.map(o=>o.length)))),s=Hh({x:i,y:e,z:t});for(let r=0;r<e;r++)for(let o=0;o<t;o++){const a=n[r][o]??"";for(let l=0;l<i;l++){const c=dS[a[l]??"."];c&&(s.cells[ou(s,l,r,o)]={type:c,hp:Ra[c]})}}return s.rev=1,s}function Sn(n,e){let t=0;for(const i of n.cells)i&&i.type===e&&(t+=i.hp);return t}function lu(n,e){return{hull:Sn(n,"hull")+Sn(e,"hull"),core:Sn(n,"core"),tread:Sn(n,"tread"),gun:Sn(e,"gun"),engine:Sn(n,"engine")}}function pl(n,e){return e<=0?0:Math.max(0,Math.min(1,n/e))}function ca(n){if(n.systems)return n.systems;const e=pl(Sn(n.hull,"tread"),n.maxHp.tread),t=pl(Sn(n.hull,"engine"),n.maxHp.engine),i=pl(Sn(n.turret,"gun"),n.maxHp.gun);return n.systems={drive:Math.max(0,Math.min(1,e*(.8+.2*t))),weapon:Math.max(0,Math.min(1,i))},n.systems}function fS(n){return Math.max(0,Math.min(1,n))}function hS(n){return Math.max(0,Math.min(1,n))}function pS(n){return .3+.7*Math.max(0,Math.min(1,n))}function mS(n){return .4+.6*Math.max(0,Math.min(1,n))}function gS(n){return 1+1.5*(1-Math.max(0,Math.min(1,n)))}const Hi=()=>({throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1,firePressed:!1,deploy:!1,deployPressed:!1}),Mc=[Array(10).fill("TT.......TT"),["TTHHEEEHHTT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TT.HHHHH.TT","TT..HHH..TT"],["...........",".TTHHHHHTT.",".TTHHHHHTT.",".TTHHCHHTT.",".TTHHCHHTT.",".TTHHHHHTT.",".TT.HHH.TT.",".TT..H..TT.","...........","..........."]],Sc=[[".HHH.","HHHHH","HHGHH",".GGG.",".GGG.",".GGG."],[".....",".HHH.",".HHH.","..G..","..G..","..G.."]],_S=-.09,xS=1.05,vS=1.4,Qn=(n,e,t)=>n<e?e:n>t?t:n;function Fh(n,e){let t=0;for(const r of[n,e])for(const o of r.cells)o&&(t+=uS[o.type]);const i=90/Math.sqrt(t),s=au(n,"tread");return{mass:t,topSpeed:i,accel:i/2.5,turnRate:1.8*Qn(s/72,.5,1.5),turretSlew:2.2,fireRateMul:1,damageTakenMul:1}}function ua(n,e,t,i,s=0,r=n===0){const o=gt(Mc),a=gt(Sc);return{id:n,team:s,hull:o,turret:a,hullBlueprint:gt(Mc),turretBlueprint:gt(Sc),x:e,z:t,heading:i,speed:0,turretYaw:0,gunPitch:0,stats:Fh(o,a),maxHp:lu(o,a),turretPivot:{x:0,y:o.size.y*ye,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,pointDefense:!1,human:r,variant:"player"}}const MS=Mc,SS=Sc,yS=[Array(14).fill("TT.........TT"),["TTHHEEEEEHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TT.HHHHHHH.TT","TT..HHHHH..TT","TT...HHH...TT"],[".............",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHCHHHTT.",".TTHHHCHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TT.HHHHH.TT.",".TT..HHH..TT.",".TT...H...TT.","............."]],ES=[[".HHHH.","HHHHHH","HHGGHH",".HGGH.",".GGGG.",".GGGG.",".GGGG.",".GGGG.",".GGGG."],["......",".HHHH.",".HGGH.","..GG..","..GG..","..GG..","..GG..","..GG..","..GG.."]];function cu(n,e,t,i,s,r=1,o=!1){const a=e==="slow"?MS:yS,l=e==="slow"?SS:ES,c=gt(a),f=gt(l),d=Fh(c,f),u=e==="super",p=u?1.8:.5;return d.topSpeed*=p,d.accel=d.topSpeed/(u?1.8:2.5),d.turretSlew=u?2.8:.785,u&&(d.turnRate*=1.12,d.fireRateMul=.5,d.damageTakenMul=.5),{id:n,team:r,hull:c,turret:f,hullBlueprint:gt(a),turretBlueprint:gt(l),x:t,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:d,maxHp:lu(c,f),turretPivot:{x:0,y:c.size.y*ye,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,pointDefense:u,human:o,variant:e}}function Oh(n,e){const t=Math.cos(n.heading),i=Math.sin(n.heading);return[n.x+e[0]*t+e[2]*i,e[1],n.z-e[0]*i+e[2]*t]}function Ca(n,e){const t=Math.cos(n.heading),i=Math.sin(n.heading),s=e[0]-n.x,r=e[2]-n.z;return[s*t-r*i,e[1],s*i+r*t]}function Br(n,e){const t=Math.cos(n.gunPitch),i=Math.sin(n.gunPitch),s=e[1]*t+e[2]*i,r=-e[1]*i+e[2]*t,o=Math.cos(n.turretYaw),a=Math.sin(n.turretYaw),l=e[0]*o+r*a,c=-e[0]*a+r*o;return Oh(n,[l+n.turretPivot.x,s+n.turretPivot.y,c+n.turretPivot.z])}function Bh(n,e){const t=Ca(n,e),i=t[0]-n.turretPivot.x,s=t[1]-n.turretPivot.y,r=t[2]-n.turretPivot.z,o=Math.cos(n.turretYaw),a=Math.sin(n.turretYaw),l=i*o-r*a,c=i*a+r*o,f=Math.cos(n.gunPitch),d=Math.sin(n.gunPitch);return[l,s*f-c*d,s*d+c*f]}function yc(n){const e=n.heading+n.turretYaw,t=Math.cos(n.gunPitch);return[t*Math.sin(e),Math.sin(n.gunPitch),t*Math.cos(e)]}function Gh(n,e,t,i){const s=ca(n),r=Qn(e.throttle,-1,1)*n.stats.topSpeed*fS(s.drive),o=n.stats.accel*pS(s.drive)*t;n.speed+=Qn(r-n.speed,-o,o),n.heading+=Qn(e.turn,-1,1)*n.stats.turnRate*hS(s.drive)*t,n.x+=Math.sin(n.heading)*n.speed*t,n.z+=Math.cos(n.heading)*n.speed*t;const a=i-1.5;n.x=Qn(n.x,-a,a),n.z=Qn(n.z,-a,a),n.turretYaw+=Qn(e.turretYaw,-1,1)*n.stats.turretSlew*mS(s.weapon)*t,n.gunPitch=Qn(n.gunPitch+Qn(e.gunPitch,-1,1)*vS*t,_S,xS)}const Vd=[[".HHH.","HHHHH","HHCHH","HHHHH",".HHH."],["HHHHH","HHHHH","HHHHH","HHHHH","HHHHH"],[".HHH.","HHHHH","HHHHH","HHHHH",".HHH."]],Wd=[["..G..",".GGG.","GGGGG",".GGG.","..G..","..G..","..G..","..G..","..G.."],[".....","..G..","..G..","..G..","..G..","..G..","..G..","..G..","....."]];function Vh(n,e,t,i,s){const r=gt(Vd),o=gt(Wd);return{id:n,team:e,hull:r,turret:o,hullBlueprint:gt(Vd),turretBlueprint:gt(Wd),x:t,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:{mass:1,topSpeed:0,accel:0,turnRate:0,turretSlew:1.6,fireRateMul:1,damageTakenMul:1},maxHp:lu(r,o),turretPivot:{x:0,y:r.size.y*ye,z:0},alive:!0,cooldown:0,spawnTick:-1e3,selfDestructTick:null,stationary:!0}}const Is=17,ml=5;function TS(n,e,t){const i=(Is-1)/2;for(let s=0;s<Is;s++)for(let r=0;r<Is;r++){const o=r-i,a=s-i;o*o+a*a<=t*t&&Ws(n,r,e,s,{type:"hull",hp:Ra.hull})}}function bS(){const n=Hh({x:Is,y:40,z:Is}),e=Math.floor((Is-ml)/2);for(let t=e;t<e+ml;t++)for(let i=e;i<e+ml;i++)for(let s=0;s<=18;s++)Ws(n,i,s,t,{type:"hull",hp:Ra.hull});for(let t=14;t<40;t++){const i=(t-14)/25;TS(n,t,Math.max(1,Math.round(8*(1-i))))}return n.rev=1,n}function AS(n){return bS()}const Wh=[{kind:"pine",x:24,z:30},{kind:"pine",x:-38,z:12},{kind:"pine",x:60,z:-45},{kind:"pine",x:-70,z:-60},{kind:"pine",x:10,z:-90},{kind:"pine",x:95,z:70},{kind:"pine",x:-110,z:85},{kind:"pine",x:-15,z:55},{kind:"pine",x:45,z:80},{kind:"pine",x:-60,z:-20},{kind:"pine",x:80,z:-10},{kind:"pine",x:-95,z:-105},{kind:"pine",x:130,z:20}],RS=[["HHHHHHHHHH"],["HHHHHHHHHH"],["HHHHHHHHHH"]],CS=[["H","H","H","H","H","H","H","H","H","H"],["H","H","H","H","H","H","H","H","H","H"],["H","H","H","H","H","H","H","H","H","H"]],wS=[["HHHHHHHHHHHHHHHHHHHH"],["HHHHHHHHHHHHHHHHHHHH"],["HHHHHHHHHHHHHHHHHHHH"]],PS=[Array(20).fill("H"),Array(20).fill("H"),Array(20).fill("H")],DS=Array.from({length:12},()=>["H".repeat(40),"H".repeat(40),"H".repeat(40)]),LS=Array.from({length:12},()=>Array(40).fill("HHH")),IS=[["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH"]],US=[["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"]],zS=[["HHHH","HAAH","HAAH","HHHH"],["HHHH","HAAH","HAAH","HHHH"]],NS=[["HH.","HHH",".HH"],["HH.",".H.","..."]],kS=[["SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS"],["SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS"],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG"],["..GGG..","..GGG..","..GGG..","..GGG..","..GGG..","..GGG..","..GGG.."],["...G...","...G...","...G...","...G...","...G...","...G...","...G..."],["...G...","...G...","...G...","...G...","...G...","...G...","...G..."]],HS=[["H"],["H"],["H"],["G"]],FS=[["SSS","SSS","SSS"],[".S.","SSS",".S."],["...",".S.","..."],["...",".S.","..."],["...",".S.","..."],["...",".G.","..."]];function OS(n){switch(n){case"wall":return gt(RS);case"wallZ":return gt(CS);case"wallLong":return gt(wS);case"wallZLong":return gt(PS);case"baseWallX":return gt(DS);case"baseWallZ":return gt(LS);case"bunker":return gt(IS);case"tower":return gt(US);case"depot":return gt(zS);case"rocks":return gt(NS);case"scan":return gt(kS);case"beacon":return gt(FS);case"pylon":return gt(HS);case"pine":return AS()}}function wt(n,e,t,i,s){return{id:n,kind:e,grid:OS(e),x:t,z:i,owner:s}}[wt(100,"wall",-20,-35),wt(101,"wall",35,55),wt(102,"bunker",-55,40),wt(103,"tower",70,-70),wt(104,"depot",15,-55),wt(105,"scan",-40,-80),wt(106,"pylon",-6,70),wt(107,"pylon",6,70),...Wh.map((n,e)=>wt(200+e,n.kind,n.x,n.z))];function Xh(n,e){const t=[];for(let i=0;i<n.size.z;i++)for(let s=0;s<n.size.y;s++)for(let r=0;r<n.size.x;r++){const o=Ot(n,r,s,i);if(!o)continue;(e==="hull"?o.type==="core":e==="turret"?o.type==="gun":s===0)&&t.push([r,s,i])}return t}const BS=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function Xo(n,e){if(e.length===0){const c=[];for(let f=0;f<n.size.z;f++)for(let d=0;d<n.size.y;d++)for(let u=0;u<n.size.x;u++)Ot(n,u,d,f)&&c.push([u,d,f]);for(const f of c)Ws(n,f[0],f[1],f[2],null);return c}const t=n.size.x,i=n.size.y,s=n.size.z,r=new Uint8Array(t*i*s),o=(c,f,d)=>c+f*t+d*t*i,a=[];for(const c of e){const f=c[0],d=c[1],u=c[2];if(f<0||d<0||u<0||f>=t||d>=i||u>=s)continue;const p=o(f,d,u);r[p]||(r[p]=1,a.push(p))}for(;a.length;){const c=a.pop(),f=c%t,d=Math.floor(c/t)%i,u=Math.floor(c/(t*i));for(const p of BS){const _=f+p[0],x=d+p[1],g=u+p[2];if(_<0||x<0||g<0||_>=t||x>=i||g>=s)continue;const h=o(_,x,g);r[h]||!n.cells[h]||(r[h]=1,a.push(h))}}const l=[];for(let c=0;c<s;c++)for(let f=0;f<i;f++)for(let d=0;d<t;d++){const u=o(d,f,c);n.cells[u]&&!r[u]&&l.push([d,f,c])}for(const c of l)Ws(n,c[0],c[1],c[2],null);return l}function Lr(n,e,t,i,s=!1){const r=ye,o=[e[0]/r+n.size.x/2,e[1]/r,e[2]/r+n.size.z/2],a=[t[0]/r,t[1]/r,t[2]/r];if(a[0]===0&&a[1]===0&&a[2]===0)return[];let l=0,c=i;for(let h=0;h<3;h++){const b=h===0?n.size.x:h===1?n.size.y:n.size.z;if(Math.abs(a[h])<1e-12){if(o[h]<0||o[h]>b)return[];continue}let y=(0-o[h])/a[h],C=(b-o[h])/a[h];if(y>C&&([y,C]=[C,y]),y>l&&(l=y),C<c&&(c=C),l>c)return[]}if(c<0)return[];const f=Math.min(i,c),d=[Math.floor(o[0]),Math.floor(o[1]),Math.floor(o[2])],u=[a[0]>0?1:a[0]<0?-1:0,a[1]>0?1:a[1]<0?-1:0,a[2]>0?1:a[2]<0?-1:0],p=[a[0]!==0?Math.abs(1/a[0]):1/0,a[1]!==0?Math.abs(1/a[1]):1/0,a[2]!==0?Math.abs(1/a[2]):1/0],_=[0,1,2].map(h=>a[h]===0?1/0:((u[h]>0?d[h]+1:d[h])-o[h])/a[h]),x=[];let g=0;for(let h=0;h<1024&&!(g>f||ru(n,d[0],d[1],d[2])&&Ot(n,d[0],d[1],d[2])&&(x.push({cell:[d[0],d[1],d[2]],t:g}),s));h++){const T=_[0]<=_[1]?_[0]<=_[2]?0:2:_[1]<=_[2]?1:2;g=_[T],d[T]+=u[T],_[T]+=p[T]}return x}const Yh=120,qh=.9,GS=6,VS=1,Kh=2.5,$h=3,Zh=400,WS=72,Xs=36e3,jh=7200,XS=45,YS={hull:2,tread:2,gun:1.5,engine:2,core:3,ammo:1,scanner:5},Jh=7,qS=6,gl=4,Ki=9,Ir=6.5,KS=7,Xd=100,Yd=12,$S=6,ZS=2400,jS=3,JS=8,Qh=600,QS=4.5,ey=6,qd=180,ty=30,ep=150,ny=300,Ec=180,iy=120;function Wi(n,e){const t=e.human===!0&&n.bomber?.playerControlled===!0&&n.bomber.owner===e.id;return e.alive&&n.tick-e.spawnTick>=iy&&!t}function uu(n,e,t){let i=n.incomingFire.get(e);i||(i=new Map,n.incomingFire.set(e,i)),i.set(t,n.tick)}function tp(n,e,t=Ec){const i=n.incomingFire.get(e);return i?[...i.entries()].filter(([,s])=>n.tick-s<=t).map(([s])=>s):[]}function Gr(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return!0;const r=[i[0]/s,i[1]/s,i[2]/s];for(const o of n.structures){if(o.grid.cells.every(l=>!l))continue;const a=[e[0]-o.x,e[1],e[2]-o.z];if(Lr(o.grid,a,r,s,!0).length)return!1}return!0}function sy(n,e,t,i,s){let r=i,o="max";if(t[1]<-1e-6){const a=-e[1]/t[1];a>=0&&a<r&&(r=a,o="ground")}for(const a of n.structures){if(a.grid.cells.every(f=>!f))continue;const l=[e[0]-a.x,e[1],e[2]-a.z],c=Lr(a.grid,l,t,r,!0);c.length&&c[0].t<r&&(r=c[0].t,o="grid")}for(const a of n.tanks)if(!(!a.alive||a.id===s))for(const l of["hull","turret"]){const c=l==="hull"?a.hull:a.turret,f=l==="hull"?Ca:Bh,d=f(a,e),u=ry(f(a,[e[0]+t[0],e[1]+t[1],e[2]+t[2]]),d),p=Lr(c,d,u,r,!0);p.length&&p[0].t<r&&(r=p[0].t,o="grid")}return{pos:[e[0]+t[0]*r,e[1]+t[1]*r,e[2]+t[2]*r],hit:o}}const ry=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]];function ur(n,e,t,i){let s=n.awareness.get(e.id);s||(s=new Map,n.awareness.set(e.id,s)),s.set(t.id,{x:t.x,z:t.z,heading:t.heading,turretYaw:t.turretYaw,tick:n.tick,source:i})}function np(n){for(const s of n.structures)s.untilTick===void 0||n.tick<s.untilTick||s.grid.cells.some(Boolean)&&(s.grid.cells.fill(null),s.grid.rev++);for(const[s,r]of n.incomingFire){for(const[o,a]of r)n.tick-a>Ec&&r.delete(o);r.size||n.incomingFire.delete(s)}const e=n.tanks.filter(s=>s.alive),t=(s,r)=>n.mode!=="tdm"||s.team!==r.team,i=n.tick%6===0;for(const s of e){let r=n.awareness.get(s.id);r||(r=new Map,n.awareness.set(s.id,r));for(const[o,a]of r){const l=a.source==="gunfire"||a.source==="ping"?Ec:ny;n.tick-a.tick>l&&r.delete(o)}if(!(n.stormUntil>n.tick))for(const o of n.tanks){if(o.id===s.id||!t(s,o)||!Wi(n,o))continue;const a=Math.hypot(o.x-s.x,o.z-s.z);a<=ty?ur(n,s,o,"proximity"):i&&a<=ep&&Gr(n,[s.x,1.2,s.z],[o.x,1.2,o.z])&&ur(n,s,o,"los")}}for(const s of n.events)if(s.kind==="fire"){const r=n.tanks.find(o=>o.id===s.owner);if(!r||!Wi(n,r))continue;for(const o of e){if(o.id===r.id||!t(o,r))continue;ur(n,o,r,"gunfire");const a=[o.x-s.pos[0],1.2-s.pos[1],o.z-s.pos[2]],l=Math.max(0,Math.min(120,a[0]*s.dir[0]+a[1]*s.dir[1]+a[2]*s.dir[2]));Math.hypot(a[0]-s.dir[0]*l,a[1]-s.dir[1]*l,a[2]-s.dir[2]*l)<3.5&&(n.threats.set(o.id,{tick:n.tick,from:r.id}),uu(n,o.id,r.id))}}else if(s.kind==="scanPing"&&s.owner===void 0)for(const r of e)for(const o of n.tanks)o.id!==r.id&&t(r,o)&&Wi(n,o)&&ur(n,r,o,"ping");if(n.tick%tS===0)for(const s of n.structures){if(s.kind!=="beacon"||s.owner===void 0||!s.grid.cells.some(Boolean))continue;const r=n.tanks.find(o=>o.id===s.owner&&o.alive);if(r){for(const o of n.tanks)o.id===r.id||!t(r,o)||!Wi(n,o)||Math.hypot(o.x-s.x,o.z-s.z)<=eS&&ur(n,r,o,"ping");n.events.push({kind:"scanPing",owner:s.owner,pos:[s.x,.5,s.z]})}}}function ip(n,e){const t=n.bases.find(r=>r.team===e)??n.bases[0];if(!t)return{x:0,z:0,heading:0};const i=t.stages[0],s=i?Math.atan2(i.x-t.spawnX,i.z-t.spawnZ):0;for(let r=0;r<30;r++){const o=n.rng.next()*Math.PI*2,a=1+n.rng.next()*6,l=Math.max(-190,Math.min(190,t.spawnX+Math.sin(o)*a)),c=Math.max(-190,Math.min(190,t.spawnZ+Math.cos(o)*a));let f=!0;for(const d of n.structures){if(!d.grid.cells.some(_=>_))continue;const u=d.grid.size.x*ye/2+2.5,p=d.grid.size.z*ye/2+2.5;if(Math.abs(l-d.x)<u&&Math.abs(c-d.z)<p){f=!1;break}}if(f&&!n.tanks.some(d=>d.alive&&Math.hypot(d.x-l,d.z-c)<4))return{x:l,z:c,heading:s}}return{x:t.spawnX,z:t.spawnZ,heading:s}}const ei=[{x:-170,z:0},{x:170,z:0},{x:0,z:-170},{x:0,z:170},{x:-120,z:-120},{x:120,z:-120},{x:-120,z:120},{x:120,z:120}];function sp(n){let e=null,t=-1/0;for(const i of ei){let s=!0;for(const o of n.structures){if(!o.grid.cells.some(c=>c))continue;const a=o.grid.size.x*ye/2+3,l=o.grid.size.z*ye/2+3;if(Math.abs(i.x-o.x)<a&&Math.abs(i.z-o.z)<l){s=!1;break}}if(!s)continue;for(const o of n.mines)if(Math.hypot(i.x-o.x,i.z-o.z)<7){s=!1;break}if(!s)continue;for(const o of n.caltrops)if(Math.hypot(i.x-o.x,i.z-o.z)<o.radius+2){s=!1;break}if(!s)continue;let r=1/0;for(const o of n.tanks)o.alive&&(r=Math.min(r,Math.hypot(o.x-i.x,o.z-i.z)));r>t&&(t=r,e={x:i.x,z:i.z,heading:Math.atan2(-i.x,-i.z)})}return e??{x:ei[0].x,z:ei[0].z,heading:Math.atan2(-ei[0].x,-ei[0].z)}}const Ys={slow:{speedMul:.5,slew:.785,thinkTicks:24,err:.105,cooldown:[2.5,3.5],range:[60,100],turretShotChance:.1},super:{speedMul:1.2,slew:2.094,thinkTicks:15,err:.035,cooldown:[1.4,2],range:[40,80],turretShotChance:.15},turret:{speedMul:0,slew:1.6,thinkTicks:15,err:.03,cooldown:[1.2,2],range:[0,50],turretShotChance:.2}};function du(n,e=!1){return{kind:n,mode:"patrol",targetId:null,playerTracker:e,aim:null,aimY:.45,patrolGoal:null,investigateGoal:null,searchCenter:null,searchUntilTick:0,coverGoal:null,coverStructureId:null,nextCoverSeekTick:0,orbitAngle:null,orbitDirection:1,nextOrbitTick:0,fleeGoal:null,nextFleeSeekTick:0,avoidGoal:null,reposition:null,nextThink:0,lastTargetSwitchTick:-9999,stuckTicks:0,lastThrottle:0,lastShotTick:-9999,shotsAtContact:0,lastX:0,lastZ:0,debug:{intent:null,los:!1,err:0,evading:!1,outnumbered:!1}}}const Tt=(n,e,t)=>n<e?e:n>t?t:n,bo=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),_l=n=>{for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n},Pt=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function oy(n,e,t){const i=n.awareness.get(e.id);if(!i)return null;const s=[];for(const[d,u]of i){const p=n.tanks.find(g=>g.id===d);if(!p||!Wi(n,p))continue;const _=Pt(e,p)<=ep&&Gr(n,[e.x,1.2,e.z],[p.x,1.2,p.z]),x=_?Pt(e,p):Pt(e,u);t.kind==="turret"&&x>Ys.turret.range[1]||s.push({id:d,k:u,target:p,visual:_,distance:x})}const r=s.find(d=>d.id===t.targetId),o=s.filter(d=>d.visual),a=n.threats.get(e.id);if(a&&n.tick-a.tick<360){const d=s.find(u=>u.id===a.from);if(d&&(d.visual||!o.length))return d}const l=new Set(tp(n,e.id));if(l.size>1){t.debug.outnumbered=!0;const d=s.filter(_=>l.has(_.id)),u=d.filter(_=>_.visual);if(r?.visual&&!u.length)return r;if(r?.visual&&u.some(_=>_.id===r.id)){const _=[...u].sort((g,h)=>g.distance-h.distance)[0],x=n.tick-t.lastTargetSwitchTick<60;return!_||x||_.distance+12>=r.distance?r:_}const p=[...u.length?u:d].sort((_,x)=>_.distance-x.distance)[0];if(p)return p}t.debug.outnumbered=!1;const c=d=>n.tanks.find(u=>u.id===d)?.human===!0;if(t.playerTracker){const d=s.find(u=>c(u.id));if(d)return d}return r&&n.tick-t.lastTargetSwitchTick<180?r:s.filter(d=>!c(d.id)).sort((d,u)=>u.k.tick-d.k.tick)[0]??s.sort((d,u)=>u.k.tick-d.k.tick)[0]??null}function Tc(n,e){const t=n.rng.next()*Math.PI*2,i=45+n.rng.next()*65;return{x:Tt(e.x+Math.sin(t)*i,-190,190),z:Tt(e.z+Math.cos(t)*i,-190,190)}}function ay(n,e){const t=n.rng.next()*Math.PI*2,i=18+n.rng.next()*22;return{x:Tt(e.x+Math.sin(t)*i,-190,190),z:Tt(e.z+Math.cos(t)*i,-190,190)}}function rp(n){const e=n.grid.size.x*ye/2+2.2,t=n.grid.size.z*ye/2+2.2,i=Tt(Math.ceil(n.grid.size.x*ye/4),2,4),s=Tt(Math.ceil(n.grid.size.z*ye/4),2,4),r=[];for(let o=0;o<=i;o++){const a=-e+2*e*o/i;r.push({x:n.x+a,z:n.z-t},{x:n.x+a,z:n.z+t})}for(let o=1;o<s;o++){const a=-t+2*t*o/s;r.push({x:n.x-e,z:n.z+a},{x:n.x+e,z:n.z+a})}return r.map(o=>({x:Tt(o.x,-190,190),z:Tt(o.z,-190,190)}))}function fu(n,e,t){return n.structures.some(i=>{if(i.id===t||!i.grid.cells.some(o=>o))return!1;const s=i.grid.size.x*ye/2+1.7,r=i.grid.size.z*ye/2+1.7;return Math.abs(e.x-i.x)<s&&Math.abs(e.z-i.z)<r})}function bc(n,e,t){return!Gr(n,[t.x,1.2,t.z],[e.x,.45,e.z])}function ly(n,e,t){if(!t.length)return null;const i=Math.min(...t.map(o=>Pt(e,o)));let s=null,r=1/0;for(const o of n.structures)if(!(!o.grid.cells.some(a=>a)||Pt(e,o)>70))for(const a of rp(o)){const l=Pt(e,a);if(l>60||fu(n,a,o.id))continue;const c=t.map(p=>Pt(p,a)),f=Math.min(...c);if(f<i+3)continue;const d=t.filter(p=>bc(n,a,p)).length;if(!d)continue;const u=l*.55-f*.9-d*8;u<r&&(r=u,s=a)}return s}function cy(n,e,t,i,s){const r=(i[0]+i[1])/2,o=s.length?s:[t];let a=null,l=1/0;for(const c of n.structures)if(!(!c.grid.cells.some(f=>f)||Pt(e,c)>55))for(const f of rp(c)){const d=Pt(e,f),u=Pt(t,f);if(d>45||u<i[0]-15||u>i[1]+15||fu(n,f,c.id)||!Gr(n,[f.x,1.2,f.z],[t.x,.45,t.z])||!bc(n,f,t))continue;const p=o.filter(x=>bc(n,f,x)).length,_=d+Math.abs(u-r)*.7-p*4;_<l&&(l=_,a={x:f.x,z:f.z,structureId:c.id})}return a}function uy(n,e,t){const s=Ys[e.kind].turretShotChance*(n.tanks.find(r=>r.id===t)?.human?.5:1);e.aimY=n.rng.next()<s?1.2:.45+n.rng.next()*.12}function Kd(n,e,t,i,s){n.aim={x:n.aim?n.aim.x+(e-n.aim.x)*s:e,z:n.aim?n.aim.z+(t-n.aim.z)*s:t,y:i}}function dy(n,e,t){const i={throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1};if(n.tick<e.nextThink)return dr(n,e,t,i);e.nextThink=n.tick+Ys[e.kind].thinkTicks;const s=Pt(t,{x:e.lastX,z:e.lastZ});if(e.stuckTicks=e.lastThrottle>.25&&s<.2?e.stuckTicks+Ys[e.kind].thinkTicks:0,e.lastX=t.x,e.lastZ=t.z,e.stuckTicks>180){e.stuckTicks=0;const d=n.rng.next()*Math.PI*2;let u={x:Tt(t.x+Math.sin(d)*30,-190,190),z:Tt(t.z+Math.cos(d)*30,-190,190)};for(let p=0;p<6&&fu(n,u,-1);p++){const _=n.rng.next()*Math.PI*2;u={x:Tt(t.x+Math.sin(_)*30,-190,190),z:Tt(t.z+Math.cos(_)*30,-190,190)}}e.mode==="engage"?e.avoidGoal=u:(e.mode="reposition",e.reposition=u)}const r=n.tanks.find(d=>d.id===e.targetId);e.targetId!==null&&(!r||!r.alive)&&(e.targetId=null,e.aim=null,e.mode="patrol",e.patrolGoal=null,e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.shotsAtContact=0);const o=oy(n,t,e);if(!o)return e.targetId=null,e.aim=null,e.mode="patrol",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,(!e.patrolGoal||Pt(t,e.patrolGoal)<8)&&(e.patrolGoal=Tc(n,t)),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],e.debug.los=!1,dr(n,e,t,i);const a=e.targetId!==o.id;a&&(e.lastTargetSwitchTick=n.tick,e.shotsAtContact=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null),e.targetId=o.id;const l=o.target,c=o.k,f=o.visual;if(e.debug.los=f,f){e.mode="engage",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.reposition=null,(a||e.shotsAtContact===0||e.shotsAtContact%8===0)&&uy(n,e,l.id);const u=Pt(t,l)/Yh*(e.kind==="super"?.85:.65),p=l.x+Math.sin(l.heading)*l.speed*u,_=l.z+Math.cos(l.heading)*l.speed*u;return Kd(e,p,_,e.aimY,e.aim?.35:1),e.debug.intent=[p,_,e.aimY],dr(n,e,t,i)}return e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.mode!=="investigate"&&e.mode!=="reposition"?(e.mode="investigate",e.searchCenter={x:c.x,z:c.z},e.searchUntilTick=n.tick+480,e.investigateGoal={x:c.x,z:c.z},e.reposition=null):(e.searchCenter={x:c.x,z:c.z},(!e.investigateGoal||Pt(t,e.investigateGoal)<6)&&(e.investigateGoal=ay(n,e.searchCenter))),n.tick>e.searchUntilTick?(e.mode="patrol",e.targetId=null,e.aim=null,e.investigateGoal=null,e.searchCenter=null,e.patrolGoal=Tc(n,t),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],dr(n,e,t,i)):(Kd(e,e.investigateGoal.x,e.investigateGoal.z,.8,e.aim?.25:1),e.debug.intent=[e.investigateGoal.x,.8,e.investigateGoal.z],dr(n,e,t,i))}function fy(n,e){const t=n.awareness.get(e.id);return t?tp(n,e.id).map(i=>t.get(i)).filter(i=>!!i).map(i=>({x:i.x,z:i.z})):[]}function dr(n,e,t,i){const s=hy(n,e,t,i);return e.lastThrottle=s.throttle,s}function hy(n,e,t,i){const s=Ys[e.kind],r=n.tanks.find(p=>p.id===e.targetId);e.mode==="engage"&&(!r||!r.alive)&&(e.mode="patrol",e.targetId=null,e.aim=null,e.patrolGoal=null);const o=au(t.turret,"gun")===0,a=fy(n,t),l=a.length>1,c=n.threats.get(t.id),f=c!==void 0&&n.tick-c.tick<90;e.debug.outnumbered=l,e.debug.evading=f;let d=null,u=0;if(o)d=e.aim??e.investigateGoal??e.patrolGoal,u=1;else if(e.avoidGoal)d=e.avoidGoal,u=.8,Pt(t,d)<3&&(e.avoidGoal=null);else if(l){if(n.tick>=e.nextFleeSeekTick&&(e.fleeGoal=ly(n,t,a),e.nextFleeSeekTick=n.tick+90),e.fleeGoal&&Pt(t,e.fleeGoal)<3)d=e.fleeGoal,u=0,n.tick>=e.nextFleeSeekTick&&(e.fleeGoal=null,e.nextFleeSeekTick=n.tick+30);else if(e.fleeGoal)d=e.fleeGoal,u=.85;else{let p=0,_=0;for(const h of a){const T=t.x-h.x,b=t.z-h.z,y=Math.hypot(T,b)||1;p+=T/y,_+=b/y}Math.hypot(p,_)<.2&&r&&(p=t.x-r.x,_=t.z-r.z);const g=Math.hypot(p,_)||1;d={x:Tt(t.x+p/g*30,-190,190),z:Tt(t.z+_/g*30,-190,190)},u=.85}e.coverGoal=null,e.coverStructureId=null}else if(e.mode==="patrol")e.fleeGoal=null,(!e.patrolGoal||Pt(t,e.patrolGoal)<8)&&(e.patrolGoal=Tc(n,t)),d=e.patrolGoal,u=.55;else if(e.mode==="investigate")e.fleeGoal=null,d=e.investigateGoal,u=.7;else if(e.mode==="reposition")e.fleeGoal=null,d=e.reposition,u=.75,d&&Pt(t,d)<6&&(e.reposition=null,e.mode=e.targetId?"investigate":"patrol");else if(e.mode==="engage"&&r){e.fleeGoal=null;const p=Pt(t,r);if(e.coverStructureId!==null&&!n.structures.some(x=>x.id===e.coverStructureId&&x.grid.cells.some(g=>g))||n.tick>=e.nextCoverSeekTick){const x=cy(n,t,r,s.range,a);e.coverGoal=x?{x:x.x,z:x.z}:null,e.coverStructureId=x?.structureId??null,e.nextCoverSeekTick=n.tick+(f?45:90)}if(e.coverGoal&&Pt(t,e.coverGoal)<3)d=e.coverGoal,u=0;else if(f&&e.coverGoal)d=e.coverGoal,u=.7;else if(p>s.range[1])e.coverGoal=null,d=r,u=.65;else if(p<s.range[0]){e.coverGoal=null;const x=Math.atan2(t.x-r.x,t.z-r.z);d={x:Tt(t.x+Math.sin(x)*25,-190,190),z:Tt(t.z+Math.cos(x)*25,-190,190)},u=.55}else if(e.coverGoal)d=e.coverGoal,u=.45;else{e.orbitAngle===null&&(e.orbitAngle=bo(r,t)),n.tick>=e.nextOrbitTick&&(e.orbitAngle+=e.orbitDirection*.16,e.nextOrbitTick=n.tick+30);const x=(s.range[0]+s.range[1])/2;d={x:Tt(r.x+Math.sin(e.orbitAngle)*x,-190,190),z:Tt(r.z+Math.cos(e.orbitAngle)*x,-190,190)},u=f?.5:.35}}if(d){const p=_l(bo(t,d)-t.heading);i.turn=Math.abs(p)<.025?0:Tt(p*1.6,-1,1),i.throttle=Math.abs(p)>1.1?Math.min(u,.2):u}if(o)return i;if(e.mode==="patrol")return i.turretYaw=Math.sin(n.tick*.01+t.id)*.35,i;if(e.aim){const p=_l(bo(t,e.aim)-t.heading),_=_l(p-t.turretYaw);i.turretYaw=Math.abs(_)<.015?0:Tt(_*3,-1,1);const x=Math.hypot(e.aim.x-t.x,e.aim.z-t.z),g=t.turretPivot.y+ye,h=Math.atan2(e.aim.y-g,x);i.gunPitch=Tt((h-t.gunPitch)*3,-1,1);const T=s.range[1]+(e.kind==="turret"?0:40);if(e.mode==="engage"&&e.debug.los&&Math.abs(_)<.1&&x<T&&t.cooldown===0){const b=1+x/100+(r?r.speed*Math.abs(Math.sin(r.heading-bo(t,r)))/10:0),y=e.shotsAtContact===0?2:1,C=s.err*b*y;e.debug.err=C,t.turretYaw+=(n.rng.next()-.5)*2*C,i.fire=!0,e.shotsAtContact++,e.lastShotTick=n.tick}}return i}function py(){return{state:"dormant",untilTick:Xs-jh,nextBomb:0,bombsLeft:0}}function my(n){const e=n.volcano;if(n.sky.volcano&&!(n.tick<Xs-jh))if(e.state==="dormant")e.state="rumble",e.untilTick=n.tick+600,n.events.push({kind:"volcanoRumble"});else if(e.state==="rumble")n.tick>=e.untilTick&&(e.state="erupt",e.untilTick=n.tick+600,e.bombsLeft=10+Math.floor(n.rng.next()*7),e.nextBomb=n.tick+30,n.events.push({kind:"volcanoErupt"}));else if(e.state==="erupt"){if(e.bombsLeft>0&&n.tick>=e.nextBomb){const t=(n.rng.next()-.5)*320,i=(n.rng.next()-.5)*320;n.telegraphs.push({x:t,z:i,impactTick:n.tick+90,radius:Jh,kind:"volcano"}),n.events.push({kind:"bombTelegraph",pos:[t,0,i]}),e.bombsLeft--,e.nextBomb=n.tick+45}n.tick>=e.untilTick&&(e.state="cooldown",e.untilTick=n.tick+1200)}else e.state==="cooldown"&&n.tick>=e.untilTick&&(e.state="rumble",e.untilTick=n.tick+600,n.events.push({kind:"volcanoRumble"}))}function gy(n,e,t,i="volcano"){if(i==="volcano"){if(n.lavaPools.push({x:e,z:t,radius:$S+n.rng.next()*2,markerRadius:Jh,untilTick:n.tick+ZS}),n.rng.next()<.35){const s=Math.max(-190,Math.min(190,e+8)),r=Math.max(-190,Math.min(190,t+8));n.structures.push(wt(n.nextId++,"rocks",s,r))}}else{const s=Math.max(-190,Math.min(190,e+3.5)),r=Math.max(-190,Math.min(190,t+3.5));n.structures.push(wt(n.nextId++,"rocks",s,r))}}const $d=3,Zd=4,Mr={slow:100,missile:250,super:500,bomber:1e3,block:5},op=7200,jd=90,_y=4,xy=1200,vy=3e3,Jd=280,Qd=240,My=.45,Ao=1/60,Ro={player:2,light:1,super:6,bomber:5},li=(n,e,t)=>n<e?e:n>t?t:n,qs=n=>{const e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]};function Ac(n,e,t){const i=li(n[0]*e[0]+n[1]*e[1]+n[2]*e[2],-1,1),s=Math.acos(i);if(s<=t||s<1e-6)return e;const r=t/s;return qs([n[0]+(e[0]-n[0])*r,n[1]+(e[1]-n[1])*r,n[2]+(e[2]-n[2])*r])}function ap(n){const e=n.tanks.filter(t=>t.human&&t.alive);return e.length<=1?e[0]??n.tanks.find(t=>t.human):e[Math.floor(n.rng.next()*e.length)]}function Sy(n,e){for(let i=0;i<24;i++){const s=n.rng.next()*Math.PI*2,r=100+n.rng.next()*40,o=li(e.x+Math.sin(s)*r,-190,190),a=li(e.z+Math.cos(s)*r,-190,190);let l=!0;for(const c of n.structures){if(!c.grid.cells.some(u=>u))continue;const f=c.grid.size.x*ye/2+5,d=c.grid.size.z*ye/2+5;if(Math.abs(o-c.x)<f&&Math.abs(a-c.z)<d){l=!1;break}}if(l&&n.tanks.every(c=>!c.alive||Math.hypot(c.x-o,c.z-a)>14))return{x:o,z:a}}const t=n.rng.next()*Math.PI*2;return{x:Math.sin(t)*170,z:Math.cos(t)*170}}function Es(n,e,t=1,i){const s=ap(n)??n.tanks[0];let r;if(n.mode==="tdm")r=ip(n,t);else if(n.ffaEdgeSpawns)r=sp(n);else{const l=Sy(n,s);r={...l,heading:Math.atan2(s.x-l.x,s.z-l.z)}}const o=r.heading??Math.atan2(s.x-r.x,s.z-r.z),a=cu(n.nextId++,e,r.x,r.z,o,t);if(a.spawnTick=n.tick,n.tanks.push(a),n.brains.set(a.id,du(e)),e==="slow"){const l=["scanner","mines","shield"][(a.id-1)%3];n.abilities.set(a.id,Vs(l))}else e==="super"&&n.abilities.set(a.id,Vs("caltrops"));e==="super"&&(n.events.push({kind:"superSpawn",pos:[r.x,1,r.z]}),n.nextSuperVolleyTick=n.tick+480)}function yy(n){const e=n.tanks.filter(s=>!s.human&&s.alive&&n.brains.has(s.id));if(!e.length||e.filter(s=>n.brains.get(s.id).playerTracker).length===1)return;for(const s of e)n.brains.get(s.id).playerTracker=!1;const i=e.find(s=>n.brains.get(s.id).kind==="slow")??e[0];n.brains.get(i.id).playerTracker=!0}function Ey(n){const e=[];for(const t of n.tanks){if(!t.alive)continue;const i=n.brains.get(t.id)?.kind;e.push({kind:"tank",id:t.id,weight:t.human?Ro.player:i==="super"?Ro.super:Ro.light,pos:[t.x,1,t.z]})}return n.bomber?.alive&&e.push({kind:"bomber",id:n.bomber.id,weight:Ro.bomber,pos:[...n.bomber.pos]}),e}function Ty(n,e){const t=e.reduce((s,r)=>s+r.weight,0);let i=n.rng.next()*t;for(const s of e)if(i-=s.weight,i<=0)return s;return e[e.length-1]}function hu(n,e={}){const t=Ey(n);if(!t.length&&!e.target)return;const i=t.filter(h=>h.kind==="tank"&&n.tanks.find(T=>T.id===h.id)?.human===!0),s=i.length?i[Math.floor(n.rng.next()*i.length)]:void 0,r=e.target??(s&&n.rng.next()<.55?s:Ty(n,t)),o=n.rng.next()*Math.PI*2,a=e.small?20+n.rng.next()*4:18+n.rng.next()*6,l=e.standOff?e.standOff[0]+n.rng.next()*(e.standOff[1]-e.standOff[0]):205,c=e.standOff?{x:r.pos[0],z:r.pos[2]}:{x:0,z:0},f=[li(c.x+Math.sin(o)*l,-250,250),a,li(c.z+Math.cos(o)*l,-250,250)],d=e.small?!0:n.rng.next()<.6,u=e.speed??[14,18],p=u[0]+n.rng.next()*(u[1]-u[0]),_=Math.hypot(r.pos[0]-f[0],r.pos[1]-f[1],r.pos[2]-f[2]),x=li(Math.ceil(_/p*60*1.6)+240,xy,vy),g=n.nextId++;n.missiles.push({id:g,pos:f,dir:qs([r.pos[0]-f[0],0,r.pos[2]-f[2]]),speed:p,age:0,maxAge:x,alive:!0,targetKind:r.kind,targetId:r.id,owner:e.owner,mode:"cruise",acquireRange:e.small?70:80,scale:e.small?.62:1,tracking:d,turnRate:d?.45:.25,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:-9999}),r.kind==="tank"&&n.tanks.find(h=>h.id===r.id)?.human&&n.events.push({kind:"missileLock",id:g,pos:f,targetId:r.id})}function ef(n,e){const t=e.kind==="bomber",i=t?3+Math.floor(n.rng.next()*3):3+Math.floor(n.rng.next()*2);for(let r=0;r<i;r++)hu(n,{target:e,small:!0,speed:[24,30],standOff:[90,140]});const s=t?540+Math.floor(n.rng.next()*300):720+Math.floor(n.rng.next()*360);t?n.nextBomberVolleyTick=n.tick+s:n.nextSuperVolleyTick=n.tick+s,n.events.push({kind:"defenseVolley",defenderId:e.id,count:i,pos:[...e.pos]})}function tf(n,e){return n.tanks.filter(t=>t.alive&&!t.human&&!t.stationary&&n.brains.has(t.id)&&t.team===e).length}function by(n){if(n.phase!=="play")return;if(n.tick===1){for(let t=0;t<$d;t++)Es(n,"slow",0);for(let t=0;t<Zd;t++)Es(n,"slow",1);n.nextSpawnTick=n.tick+90;return}if(n.tick<n.nextSpawnTick)return;let e=!1;tf(n,0)<$d&&(Es(n,"slow",0),e=!0),tf(n,1)<Zd&&(Es(n,"slow",1),e=!0),e&&(n.nextSpawnTick=n.tick+90)}function Ay(n){if(n.mode==="tdm"){by(n),sf(n),nf(n),rf(n),of(n);return}if(n.phase==="play"){let e=n.tanks.filter(o=>o.alive&&n.brains.get(o.id)?.kind==="slow").length;for(;e<_y&&n.tick>=n.nextSpawnTick;)Es(n,"slow"),e++,n.nextSpawnTick=n.tick+90;!n.tanks.some(o=>o.alive&&n.brains.get(o.id)?.kind==="super")&&n.tick>=n.nextSuperTick&&(Es(n,"super"),n.nextSuperTick=n.tick+7200+Math.floor(n.rng.next()*3600)),yy(n);const i=n.missiles.filter(o=>o.alive&&o.scale>=1).length;if(n.tick>=n.nextMissileTick&&i<3&&n.missiles.length<12&&(hu(n),n.nextMissileTick=n.tick+1500+Math.floor(n.rng.next()*1800)),!n.bomber&&n.tick>=n.nextBomberTick){const o=ap(n)??n.tanks.find(_=>_.alive)??n.tanks[0],a=o.x,l=o.z,f=Math.hypot(a,l)<1e-6?n.rng.next()*Math.PI*2:Math.atan2(a,l),d=[Math.sin(f),0,Math.cos(f)],u=o.x-d[0]*205,p=o.z-d[2]*205;n.bomber={id:n.nextId++,pos:[u,15,p],dir:d,speed:8,hp:3,alive:!0,nextBomb:n.tick+60,targetId:o.id},n.nextBomberTick=n.tick+op,n.nextBomberVolleyTick=n.tick+360,n.events.push({kind:"bomberInbound",pos:[u,15,p]})}const s=n.bomber?.alive?{kind:"bomber",id:n.bomber.id,weight:0,pos:[...n.bomber.pos]}:null;s&&(n.nextBomberVolleyTick>=1e9&&(n.nextBomberVolleyTick=n.tick+360),n.tick>=n.nextBomberVolleyTick&&(n.missiles.length<10?ef(n,s):n.nextBomberVolleyTick=n.tick+120));const r=n.tanks.find(o=>o.alive&&n.brains.get(o.id)?.kind==="super");if(r&&(n.nextSuperVolleyTick>=1e9&&(n.nextSuperVolleyTick=n.tick+480),n.tick>=n.nextSuperVolleyTick)){const o={kind:"tank",id:r.id,weight:0,pos:[r.x,1,r.z]};n.missiles.length<10?ef(n,o):n.nextSuperVolleyTick=n.tick+120}}sf(n),nf(n),rf(n),of(n)}function Ry(n,e){if(e.targetKind==="bomber"){const i=n.bomber;return i?.alive&&i.id===e.targetId?[...i.pos]:null}const t=n.tanks.find(i=>i.id===e.targetId);return t?.alive?[t.x,1,t.z]:null}function Rc(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=i[0]*i[0]+i[1]*i[1]+i[2]*i[2];if(s<1e-9)return Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]);const r=li(((n[0]-e[0])*i[0]+(n[1]-e[1])*i[1]+(n[2]-e[2])*i[2])/s,0,1);return Math.hypot(n[0]-e[0]-i[0]*r,n[1]-e[1]-i[1]*r,n[2]-e[2]-i[2]*r)}function Cy(n,e){const t=n.bomber;if(t?.alive&&t.id===e)return[t.pos[0],t.pos[1]-.2,t.pos[2]];const i=n.tanks.find(s=>s.id===e&&s.alive);return i?Br(i,[0,ye,i.turret.size.z/2*ye+.15]):null}function wy(n,e){if(e.interceptTick!==null||e.targetId===null)return;if(e.targetKind==="bomber"){const i=n.bomber;i?.alive&&i.id===e.targetId&&Math.hypot(i.pos[0]-e.pos[0],i.pos[1]-e.pos[1],i.pos[2]-e.pos[2])<(e.scale<1?32:26)&&(e.interceptorId=i.id,e.interceptTick=n.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=n.tick,e.lastDefenseTick=-9999);return}const t=n.tanks.find(i=>i.id===e.targetId&&i.alive);!t||t.pointDefense!==!0||Math.hypot(t.x-e.pos[0],1-e.pos[1],t.z-e.pos[2])<(e.scale<1?26:18)&&(e.interceptorId=t.id,e.interceptTick=n.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=n.tick,e.lastDefenseTick=-9999)}function Py(n,e,t){const s=Math.hypot(e.pos[0]-t[0],e.pos[1]-t[1],e.pos[2]-t[2])/Qd,r=[e.pos[0]+e.dir[0]*s,e.pos[1]+e.dir[1]*s,e.pos[2]+e.dir[2]*s],o=e.defenseShotsFired+1,a=o>=4;if(!a){const c=qs([e.dir[2],0,-e.dir[0]]),f=4-o;r[0]+=c[0]*f*.9,r[1]+=f*.35,r[2]+=c[2]*f*.9}const l=qs([r[0]-t[0],r[1]-t[1],r[2]-t[2]]);n.defenseShots.push({id:n.nextId++,ownerId:e.interceptorId,missileId:e.id,pos:[...t],dir:l,speed:Qd,life:My,canHit:a}),n.events.push({kind:"defenseFire",pos:t,dir:l,owner:e.interceptorId,missileId:e.id,shotNumber:o,canHit:a}),e.defenseShotsFired=o,e.nextDefenseShotTick=n.tick+4,e.lastDefenseTick=n.tick}function Dy(n,e){if(wy(n,e),e.interceptTick===null||e.interceptorId===null)return;const t=Cy(n,e.interceptorId);if(!t){e.interceptTick=null,e.interceptorId=null;return}if(e.defenseShotsFired<4&&n.tick>=e.nextDefenseShotTick){Py(n,e,t);return}n.tick>=e.interceptTick&&(e.alive=!1,n.events.push({kind:"kill",id:e.id,what:"missile",by:e.interceptorId}),n.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:0,source:"airburst"}))}function nf(n){for(const e of n.defenseShots){if(e.life<=0)continue;e.life-=Ao;const t=[...e.pos];if(e.pos[0]+=e.dir[0]*e.speed*Ao,e.pos[1]+=e.dir[1]*e.speed*Ao,e.pos[2]+=e.dir[2]*e.speed*Ao,!e.canHit)continue;const i=n.missiles.find(s=>s.id===e.missileId&&s.alive);i&&Rc(i.pos,t,e.pos)<2.2&&(i.alive=!1,e.life=0,n.events.push({kind:"kill",id:i.id,what:"missile",by:e.ownerId}),n.events.push({kind:"explosion",pos:[...i.pos],radius:1.5,damage:0,source:"airburst"}))}n.defenseShots=n.defenseShots.filter(e=>e.life>0),n.missiles=n.missiles.filter(e=>e.alive)}function Ly(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return null;const r=[i[0]/s,i[1]/s,i[2]/s];let o=s,a=null;for(const l of n.structures){if(!l.grid.cells.some(d=>d))continue;const c=[e[0]-l.x,e[1],e[2]-l.z],f=Lr(l.grid,c,r,o,!0);f.length&&f[0].t<o&&(o=f[0].t,a=[e[0]+r[0]*o,e[1]+r[1]*o,e[2]+r[2]*o])}return a}function sf(n){for(const e of n.missiles){if(!e.alive||(e.age++,Dy(n,e),!e.alive))continue;const t=Ry(n,e);if(t){const a=Math.hypot(t[0]-e.pos[0],t[2]-e.pos[2]);if(e.mode==="cruise")if(a<=e.acquireRange)e.mode="attack";else{const l=qs([t[0]-e.pos[0],0,t[2]-e.pos[2]]);e.dir=Ac(e.dir,l,(e.tracking?.16:.08)/60)}if(e.mode==="attack"){const l=qs([t[0]-e.pos[0],t[1]-e.pos[1],t[2]-e.pos[2]]);e.dir=Ac(e.dir,l,e.turnRate/60)}}const i=[...e.pos];e.pos[0]+=e.dir[0]*e.speed/60,e.pos[1]+=e.dir[1]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;for(const a of n.shells)if(Math.hypot(a.pos[0]-e.pos[0],a.pos[1]-e.pos[1],a.pos[2]-e.pos[2])<1.8*e.scale){e.alive=!1,a.alive=!1,n.events.push({kind:"kill",id:e.id,what:"missile",by:a.owner}),n.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:2,source:"airburst"});break}if(!e.alive)continue;const s=Ly(n,i,e.pos);if(s){e.alive=!1,n.pendingExplosions.push({pos:[s[0],Math.max(.5,s[1]),s[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}let r=!1;for(const a of n.tanks)if(a.alive&&Rc([a.x,1,a.z],i,e.pos)<2.4*e.scale){r=!0;break}if(r){e.alive=!1,n.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}const o=n.bomber;if(o?.alive&&Rc(o.pos,i,e.pos)<2.8*e.scale){e.alive=!1,o.alive=!1,n.events.push({kind:"kill",id:o.id,what:"bomber",by:null}),n.events.push({kind:"explosion",pos:[...o.pos],radius:3,damage:0,source:"airburst"});continue}e.pos[1]<=.35?(e.alive=!1,n.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null})):(e.age>e.maxAge||Math.abs(e.pos[0])>Jd||Math.abs(e.pos[2])>Jd)&&(e.alive=!1)}n.missiles=n.missiles.filter(e=>e.alive)}function rf(n){const e=n.bomber;if(!e||!e.alive){e&&!e.alive&&(n.bomber=null),n.bomberAim=null;return}const t=(i,s)=>{n.telegraphs.push({x:i,z:s,impactTick:n.tick+jd,radius:2,kind:"bomb",ownerId:e.owner??e.id,sx:e.pos[0],sy:e.pos[1],sz:e.pos[2],startTick:n.tick}),n.events.push({kind:"bombTelegraph",pos:[i,0,s]}),e.nextBomb=n.tick+XS};if(e.playerControlled){const i=n.bomberCommand??Hi(),s=Math.atan2(e.dir[0],e.dir[2])+li(i.turn,-1,1)*1/60;e.dir=[Math.sin(s),0,Math.cos(s)];const r=Math.max(6,20+22*li(i.throttle,-1,1));e.speed+=Math.max(-.7,Math.min(.6,r-e.speed)),e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;const o=e.speed*(jd/60);n.bomberAim={x:e.pos[0]+e.dir[0]*o,z:e.pos[2]+e.dir[2]*o},i.fire&&n.tick>=e.nextBomb&&t(n.bomberAim.x,n.bomberAim.z)}else{n.bomberAim=null;const i=n.tanks.find(s=>s.id===e.targetId&&s.alive)??n.tanks.find(s=>s.alive)??n.tanks[0];if(i.alive){const s=[i.x-e.pos[0],0,i.z-e.pos[2]],r=Math.hypot(s[0],s[2])||1;e.dir=Ac(e.dir,[s[0]/r,0,s[2]/r],.0025)}if(e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60,n.tick>=e.nextBomb){let s=e.pos[0],r=e.pos[2];for(const o of n.tanks)if(o.alive&&Math.hypot(o.x-e.pos[0],o.z-e.pos[2])<4){s=o.x,r=o.z;break}t(s,r)}}for(const i of n.shells)if(i.pos[1]>10&&Math.abs(i.pos[1]-e.pos[1])<3.5&&Math.hypot(i.pos[0]-e.pos[0],i.pos[2]-e.pos[2])<5.5){e.hp--,i.alive=!1,e.hp<=0&&(e.alive=!1,n.events.push({kind:"kill",id:e.id,what:"bomber",by:i.owner}),n.events.push({kind:"explosion",pos:[e.pos[0],e.pos[1],e.pos[2]],radius:3,damage:0,source:"airburst"}));break}e.playerControlled&&e.runUntilTick!==void 0&&n.tick>=e.runUntilTick&&(e.alive=!1),(Math.abs(e.pos[0])>220||Math.abs(e.pos[2])>220)&&(e.alive=!1),e.alive||(n.bomber=null,n.bomberAim=null)}function of(n){const e=n.telegraphs.filter(t=>n.tick>=t.impactTick);if(e.length){n.telegraphs=n.telegraphs.filter(t=>n.tick<t.impactTick);for(const t of e){const i=t.kind==="volcano",s=t.kind==="meteor",r=t.kind==="artillery";n.pendingExplosions.push({pos:[t.x,.5,t.z],radius:i||r?t.radius:s?4:t.radius,damage:i?qS:r?KS:s?5:3,source:i?"volcano":r?"artillery":s?"meteor":"bomb",by:t.ownerId??null}),(t.kind==="volcano"||t.kind==="meteor")&&gy(n,t.x,t.z,t.kind)}}}const Iy={missile:3,supertank:5,bomber:7,artillery:9};function af(){return{missile:!1,supertank:!1,bomber:!1,artillery:!1}}function da(n,e){if(e.untilTick!==void 0&&n.tick>=e.untilTick||e.charges!==void 0&&e.charges<=0)return!1;if(e.kind==="shield")return!0;const t=n.structures.find(s=>s.id===e.pylonA),i=n.structures.find(s=>s.id===e.pylonB);return!!t&&!!i&&t.grid.cells.some(s=>s)&&i.grid.cells.some(s=>s)}function Uy(n,e,t,i){if(e[1]>n.height||e[1]+t[1]*i<0)return null;const s=n.bx-n.ax,r=n.bz-n.az,o=t[0]*r-t[2]*s;if(Math.abs(o)<1e-9)return null;const a=n.ax-e[0],l=n.az-e[2],c=(a*r-l*s)/o,f=(a*t[2]-l*t[0])/o;return c<0||c>i||f<0||f>1?null:c}function zy(n,e,t,i){const s=n.bx-n.ax,r=n.bz-n.az,o=s*s+r*r;let a=((e-n.ax)*s+(t-n.az)*r)/o;a=Math.max(0,Math.min(1,a));const l=n.ax+s*a,c=n.az+r*a,f=e-l,d=t-c,u=Math.hypot(f,d);if(u>=i||u<1e-9)return null;const p=(i-u)/u;return{x:f*p,z:d*p}}const Ny=()=>Wh.map(n=>({kind:n.kind,x:n.x,z:n.z})),ky=(n,e,t,i,s,r,o)=>({id:n,ax:e,az:t,bx:i,bz:s,pylonA:r,pylonB:o,height:2.4}),fa={classic:{id:"classic",label:"FOREST",placements:[{kind:"wall",x:-20,z:-35},{kind:"wall",x:35,z:55},{kind:"bunker",x:-55,z:40},{kind:"tower",x:70,z:-70},{kind:"depot",x:15,z:-55},{kind:"scan",x:-40,z:-80},{kind:"pylon",x:-6,z:70},{kind:"pylon",x:6,z:70},...Ny(),{kind:"pine",x:-130,z:20},{kind:"pine",x:130,z:-60},{kind:"pine",x:-20,z:125},{kind:"pine",x:110,z:125},{kind:"pine",x:-140,z:120}],fences:[ky(300,-6,70,6,70,106,107)],sky:{storm:!1,meteors:!1,volcano:!0}},battleground:{id:"battleground",label:"BATTLEGROUND",placements:[],fences:[],sky:{storm:!1,meteors:!1,volcano:!0}}},pu=["classic","battleground"],Hy=420,Fy=9e3;function Oy(n){const e=n.sky;if(e.storm&&n.tick>=n.nextStormTick&&n.stormUntil<=n.tick&&(n.stormUntil=n.tick+Hy,n.nextStormTick=n.tick+24e3+Math.floor(n.rng.next()*12e3),n.events.push({kind:"ionStorm"})),e.meteors&&n.tick>=n.nextMeteorTick){const t=(n.rng.next()-.5)*300,i=(n.rng.next()-.5)*300;n.telegraphs.push({x:t,z:i,impactTick:n.tick+90,radius:2,kind:"meteor"}),n.events.push({kind:"meteorInbound",pos:[t,0,i]}),n.nextMeteorTick=n.tick+Fy+Math.floor(n.rng.next()*3e3)}}const Yo=[{x:-140,z:0,radius:8,turrets:2,drones:0},{x:-160,z:0,radius:8,turrets:4,drones:2},{x:-184,z:-18,radius:8,turrets:4,drones:4}],xl=Yo.map(n=>({...n,x:-n.x})),By=[{team:0,x:Yo[0].x,z:0,radius:Yo[0].radius,stages:Yo,spawnX:-186,spawnZ:20,repairX:-186,repairZ:28,repairRadius:3.5},{team:1,x:xl[0].x,z:0,radius:xl[0].radius,stages:xl,spawnX:186,spawnZ:20,repairX:186,repairZ:28,repairRadius:3.5}],Gy=60,en=1/Gy,lf=30,vl=4;function Vy(n,e,t,i=3){for(const s of n.structures){if(!s.grid.cells.some(a=>a))continue;const r=s.grid.size.x*ye/2+i,o=s.grid.size.z*ye/2+i;if(Math.abs(e-s.x)<r&&Math.abs(t-s.z)<o)return!0}return!1}function Wy(n){for(const t of n.bases){const i=t.team===0?-1:1,s=-i,r=t.stages,o=r[0],a=r[r.length-1],l=12,c=36,f=a.x+i*12,d=a.x-i*12;for(let h=-30;h<=30;h+=12)n.structures.push(wt(n.nextId++,"baseWallZ",f,h));for(const h of[-c,c])for(const T of[6,18])n.structures.push(wt(n.nextId++,"baseWallX",f+s*T,h));for(const h of[-30,-18,18,30])n.structures.push(wt(n.nextId++,"baseWallZ",d,h));for(const h of[-l,l])for(const T of[6,18,30,42])n.structures.push(wt(n.nextId++,"baseWallX",d+s*T,h));const u=o.x-i*16,p=wt(n.nextId++,"pylon",u,-l),_=wt(n.nextId++,"pylon",u,l);n.structures.push(p,_),n.fences.push({id:n.nextId++,ax:u,az:-l,bx:u,bz:l,pylonA:p.id,pylonB:_.id,height:3,kind:"gate",charges:300,passTeam:t.team});const x=(h,T,b)=>{const y=n.nextId++,C=Vh(y,t.team,T,b,s*Math.PI/2);C.defenseStage=h,C.defenseBaseTeam=t.team,C.dormant=h>0,n.tanks.push(C),n.brains.set(y,du("turret"))},g=[[{x:o.x+i*2,z:-9.5},{x:o.x+i*2,z:9.5}],[{x:r[1].x+i*7,z:-7},{x:r[1].x+i*7,z:7},{x:r[1].x-i*7,z:-7},{x:r[1].x-i*7,z:7}],[{x:a.x+i*7,z:a.z-7},{x:a.x+i*7,z:a.z+7},{x:a.x-i*7,z:a.z-7},{x:a.x-i*7,z:a.z+7}]];for(let h=0;h<g.length;h++)for(const T of g[h])x(h,T.x,T.z);for(let h=0;h<r.length;h++){const T=r[h];if(T.drones<=0)continue;const b=T.x+i*9.5,y=T.z;for(let C=0;C<T.drones;C++){const R=(C+.5)/Math.max(1,T.drones)*Math.PI*2;n.drones.push({id:n.nextId++,team:t.team,baseTeam:t.team,stage:h,x:b+i*Math.sin(R)*.7,y:1.2,z:y+Math.cos(R)*.7,dirX:i*Math.sin(R),dirZ:Math.cos(R),hp:3,alive:!0,active:!1,cooldown:0,angle:R*i,orbitDir:C%2===0?1:-1,targetId:null})}}}}const Xy=[{x:-30,z:0},{x:30,z:0},{x:0,z:58}],Yy=[{x:-52,z:30},{x:52,z:30},{x:0,z:-46}],qy=[{x:-40,z:0},{x:40,z:0},{x:0,z:40},{x:0,z:-40},{x:-70,z:0},{x:70,z:0},{x:0,z:70},{x:0,z:-70},{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130},{x:-80,z:-80},{x:80,z:80},{x:-80,z:80},{x:80,z:-80}],Ky=[{x:-90,z:0},{x:90,z:0},{x:25,z:90},{x:-25,z:-90},{x:-25,z:25},{x:25,z:-25},{x:-55,z:55},{x:55,z:-55},{x:-55,z:-55},{x:55,z:55}],lp=[{x:0,z:20},{x:20,z:0},{x:0,z:-20},{x:-20,z:0},{x:14,z:14},{x:-14,z:14},{x:14,z:-14},{x:-14,z:-14},{x:0,z:50},{x:50,z:0},{x:0,z:-50},{x:-50,z:0}],cp=[{x:0,z:32},{x:32,z:0},{x:0,z:-32},{x:-32,z:0},{x:24,z:24},{x:-24,z:24},{x:24,z:-24},{x:-24,z:-24},{x:0,z:72},{x:0,z:-72}],$y=[...lp,{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-75,z:-75},{x:75,z:-75},{x:-75,z:75},{x:75,z:75}],Zy=[...cp,{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130}];function jy(n,e,t){const i=e==="battleground",s=i&&t==="ffa",r=!i&&t==="ffa",o=s?$y:i?lp:r?qy:Xy,a=s?Zy:i?cp:r?Ky:Yy,l=i?5:4,c=(f,d,u)=>t!=="ffa"||ei.every(p=>Math.hypot(f-p.x,d-p.z)>u);for(const f of o)if(c(f.x,f.z,30))for(let d=0;d<l;d++){const u=d/l*Math.PI*2;n.mines.push({id:n.nextId++,owner:-1,x:f.x+Math.sin(u)*2.2,z:f.z+Math.cos(u)*2.2,armedTick:0,untilTick:Xs+600,armed:!0})}for(const f of a)c(f.x,f.z,28)&&n.caltrops.push({id:n.nextId++,owner:-1,x:f.x,z:f.z,radius:i?4.5:4,untilTick:Xs+600})}function Jy(n){const e=n.bases;for(let t=0;t<28;t++)for(let i=0;i<40;i++){const s=(n.rng.next()*2-1)*185,r=(n.rng.next()*2-1)*185;if(!(Math.abs(s)<18&&Math.abs(r)<18)&&!e.some(o=>{const a=Math.min(o.spawnX,o.stages[o.stages.length-1].x)-8,l=Math.max(o.spawnX,o.stages[0].x)+8;return s>a&&s<l&&Math.abs(r)<44})&&!n.tanks.some(o=>o.alive&&Math.hypot(o.x-s,o.z-r)<12)&&!Vy(n,s,r,3)){n.structures.push(wt(n.nextId++,"pine",s,r));break}}}function cf(n,e="classic",t="mines",i="ffa",s={}){const r=fa[e],o=Math.max(1,Math.min(ei.length,Math.floor(s.humanCount??1))),a=o>1;if(a&&i!=="ffa")throw new Error("multi-human TDM is not implemented yet");const l=i==="tdm"&&e==="classic",c=i==="ffa"&&(e==="battleground"||s.ffaEdgeSpawns===!0||a),f=l?r.placements.filter(T=>T.kind==="pine"):r.placements,d=i==="tdm"?By.map(T=>({...T})):[],u=d[0],p=ei[0],_=u?u.spawnX:c?p.x:0,x=u?u.spawnZ:c?p.z:0,g=u?Math.atan2(u.stages[0].x-u.spawnX,u.stages[0].z-u.spawnZ):c?Math.atan2(-_,-x):0,h={seed:n,mode:i,tick:0,rng:cS(n),arenaHalf:200,ffaEdgeSpawns:c,tanks:Array.from({length:o},(T,b)=>{if(b===0)return ua(0,_,x,g,0,!0);const y=ei[b];return ua(b,y.x,y.z,Math.atan2(-y.x,-y.z),0,!0)}),players:new Map,multiplayer:a,bases:d,structures:f.map((T,b)=>wt(100+b,T.kind,T.x,T.z)),shells:[],chunks:[],rubble:[],rubbleRev:0,events:[],pendingExplosions:[],nextId:100+r.placements.length,awareness:new Map,brains:new Map,threats:new Map,incomingFire:new Map,missiles:[],defenseShots:[],mines:[],caltrops:[],drones:[],droneShots:[],abilities:new Map(Array.from({length:o},(T,b)=>[b,Vs(t)])),bomber:null,bomberAim:null,bomberCommand:null,artilleryAim:null,artilleryUsed:!1,artilleryWatchUntil:0,telegraphs:[],fences:l?[]:r.fences.map(T=>({...T})),sky:r.sky,nextStormTick:15e3,nextMeteorTick:6e3,volcano:py(),lavaPools:[],stormUntil:0,score:0,lives:3,teamScores:[0,0],playerStreak:0,powerups:af(),captures:d.map(T=>({baseTeam:T.team,stage:0,progress:0,attackers:0,defenders:0})),matchWinner:null,phase:"play",nextSpawnTick:i==="tdm"?1:120,nextSuperTick:i==="tdm"?1e9:9e3,nextMissileTick:i==="tdm"?1e9:1800,nextBomberVolleyTick:1e9,nextSuperVolleyTick:1e9,nextBomberTick:i==="tdm"?1e9:op,respawnTick:0,nextLifeAt:1e4,lastHitBy:new Map,lastHitSource:new Map};for(const T of h.tanks)T.human&&h.players.set(T.id,{tankId:T.id,human:!0,score:0,lives:3,streak:0,powerups:T.id===0?h.powerups:af(),respawnTick:0,nextLifeAt:1e4,kills:0,deaths:0,artilleryAim:null,artilleryWatchUntil:0});return i==="tdm"&&Wy(h),s.denseForest&&e==="classic"&&Jy(h),(l||e==="battleground"||i==="ffa"&&c)&&jy(h,e,i),h}function ha(n,e){return e==null?!1:n.tanks.find(t=>t.id===e)?.human===!0}function Qy(n,e,t){return n.mode==="ffa"?e.id!==t.id:e.team!==t.team}function Us(n,e){return e.human===!0&&n.bomber?.playerControlled===!0&&n.bomber.owner===e.id}function up(n,e){return e===0?n.powerups:n.players.get(e)?.powerups}function dp(n,e){return e===0?n.playerStreak:n.players.get(e)?.streak??0}function fp(n,e,t){const i=n.players.get(e);i&&(i.streak=t),e===0&&(n.playerStreak=t)}function eE(n,e){return e===0?n.score:n.players.get(e)?.score??0}function Cc(n,e,t){const i=n.players.get(e);i&&(i.score+=t),e===0&&(n.score+=t)}function tE(n,e){return e===0?n.lives:n.players.get(e)?.lives??0}function nE(n,e,t){const i=n.players.get(e);i&&(i.lives=t),e===0&&(n.lives=t)}function iE(n,e){return e===0?n.respawnTick:n.players.get(e)?.respawnTick??0}function wc(n,e,t){const i=n.players.get(e);i&&(i.respawnTick=t),e===0&&(n.respawnTick=t)}function uf(n,e){return e===0?n.nextLifeAt:n.players.get(e)?.nextLifeAt??1e4}function sE(n,e,t){const i=n.players.get(e);i&&(i.nextLifeAt=t),e===0&&(n.nextLifeAt=t)}function qo(n,e){return e===0?n.artilleryAim:n.players.get(e)?.artilleryAim??null}function pa(n,e,t){const i=n.players.get(e);i&&(i.artilleryAim=t),e===0&&(n.artilleryAim=t)}function df(n,e){return e===0?n.artilleryWatchUntil:n.players.get(e)?.artilleryWatchUntil??0}function hp(n,e,t){const i=n.players.get(e);i&&(i.artilleryWatchUntil=t),e===0&&(n.artilleryWatchUntil=t)}function mu(n){const e=n.structures.map(t=>({g:t.grid,structure:t}));for(const t of n.tanks)t.alive&&e.push({g:t.hull,tank:t,part:"hull"},{g:t.turret,tank:t,part:"turret"});return e}function rE(n,e){return[(e[0]-n.size.x/2+.5)*ye,(e[1]+.5)*ye,(e[2]-n.size.z/2+.5)*ye]}function Vr(n,e){const t=rE(n.g,e);return n.structure?[n.structure.x+t[0],t[1],n.structure.z+t[2]]:n.part==="turret"?Br(n.tank,t):Oh(n.tank,t)}const Ko=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],pp=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],Pc=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],oE=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]);function gu(n,e,t,i,s,r="shell"){const o=Ot(e.g,t[0],t[1],t[2]);if(!o)return;const a=Vr(e,t);Ws(e.g,t[0],t[1],t[2],null),i.set(e.g,e),e.tank&&(n.lastHitSource.set(e.tank.id,r),s!==null?(n.threats.set(e.tank.id,{tick:n.tick,from:s}),n.lastHitBy.set(e.tank.id,s),uu(n,e.tank.id,s)):n.lastHitBy.set(e.tank.id,null)),n.events.push({kind:"blockDestroyed",pos:a,by:s}),o.type==="ammo"&&n.pendingExplosions.push({pos:a,radius:Kh,damage:$h,source:"ammo",by:s});for(const l of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const c=[t[0]+l[0],t[1]+l[1],t[2]+l[2]],f=Ot(e.g,c[0],c[1],c[2]);f&&(f.hp-=VS*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),i.set(e.g,e),f.hp<=0&&gu(n,e,c,i,s,r))}}function Wr(n,e,t,i,s,r,o="shell"){if(e.tank&&Us(n,e.tank))return;const a=Ot(e.g,t[0],t[1],t[2]);a&&(a.hp-=i*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),s.set(e.g,e),e.tank&&(n.lastHitSource.set(e.tank.id,o),r!==null?(n.threats.set(e.tank.id,{tick:n.tick,from:r}),n.lastHitBy.set(e.tank.id,r),uu(n,e.tank.id,r)):n.lastHitBy.set(e.tank.id,null)),a.hp<=0&&gu(n,e,t,s,r,o))}function ff(n,e,t,i,s,r,o){const a=t-n,l=i-e,c=a*a+l*l,f=c>1e-9?Math.max(0,Math.min(1,((s-n)*a+(r-e)*l)/c)):1,d=n+a*f,u=e+l*f;return Math.hypot(s-d,r-u)<=o}function aE(n,e){const t=Yh*en,i=mu(n);for(const s of n.shells){if(!s.alive||s.spawnedTick===n.tick)continue;let r=1/0,o=null;for(const d of n.fences){if(!da(n,d)||d.owner===s.owner||d.passTeam!==void 0&&n.tanks.find(_=>_.id===s.owner)?.team===d.passTeam)continue;const u=Uy(d,s.pos,s.dir,t);u!==null&&u<r&&(r=u,o=d)}if(r!==1/0&&o){s.pos=Ko(s.pos,Pc(s.dir,r)),s.alive=!1,o.charges!==void 0&&o.charges--,n.events.push({kind:"shellImpact",pos:[...s.pos]});continue}const a=s.pos[0]+s.dir[0]*t,l=s.pos[2]+s.dir[2]*t;let c=!1;if(s.pos[1]<1.5)for(let d=0;d<n.mines.length;d++){const u=n.mines[d];if(ff(s.pos[0],s.pos[2],a,l,u.x,u.z,.85)){n.mines.splice(d,1),n.pendingExplosions.push({pos:[u.x,.4,u.z],radius:zh,damage:Nh,source:"mine",by:u.owner<0?null:u.owner}),s.alive=!1,n.events.push({kind:"shellImpact",pos:[u.x,.4,u.z]}),c=!0;break}}if(!c&&s.pos[1]<.9)for(let d=0;d<n.caltrops.length;d++){const u=n.caltrops[d];if(ff(s.pos[0],s.pos[2],a,l,u.x,u.z,u.radius)){n.caltrops.splice(d,1),n.pendingExplosions.push({pos:[u.x,.4,u.z],radius:3,damage:6,source:"caltrops",by:u.owner<0?null:u.owner}),s.alive=!1,n.events.push({kind:"shellImpact",pos:[u.x,.4,u.z]}),c=!0;break}}if(c)continue;const f=[];for(const d of i){if(d.tank&&d.tank.id===s.owner)continue;let u,p;if(d.structure)u=[s.pos[0]-d.structure.x,s.pos[1],s.pos[2]-d.structure.z],p=s.dir;else{const _=d.part==="turret"?Bh:Ca;u=_(d.tank,s.pos),p=pp(_(d.tank,Ko(s.pos,s.dir)),u)}for(const _ of Lr(d.g,u,p,t))f.push({t:_.t,ctx:d,cell:_.cell})}f.sort((d,u)=>d.t-u.t);for(const d of f){if(!s.alive)break;const u=Ot(d.ctx.g,d.cell[0],d.cell[1],d.cell[2]);if(!u)continue;const p=Vr(d.ctx,d.cell);d.ctx.tank&&(n.lastHitBy.set(d.ctx.tank.id,s.owner),n.lastHitSource.set(d.ctx.tank.id,"shell"));const _=YS[u.type];if(s.budget<_){Wr(n,d.ctx,d.cell,1,e,s.owner),s.alive=!1,n.events.push({kind:"shellImpact",pos:p});break}s.budget-=_,gu(n,d.ctx,d.cell,e,s.owner)}s.alive&&(s.pos=Ko(s.pos,Pc(s.dir,t)),s.pos[1]<0?(s.alive=!1,n.events.push({kind:"shellImpact",pos:[s.pos[0],0,s.pos[2]]})):(Math.abs(s.pos[0])>n.arenaHalf||Math.abs(s.pos[2])>n.arenaHalf)&&(s.alive=!1))}n.shells=n.shells.filter(s=>s.alive)}function lE(n,e){const t=mu(n);for(;n.pendingExplosions.length;){const i=n.pendingExplosions.shift();n.events.push({kind:"explosion",pos:i.pos,radius:i.radius,damage:i.damage,source:i.source});for(const s of t)for(let r=0;r<s.g.size.z;r++)for(let o=0;o<s.g.size.y;o++)for(let a=0;a<s.g.size.x;a++){if(!Ot(s.g,a,o,r))continue;const l=[a,o,r];oE(Vr(s,l),i.pos)<=i.radius&&Wr(n,s,l,i.damage,e,i.by??null,i.source)}}}function ma(n){const e=new Map;for(let t=0;t<n.size.z;t++)for(let i=0;i<n.size.y;i++)for(let s=0;s<n.size.x;s++){const r=Ot(n,s,i,t);r&&e.set(`${s},${i},${t}`,r.type)}return e}function Sr(n,e,t,i){if(!t.length)return;const s=t.map(a=>Vr(e,a)),r=[0,0,0];for(const a of s)r[0]+=a[0]/s.length,r[1]+=a[1]/s.length,r[2]+=a[2]/s.length;const o={id:n.nextId++,pos:r,vel:[(n.rng.next()-.5)*3,2+n.rng.next()*2,(n.rng.next()-.5)*3],angle:0,spin:(n.rng.next()-.5)*6,settleTick:n.tick+WS,cells:t.map((a,l)=>({off:pp(s[l],r),type:i.get(a.join(","))??"hull"}))};n.chunks.push(o),n.events.push({kind:"chunkDetached",id:o.id})}function cE(n,e){const t=new Set,i=mu(n);for(const[s,r]of e){if(r.tank&&(r.tank.systems=void 0),t.has(s))continue;t.add(s);const o=r.structure?"structure":r.part,a=ma(s),l=Xh(s,o);if(l.length===0){if(Sr(n,r,Xo(s,[]),a),r.tank&&r.part==="hull"){r.tank.alive=!1;const c=n.lastHitBy.get(r.tank.id)??null,f=c===null?void 0:n.tanks.find(u=>u.id===c);if(n.events.push({kind:"tankKilled",id:r.tank.id,pos:[r.tank.x,1,r.tank.z],by:c,cause:"core",source:n.lastHitSource.get(r.tank.id)??"shell"}),n.mode==="tdm"&&f&&f.team!==r.tank.team&&(n.teamScores[f.team]+=1),c!==null&&ha(n,c)&&f&&Qy(n,f,r.tank)&&(vp(n,c),!r.tank.human)){const u=n.brains.get(r.tank.id);Cc(n,c,u?.kind==="super"?Mr.super:Mr.slow)}r.tank.human&&Mp(n,r.tank);const d=i.find(u=>u.tank===r.tank&&u.part==="turret");d&&!t.has(d.g)&&(t.add(d.g),Sr(n,d,Xo(d.g,[]),ma(d.g)))}}else{const c=Xo(s,l);c.length&&Sr(n,r,c,a)}}}function uE(n,e){for(const t of n.tanks)if(t.alive){if(t.selfDestructTick===null){if(au(t.turret,"gun")>0)continue;t.selfDestructTick=n.tick+Qh,n.events.push({kind:"selfDestructArmed",id:t.id,pos:[t.x,1,t.z],seconds:10});continue}if(!(n.tick<t.selfDestructTick)){n.pendingExplosions.push({pos:[t.x,.6,t.z],radius:QS,damage:ey,source:"selfDestruct"});for(const[i,s]of[[t.hull,"hull"],[t.turret,"turret"]]){const r={g:i,tank:t,part:s};Sr(n,r,Xo(i,[]),ma(i)),e.set(i,r)}t.alive=!1,n.events.push({kind:"tankKilled",id:t.id,pos:[t.x,1,t.z],by:null,cause:"selfDestruct",source:"selfDestruct"}),t.human&&Mp(n,t)}}}function dE(n){const e=[];for(const t of n.chunks)t.vel[1]-=9.8*en,t.pos=Ko(t.pos,Pc(t.vel,en)),t.angle+=t.spin*en,(t.pos[1]<=.2||n.tick>=t.settleTick)&&e.push(t);if(e.length){n.chunks=n.chunks.filter(t=>!e.includes(t));for(const t of e)for(const i of t.cells)n.rubble.push({x:t.pos[0]+i.off[0],z:t.pos[2]+i.off[2],type:i.type,born:n.tick});for(;n.rubble.length>Zh;)n.rubble.shift();n.rubbleRev++,n.events.push({kind:"rubbleChanged"})}}function mp(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="mines"||t.charges<=0||n.tick<t.cooldownUntil||n.mines.filter(s=>s.owner>=0).length>=12)return;t.charges--,t.cooldownUntil=n.tick+Uh;const i=2.6;n.mines.push({id:n.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),armedTick:n.tick+VM,untilTick:n.tick+WM,armed:!1})}function fE(n){if(n.tick%60===0)for(const e of n.tanks){if(e.human||!e.alive)continue;const t=n.abilities.get(e.id);if(!t||t.charges<=0||n.tick<t.cooldownUntil||t.id!=="mines"&&t.id!=="caltrops"&&t.id!=="scanner"&&t.id!=="shield")continue;const i=n.brains.get(e.id);if(!i||i.targetId===null||i.mode!=="engage"&&i.mode!=="reposition")continue;const s=n.tanks.find(o=>o.id===i.targetId);if(!s||!s.alive)continue;const r=Math.hypot(s.x-e.x,s.z-e.z);r<10||r>45||n.rng.next()>.18||(t.id==="caltrops"?gp(n,e):t.id==="scanner"?_p(n,e):t.id==="shield"?xp(n,e):mp(n,e))}}function gp(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="caltrops"||t.charges<=0||n.tick<t.cooldownUntil||n.caltrops.length>=10)return;t.charges--,t.cooldownUntil=n.tick+kh;const i=4.2;n.caltrops.push({id:n.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),radius:qM,untilTick:n.tick+KM})}function _p(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="scanner"||t.charges<=0||n.tick<t.cooldownUntil||n.structures.filter(l=>l.kind==="beacon"&&l.owner===e.id&&l.grid.cells.some(Boolean)).length>=2)return;t.charges--,t.cooldownUntil=n.tick;const s=4.2,r=Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*s)),o=Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*s)),a=wt(n.nextId++,"beacon",r,o,e.id);a.untilTick=n.tick+QM,n.structures.push(a),n.events.push({kind:"scanPing",owner:e.id,pos:[r,.5,o]})}function xp(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="shield"||t.charges<=0||n.tick<t.cooldownUntil)return;t.charges--,t.cooldownUntil=n.tick;const i=e.heading,s=Math.max(-190,Math.min(190,e.x+Math.sin(i)*Gd)),r=Math.max(-190,Math.min(190,e.z+Math.cos(i)*Gd)),o=rS/2,a=Math.cos(i)*o,l=-Math.sin(i)*o,c=Math.max(-190,Math.min(190,s+a)),f=Math.max(-190,Math.min(190,r+l)),d=Math.max(-190,Math.min(190,s-a)),u=Math.max(-190,Math.min(190,r-l));n.fences.push({id:n.nextId++,ax:c,az:f,bx:d,bz:u,pylonA:0,pylonB:0,height:oS,owner:e.id,kind:"shield",charges:iS,untilTick:n.tick+sS})}function Co(n,e,t){const i=up(n,e);if(!i||i[t])return;const s=dp(n,e);s===Iy[t]&&(t==="artillery"&&n.artilleryUsed||(i[t]=!0,n.events.push({kind:"powerupEarned",powerup:t,streak:s,owner:e})))}function vp(n,e){const t=n.players.get(e);t&&(t.kills++,fp(n,e,dp(n,e)+1),Co(n,e,"missile"),Co(n,e,"supertank"),Co(n,e,"bomber"),Co(n,e,"artillery"))}function Mp(n,e){const t=n.players.get(e.id);if(!t)return;if(t.deaths++,fp(n,e.id,0),pa(n,e.id,null),hp(n,e.id,0),n.mode==="tdm"||n.multiplayer){wc(n,e.id,n.tick+qd);return}const i=tE(n,e.id)-1;nE(n,e.id,i),i<=0?n.phase="over":wc(n,e.id,n.tick+qd)}function hE(n,e,t){const i=up(n,e.id);if(!i||!i[t]||!e.alive)return!1;if(t==="artillery")return n.artilleryUsed||qo(n,e.id)?!1:(n.artilleryUsed=!0,i.artillery=!1,pa(n,e.id,{x:e.x,z:e.z}),n.events.push({kind:"powerupUsed",powerup:"artillery",owner:e.id}),!0);const r=n.tanks.filter(o=>o.alive&&o.id!==e.id&&(n.mode==="ffa"||o.team!==e.team)).reduce((o,a)=>o?Math.hypot(a.x-e.x,a.z-e.z)<Math.hypot(o.x-e.x,o.z-e.z)?a:o:a,null);if(t==="missile"){if(!r)return!1;hu(n,{target:{kind:"tank",id:r.id,weight:1,pos:[r.x,1,r.z]},owner:e.id})}else if(t==="supertank"){const o=cu(e.id,"super",e.x,e.z,e.heading,e.team,!0);o.turretYaw=e.turretYaw,o.gunPitch=e.gunPitch,o.speed=e.speed,o.cooldown=e.cooldown,o.spawnTick=e.spawnTick,o.selfDestructTick=e.selfDestructTick;const a=n.tanks.findIndex(l=>l.id===e.id);a>=0&&(n.tanks[a]=o),n.abilities.set(e.id,Vs(n.abilities.get(e.id)?.id??"mines"))}else{if(n.bomber)return!1;const o=r?Math.atan2(r.x-e.x,r.z-e.z):e.heading,a=Math.max(-190,Math.min(190,e.x-Math.sin(o)*165)),l=Math.max(-190,Math.min(190,e.z-Math.cos(o)*165));n.bomber={id:n.nextId++,pos:[a,22,l],dir:[Math.sin(o),0,Math.cos(o)],speed:30,hp:4,alive:!0,nextBomb:n.tick+30,targetId:r?.id??e.id,owner:e.id,playerControlled:!0,runUntilTick:n.tick+1500}}return i[t]=!1,n.events.push({kind:"powerupUsed",powerup:t,owner:e.id}),!0}function pE(n,e,t,i){const s=n.arenaHalf-(Ki+Ir),r=Math.max(-s,Math.min(s,t)),o=Math.max(-s,Math.min(s,i));for(let a=0;a<gl;a++){const l=a/gl*Math.PI*2,c=r+Math.sin(l)*Ki,f=o+Math.cos(l)*Ki;n.telegraphs.push({x:c,z:f,impactTick:n.tick+Xd+a*Yd,radius:Ir,kind:"artillery",ownerId:e}),n.events.push({kind:"bombTelegraph",pos:[c,0,f]})}hp(n,e,n.tick+Xd+Yd*(gl-1)+30),n.events.push({kind:"artilleryCalled",pos:[r,0,o],owner:e})}function mE(n,e){if(!n.caltrops.length)return;const t=n.tick%30===0;for(const i of n.caltrops){if(n.tick>=i.untilTick)continue;const s=n.tanks.find(r=>r.id===i.owner);for(const r of n.tanks){if(!r.alive||Math.hypot(r.x-i.x,r.z-i.z)>i.radius||n.mode==="tdm"&&s&&r.team===s.team||(r.speed*=jM,!t))continue;const o=[];for(let a=0;a<r.hull.size.z;a++)for(let l=0;l<r.hull.size.y;l++)for(let c=0;c<r.hull.size.x;c++)Ot(r.hull,c,l,a)?.type==="tread"&&o.push([c,l,a]);if(o.length)for(let a=0;a<ZM&&o.length;a++){const l=o.splice(Math.floor(n.rng.next()*o.length),1)[0];Wr(n,{g:r.hull,tank:r,part:"hull"},l,$M,e,i.owner<0?null:i.owner,"caltrops")}}}n.caltrops=n.caltrops.filter(i=>n.tick<i.untilTick)}function gE(n){const e=[];for(const t of n.mines){if(n.tick>=t.untilTick)continue;!t.armed&&n.tick>=t.armedTick&&(t.armed=!0);let i=!1;if(t.armed){const s=n.tanks.find(r=>r.id===t.owner);for(const r of n.tanks)if(!(!r.alive||r.id===t.owner||!Wi(n,r))&&!(n.mode==="tdm"&&s&&r.team===s.team)&&Math.hypot(r.x-t.x,r.z-t.z)<=XM){i=!0;break}}i?n.pendingExplosions.push({pos:[t.x,.4,t.z],radius:zh,damage:Nh,source:"mine",by:t.owner<0?null:t.owner}):e.push(t)}n.mines=e}function _E(n){let e=0;for(const t of[n.hull,n.turret])for(const i of t.cells){if(e>=vl)break;if(!i)continue;const s=Ra[i.type];i.hp>=s||(i.hp=Math.min(s,i.hp+1),e++)}if(e<vl){const t=[[n.hull,n.hullBlueprint],[n.turret,n.turretBlueprint]];for(const[i,s]of t)for(let r=0;r<i.cells.length&&e<vl;r++){if(i.cells[r])continue;const o=s.cells[r];o&&(i.cells[r]={type:o.type,hp:o.hp},i.rev++,e++)}}e&&(n.systems=void 0)}function xE(n){if(n.tick%30===0)for(const e of n.bases)for(const t of n.tanks)!t.alive||t.team!==e.team||Us(n,t)||Math.hypot(t.x-e.repairX,t.z-e.repairZ)>e.repairRadius||_E(t);for(const e of n.bases){const t=n.captures.find(o=>o.baseTeam===e.team);if(!t||t.stage>=e.stages.length)continue;const i=e.stages[t.stage];let s=0,r=0;for(const o of n.tanks)o.alive&&(Us(n,o)||Math.hypot(o.x-i.x,o.z-i.z)>i.radius||(o.team===e.team?r++:s++));if(t.attackers=s,t.defenders=r,s>0&&r===0?t.progress+=en/lf*(1+.7*(s-1)):r>0&&(t.progress-=en/(lf*2)),t.progress=Math.max(0,Math.min(1,t.progress)),t.progress>=1){const o=s>0?e.team===0?1:0:null;o!==null?(t.stage+=1,t.progress=0,n.events.push({kind:"baseStageCaptured",team:o,baseTeam:e.team,stage:t.stage,stages:e.stages.length}),t.stage>=e.stages.length&&(n.matchWinner=o,n.phase="over",n.events.push({kind:"baseCaptured",team:o,baseTeam:e.team}))):t.progress=0}}}function vE(n,e){const t=[];for(const i of n.droneShots){if(i.life-=1,i.pos[0]+=i.dir[0]*i.speed/60,i.pos[1]+=i.dir[1]*i.speed/60,i.pos[2]+=i.dir[2]*i.speed/60,i.life<=0)continue;let s=!1;for(const r of n.tanks){if(!r.alive||r.team===i.team||Us(n,r)||Math.hypot(r.x-i.pos[0],1-i.pos[1],r.z-i.pos[2])>1.8)continue;const o={g:r.hull,tank:r,part:"hull"},a=[];for(let l=0;l<r.hull.size.z;l++)for(let c=0;c<r.hull.size.y;c++)for(let f=0;f<r.hull.size.x;f++)Ot(r.hull,f,c,l)&&a.push([f,c,l]);if(a.length){const l=a[Math.floor(n.rng.next()*a.length)];Wr(n,o,l,2,e,null,"drone")}n.events.push({kind:"explosion",pos:[...i.pos],radius:.5,damage:0,source:"airburst"}),s=!0;break}s||t.push(i)}n.droneShots=t;for(const i of n.drones)if(i.alive){for(const s of n.shells)if(s.alive&&!(Math.hypot(s.pos[0]-i.x,s.pos[1]-i.y,s.pos[2]-i.z)>2.4)){if(s.alive=!1,i.hp-=1,i.hp<=0){i.alive=!1;const r=n.tanks.find(o=>o.id===s.owner);r&&r.team!==i.team&&(n.teamScores[r.team]+=1),s.owner!==void 0&&ha(n,s.owner)&&r&&r.team!==i.team&&vp(n,s.owner),n.events.push({kind:"droneKilled",id:i.id,team:i.team,by:s.owner,pos:[i.x,i.y,i.z]}),n.events.push({kind:"explosion",pos:[i.x,i.y,i.z],radius:2,damage:0,source:"airburst"})}break}}for(const i of n.drones){if(!i.alive)continue;const s=n.bases.find(h=>h.team===i.baseTeam),r=n.captures.find(h=>h.baseTeam===i.baseTeam);if(!s||!r)continue;if(!i.active){if(r.stage<i.stage)continue;const h=s.stages[i.stage];if(!h||!n.tanks.some(b=>b.alive&&b.team!==i.baseTeam&&!Us(n,b)&&Math.hypot(b.x-h.x,b.z-h.z)<=h.radius+6))continue;i.active=!0,i.cooldown=n.tick+30,n.events.push({kind:"droneLaunched",id:i.id,team:i.team,pos:[i.x,i.y,i.z]})}let o=null,a=25;for(const h of n.tanks){if(!h.alive||h.team===i.baseTeam||!Wi(n,h)||Us(n,h))continue;const T=Math.hypot(h.x-i.x,h.z-i.z);T>=a||Gr(n,[i.x,i.y,i.z],[h.x,1.2,h.z])&&(a=T,o=h)}i.targetId=o?.id??null,i.angle+=i.orbitDir*.45/60;const l=s.stages[Math.min(i.stage,s.stages.length-1)],c=o??l,f=o?26:16,d=c.x+Math.sin(i.angle)*f,u=c.z+Math.cos(i.angle)*f,p=d-i.x,_=u-i.z,x=Math.hypot(p,_),g=Math.min(x,14/60);if(x>1e-6&&(i.dirX=p/x,i.dirZ=_/x,i.x+=i.dirX*g,i.z+=i.dirZ*g),i.x=Math.max(-190,Math.min(190,i.x)),i.z=Math.max(-190,Math.min(190,i.z)),i.y+=((o?9:8)-i.y)*.05,o&&n.tick>=i.cooldown&&a<=25){const h=Math.hypot(o.x-i.x,1.2-i.y,o.z-i.z)||1;n.droneShots.push({id:n.nextId++,droneId:i.id,team:i.team,pos:[i.x,i.y,i.z],dir:[(o.x-i.x)/h,(1.2-i.y)/h,(o.z-i.z)/h],speed:60,life:90}),i.cooldown=n.tick+90+Math.floor(n.rng.next()*60)}}n.drones=n.drones.filter(i=>i.alive)}function Sp(n){return n.kind==="baseWallX"||n.kind==="baseWallZ"}function ME(n,e){const t=e.hull.size.x*ye/2,i=e.hull.size.z*ye/2,s=Math.hypot(t,i)*.9,r=ye/2,o=e.hull.size.y*ye,a=Math.sin(e.heading),l=Math.cos(e.heading);for(let c=0;c<6;c++){let f=0,d=0,u=0;for(const _ of n.structures){if(!Sp(_)||!_.grid.cells.some(C=>C))continue;const x=_.grid.size.x*ye/2,g=_.grid.size.z*ye/2;if(e.x<_.x-x-s||e.x>_.x+x+s||e.z<_.z-g-s||e.z>_.z+g+s)continue;const h=Math.max(0,Math.floor((e.x-s-_.x)/ye+_.grid.size.x/2)),T=Math.min(_.grid.size.x-1,Math.floor((e.x+s-_.x)/ye+_.grid.size.x/2)),b=Math.max(0,Math.floor((e.z-s-_.z)/ye+_.grid.size.z/2)),y=Math.min(_.grid.size.z-1,Math.floor((e.z+s-_.z)/ye+_.grid.size.z/2));for(let C=b;C<=y;C++)for(let R=h;R<=T;R++){let U=!1;for(let H=0;H<_.grid.size.y&&H*ye<o;H++)if(Ot(_.grid,R,H,C)){U=!0;break}if(!U)continue;const N=_.x+(R-_.grid.size.x/2+.5)*ye,E=_.z+(C-_.grid.size.z/2+.5)*ye,M=Math.max(N-r,Math.min(e.x,N+r)),P=Math.max(E-r,Math.min(e.z,E+r)),z=e.x-M,Y=e.z-P,q=Math.hypot(z,Y);if(q>=s)continue;let L,I,W;if(q>1e-6)L=z/q,I=Y/q,W=s-q;else{const H=r+s-Math.abs(e.x-N),ee=r+s-Math.abs(e.z-E);H<ee?(L=e.x>=N?1:-1,I=0,W=H):(L=0,I=e.z>=E?1:-1,W=ee)}W>f&&(f=W,d=L,u=I)}}if(f<=0)break;e.x+=d*f,e.z+=u*f,a*d+l*u<-.995&&(e.speed*=.5)}}function yp(n,e=[]){if(n.events=[],n.phase==="over")return;n.tick+=1;const t=new Map;if(n.phase==="play")for(let s=0;s<n.tanks.length;s++){const r=n.tanks[s];if(!r.human||r.alive)continue;const o=iE(n,r.id);if(o<=0||n.tick<o)continue;const a=e[r.id];if(n.mode!=="tdm"&&!a?.firePressed)continue;let l,c,f;if(n.mode==="tdm"){const u=ip(n,r.team);l=u.x,c=u.z,f=u.heading}else if(n.ffaEdgeSpawns){const u=sp(n);l=u.x,c=u.z,f=u.heading}else{const u=n.rng.next()*Math.PI*2;l=Math.sin(u)*120,c=Math.cos(u)*120,f=n.rng.next()*Math.PI*2}const d=ua(r.id,l,c,f,r.team,!0);d.spawnTick=n.tick,n.tanks[s]=d,n.abilities.set(r.id,Vs(n.abilities.get(r.id)?.id??"mines")),wc(n,r.id,0)}if(n.mode==="tdm")for(const s of n.tanks){if(!s.stationary||s.defenseBaseTeam===void 0)continue;const r=n.captures.find(o=>o.baseTeam===s.defenseBaseTeam);s.dormant&&(!r||r.stage>=(s.defenseStage??0))&&(s.dormant=!1,s.warmupUntil=n.tick+90)}for(const s of n.tanks){if(!s.human||!s.alive)continue;const r=e[s.id],o=n.bomber?.playerControlled===!0&&n.bomber.owner===s.id,a=qo(n,s.id)!==null||n.tick<df(n,s.id);r?.powerup&&!o&&!a&&hE(n,s,r.powerup)}for(const s of n.tanks){if(!s.human)continue;const r=qo(n,s.id);if(!r)continue;const o=e[s.id]??Hi();if(!s.alive||o.artilleryCancel){pa(n,s.id,null);continue}if(o.artilleryAim){const a=n.arenaHalf-(Ki+Ir);r.x=Math.max(-a,Math.min(a,o.artilleryAim.x)),r.z=Math.max(-a,Math.min(a,o.artilleryAim.z))}o.artilleryFire&&(pE(n,s.id,r.x,r.z),pa(n,s.id,null))}const i=n.bomber?.playerControlled===!0?n.bomber.owner:void 0;n.bomberCommand=i!==void 0?e[i]??Hi():null;for(let s=0;s<n.tanks.length;s++){const r=n.tanks[s];if(!r.alive||r.dormant||r.warmupUntil!==void 0&&n.tick<r.warmupUntil)continue;const o=n.brains.get(r.id),a=n.bomber?.playerControlled===!0&&n.bomber.owner===r.id,l=qo(n,r.id)!==null||n.tick<df(n,r.id),c=r.human?a||l?Hi():e[r.id]??Hi():o?dy(n,o,r):Hi();if(r.human&&c.selfDestruct&&r.selfDestructTick===null&&ca(r).drive<=0&&(r.selfDestructTick=n.tick+Qh,n.events.push({kind:"selfDestructArmed",id:r.id,pos:[r.x,1,r.z],seconds:10})),c.deployPressed){const f=n.abilities.get(r.id);f?.id==="caltrops"?gp(n,r):f?.id==="scanner"?_p(n,r):f?.id==="shield"?xp(n,r):mp(n,r)}if(Gh(r,c,en,n.arenaHalf),r.cooldown=Math.max(0,r.cooldown-en),c.fire&&r.cooldown===0&&Xh(r.turret,"turret").length>0){const f=c.aimDir??yc(r),d=Br(r,[0,ye,r.turret.size.z/2*ye+.15]);n.shells.push({id:n.nextId++,owner:r.id,pos:d,dir:f,budget:GS,alive:!0,spawnedTick:n.tick});const u=n.brains.get(r.id)?.kind,p=u?Ys[u].cooldown:null,_=gS(ca(r).weapon);r.cooldown=(p?p[0]+n.rng.next()*(p[1]-p[0]):qh)*_*r.stats.fireRateMul,n.events.push({kind:"fire",pos:d,dir:f,owner:r.id})}}if(aE(n,t),Ay(n),my(n),Oy(n),fE(n),gE(n),n.tick%600===0){for(const s of n.structures)if(s.kind==="scan"&&s.grid.cells.some(r=>r)){n.events.push({kind:"scanPing",pos:[s.x,.5,s.z]});break}}lE(n,t);for(const s of n.tanks)s.alive&&ME(n,s);for(const s of n.tanks){if(!s.alive||Math.abs(s.speed)<.5)continue;const r=s.hull.size.x*ye/2,o=s.hull.size.z*ye/2,a=Math.hypot(r,o)+ye,l=s.hull.size.y*ye;for(const c of n.structures){if(Sp(c))continue;const f=c.grid.size.x*ye/2+a,d=c.grid.size.z*ye/2+a;if(Math.abs(s.x-c.x)>f||Math.abs(s.z-c.z)>d)continue;const u=s.x-c.x,p=s.z-c.z,_=Math.max(0,Math.floor((u-a)/ye+c.grid.size.x/2)),x=Math.min(c.grid.size.x-1,Math.ceil((u+a)/ye+c.grid.size.x/2)),g=Math.max(0,Math.floor((p-a)/ye+c.grid.size.z/2)),h=Math.min(c.grid.size.z-1,Math.ceil((p+a)/ye+c.grid.size.z/2)),T=[];for(let R=g;R<=h;R++)for(let U=_;U<=x;U++)for(let N=0;N<c.grid.size.y&&!(N*ye>=l);N++){if(!Ot(c.grid,U,N,R))continue;const E=c.x+(U-c.grid.size.x/2+.5)*ye,M=c.z+(R-c.grid.size.z/2+.5)*ye,P=Ca(s,[E,0,M]);Math.abs(P[0])<=r+ye*.5&&Math.abs(P[2])<=o+ye*.5&&T.push([U,N,R])}if(!T.length)continue;const b={g:c.grid,structure:c},y=ma(c.grid),C=[];for(const R of T)Ot(c.grid,R[0],R[1],R[2])?.type==="ammo"?n.pendingExplosions.push({pos:Vr(b,R),radius:Kh,damage:$h,source:"ammo",by:s.id}):C.push(R),Ws(c.grid,R[0],R[1],R[2],null);t.set(c.grid,b),Sr(n,b,C,y),s.speed*=.85}for(const c of n.fences){if(!da(n,c)||c.owner===s.id||c.passTeam!==void 0&&s.team===c.passTeam)continue;const f=zy(c,s.x,s.z,s.hull.size.z*ye/2);f&&(s.x+=f.x,s.z+=f.z,s.speed*=.5)}}if(n.tick%30===0){for(const s of n.lavaPools)if(!(n.tick>=s.untilTick))for(const r of n.tanks){if(!r.alive||Math.hypot(r.x-s.x,r.z-s.z)>s.radius)continue;const o=[];for(let a=0;a<r.hull.size.z;a++)for(let l=0;l<r.hull.size.y;l++)for(let c=0;c<r.hull.size.x;c++)Ot(r.hull,c,l,a)&&o.push([c,l,a]);if(o.length)for(let a=0;a<JS&&o.length;a++){const l=o.splice(Math.floor(n.rng.next()*o.length),1)[0];Wr(n,{g:r.hull,tank:r,part:"hull"},l,jS,t,null,"volcano")}}n.lavaPools=n.lavaPools.filter(s=>n.tick<s.untilTick)}mE(n,t),vE(n,t),cE(n,t),uE(n,t),dE(n),np(n),n.mode==="tdm"&&xE(n);for(const s of n.events)s.kind==="blockDestroyed"&&s.by!==null&&ha(n,s.by)?Cc(n,s.by,Mr.block):s.kind==="kill"&&s.by!==null&&ha(n,s.by)&&Cc(n,s.by,s.what==="bomber"?Mr.bomber:Mr.missile);for(const s of n.tanks)if(s.human)for(;eE(n,s.id)>=uf(n,s.id);){const r=n.players.get(s.id);r&&r.lives++,s.id===0&&n.lives++,sE(n,s.id,uf(n,s.id)+1e4)}for(;n.rubble.length>Zh;)n.rubble.shift(),n.rubbleRev++;n.phase==="play"&&n.tick>=Xs&&(n.phase="over",n.events.push({kind:"matchEnd"}))}const SE=5;function yE(n){const e=n.toUpperCase();let t=2166136261;for(let i=0;i<e.length;i++)t^=e.charCodeAt(i),t=Math.imul(t,16777619);return t>>>0||42}const db=[3800939,3531007,16755251,16739286,10320895,16769899,7077808,16743275],EE=["missile","supertank","bomber","artillery"];function wo(n){return typeof n!="number"||!Number.isFinite(n)?0:Math.max(-1,Math.min(1,n))}function Ui(n){return n===!0}function fb(n){const e=EE.includes(n.powerup)?n.powerup:void 0,t=n.artilleryAim,i=t&&Number.isFinite(t.x)&&Number.isFinite(t.z)?{x:t.x,z:t.z}:void 0,s=n.aimDir;let r;if(s&&s.every(o=>Number.isFinite(o))){const o=Math.hypot(s[0],s[1],s[2]);o>1e-4&&(r=[s[0]/o,s[1]/o,s[2]/o])}return{throttle:wo(n.throttle),turn:wo(n.turn),turretYaw:wo(n.turretYaw),gunPitch:wo(n.gunPitch),fire:Ui(n.fire),firePressed:Ui(n.firePressed),deploy:Ui(n.deploy),deployPressed:Ui(n.deployPressed),selfDestruct:Ui(n.selfDestruct),powerup:e,artilleryAim:i,artilleryFire:Ui(n.artilleryFire),artilleryCancel:Ui(n.artilleryCancel),aimDir:r}}const TE=n=>{const e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]};class bE{shells=[];nextVolley;recent=[];explosions=0;constructor(e=Math.random){this.nextVolley=.15+e()*.35}get activeCount(){return this.shells.length}get recentEvents(){return this.recent}get explosionCount(){return this.explosions}clear(){this.shells=[],this.recent=[]}forceVolley(e=Math.random,t=0){this.spawnVolley(e,t)}update(e,t=Math.random,i=0){this.nextVolley-=e;const s=[],r=[];for(const o of this.shells)o.age+=e,o.pos[0]+=o.dir[0]*o.speed*e,o.pos[1]+=o.dir[1]*o.speed*e,o.pos[2]+=o.dir[2]*o.speed*e,s.push({kind:"tracer",pos:[...o.pos],dir:[...o.dir]}),o.age>=o.life?(this.explosions++,s.push({kind:"explosion",pos:[...o.pos]})):r.push(o);return this.shells=r,this.nextVolley<=0&&this.spawnVolley(t,i),this.recent=s,s}spawnVolley(e,t){const i=2+Math.floor(e()*2),s=t+(e()-.5)*1.2;for(let r=0;r<i;r++){const o=s+(e()-.5)*.3,a=700+e()*100,l=[Math.sin(o)*a,.6+e()*.8,Math.cos(o)*a],c=o+(e()-.5)*.35,f=a+(e()-.5)*80,d=[Math.sin(c)*f,160+e()*80,Math.cos(c)*f],u=TE([d[0]-l[0],d[1]-l[1],d[2]-l[2]]),p=85+e()*35;this.shells.push({pos:l,dir:u,speed:p,age:0,life:.9+e()*.3})}this.nextVolley=.7+e()*1.1}}const AE=[{d:[1,0,0],corners:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{d:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]},{d:[0,1,0],corners:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{d:[0,-1,0],corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{d:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{d:[0,0,-1],corners:[[0,0,0],[0,1,0],[1,1,0],[1,0,0]]}];function _u(n,e){const t=[],i=new Map,s=ye,r=x=>(x-n.size.x/2)*s,o=x=>x*s,a=x=>(x-n.size.z/2)*s,l=(x,g,h,T)=>[r(g+x[0]),o(h+x[1]),a(T+x[2])],c=128,f=c*c*c,d=(x,g,h)=>(x*c+g)*c+h;for(let x=e.z0;x<=e.z1;x++)for(let g=e.y0;g<=e.y1;g++)for(let h=e.x0;h<=e.x1;h++)if(Ot(n,h,g,x))for(const{d:T,corners:b}of AE){if(Ot(n,h+T[0],g+T[1],x+T[2]))continue;const y=b.map(C=>l(C,h,g,x));for(const C of[0,1,2,0,2,3])t.push(...y[C]);for(let C=0;C<4;C++){const R=b[C],U=b[(C+1)%4],N=h+R[0],E=g+R[1],M=x+R[2],P=h+U[0],z=g+U[1],Y=x+U[2],q=d(N,E,M),L=d(P,z,Y),I=q<L?q*f+L:L*f+q;i.has(I)||i.set(I,[r(N),o(E),a(M),r(P),o(z),a(Y)])}}const u=new lt;u.setAttribute("position",new rt(t,3));const p=[];for(const x of i.values())p.push(...x);const _=new lt;return _.setAttribute("position",new rt(p,3)),{faces:u,edges:_}}function Ep(n){return _u(n,{x0:0,y0:0,z0:0,x1:n.size.x-1,y1:n.size.y-1,z1:n.size.z-1})}const yr=[200,140,90,50,30],RE=yr[0],CE=4e3;function wE(n,e){const t=yr.indexOf(n),i=t<0?0:t,s=Math.max(0,Math.min(yr.length-1,i+(e?1:-1)));return yr[s]}function PE(n,e,t,i=200,s=38){const r=Math.cos(t),o=Math.sin(t);let a=(-n*r+e*o)*(s/i),l=-(n*o+e*r)*(s/i);const c=Math.hypot(a,l),f=c>s;return f&&(a*=s/c,l*=s/c),{x:a,y:l,clamped:f}}function hf(n,e){return{x:Math.sin(n)*e,y:-Math.cos(n)*e}}function xu(n,e){return n+e}function _i(n,e=0){return e-n}function DE(n,e,t=1200){const i=n-e;return i>=0&&i<t?i/t:null}function LE(n,e,t){return t-Math.atan2(n,e)}const Rn=58,Tp=12,pf=Tp+Rn*2+18,IE=62,mf=[16729139,16723245,13840175,12986408,12000284];function UE(n,e=255,t=!1){return"#"+(t?16723245:mf[Math.abs(n)%mf.length]).toString(16).padStart(6,"0")+Math.max(0,Math.min(255,e)).toString(16).padStart(2,"0")}function zE(n){return n>1?`MISSILE LOCK ×${n}`:"MISSILE LOCK"}function NE(n){return .35+.65*(.5+.5*Math.sin(n/120))}function kE(n,e){return n&&e>0}function HE(){const n=document.createElement("canvas");n.id="hud",document.body.append(n);const e=n.getContext("2d"),t=document.createElement("div");t.id="alerts",document.body.append(t);const i=document.createElement("button");i.id="self-destruct",i.type="button",i.textContent="SELF-DESTRUCT [B]",document.body.append(i);const s=()=>{n.width=window.innerWidth,n.height=window.innerHeight};s(),window.addEventListener("resize",s);function r(l){const c=document.createElement("div");for(c.className="alert",c.textContent=l,t.append(c),setTimeout(()=>c.remove(),4200);t.children.length>3;)t.firstChild?.remove()}function o(l,c,f,d,u){e.fillStyle=u,e.beginPath(),e.moveTo(l+Math.sin(f)*d,c-Math.cos(f)*d),e.lineTo(l+Math.sin(f+2.55)*d*.75,c-Math.cos(f+2.55)*d*.75),e.lineTo(l+Math.sin(f-2.55)*d*.75,c-Math.cos(f-2.55)*d*.75),e.closePath(),e.fill()}function a(l){const c=n.width,f=n.height;e.clearRect(0,0,c,f);const d=l.palette,u=d.hud,p=xu(l.heading,l.turretYaw);l.artilleryAim&&(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.shadowColor="#ffaa33",e.shadowBlur=12,e.fillText("ARTILLERY BOMBARD",c/2,40),e.font="bold 11px monospace",e.fillText("MOVE CURSOR · CLICK TO FIRE 4 SHELLS · ESC TO CANCEL",c/2,60),e.shadowBlur=0,e.textAlign="left");const _=c/2,x=Tp+Rn;e.strokeStyle=u+"aa",e.beginPath(),e.arc(_,x,Rn,0,Math.PI*2),e.stroke(),e.strokeStyle=u+"44",e.beginPath(),e.arc(_,x,Rn*30/l.radarRange,0,Math.PI*2),e.stroke();const g=_i(p,p),h=hf(g,Rn);e.strokeStyle=u+"55",e.beginPath(),e.moveTo(_,x),e.lineTo(_+h.x,x+h.y),e.stroke();const T=(L,I)=>{const W=PE(L-l.x,I-l.z,p,l.radarRange,Rn-3);return{x:_+W.x,y:x+W.y}};if(l.storm){e.fillStyle=u+"66";for(let L=0;L<60;L++){const I=Math.random()*Math.PI*2,W=Math.random()*Rn;e.fillRect(_+Math.sin(I)*W,x-Math.cos(I)*W,1.5,1.5)}}else{for(const L of l.bases){if(Math.hypot(L.x-l.x,L.z-l.z)>l.radarRange)continue;const I=T(L.x,L.z),W=L.team===0?"#39ff6b":"#ff4433";e.fillStyle=W+"22",e.fillRect(I.x-4,I.y-4,8,8),e.strokeStyle=W+"cc",e.lineWidth=2,e.strokeRect(I.x-4,I.y-4,8,8)}for(const L of l.allies){const I=T(L.x,L.z),W=_i(L.heading,p),H=_i(L.heading+L.turretYaw,p);o(I.x,I.y,W,L.super?8.5:6,"#39ff6b"),e.strokeStyle="#39ff6bcc",e.beginPath(),e.moveTo(I.x,I.y),e.lineTo(I.x+Math.sin(H)*11,I.y-Math.cos(H)*11),e.stroke()}if(l.known)for(const[L,I]of l.known){const W=T(I.x,I.z),H=l.tick-I.tick,ee=I.source==="gunfire"||I.source==="ping"?Math.max(0,1-H/180):1,ie=Math.floor(ee*255),ge=l.superIds.has(L),be=l.contactColors.get(L),Ke=be!==void 0?`#${be.toString(16).padStart(6,"0")}${ie.toString(16).padStart(2,"0")}`:UE(L,ie,ge),Ze=l.tankHeadings.get(L)??I.heading,$e=l.tankTurrets.get(L)??I.turretYaw??0;o(W.x,W.y,_i(Ze,p),ge?8.5:6,Ke);const j=_i(Ze+$e,p);e.strokeStyle=Ke,e.beginPath(),e.moveTo(W.x,W.y),e.lineTo(W.x+Math.sin(j)*11,W.y-Math.cos(j)*11),e.stroke()}e.fillStyle="#35e0ff";for(const L of l.scanners){const I=T(L.x,L.z);e.beginPath(),e.moveTo(I.x,I.y-6),e.lineTo(I.x+6,I.y),e.lineTo(I.x,I.y+6),e.lineTo(I.x-6,I.y),e.closePath(),e.fill()}if(l.scanPulses.length){e.save(),e.beginPath(),e.arc(_,x,Rn,0,Math.PI*2),e.clip(),e.lineWidth=2;for(const L of l.scanPulses){const I=T(L.x,L.z),W=Math.max(0,Math.min(1,L.progress));e.strokeStyle=`rgba(53,224,255,${(1-W).toFixed(3)})`,e.beginPath(),e.arc(I.x,I.y,5+W*26,0,Math.PI*2),e.stroke()}e.restore()}for(const L of l.mineBlips){const I=T(L.x,L.z);e.fillStyle=L.armed?d.worldCss:d.worldCss+"55",e.fillRect(I.x-2.5,I.y-2.5,5,5)}for(const L of l.caltropBlips){const I=T(L.x,L.z);e.strokeStyle=d.worldCss+"cc",e.strokeRect(I.x-3,I.y-3,6,6)}e.strokeStyle=d.worldCss+"bb",e.lineWidth=1.5;for(const L of l.shieldLines){const I=T(L.ax,L.az),W=T(L.bx,L.bz);e.beginPath(),e.moveTo(I.x,I.y),e.lineTo(W.x,W.y),e.stroke()}for(const L of l.missiles){const I=T(L.x,L.z),W=(L.targeted?7+Math.sin(l.tick*.4)*2:5)*L.scale,H=L.owned?d.worldCss:"#ff4433";o(I.x,I.y,_i(L.heading,p),W,H)}if(l.bomber&&l.bomberBlip){const L=T(l.bomber.x,l.bomber.z);o(L.x,L.y,_i(l.bomber.heading,p),8,l.bomberRun?d.worldCss:"#ff4433")}}if(l.threatBearing){const L=l.threatBearing.angle,I=Rn-5,W=_+Math.sin(L)*I,H=x-Math.cos(L)*I,ee=Math.max(0,Math.min(1,l.threatBearing.progress)),ie=ee<.55?1:Math.max(0,(1-ee)/.45),ge=11+Math.sin(l.now/110)*2;o(W,H,L,ge+4,`rgba(0,0,0,${(ie*.75).toFixed(3)})`),o(W,H,L,ge,`rgba(255,204,0,${ie.toFixed(3)})`)}o(_,x,_i(l.heading,p),8,d.worldCss);const b=hf(0,14);e.strokeStyle=d.worldCss,e.beginPath(),e.moveTo(_,x),e.lineTo(_+b.x,x+b.y),e.stroke(),e.font="13px monospace",e.textAlign="left",l.mode==="tdm"?(e.fillStyle="#39ff6b",e.fillText(`GREEN ${String(l.teamScores[0]).padStart(3,"0")}`,12,32),e.fillStyle="#ff4433",e.fillText(`RED ${String(l.teamScores[1]).padStart(3,"0")}`,12,52)):(e.fillStyle=u,e.fillText(`SCORE ${String(l.score).padStart(6,"0")}`,12,32),e.fillText(`LIVES ${l.lives}`,12,52));const y=Math.floor(l.secondsLeft/60),C=Math.floor(l.secondsLeft%60);e.textAlign="right",e.fillStyle=u,e.fillText(`T-${String(y).padStart(2,"0")}:${String(C).padStart(2,"0")}`,_-Rn-14,32),e.font="10px monospace",e.fillStyle=u+"99",e.fillText(`RADAR ${Math.round(l.radarRange)}M`,_-Rn-14,48),e.textAlign="left";const R=l.mode==="tdm"?l.captures.filter(L=>L.progress>0||L.attackers>0):[];if(R.length){e.font="bold 11px monospace",e.textAlign="center";let L=pf;for(const I of R){const W=I.baseTeam===0,H=I.attackers>0&&I.defenders>0,ee=H?"#ffaa33":W?"#ff4433":"#39ff6b",ie=W?H?"BASE CONTESTED":"BASE UNDER ATTACK":H?"ENEMY BASE CONTESTED":"ENEMY BASE";e.fillStyle=ee,e.fillText(`${ie} · STAGE ${Math.min(I.stage+1,3)}/3 · ${Math.round(I.progress*100)}%`,c/2,L),e.fillStyle=ee+"33",e.fillRect(c/2-120,L+5,240,5),e.fillStyle=ee,e.fillRect(c/2-120,L+5,240*I.progress,5),L+=24}e.textAlign="left"}const U=`${pf+R.length*24+8}px`;if(t.style.top!==U&&(t.style.top=U),l.alive&&!l.bomberRun){const L=c/2,I=f/2;e.strokeStyle=d.worldCss+"cc",e.beginPath(),e.moveTo(L-10,I),e.lineTo(L-4,I),e.moveTo(L+4,I),e.lineTo(L+10,I),e.moveTo(L,I-10),e.lineTo(L,I-4),e.moveTo(L,I+4),e.lineTo(L,I+10),e.stroke(),e.strokeStyle=u+"aa",e.beginPath(),e.arc(L,I,15,-Math.PI/2,-Math.PI/2+Math.PI*2*l.cooldownFrac),e.stroke();const W=I-l.elevation*40;if(e.strokeStyle=d.worldCss+"88",e.beginPath(),e.moveTo(L-6,W),e.lineTo(L+6,W),e.stroke(),l.threatBearing){const H=Math.max(0,Math.min(1,l.threatBearing.progress)),ee=H<.55?1:Math.max(0,(1-H)/.45),ie=l.threatBearing.angle,ge=27,be=L+Math.sin(ie)*ge,Ke=I-Math.cos(ie)*ge,Ze=L+Math.sin(ie)*(ge-8),$e=I-Math.cos(ie)*(ge-8),j=Math.cos(ie)*6,ne=Math.sin(ie)*6;e.strokeStyle=`rgba(0,0,0,${(ee*.8).toFixed(3)})`,e.lineWidth=6,e.beginPath(),e.moveTo(Ze+j,$e+ne),e.lineTo(be,Ke),e.lineTo(Ze-j,$e-ne),e.stroke(),e.strokeStyle=`rgba(255,204,0,${ee.toFixed(3)})`,e.lineWidth=3,e.beginPath(),e.moveTo(Ze+j,$e+ne),e.lineTo(be,Ke),e.lineTo(Ze-j,$e-ne),e.stroke()}}if(l.deathcam){const L=Math.max(120,f*.24);e.font="bold 16px monospace",e.textAlign="center";const I=e.measureText(l.deathcam).width;e.fillStyle=u+"20",e.fillRect(c/2-I/2-16,L-22,I+32,32),e.fillStyle=u,e.fillText(l.deathcam,c/2,L),e.textAlign="left"}if(l.bomberRun){if(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.fillText("BOMBER RUN",c/2,f*.28),l.bomberSecondsLeft!==null){const L=Math.max(0,Math.ceil(l.bomberSecondsLeft));e.font="bold 14px monospace",e.fillStyle=L<=5?"#ff4433":"#ffcc66",e.fillText(`CONTROL ${L}s`,c/2,f*.28+20)}e.font="11px monospace",e.fillStyle=u+"cc",e.fillText("W/S THROTTLE · A/D STEER · C CAMERA · SPACE BOMB",c/2,f*.28+38),e.textAlign="left"}if(l.alive&&l.missileLocks>0){const L=f*.82,I=NE(l.now),W=zE(l.missileLocks);e.font="bold 16px monospace",e.textAlign="center";const H=e.measureText(W).width;e.fillStyle=u+Math.floor(I*32).toString(16).padStart(2,"0"),e.fillRect(c/2-H/2-16,L-22,H+32,32),e.strokeStyle=u+Math.floor(I*220).toString(16).padStart(2,"0"),e.lineWidth=1.5,e.strokeRect(c/2-H/2-16,L-22,H+32,32),e.fillStyle=u+Math.floor(I*255).toString(16).padStart(2,"0"),e.fillText(W,c/2,L),e.textAlign="left"}if(l.alive&&kE(l.pointDefense,l.missileLocks)){const L=.7+.3*(.5+.5*Math.sin(l.now/170));e.font="bold 12px monospace",e.textAlign="center",e.fillStyle="#ffaa33"+Math.floor(L*255).toString(16).padStart(2,"0"),e.fillText("POINT DEFENSE ACTIVE",c/2,f*.82+30),e.textAlign="left"}const N=f*.68,E=L=>{e.font="bold 13px monospace",e.textAlign="center";const I=e.measureText(L).width;e.fillStyle=u+"18",e.fillRect(c/2-I/2-12,N-19,I+24,28),e.fillStyle=u,e.fillText(L,c/2,N),e.textAlign="left"};if(l.spectator?E(l.respawnReady?`SPECTATING ${l.spectator.label} · ←/→ CYCLE · PRESS SPACE TO RESPAWN`:`SPECTATING ${l.spectator.label} · ←/→ CYCLE · RESPAWN ${Math.ceil(l.spectator.secondsLeft)}s`):l.respawnReady&&E("PRESS SPACE TO RESPAWN"),l.alive&&!l.bomberRun&&l.status.drive<=0){const L=l.selfDestructSeconds!==null?`SELF-DESTRUCT ${Math.ceil(l.selfDestructSeconds)}s`:"SELF-DESTRUCT [B]";i.textContent!==L&&(i.textContent=L),i.style.display="block"}else i.style.display="none";l.alive&&l.selfDestructSeconds!==null&&l.status.drive>0&&(e.font="bold 16px monospace",e.textAlign="center",e.fillStyle=u,e.fillText(`SELF-DESTRUCT ${Math.ceil(l.selfDestructSeconds)}s`,c/2,f-96),e.textAlign="left");const P=[["HULL",l.status.hull],["CORE",l.status.core],["DRIVE",l.status.drive],["WEAPON",l.status.weapon]],z=50,Y=78;e.font="10px monospace",P.forEach(([L,I],W)=>{const H=f-78+W*14;e.fillStyle=u+"cc",e.fillText(L,12,H+4),e.fillStyle=u+"22",e.fillRect(z,H-3,Y,7),e.fillStyle=I<.35?u:d.worldCss,e.fillRect(z,H-3,Y*I,7),e.strokeStyle=u+"77",e.strokeRect(z+.5,H-2.5,Y-1,6),e.fillStyle=u+"cc",e.fillText(`${Math.round(I*100)}%`,z+Y+7,H+4)}),e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=u+"cc",e.fillText(`STREAK ${l.streak}`,c-12,f-108);const q=[];if(l.powerups.missile&&q.push("1 MISSILE"),l.powerups.supertank&&q.push("2 SUPERTANK"),l.powerups.bomber&&q.push("3 BOMBER"),l.powerups.artillery&&q.push("4 ARTILLERY"),q.length&&(e.fillStyle="#ffaa33",e.fillText(q.join(" · "),c-12,f-94)),e.textAlign="left",l.ability){const L=l.ability.charges>0&&l.ability.cooldownFrac>=1;e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=L?u:u+"77";const I=l.ability.charges<=0?" · EMPTY":l.ability.cooldownFrac<1?" · RECHARGING":" · [E]";e.fillText(`${l.ability.code} ×${l.ability.charges}${I}`,c-12,f-80),e.textAlign="left"}l.repairing&&(e.font="bold 11px monospace",e.textAlign="center",e.fillStyle="#39ff6b",e.fillText("REPAIR AREA",c/2,f-64),e.textAlign="left"),e.font="11px monospace",e.textAlign="right",l.killfeed.slice(-4).forEach((L,I)=>{const W=l.now-L.born,H=Math.max(0,1-W/6e3);e.fillStyle=u+Math.floor(H*220).toString(16).padStart(2,"0"),e.fillText(L.text,c-12,IE+I*14)}),e.textAlign="left"}return{canvas:n,selfDestructButton:i,draw:a,alert:r}}function FE(n,e){return(n?1:0)-(e?1:0)}function OE(n,e){return(n?1:0)-(e?1:0)}const un=new Set;let gf=!1,Po=!1,Xi=null,ga=!1;const BE=new Set(["KeyW","KeyA","KeyS","KeyD","KeyE","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space","Digit1","Digit2","Digit3","Digit4","KeyB"]);function GE(n){BE.has(n.code)&&(n.preventDefault(),un.add(n.code),n.repeat||(n.code==="Digit1"?Xi="missile":n.code==="Digit2"?Xi="supertank":n.code==="Digit3"?Xi="bomber":n.code==="Digit4"?Xi="artillery":n.code==="KeyB"&&(ga=!0)))}function VE(n){un.delete(n.code)}function WE(){un.clear()}function XE(){window.addEventListener("keydown",GE),window.addEventListener("keyup",VE),window.addEventListener("blur",WE)}function YE(){ga=!0}function bp(){const n=Hi();n.throttle=(un.has("KeyW")?1:0)-(un.has("KeyS")?1:0),n.turn=OE(un.has("KeyA"),un.has("KeyD")),n.turretYaw=FE(un.has("ArrowLeft"),un.has("ArrowRight")),n.gunPitch=(un.has("ArrowUp")?1:0)-(un.has("ArrowDown")?1:0);const e=un.has("Space");n.fire=e,n.firePressed=e&&!gf,gf=e;const t=un.has("KeyE");n.deploy=t,n.deployPressed=t&&!Po,Po=t,Xi&&(n.powerup=Xi,Xi=null),ga&&(n.selfDestruct=!0,ga=!1);const i=navigator.getGamepads?navigator.getGamepads():[];for(const s of i){if(!s)continue;const r=u=>Math.abs(u)>.15?u:0,o=r(s.axes[0]??0),a=r(s.axes[1]??0),l=r(s.axes[2]??0),c=r(s.axes[3]??0),f=!!s.buttons[0]?.pressed||!!s.buttons[7]?.pressed,d=!!s.buttons[2]?.pressed;if(o||a||l||c||f||d){n.throttle=-a,n.turn=-o,n.turretYaw=-l,n.gunPitch=-c,n.fire=f,n.deploy=d,n.deployPressed=d&&!Po,Po=d;break}}return n}const In=[{id:"green",label:"P1 green",world:3800939,worldCss:"#39ff6b",dim:1931834,grid:668441,gridCenter:1002788,rubble:1931834,moon:10485696,hud:"#ff4433",hazard:[1,.35,.1]},{id:"amber",label:"P3 amber",world:16756736,worldCss:"#ffb000",dim:9064960,grid:3350528,gridCenter:5058560,rubble:9064960,moon:16769184,hud:"#ffcc55",hazard:[1,.25,.1]},{id:"cyan",label:"P4 cyan",world:3531007,worldCss:"#35e0ff",dim:1927802,grid:665651,gridCenter:997965,rubble:1927802,moon:10547455,hud:"#77ffff",hazard:[1,.35,.1]},{id:"bw",label:"B&W",world:16777215,worldCss:"#ffffff",dim:10066329,grid:2236962,gridCenter:3355443,rubble:10066329,moon:16777215,hud:"#ffffff",hazard:[1,1,1]}];class qE{object;max;pos;col;p;cursor=0;constructor(e=1024,t=!0){this.max=e,this.pos=new Float32Array(e*6),this.col=new Float32Array(e*6),this.p=new Float32Array(e*15);const i=new lt;i.setAttribute("position",new mn(this.pos,3).setUsage(zu)),i.setAttribute("color",new mn(this.col,3).setUsage(zu));const s=new Jc({vertexColors:!0,blending:br,depthWrite:!1,transparent:!0,fog:t});this.object=new Mh(i,s),this.object.frustumCulled=!1}spawn(e,t,i,s,r,o,a,l,c,f,d=.5,u=0,p=0,_=0){const x=this.cursor++%this.max*15,g=this.p;g[x]=e,g[x+1]=t,g[x+2]=i,g[x+3]=s,g[x+4]=r,g[x+5]=o,g[x+6]=a,g[x+7]=a,g[x+8]=d,g[x+9]=l,g[x+10]=c,g[x+11]=f,g[x+12]=u,g[x+13]=p,g[x+14]=_}update(e){const t=this.p;for(let i=0;i<this.max;i++){const s=i*15,r=i*6;if(t[s+6]<=0){this.pos[r]=this.pos[r+3]=0,this.pos[r+1]=this.pos[r+4]=-1e3,this.pos[r+2]=this.pos[r+5]=0,this.col[r]=this.col[r+1]=this.col[r+2]=0,this.col[r+3]=this.col[r+4]=this.col[r+5]=0;continue}t[s+6]-=e,t[s]+=t[s+3]*e,t[s+1]+=t[s+4]*e,t[s+2]+=t[s+5]*e;let o=t[s+12],a=t[s+13],l=t[s+14];o===0&&a===0&&l===0&&(o=t[s+3],a=t[s+4],l=t[s+5]);const c=Math.hypot(o,a,l)||1,f=t[s+8]/c;this.pos[r]=t[s],this.pos[r+1]=t[s+1],this.pos[r+2]=t[s+2],this.pos[r+3]=t[s]-o*f,this.pos[r+4]=t[s+1]-a*f,this.pos[r+5]=t[s+2]-l*f;const d=Math.max(t[s+6],0)/t[s+7];this.col[r]=this.col[r+3]=t[s+9]*d,this.col[r+1]=this.col[r+4]=t[s+10]*d,this.col[r+2]=this.col[r+5]=t[s+11]*d}this.object.geometry.attributes.position.needsUpdate=!0,this.object.geometry.attributes.color.needsUpdate=!0}}const $o={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Xr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const KE=new Eh(-1,1,1,-1,0,1);class $E extends lt{constructor(){super(),this.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new rt([0,2,0,0,2,0],2))}}const ZE=new $E;class Ap{constructor(e){this._mesh=new zt(ZE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,KE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Rp extends Xr{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof $t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Bs.clone(e.uniforms),this.material=new $t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ap(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class _f extends Xr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class jE extends Xr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class JE{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ze);this._width=i.width,this._height=i.height,t=new pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ri}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Rp($o),this.copyPass.material.blending=si,this.clock=new Z0}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}_f!==void 0&&(o instanceof _f?i=!0:o instanceof jE&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class QE extends Xr{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new qe}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const eT={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ks extends Xr{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ze(e.x,e.y):new ze(256,256),this.clearColor=new qe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new pn(r,o,{type:ri}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const d=new pn(r,o,{type:ri});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new pn(r,o,{type:ri});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}const a=eT;this.highPassUniforms=Bs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $t({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ze(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Bs.clone($o.uniforms),this.blendMaterial=new $t({uniforms:this.copyUniforms,vertexShader:$o.vertexShader,fragmentShader:$o.fragmentShader,blending:br,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new qe,this._oldClearAlpha=1,this._basic=new ui,this._fsQuad=new Ap(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ze(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ks.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ks.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new $t({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ze(.5,.5)},direction:{value:new ze(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new $t({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ks.BlurDirectionX=new ze(1,0);Ks.BlurDirectionY=new ze(0,1);const tT={uniforms:{tDiffuse:{value:null},tPrev:{value:null},uTime:{value:0},uRes:{value:new ze(1,1)},uScan:{value:.2},uVignette:{value:.4},uBarrel:{value:.04},uPersist:{value:.4},uRoll:{value:.08},uSafe:{value:0}},vertexShader:`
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
      float lines = 0.5 + 0.5 * sin(uv.y * uRes.y * 3.14159);
      col *= 1.0 - uScan * lines;

      // slow rolling bright band (CRT refresh), disabled in safe mode
      float roll = 0.5 + 0.5 * sin(uv.y * 6.2831 - uTime * 1.3);
      col *= 1.0 - uRoll * roll * 0.5;

      // vignette: darken toward the tube's corners
      float vig = smoothstep(0.85, 0.25, length(c) * 1.35);
      col *= mix(1.0, vig, uVignette);

      // mains flicker (~57 Hz beat), disabled in safe mode
      col *= 1.0 - (1.0 - uSafe) * 0.03 * (0.5 + 0.5 * sin(uTime * 57.0));

      gl_FragColor = vec4(col, 1.0);
    }
  `};function nT(n,e,t){const i=n.getDrawingBufferSize(new ze),s=new pn(i.x,i.y,{type:zn}),r=new JE(n,s);r.addPass(new QE(e,t));const o=new Ks(new ze(i.x,i.y),.9,.5,0);r.addPass(o);const a=new Rp(tT);a.uniforms.uRes.value.set(i.x,i.y),r.addPass(a);let l=new ad(i.x,i.y);return a.uniforms.tPrev.value=l,{composer:r,bloom:o,crt:a,render(c){a.uniforms.uTime.value=c,r.render(),n.copyFramebufferToTexture(l)},resize(c,f){r.setSize(c,f);const d=n.getDrawingBufferSize(new ze);a.uniforms.uRes.value.set(d.x,d.y),l.dispose(),l=new ad(d.x,d.y),a.uniforms.tPrev.value=l}}}const xf=1931834,Do=Math.PI*2;function iT(n){const e=(M,P)=>new tg(400,80,M,P),t=[];for(let M=0;M<256;M++){const P=M/256*Do,z=14+22*Math.abs(Math.sin(P*3.1))+12*Math.abs(Math.sin(P*7.3+1.7))+6*Math.sin(P*13.7);t.push(Math.sin(P)*620,z,Math.cos(P)*620)}new lt().setAttribute("position",new rt(t,3));const r=[];for(let M=0;M<256;M++){const P=M*3,z=(M+1)%256*3;r.push(t[P],t[P+1],t[P+2],t[z],t[z+1],t[z+2])}const o=it(xf,1.1,{fog:!1});n.add(Ft(r,o));const a=[];for(let M=0;M<256;M++){const P=M*3,z=(M+1)%256*3;a.push(t[P],-2,t[P+2],t[z],-2,t[z+2],t[z],t[z+1],t[z+2],t[P],-2,t[P+2],t[z],t[z+1],t[z+2],t[P],t[P+1],t[P+2])}const l=new lt;l.setAttribute("position",new rt(a,3));const c=new ui({color:0,side:tn,fog:!1}),f=new zt(l,c);n.add(f);const d=.9,u=Math.sin(d)*620,p=Math.cos(d)*620,_=[[0,95],[22,64],[44,40],[64,24],[76,15]],x=10,g=[];for(const[M,P]of _)for(let z=0;z<x;z++){const Y=z/x*Do,q=(z+1)/x*Do;g.push(u+Math.sin(Y)*P,M,p+Math.cos(Y)*P,u+Math.sin(q)*P,M,p+Math.cos(q)*P)}for(let M=0;M<x;M++){const P=M/x*Do;for(let z=0;z<_.length-1;z++){const[Y,q]=_[z],[L,I]=_[z+1];g.push(u+Math.sin(P)*q,Y,p+Math.cos(P)*q,u+Math.sin(P)*I,L,p+Math.cos(P)*I)}}const h=it(xf,1.2,{fog:!1});n.add(Ft(g,h));const T=new F(u,78,p),b=[],y=-350,C=210,R=-520,U=14;for(let M=0;M<=40;M++){const P=Math.PI*.25+M/40*Math.PI*1.5;b.push(y+Math.cos(P)*U,C+Math.sin(P)*U,R)}for(let M=40;M>=0;M--){const P=Math.PI*.25+M/40*Math.PI*1.5;b.push(y+6+Math.cos(P)*U*.92,C+Math.sin(P)*U*.92,R)}const N=[];for(let M=0;M<b.length/3-1;M++){const P=M*3,z=P+3;N.push(b[P],b[P+1],b[P+2],b[z],b[z+1],b[z+2])}const E=it(10485696,1.2,{fog:!1});return n.add(Ft(N,E)),{crater:T,mountainMat:o,volcanoMat:h,moonMat:E,makeGrid:e}}function sT(n){const e=[],t=[],i=ye;for(const o of n){const a=o.x-i/2,l=o.x+i/2,c=0,f=i,d=o.z-i/2,u=o.z+i/2,p=[[a,c,d],[l,c,d],[l,c,u],[a,c,u],[a,f,d],[l,f,d],[l,f,u],[a,f,u]],_=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];for(const x of _){for(const g of[0,1,2,0,2,3])e.push(...p[x[g]]);for(let g=0;g<4;g++)t.push(...p[x[g]],...p[x[(g+1)%4]])}}const s=new lt;s.setAttribute("position",new rt(e,3));const r=new lt;return r.setAttribute("position",new rt(t,3)),{faces:s,edges:r}}function rT(n){const e=[],t=ye/2;for(const{off:s}of n){const[r,o,a]=s,l=[[r-t,o-t,a-t],[r+t,o-t,a-t],[r+t,o-t,a+t],[r-t,o-t,a+t],[r-t,o+t,a-t],[r+t,o+t,a-t],[r+t,o+t,a+t],[r-t,o+t,a+t]],c=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];for(const[f,d]of c)e.push(...l[f],...l[d])}const i=new lt;return i.setAttribute("position",new rt(e,3)),i}const Ts={palette:0,bloom:.9,crt:.6,wireframe:!1,safe:!1,shake:!0,fov:60,res:1,map:"classic",mode:"ffa",ability:"mines",devMode:!1,volMaster:.8,volSfx:.8},Cp="vectorzone-settings";function oT(n){const e={...Ts,...n??{}};return BM.includes(e.ability)||(e.ability=Ts.ability),Gs.includes(e.ability)||(e.ability=Ts.ability),pu.includes(e.map)||(e.map=Ts.map),e.mode==="solo"&&(e.mode="ffa"),e.mode!=="ffa"&&e.mode!=="tdm"&&(e.mode="ffa"),e}function aT(){try{const n=localStorage.getItem(Cp);return n?oT(JSON.parse(n)):{...Ts}}catch{return{...Ts}}}function Zo(n){try{localStorage.setItem(Cp,JSON.stringify(n))}catch{}}function lT(n,e,t){const i=document.createElement("div");i.id="panel";const s=()=>{Zo(n),t(n)},r=(C,R)=>{const U=document.createElement("label");U.className="row";const N=document.createElement("span");N.textContent=C,U.append(N,R),i.append(U)},o=document.createElement("button"),a=()=>{o.textContent=e[n.palette%e.length]};a(),o.onclick=()=>{n.palette=(n.palette+1)%e.length,a(),s()},r("phosphor",o);const l=document.createElement("input");l.type="checkbox",l.checked=n.wireframe,l.onchange=()=>{n.wireframe=l.checked,s()},r("wireframe",l);const c=document.createElement("input");c.type="checkbox",c.checked=n.safe,c.onchange=()=>{n.safe=c.checked,s()},r("safe mode",c);const f=document.createElement("input");f.type="range",f.min="0",f.max="2",f.step="0.1",f.value=String(n.bloom),f.oninput=()=>{n.bloom=Number(f.value),s()},r("bloom",f);const d=document.createElement("input");d.type="range",d.min="0",d.max="1",d.step="0.1",d.value=String(n.crt),d.oninput=()=>{n.crt=Number(d.value),s()},r("crt",d);const u=document.createElement("input");u.type="checkbox",u.checked=n.shake,u.onchange=()=>{n.shake=u.checked,s()},r("shake",u);const p=document.createElement("input");p.type="range",p.min="50",p.max="90",p.step="5",p.value=String(n.fov),p.oninput=()=>{n.fov=Number(p.value),s()},r("fov",p);const _=document.createElement("input");_.type="range",_.min="0.5",_.max="1",_.step="0.25",_.value=String(n.res),_.oninput=()=>{n.res=Number(_.value),s()},r("res",_);const x=document.createElement("select");for(const C of pu){const R=document.createElement("option");R.value=C,R.textContent=fa[C].label,x.append(R)}x.value=n.map,x.onchange=()=>{n.map=x.value,s()},r("map",x);const g=document.createElement("select");{const C=document.createElement("option");C.value="ffa",C.textContent="FFA";const R=document.createElement("option");R.value="tdm",R.textContent="TDM",g.append(C,R)}g.value=n.mode,g.onchange=()=>{n.mode=g.value,s()},r("mode",g);const h=document.createElement("select");for(const C of su){const R=document.createElement("option");R.value=C.id,R.textContent=Gs.includes(C.id)?C.label:`${C.label} (LOCKED)`,R.disabled=!Gs.includes(C.id),h.append(R)}h.value=n.ability,h.onchange=()=>{n.ability=h.value,s()},r("loadout",h);const T=document.createElement("input");T.type="checkbox",T.checked=n.devMode,T.onchange=()=>{n.devMode=T.checked,s()},r("dev mode",T);const b=document.createElement("input");b.type="range",b.min="0",b.max="1",b.step="0.1",b.value=String(n.volMaster),b.oninput=()=>{n.volMaster=Number(b.value),s()},r("vol",b);const y=document.createElement("input");return y.type="range",y.min="0",y.max="1",y.step="0.1",y.value=String(n.volSfx),y.oninput=()=>{n.volSfx=Number(y.value),s()},r("sfx",y),i}function cT(n,e,t){const i=document.createElement("div");i.id="start-menu";const s=document.createElement("div");s.className="menu-panel",i.append(s);const r=document.createElement("h1");r.textContent="VECTORZONE";const o=document.createElement("p");o.className="menu-sub",o.textContent="V1.0 · SELECT MODE, MAP AND LOADOUT",s.append(r,o);const a=document.createElement("div");a.className="mode-row";const l=document.createElement("button");l.type="button",l.className="mode-card",l.textContent="FFA";const c=document.createElement("button");c.type="button",c.className="mode-card",c.textContent="TDM";const f=()=>{l.classList.toggle("active",n.mode==="ffa"),c.classList.toggle("active",n.mode==="tdm")};l.onclick=()=>{n.mode!=="ffa"&&(n.mode="ffa",e(n),f())},c.onclick=()=>{n.mode!=="tdm"&&(n.mode="tdm",e(n),f())},f(),a.append(l,c),s.append(a);const d=document.createElement("div");d.className="mode-row map-row";const u=new Map,p=()=>{for(const[W,H]of u)H.classList.toggle("active",n.map===W)};for(const W of pu){const H=document.createElement("button");H.type="button",H.className="mode-card",H.textContent=fa[W].label,H.onclick=()=>{n.map!==W&&(n.map=W,e(n),p())},u.set(W,H),d.append(H)}p(),s.append(d);const _=document.createElement("div");_.className="ability-grid";const x=new Map;for(const W of su){const H=Gs.includes(W.id),ee=document.createElement("button");ee.type="button",ee.className="ability-card",ee.disabled=!H;const ie=document.createElement("strong");ie.textContent=H?W.code:`${W.code}·LOCK`;const ge=document.createElement("span");ge.textContent=W.label;const be=document.createElement("small");be.textContent=H?W.description:`${W.description} Coming soon.`,ee.append(ie,ge,be),ee.onclick=()=>{if(H){n.ability=W.id,e(n);for(const[Ke,Ze]of x)Ze.classList.toggle("selected",Ke===W.id)}},x.set(W.id,ee),_.append(ee)}s.append(_);const g=document.createElement("div");g.className="mp-block";const h=document.createElement("div");h.className="mp-head",h.textContent="ONLINE FFA · WEBRTC · 2 PLAYERS";const T=document.createElement("div");T.className="mp-row",T.style.gridTemplateColumns="1fr 1fr";const b=(W,H,ee)=>{const ie=document.createElement("label"),ge=document.createElement("span");ge.textContent=W;const be=document.createElement("input");return be.type="text",be.value=H,be.placeholder=ee,be.spellcheck=!1,ie.append(ge,be),T.append(ie),be};let y="PILOT";try{y=localStorage.getItem("vectorzone-mp-name")||y}catch{}const C=b("JOIN CODE","","ABCDE");C.maxLength=8;const R=b("NAME",y,"PILOT"),U=document.createElement("div");U.className="mp-actions";const N=document.createElement("button");N.type="button",N.className="mp-join",N.textContent="HOST ONLINE";const E=document.createElement("button");E.type="button",E.className="mp-join",E.textContent="JOIN ONLINE";const M=()=>R.value.trim().slice(0,24)||"PILOT",P=(W,H)=>{const ee=M();try{localStorage.setItem("vectorzone-mp-name",ee)}catch{}const ie=new URL(window.location.href);return ie.search="",ie.searchParams.set("webrtc",W),ie.searchParams.set("code",H),ie.searchParams.set("name",ee),ie.searchParams.set("players","2"),ie.searchParams.set("map","battleground"),ie.searchParams.set("ability","mines"),ie.toString()};N.onclick=()=>{const W="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let H="";for(let ee=0;ee<5;ee++)H+=W[Math.floor(Math.random()*W.length)];window.location.assign(P("host",H))},E.onclick=()=>{const W=C.value.trim().toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8);if(W.length<4){C.focus();return}window.location.assign(P("join",W))},U.append(N,E);const z=document.createElement("p");z.className="mp-note",z.textContent="Host keeps the tab open. WebRTC connects peers directly; some strict NATs still need a relay.",g.append(h,T,U,z),s.append(g);const Y=document.createElement("p");Y.className="menu-hint",Y.textContent="WASD DRIVE · ARROWS AIM · SPACE FIRE · E DEPLOY",s.append(Y);const q=document.createElement("div");q.className="menu-footer";const L=document.createElement("span");L.textContent=`MODE: ${n.mode.toUpperCase()} · MAP: ${fa[n.map].label}`;const I=document.createElement("button");I.type="button",I.id="start-match",I.textContent="START MATCH",I.onclick=t,q.append(L,I),s.append(q);for(const[W,H]of x)H.classList.toggle("selected",W===n.ability);return i}function vn(n,e,t){return n+(e-n)*t}function vf(n,e,t){const i=Math.atan2(Math.sin(e-n),Math.cos(e-n));return n+i*t}function uT(n){let e;return n.kind==="turret"?(e=Vh(n.id,n.team,n.x,n.z,n.heading),e.dormant=!1):n.kind==="player"?e=ua(n.id,n.x,n.z,n.heading,n.team,!0):e=cu(n.id,n.kind,n.x,n.z,n.heading,n.team,n.human),e.spawnTick=-1e3,e}function Ml(n,e){e.reset&&(n.size.x=e.reset.size[0],n.size.y=e.reset.size[1],n.size.z=e.reset.size[2],n.cells=e.reset.cells.map(t=>t?{type:t.type,hp:t.hp}:null),n.rev++)}function dT(n,e){if(e.kind==="tank"){const i=n.tanks.find(r=>r.id===e.id);if(!i)return;const s=e.part==="turret"?i.turret:i.hull;if(e.reset){Ml(s,e);return}for(const r of e.changes??[])s.cells[r.index]=r.remove?null:r.type?{type:r.type,hp:r.hp??1}:s.cells[r.index];s.rev++;return}let t=n.structures.find(i=>i.id===e.id);if(!t&&e.structure&&e.reset){const i={size:{x:1,y:1,z:1},cells:[],rev:0};Ml(i,e),t={id:e.id,kind:e.structure.kind,x:e.structure.x,z:e.structure.z,grid:i},n.structures.push(t);return}if(t){if(e.reset){Ml(t.grid,e);return}for(const i of e.changes??[])t.grid.cells[i.index]=i.remove?null:i.type?{type:i.type,hp:i.hp??1}:t.grid.cells[i.index];t.grid.rev++}}function fT(n,e,t={}){const i=t.previous??null,s=t.alpha??1,r=t.localTankId,o=i?new Map(i.tanks.map(u=>[u.id,u])):null;n.tick=e.tick,n.phase=e.phase,n.teamScores=[e.teamScores[0],e.teamScores[1]],n.matchWinner=e.matchWinner,n.stormUntil=e.stormUntil,n.volcano.state=e.volcanoState;const a=new Map,l=new Set;for(const u of e.tanks){l.add(u.id),a.set(u.id,u.kind);let p=n.tanks.find(T=>T.id===u.id);const _=p?p.mpKind:void 0,x=p!==void 0&&!p.alive&&u.alive;if(!p||_!==u.kind||x){p=uT(u),p.mpKind=u.kind,!u.human&&u.kind!=="player"&&n.brains.set(u.id,du(u.kind));const T=n.tanks.findIndex(b=>b.id===u.id);T>=0?n.tanks[T]=p:n.tanks.push(p)}const g=o?.get(u.id),h=g&&g.alive&&u.alive&&u.id!==r?s:1;p.x=g?vn(g.x,u.x,h):u.x,p.z=g?vn(g.z,u.z,h):u.z,p.heading=g?vf(g.heading,u.heading,h):u.heading,p.speed=u.speed,p.turretYaw=g?vf(g.turretYaw,u.turretYaw,h):u.turretYaw,p.gunPitch=g?vn(g.gunPitch,u.gunPitch,h):u.gunPitch,p.alive=u.alive}n.tanks=n.tanks.filter(u=>l.has(u.id));const c=i?new Map(i.missiles.map(u=>[u.id,u])):null;n.missiles=e.missiles.map(u=>{const p=c?.get(u.id),_=p?vn(p.x,u.x,s):u.x,x=p?vn(p.y,u.y,s):u.y,g=p?vn(p.z,u.z,s):u.z;return{id:u.id,pos:[_,x,g],dir:[u.dirX,u.dirY,u.dirZ],speed:0,age:0,maxAge:1e9,alive:!0,targetKind:u.targetKind,targetId:u.targetId,owner:u.owner,mode:u.mode,acquireRange:0,scale:u.scale,tracking:!1,turnRate:0,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:0}});const f=i?new Map(i.shells.map(u=>[u.id,u])):null;n.shells=e.shells.map(u=>{const p=f?.get(u.id);return{id:u.id,owner:u.owner,pos:p?[vn(p.x,u.x,s),vn(p.y,u.y,s),vn(p.z,u.z,s)]:[u.x,u.y,u.z],dir:[u.dirX,u.dirY,u.dirZ],budget:1,alive:!0}}),e.mines&&(n.mines=e.mines.map(u=>({id:u.id,owner:u.owner,x:u.x,z:u.z,armedTick:0,untilTick:u.untilTick,armed:u.armed}))),e.caltrops&&(n.caltrops=e.caltrops.map(u=>({id:u.id,owner:u.owner,x:u.x,z:u.z,radius:u.radius,untilTick:u.untilTick}))),n.fences=e.fences.map(u=>({id:u.id,owner:u.owner,ax:u.ax,az:u.az,bx:u.bx,bz:u.bz,pylonA:0,pylonB:0,height:u.height,kind:u.kind,charges:u.charges,untilTick:u.untilTick,passTeam:u.passTeam})),n.drones=e.drones.map(u=>({id:u.id,team:u.team,baseTeam:u.team,stage:0,x:u.x,y:u.y,z:u.z,dirX:u.dirX,dirZ:u.dirZ,hp:1,alive:u.alive,active:u.active,cooldown:0,angle:0,orbitDir:1,targetId:null})),n.telegraphs=e.telegraphs.map(u=>({x:u.x,z:u.z,impactTick:u.impactTick,radius:u.radius,kind:u.kind,ownerId:u.ownerId,sx:u.sx,sy:u.sy,sz:u.sz,startTick:u.startTick})),n.lavaPools=e.lavaPools.map(u=>({x:u.x,z:u.z,radius:u.radius,markerRadius:u.markerRadius,untilTick:u.untilTick}));const d=i?.bomber??null;n.bomber=e.bomber?{id:e.bomber.id,pos:d?.id===e.bomber.id?[vn(d.x,e.bomber.x,s),vn(d.y,e.bomber.y,s),vn(d.z,e.bomber.z,s)]:[e.bomber.x,e.bomber.y,e.bomber.z],dir:[e.bomber.dirX,0,e.bomber.dirZ],speed:0,hp:1,alive:e.bomber.alive,nextBomb:1e9,targetId:0,owner:e.bomber.owner??void 0,playerControlled:e.bomber.playerControlled,runUntilTick:e.bomber.runUntilTick}:null,n.bomberAim=e.bomber&&e.bomber.aimX!==null&&e.bomber.aimZ!==null?{x:e.bomber.aimX,z:e.bomber.aimZ}:null;for(const u of e.players)u.ability?n.abilities.set(u.id,{...u.ability}):n.abilities.delete(u.id);for(const u of e.gridDeltas)dT(n,u);n.events=e.events,np(n);for(const u of e.players)u.threat?n.threats.set(u.id,{tick:u.threat.tick,from:u.threat.from}):n.threats.delete(u.id),u.lastHitSource?n.lastHitSource.set(u.id,u.lastHitSource):n.lastHitSource.delete(u.id);return new Map(e.tanks.map(u=>[u.id,u.status]))}class hb{connected=!1;playerId=0;started=!1;lobby=null;latest=null;previous=null;latestAt=0;intervalMs=1e3/60;events=[];seq=0;lastSentAt=0;pendingCommand=null;onWelcome=null;onLobby=null;onStarted=null;onClose=null;onError=null;resetSession(){this.connected=!1,this.started=!1,this.lobby=null,this.latest=null,this.previous=null,this.events=[],this.pendingCommand=null,this.lastSentAt=0}receiveSnapshot(e){const t=performance.now();if(this.latest){const i=e.tick-this.latest.tick;i>0&&(this.intervalMs=Math.max(8,Math.min(200,i*1e3/60))),this.previous=this.latest}this.latest=e,this.latestAt=t,this.events.push(...e.events)}handleMessage(e){if(e.type==="welcome"){if(e.protocol!==SE){this.onError?.("PROTOCOL MISMATCH"),this.closeRaw();return}this.connected=!0,this.playerId=e.playerId,this.onWelcome?.(e.playerId)}else e.type==="lobby"?(this.lobby=e.lobby,this.onLobby?.(e.lobby)):e.type==="started"?(this.started=!0,this.onStarted?.()):e.type==="snapshot"?this.receiveSnapshot(e.snapshot):e.type==="error"&&this.onError?.(e.message)}consume(){if(!this.latest)return null;const e=this.latest,t=this.events,i=this.previous?Math.max(0,Math.min(1,(performance.now()-this.latestAt)/this.intervalMs)):1;return this.events=[],{snapshot:e,previous:this.previous,alpha:i,events:t}}sendCommand(e){if(!this.connected)return;const t=this.pendingCommand,i={...e,firePressed:e.firePressed||t?.firePressed===!0,deployPressed:e.deployPressed||t?.deployPressed===!0,selfDestruct:e.selfDestruct||t?.selfDestruct===!0,artilleryFire:e.artilleryFire||t?.artilleryFire===!0,artilleryCancel:e.artilleryCancel||t?.artilleryCancel===!0,powerup:e.powerup??t?.powerup};this.pendingCommand=i;const s=performance.now();s-this.lastSentAt<1e3/60||(this.lastSentAt=s,this.pendingCommand=null,this.seq++,this.sendRaw(JSON.stringify({type:"input",seq:this.seq,command:i})))}}function Mf(n,e){return e<=0?0:Math.max(0,Math.min(1,n/e))}function hT(n){const e=ca(n);return{hull:Mf(Sn(n.hull,"hull")+Sn(n.turret,"hull"),n.maxHp.hull),core:Mf(Sn(n.hull,"core"),n.maxHp.core),drive:e.drive,weapon:e.weapon}}function wp(n,e=0){return n.filter(t=>t.id!==e&&t.alive).sort((t,i)=>t.id-i.id)}function pT(n,e,t){if(n.length===0)return null;const i=n.findIndex(r=>r.id===e),s=i<0?0:(i+t+n.length)%n.length;return n[s].id}function mT(n,e){return e==="super"?"SUPERTANK":`LIGHT TANK ${n.id}`}function gT(n,e,t){if(t==="airburst")return 0;const i=Math.max(14,e*3.5);if(n>=i)return 0;const s=1-n/i;return Math.min(.85,s*(.25+e*.07))}function _T(n){return n<5?(1-n/5)*.18:0}const xT=900,vT=1400,MT=2200;function ST(n){return n.cause==="selfDestruct"||n.source==="selfDestruct"?"SELF-DESTRUCT":n.source==="missile"?"MISSILE":n.source==="bomb"?"BOMBER":n.source==="volcano"?"VOLCANO":n.source==="meteor"?"METEOR":n.source==="artillery"?"ARTILLERY":n.source==="ammo"?"AMMO EXPLOSION":n.source==="mine"?"MINE":n.source==="caltrops"?"CALTROPS":n.source==="drone"?"BASE DRONE":n.by!==null?n.killerKind==="super"?`SUPERTANK AI-${n.by}`:`AI-${n.by}`:"THE ZONE"}function yT(n,e,t,i){return{stage:"explosion",startedAt:n,pos:[...e],killerId:t,bomberId:i}}function ET(n,e,t){const i=e-n.startedAt;if(n.stage==="explosion"){const s=n.killerId!==null&&t;if(i>=(s?xT:MT))return{...n,stage:s?"killer":"spectator",startedAt:e}}else if(n.stage==="killer"&&(!t||i>=vT))return{...n,stage:"spectator",startedAt:e};return n}const vu=3800939,bt=new HM({antialias:!0});bt.setPixelRatio(Math.min(window.devicePixelRatio,2));bt.setSize(window.innerWidth,window.innerHeight);bt.info.autoReset=!1;document.body.appendChild(bt.domElement);const Ye=new H0;Ye.background=new qe(0);Ye.fog=new jc(0,60,260);const Sf=Ye.fog,Je=new Mn(60,window.innerWidth/window.innerHeight,.1,2e3),jo=document.getElementById("stats"),Mu=new ui({color:0,side:tn}),Ur=it(vu,2.4),Jo=it(3800939,2.4),fr=it(16729139,2.4),TT=it(1534772,2.2),bT=it(8002070,2.2),Pp=it(vu,1.4),Dp=it(vu,1.8),AT=it(16755251,2.6,{fog:!1}),RT=new ui({color:16739115,fog:!1,depthWrite:!1}),CT=it(16729139,1.8),wT=it(3531007,1.8),Vt=aT(),Ti=new URLSearchParams(window.location.search),Er=Ti.get("webrtc"),Un=(Ti.get("code")||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8),Lp=(Er==="host"||Er==="join")&&Un.length>=4,zr=Un||"LOBBY",Nr=Math.max(2,Math.min(8,Number(Ti.get("players")??2)||2)),kr=Ti.get("map")==="battleground"?"battleground":"classic",Lo=Ti.get("ability"),Hr=Lo==="scanner"||Lo==="shield"||Lo==="caltrops"?Lo:"mines",Ip=Ti.get("seed")?Math.abs(Math.floor(Number(Ti.get("seed"))||0))>>>0:yE(Un||zr),PT=(Ti.get("name")||`PILOT ${Math.floor(Math.random()*900+100)}`).slice(0,24),B=Lp?cf(Ip,kr,Hr,"ffa",{humanCount:Nr,ffaEdgeSpawns:!0}):cf(11827170,Vt.map,Vt.ability,Vt.mode,{denseForest:Vt.map==="classic",ffaEdgeSpawns:!0});let ce=B.tanks[0],Qe=0,ht=null,An=null,Fi=null,ti=null,Kt=null,Qo=!1,Cn=new Map,Ct=null,mr=0,yf=-1,_a=null,Dc=!1;const Ms=new Map;function Lc(n){return Br(n,[0,ye,n.turret.size.z/2*ye+.15])}function DT(){if(!_a)return null;const n=Lc(ce),e={...ce,..._a},t=Lc(e);return[n[0]-t[0],n[1]-t[1],n[2]-t[2]]}let Ef="",zs=null,$i="",hr="",cn=null,fn=null,Ic=null;function Uc(n){Ct={x:n.x,z:n.z,heading:n.heading,speed:n.speed,turretYaw:n.turretYaw,gunPitch:n.gunPitch},mr=0}function Tf(n,e){return Math.atan2(Math.sin(n-e),Math.cos(n-e))}function LT(n,e){if(!e.alive){Uc(e);return}const t=e.x-n.x,i=e.z-n.z,s=Math.hypot(t,i),r=Tf(e.heading,n.heading),o=Tf(e.turretYaw,n.turretYaw),a=e.gunPitch-n.gunPitch;if(s>5||Math.abs(r)>1.2){Uc(e);return}(s>.6||Math.abs(r)>.3)&&(n.x+=t*.35,n.z+=i*.35,n.heading+=r*.35,n.speed+=(e.speed-n.speed)*.35),Math.abs(o)>.25&&(n.turretYaw+=o*.35),Math.abs(a)>.15&&(n.gunPitch+=a*.35)}function Up(){if(!ti)return;if(Dc){ti.textContent="RECONNECTING…";return}if(!Fi){ti.textContent="CONNECTING…";return}if(Fi.countdownEndsAt){const e=Math.max(0,Fi.countdownEndsAt-Date.now());ti.textContent=e>0?`STARTING IN ${(e/1e3).toFixed(1)}S`:"STARTING…";return}const n=Math.max(0,Fi.capacity-Fi.players.length);ti.textContent=n>0?`WAITING FOR ${n} PLAYER${n===1?"":"S"}`:"READY"}async function IT(){const n=`webrtc|${Un}|${Nr}|${kr}|${Hr}`;if(Ef===n&&zs){cn&&(cn.src=zs);return}if(hr!==n){hr=n,cn&&(cn.classList.add("mp-qr-loading"),cn.alt="BUILDING QR…");try{const e=new URL(window.location.href);e.search="",e.searchParams.set("webrtc","join"),e.searchParams.set("code",Un),e.searchParams.set("players",String(Nr)),e.searchParams.set("map",kr),e.searchParams.set("ability",Hr),$i=e.toString(),Ic&&(Ic.value=$i);const{renderJoinQr:t}=await $f(async()=>{const{renderJoinQr:s}=await import("./qr-BPPBriOl.js");return{renderJoinQr:s}},[],import.meta.url),i=t($i);if(hr!==n)return;Ef=n,zs=i,cn&&(cn.src=i,cn.alt=`JOIN ${Un}`,cn.classList.remove("mp-qr-loading")),fn&&(fn.textContent=`SCAN TO JOIN · ${Un}`)}catch{fn&&(fn.textContent="QR UNAVAILABLE"),cn&&(cn.classList.remove("mp-qr-loading"),cn.alt="QR UNAVAILABLE")}finally{hr===n&&(hr="")}}}async function UT(){if(!zs)return;try{if(navigator.clipboard?.write&&typeof ClipboardItem<"u"){const e=await(await fetch(zs)).blob();await navigator.clipboard.write([new ClipboardItem({"image/png":e})]),fn&&(fn.textContent="QR IMAGE COPIED");return}}catch{}const n=document.createElement("a");n.href=zs,n.download=`vectorzone-${zr}.png`,n.click(),fn&&(fn.textContent="QR IMAGE DOWNLOADED")}async function zT(){if($i)try{await navigator.clipboard.writeText($i),fn&&(fn.textContent="JOIN LINK COPIED")}catch{fn&&(fn.textContent=$i)}}function NT(){if(!Kt)return;const n=[...Cn.values()].sort((s,r)=>r.score-s.score||r.kills-s.kills||s.id-r.id);Kt.replaceChildren();const e=document.createElement("h2");e.textContent=`FFA ROOM ${zr}`;const t=document.createElement("div");t.className="mp-score-head",t.textContent="PLAYER · SCORE · K / D · STREAK · PWR";const i=document.createElement("ol");i.className="mp-score-list";for(const s of n){const r=document.createElement("li"),o=document.createElement("i");o.style.background=`#${s.color.toString(16).padStart(6,"0")}`;const a=document.createElement("span");a.className="mp-score-name",a.textContent=s.id===Qe?`${s.name} (YOU)`:s.name;const l=document.createElement("span");l.textContent=String(s.score).padStart(6,"0");const c=document.createElement("span");c.textContent=`${s.kills} / ${s.deaths}`;const f=document.createElement("span");f.textContent=s.streak>0?`x${s.streak}`:"—";const d=document.createElement("span");d.className="mp-score-tokens";const u=[s.powerups.missile&&"M",s.powerups.supertank&&"S",s.powerups.bomber&&"B",s.powerups.artillery&&"A"].filter(Boolean).join("");d.textContent=u||"—",r.append(o,a,l,c,f,d),i.append(r)}Kt.append(e,t,i)}let bf=new Map,Fn=null,Af=null,tt=null,ea=null;function bs(n,e=Ur){const t=Ep(n),i=new zt(t.faces,Mu),s=vr(t.edges,e),r=new Vi;return r.add(i,s),{group:r,mesh:i,lines:s,rev:n.rev,grid:n}}const Zi=[];function Io(n,e,t=""){if(n.rev===e.rev&&n.grid===e)return;const i=performance.now(),s=Ep(e);n.mesh.geometry.dispose(),n.lines.geometry.dispose(),n.mesh.geometry=s.faces,iu(n.lines,s.edges),n.rev=e.rev,n.grid=e,wa++,Zi.push({label:t,size:[e.size.x,e.size.y,e.size.z],ms:performance.now()-i,t:i}),Zi.length>300&&Zi.shift()}function kT(n){const e={x0:0,y0:0,z0:0,x1:n.x-1,y1:n.y-1,z1:n.z-1},t=Math.max(n.x,n.y,n.z);if(t<24)return[e];const i=Math.floor(t/2),s={...e},r={...e};return n.x===t?(s.x1=i-1,r.x0=i):n.y===t?(s.y1=i-1,r.y0=i):(s.z1=i-1,r.z0=i),[s,r]}function zp(n,e){let t=2166136261,i=!1;const s=n.size.x,r=n.size.y;for(let o=e.z0;o<=e.z1;o++)for(let a=e.y0;a<=e.y1;a++){const l=a*s+o*s*r;for(let c=e.x0;c<=e.x1;c++){const f=l+c;n.cells[f]&&(i=!0,t=Math.imul(t^f+1,16777619))}}return{sig:t|0,hasCells:i}}function HT(n,e,t){const i=_u(n,e),s=new zt(i.faces,Mu),r=vr(i.edges,t),o=new Vi;o.add(s,r);const a=zp(n,e);return o.visible=a.hasCells,{group:o,mesh:s,lines:r,bounds:e,sig:a.sig}}function Np(n,e){const t=new Vi,i=kT(n.size).map(s=>{const r=HT(n,s,e);return t.add(r.group),r});return{group:t,chunks:i,rev:n.rev,grid:n}}function FT(n,e,t){wa++,Zi.push({label:n,size:[e.x1-e.x0+1,e.y1-e.y0+1,e.z1-e.z0+1],ms:performance.now()-t,t}),Zi.length>300&&Zi.shift()}function OT(n,e,t){const i=performance.now(),s=_u(e,n.bounds);n.mesh.geometry.dispose(),n.lines.geometry.dispose(),n.mesh.geometry=s.faces,iu(n.lines,s.edges),FT(t,n.bounds,i)}function BT(n,e,t){if(!(n.rev===e.rev&&n.grid===e)){for(const i of n.chunks){const s=zp(e,i.bounds);i.group.visible=s.hasCells,s.sig!==i.sig&&(i.sig=s.sig,OT(i,e,t))}n.rev=e.rev,n.grid=e}}const Su=B.mode==="tdm"?Jo:Ur,As=bs(ce.hull,Su),wn=bs(ce.turret,Su),Rf=new Map;function Cf(n){let e=Rf.get(n);return e||(e=it(n,2.4),Rf.set(n,e)),e}wn.group.position.set(ce.turretPivot.x,ce.turretPivot.y,ce.turretPivot.z);wn.group.rotation.order="YXZ";As.group.add(wn.group);Ye.add(As.group);let wa=0;const zc=new Map,kp=n=>n==="depot"?CT:n==="scan"||n==="beacon"?wT:Pp;for(const n of B.structures){const e=Np(n.grid,kp(n.kind));e.group.position.set(n.x,0,n.z),Ye.add(e.group),zc.set(n.id,e)}const Hp=new ui({color:0,side:tn}),yu=it(1931834,1);let xa=new zt(new lt,Hp),va=Ft(new Float32Array(6),yu);xa.frustumCulled=!1;va.frustumCulled=!1;Ye.add(xa,va);let wf=-1;const Uo=new Map,Pf=it(3800939,1.4,{transparent:!0,opacity:.4}),Df=it(16755251,2),GT=(()=>{const n=[],e=[0,.8,0],t=[[.62,.1,0],[0,.1,.62],[-.62,.1,0],[0,.1,-.62]];for(const i of t)n.push(e[0],e[1],e[2],i[0],i[1],i[2]);for(let i=0;i<t.length;i++){const s=t[i],r=t[(i+1)%t.length];n.push(s[0],s[1],s[2],r[0],r[1],r[2])}return new Float32Array(n)})(),zo=new Map,Sl=new Map,Lf=it(3800939,1.2,{transparent:!0,opacity:.6}),If=it(3531007,1.5,{transparent:!0,opacity:.55}),Fp=it(16726831,3.6,{transparent:!0,opacity:.8}),Op=new ui({color:16726831,transparent:!0,opacity:.12,side:tn,depthWrite:!1,fog:!1}),Nc=Ft(new Float32Array(6),Fp),Rs=new zt(new lt,Op);Rs.frustumCulled=!1;Ye.add(Nc,Rs);let Uf="",yl=0;const Bp=it(16758861,2,{transparent:!0,opacity:.85,fog:!1}),Gp=new ui({color:16758861,transparent:!0,opacity:.02,side:tn,depthWrite:!1,fog:!1}),kc=Ft(new Float32Array(6),Bp),Cs=new zt(new lt,Gp);Cs.frustumCulled=!1;Ye.add(kc,Cs);let zf="";const Nf=n=>{const e=Math.sin(n*12.9898)*43758.5453;return e-Math.floor(e)},VT=it(3800939,2.2,{transparent:!0,opacity:.5,fog:!1}),WT=it(16729139,2.2,{transparent:!0,opacity:.5,fog:!1}),XT=it(3800939,1.6,{transparent:!0,opacity:.3,fog:!1}),YT=it(16729139,1.6,{transparent:!0,opacity:.3,fog:!1});for(const n of B.bases){const e=[];for(const r of n.stages){const o=r.radius;for(let a=0;a<48;a++){const l=a/48*Math.PI*2,c=(a+1)/48*Math.PI*2;e.push(r.x+Math.sin(l)*o,.08,r.z+Math.cos(l)*o,r.x+Math.sin(c)*o,.08,r.z+Math.cos(c)*o)}}const t=n.stages[n.stages.length-1];e.push(t.x,.08,t.z,t.x,12,t.z),e.push(t.x-1,12,t.z,t.x+1,12,t.z),e.push(t.x,12,t.z-1,t.x,12,t.z+1),Ye.add(Ft(new Float32Array(e),n.team===0?VT:WT));const i=[],s=n.repairRadius;for(let r=0;r<32;r++){const o=r/32*Math.PI*2,a=(r+1)/32*Math.PI*2;i.push(n.repairX+Math.sin(o)*s,.07,n.repairZ+Math.cos(o)*s,n.repairX+Math.sin(a)*s,.07,n.repairZ+Math.cos(a)*s)}i.push(n.repairX-1.4,.09,n.repairZ,n.repairX+1.4,.09,n.repairZ,n.repairX,.09,n.repairZ-1.4,n.repairX,.09,n.repairZ+1.4),Ye.add(Ft(new Float32Array(i),n.team===0?XT:YT))}let ln=0;const xi=new Float32Array(432),Vp=it(3531007,1.1,{transparent:!0,opacity:.5,fog:!1}),Ma=Ft(xi,Vp);Ma.visible=!1;Ye.add(Ma);let El=0;const gr=new Map,No=new Map,ko=new Map,qT=new Float32Array([-1.4,0,0,1.4,0,0,0,0,-1.4,0,0,1.4,-1.4,0,.8,0,.5,1.4,1.4,0,.8,0,.5,1.4,0,0,0,0,1,0]);let jn=null;const KT=(()=>{const n=[];for(let t=0;t<24;t++){const i=t/24*Math.PI*2,s=(t+1)/24*Math.PI*2;n.push(Math.sin(i)*2,0,Math.cos(i)*2,Math.sin(s)*2,0,Math.cos(s)*2)}return n.push(-2.8,0,0,2.8,0,0,0,0,-2.8,0,0,2.8),new Float32Array(n)})(),$T=it(16729139,2.4,{transparent:!0,opacity:.9,fog:!1}),ws=Ft(KT,$T);ws.visible=!1;Ye.add(ws);const ZT=new Float32Array([-.35,.15,0,.35,.15,0,0,.15,-.35,0,.15,.35,0,.55,0,0,-.85,0]),jT=it(16755251,2.2,{fog:!1}),Ho=new Map,JT=Ki+Ir,QT=340,eb=(()=>{const n=[],e=(t,i,s,r)=>{for(let o=0;o<r;o++){const a=o/r*Math.PI*2,l=(o+1)/r*Math.PI*2;n.push(t+Math.sin(a)*s,0,i+Math.cos(a)*s,t+Math.sin(l)*s,0,i+Math.cos(l)*s)}};e(0,0,JT,48);for(let t=0;t<4;t++){const i=t/4*Math.PI*2;e(Math.sin(i)*Ki,Math.cos(i)*Ki,Ir,20)}return n.push(-3,0,0,3,0,0,0,0,-3,0,0,3),new Float32Array(n)})(),Wp=it(16755251,2.2,{transparent:!0,opacity:.9,fog:!1}),Ps=Ft(eb,Wp);Ps.visible=!1;Ye.add(Ps);const Pn={x:0,y:0,has:!1,click:!1,cancel:!1};bt.domElement.addEventListener("pointermove",n=>{Pn.x=n.clientX/window.innerWidth*2-1,Pn.y=-(n.clientY/window.innerHeight)*2+1,Pn.has=!0});bt.domElement.addEventListener("pointerdown",n=>{n.button===0&&(Pn.click=!0)});window.addEventListener("keydown",n=>{n.code==="Escape"&&(Pn.cancel=!0)});let Tl=!1;const kf=new j0,Hf=new ze,tb=new Mi(new F(0,1,0),0),bl=new F;let Fr=!1;window.addEventListener("keydown",n=>{n.code==="KeyX"&&(Fr=!Fr)});const Ff=new Float32Array(4096),Sa=Ft(new Float32Array(6),it(16729139,1,{transparent:!0,opacity:.7}));Sa.visible=!1;Ye.add(Sa);const Xp=it(1931834,.9,{transparent:!0,opacity:.5}),Rt=new Float32Array(18),ta=Ft(Rt,Xp);Ye.add(ta);const Dt=HE();Dt.selfDestructButton.addEventListener("click",YE);let Of=-1e9;const vs=[];let Bf=!1;const vi=[],Gf=Math.ceil(CE/1e3*60);function Yp(){if(!ce.alive)return null;const n=B.threats.get(Qe);if(!n||n.from===Qe)return null;const e=B.tick-n.tick;if(e<0||e>Gf)return null;const t=B.lastHitSource.get(Qe);if(t!=="shell"&&t!=="missile"&&t!=="bomb")return null;const i=B.tanks.find(a=>a.id===n.from),s=B.awareness.get(Qe)?.get(n.from),r=i?.x??s?.x,o=i?.z??s?.z;return r===void 0||o===void 0?null:{angle:LE(r-ce.x,o-ce.z,xu(ce.heading,ce.turretYaw)),progress:e/Gf}}const qp="vectorzone-scores";function nb(){try{return JSON.parse(localStorage.getItem(qp)??"[]")}catch{return[]}}function ib(){const n=In[Vt.palette%In.length],e=document.createElement("div");if(e.id="gameover",B.mode==="tdm"){const r=B.teamScores[0],o=B.teamScores[1],a=B.matchWinner!==null,l=a?B.matchWinner:r>o?0:o>r?1:-1;e.style.color=l===1?"#ff4433":"#39ff6b";const c=a?`${l===0?"GREEN":"RED"} CAPTURED ${l===0?"RED":"GREEN"} BASE`:l===0?"GREEN TEAM WINS":l===1?"RED TEAM WINS":"DRAW";e.innerHTML=`<h1>${c}</h1><p class="final"><span style="color:#39ff6b">GREEN ${r}</span> · <span style="color:#ff4433">RED ${o}</span></p><p class="hint">PRESS R TO RESTART</p>`,document.body.append(e);return}const t=nb();t.push({score:B.score,date:new Date().toISOString().slice(0,10)}),t.sort((r,o)=>o.score-r.score);const i=t.slice(0,5);try{localStorage.setItem(qp,JSON.stringify(i))}catch{}e.style.color=n.hud;const s=B.lives<=0?"GAME OVER":"MATCH COMPLETE";e.innerHTML=`<h1>${s}</h1><p class="final">SCORE ${String(B.score).padStart(6,"0")}</p><table><tr><th>#</th><th>SCORE</th><th>DATE</th></tr>`+i.map((r,o)=>`<tr${r.score===B.score&&r.date===new Date().toISOString().slice(0,10)?' class="me"':""}><td>${o+1}</td><td>${String(r.score).padStart(6,"0")}</td><td>${r.date}</td></tr>`).join("")+'</table><p class="hint">PRESS R TO RESTART</p>',document.body.append(e)}window.addEventListener("keydown",n=>{n.code==="KeyR"&&B.phase==="over"&&location.reload()});function sb(){const n=[0,0,2.2,0,0,-1.6,0,0,2.2,-.45,0,1.2,0,0,2.2,.45,0,1.2,0,0,2.2,0,.45,1.2,0,0,2.2,0,-.45,1.2,-.45,0,1.2,-.9,0,.2,.45,0,1.2,.9,0,.2,0,.45,1.2,0,.9,.2,0,-.45,1.2,0,-.9,.2,-.9,0,.2,-.9,0,-.7,.9,0,.2,.9,0,-.7,0,.9,.2,0,.9,-.7,0,-.9,.2,0,-.9,-.7,0,0,-1.6,0,0,-2.6],e=new lt;return e.setAttribute("position",new rt(n,3)),e}const Kp=new eu(.28,1.4,4);Kp.rotateX(Math.PI/2);function rb(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d");e.clearRect(0,0,64,64),e.strokeStyle="#ffaa33",e.lineWidth=5,e.beginPath(),e.moveTo(32,5),e.lineTo(59,32),e.lineTo(32,59),e.lineTo(5,32),e.closePath(),e.stroke(),e.fillStyle="#fff3c4",e.fillRect(27,27,10,10);const t=new W0(n);return t.colorSpace=dn,t}const ob=new _h({map:rb(),transparent:!0,fog:!1,depthWrite:!1,blending:br});function ab(){const n=[0,0,-2.4,0,0,2.4,0,.25,1.5,0,.25,2.1,-3.2,0,.2,3.2,0,.2,-3.2,0,.2,-3.2,.3,0,3.2,0,.2,3.2,.3,0,-1.2,0,-2.1,1.2,0,-2.1,0,0,-2.2,0,.9,-2.3,0,.9,-2.3,0,.5,-1.7],e=new lt;return e.setAttribute("position",new rt(n,3)),e}const Vf=new F(0,ce.turret.size.y*ye+.25,-.9),lb=new Zs().setFromAxisAngle(new F(0,1,0),Math.PI);XE();const ii=iT(Ye);let Ss=ii.makeGrid(In[0].gridCenter,In[0].grid);Ye.add(Ss);const Et=new qE(1024,!1);Ye.add(Et.object);let Al=0;const Bn=nT(bt,Ye,Je),Re={tracer:[.6,1,.7],spark:[.2,.9,.4],hazard:[1,.35,.1],scorch:[.45,.22,.08],smoke:[.1,.35,.16]},na=new bE;let Wf=Vt.map,Xf=Vt.mode,Yf=Vt.ability,Jt=!1;function Eu(n){if(n.map!==Wf){Wf=n.map,Zo(n),location.reload();return}if(n.mode!==Xf){Xf=n.mode,Zo(n),location.reload();return}if(n.ability!==Yf){Yf=n.ability,!Jt&&Gs.includes(n.ability)&&B.abilities.set(0,Vs(n.ability)),Zo(n);return}const e=In[n.palette%In.length];Je.fov=n.fov,Je.updateProjectionMatrix(),bt.setPixelRatio(Math.min(window.devicePixelRatio,2)*n.res),bt.setSize(window.innerWidth,window.innerHeight),Bn.resize(window.innerWidth,window.innerHeight),Ih(window.innerWidth,window.innerHeight),Ur.color.setHex(e.world),Pp.color.setHex(e.world),Dp.color.setHex(e.world),yu.color.setHex(e.rubble),Xp.color.setHex(e.dim),ii.mountainMat.color.setHex(e.dim),ii.volcanoMat.color.setHex(e.dim),ii.moonMat.color.setHex(e.moon),Ye.remove(Ss),Ss.geometry.dispose(),Ss.material.dispose(),Ss=ii.makeGrid(e.gridCenter,e.grid),Ye.add(Ss);const t=new qe(e.world);Re.tracer=[t.r*.7+.2,t.g*.7+.2,t.b*.7+.2],Re.spark=[t.r*.4,t.g*.9,t.b*.5],Re.hazard=e.hazard,Re.scorch=[e.hazard[0]*.45,e.hazard[1]*.45,e.hazard[2]*.45];const i=new qe(e.dim);Re.smoke=[i.r*.6,i.g*.6,i.b*.6],jo.style.color=e.hud,jo.style.textShadow=`0 0 6px ${e.hud}99`,document.getElementById("alerts").style.color=e.hud,Bn.bloom.strength=n.bloom;const s=Bn.crt.uniforms;s.uScan.value=.3*n.crt,s.uVignette.value=.6*n.crt,s.uBarrel.value=.06*n.crt,s.uPersist.value=n.safe?0:.55*n.crt,s.uRoll.value=n.safe?0:.15*n.crt,s.uSafe.value=n.safe?1:0,Mu.visible=!n.wireframe,Hp.visible=!n.wireframe,jo.style.display=n.devMode?"":"none",Fr=n.devMode}const Pa=document.createElement("button");Pa.id="options-toggle";Pa.textContent="OPTIONS";const $p=lT(Vt,In.map(n=>n.label),Eu);Pa.onclick=()=>$p.classList.toggle("open");document.body.append(Pa,$p);Eu(Vt);let ya=!1,Hc=!1;const Zp="vectorzone-radar-range";let Yi=RE;try{const n=Number(localStorage.getItem(Zp));yr.some(e=>e===n)&&(Yi=n)}catch{}function Fc(n){const e=wE(Yi,n);if(e!==Yi){Yi=e;try{localStorage.setItem(Zp,String(Yi))}catch{}}}window.addEventListener("wheel",n=>{!Jt||n.ctrlKey||n.metaKey||n.deltaY===0||(n.preventDefault(),Fc(n.deltaY<0))},{passive:!1});window.addEventListener("keydown",n=>{Jt&&(n.code==="BracketLeft"?Fc(!1):n.code==="BracketRight"&&Fc(!0))});window.addEventListener("keydown",n=>{n.code==="KeyC"&&(B.bomber?.playerControlled?Hc=!Hc:ya=!ya),!ce.alive&&(n.code==="ArrowLeft"||n.code==="ArrowRight")&&(Fn=pT(wp(B.tanks,Qe),Fn,n.code==="ArrowRight"?1:-1))});function Rl(n,e,t){for(let i=0;i<16;i++){const s=i/16*Math.PI*2;Et.spawn(n+Math.sin(s)*t,.02,e+Math.cos(s)*t,0,0,0,20,Re.scorch[0],Re.scorch[1],Re.scorch[2],.5,Math.cos(s),0,-Math.sin(s))}}const ia={cam:null},jp=4e3,Tr=[];function cb(n){Tr.push(n),Tr.length>jp&&Tr.shift()}const ub={samples:Tr,limit:jp,reset:()=>{Tr.length=0}};window.__vz={world:B,renderer:bt,debug:ia,perf:ub,hud:Dt,get radarRange(){return Yi},get threatBearing(){return Yp()},get killfeed(){return vi},get mpShellOffsets(){return Ms},get mpPrediction(){return Ct},get mpAuthTank(){return _a},get mpSession(){return ht},get mpPlayers(){return Cn},get enemyBodies(){return gr},get rebuildLog(){return Zi},aa:na,camera:Je,turretObj:wn.group,step:(n,e)=>{for(let t=0;t<e;t++)yp(B,n)},get rebuilds(){return wa},get spectatorId(){return Fn},get deathStage(){return tt?.stage??null},get deathLabel(){return ea},post:Bn,scene:Ye,command:bp,sample:n=>{const t=bt.getDrawingBufferSize(new ze),i=Math.floor(t.x/2-96/2),s=Math.floor(t.y/2-96/2);if(n){Bn.composer.renderToScreen=!1,Bn.composer.render();const a=new Uint8Array(9216*4);return bt.readRenderTargetPixels(Bn.composer.readBuffer,i,s,96,96,a),Bn.composer.renderToScreen=!0,qf(a,96)}const r=new pn(t.x,t.y,{type:zn});bt.setRenderTarget(r),bt.render(Ye,Je);const o=new Uint8Array(9216*4);return bt.readRenderTargetPixels(r,i,s,96,96,o),bt.setRenderTarget(null),r.dispose(),qf(o,96)}};function qf(n,e){let t=0;const i=[0,0,0],s=new Array(e).fill(0);for(let a=0;a<e;a++)for(let l=0;l<e;l++){const c=(a*e+l)*4,f=n[c]+n[c+1]+n[c+2];s[a]+=f,f>60&&(t++,i[0]+=n[c],i[1]+=n[c+1],i[2]+=n[c+2])}t&&(i[0]/=t,i[1]/=t,i[2]/=t);const r=s.reduce((a,l)=>a+l,0)/e,o=s.reduce((a,l)=>a+(l-r)*(l-r),0)/e;return{lit:t,mean:i.map(a=>Math.round(a)),rowVar:Math.round(o)}}let Oi=0,Ea=performance.now(),Cl=0,Fo=0,Kf=0;const Jp=cT(Vt,Eu,()=>{Jt=!0,Oi=0,Ea=performance.now(),Jp.remove()});if(!Lp)document.body.append(Jp);else{const n=document.createElement("div");n.id="mp-connect",n.style.cssText=["position:fixed","inset:0","z-index:20","display:flex","align-items:center","justify-content:center","background:rgba(0,0,0,0.82)","color:#39ff6b","font:bold 15px monospace","letter-spacing:2px","text-align:center","padding:24px","text-shadow:0 0 10px rgba(57,255,107,0.55)"].join(";"),document.body.append(n),Kt=document.createElement("div"),Kt.id="mp-scoreboard",Kt.hidden=!0,document.body.append(Kt),window.addEventListener("keydown",i=>{i.code==="Tab"&&(i.preventDefault(),Qo=!0,Kt&&(Kt.hidden=!Jt))}),window.addEventListener("keyup",i=>{i.code==="Tab"&&(i.preventDefault(),Qo=!1,Kt&&(Kt.hidden=!0))}),window.addEventListener("blur",()=>{Qo=!1,Kt&&(Kt.hidden=!0)});const e=(i,s="")=>{Fi=i,n.replaceChildren();const r=document.createElement("div");r.className="mp-lobby";const o=document.createElement("h2");o.textContent=`ROOM ${zr}`;const a=document.createElement("p");a.className="mp-lobby-sub",a.textContent=`${Nr} PLAYER FFA · ${kr.toUpperCase()} · ${Hr.toUpperCase()}`;const l=document.createElement("ul");if(l.className="mp-lobby-list",i?.players.length)for(const d of i.players){const u=document.createElement("li"),p=document.createElement("i");p.style.background=`#${d.color.toString(16).padStart(6,"0")}`;const _=document.createElement("span");_.textContent=d.id===Qe?`${d.name} (YOU)`:d.name,u.append(p,_),l.append(u)}else{const d=document.createElement("li");d.textContent=s||"WAITING FOR PLAYERS",l.append(d)}const c=document.createElement("p");c.className="mp-lobby-status",c.textContent="CONNECTING…",ti=c;const f=()=>{const d=document.createElement("div");d.className="mp-lobby-qr";const u=document.createElement("img");u.width=190,u.height=190,u.alt="BUILDING QR…",u.className="mp-qr-loading",cn=u;const p=document.createElement("p");p.className="mp-qr-note",p.textContent="SCAN TO JOIN",fn=p;const _=document.createElement("input");_.type="text",_.readOnly=!0,_.className="mp-qr-link",_.placeholder="BUILDING JOIN LINK…",_.value=$i,Ic=_;const x=document.createElement("div");x.className="mp-qr-actions";const g=document.createElement("button");g.type="button",g.textContent="COPY QR",g.onclick=()=>{UT()};const h=document.createElement("button");return h.type="button",h.textContent="COPY LINK",h.onclick=()=>{zT()},x.append(g,h),d.append(u,p,_,x),d};if(Er==="host"){const d=document.createElement("div");d.className="mp-lobby-code";const u=document.createElement("p");u.className="mp-qr-note",u.textContent="SHARE THIS JOIN CODE";const p=document.createElement("input");p.type="text",p.readOnly=!0,p.className="mp-online-code",p.value=Un;const _=document.createElement("button");_.type="button",_.textContent="COPY CODE",_.onclick=()=>{navigator.clipboard.writeText(Un).then(()=>{u.textContent="JOIN CODE COPIED"}).catch(()=>{p.select()})},d.append(u,p,_),r.append(o,a,l,d,f(),c),IT()}else r.append(o,a,l,c);n.append(r),Up()};e(null,`CONNECTING TO ${zr}…`);const t=i=>{ht=i,i.onWelcome=s=>{Dc=!1,Qe=s,ce=B.tanks.find(r=>r.id===s)??B.tanks[0],e(ht?.lobby??null,"CONNECTED")},i.onLobby=s=>e(s),i.onStarted=()=>{Fi=null,ti=null,Jt=!0,Oi=0,Ea=performance.now(),n.remove()},i.onError=s=>{n.isConnected||document.body.append(n),n.replaceChildren();const r=document.createElement("div");r.className="mp-lobby",r.textContent=`MULTIPLAYER ERROR: ${s}`,n.append(r)},i.onClose=s=>{s&&(Dc=!0,Ct=null,Jt=!1,n.isConnected||document.body.append(n),e(null,"CONNECTION LOST"),ti&&(ti.textContent="RECONNECTING…"))}};{n.replaceChildren();const i=document.createElement("div");i.className="mp-lobby",i.textContent=Er==="host"?"STARTING ONLINE ROOM…":`CONNECTING TO ${Un}…`,n.append(i),$f(async()=>{const{HostSession:s,PeerClient:r}=await import("./webrtc-C4YRVVv3.js");return{HostSession:s,PeerClient:r}},[],import.meta.url).then(({HostSession:s,PeerClient:r})=>{const o={code:Un,name:PT,players:Nr,map:kr,ability:Hr,seed:Ip};t(Er==="host"?new s(o):new r(o))}).catch(()=>{n.replaceChildren();const s=document.createElement("div");s.className="mp-lobby",s.textContent="ONLINE MULTIPLAYER UNAVAILABLE",n.append(s)})}}function Qp(n){requestAnimationFrame(Qp);const e=performance.now(),t=Math.min((n-Ea)/1e3,.25);Ea=n,Oi+=t;const i=bp();ht&&!Jt&&Up(),ht&&Kt&&Qo&&Jt&&(Kt.hidden=!1,NT()),Jt&&B.artilleryAim&&Tl&&(Hf.set(Pn.x,Pn.y),kf.setFromCamera(Hf,Je),kf.ray.intersectPlane(tb,bl)&&(i.artilleryAim={x:bl.x,z:bl.z}),Pn.click&&(i.artilleryFire=!0),Pn.cancel&&(i.artilleryCancel=!0));const s=[];let r=0,o=0;if(ht){if(Jt){const m=ht.consume();if(m){bf=fT(B,m.snapshot,{previous:m.previous,alpha:m.alpha,localTankId:Qe}),Cn=new Map(m.snapshot.players.map(pe=>[pe.id,pe])),An=Cn.get(Qe)??null;const D=An?.color;D!==void 0&&Su.color.setHex(D),B.artilleryAim=An?.artilleryAim??null,B.artilleryWatchUntil=An?.artilleryWatchUntil??0;const O=m.snapshot.tanks.find(pe=>pe.id===Qe);_a=O??null;const Q=B.artilleryAim!==null||B.tick<B.artilleryWatchUntil;if(!O||!O.alive||Q||B.bomber?.playerControlled===!0)Ct=null;else if(Ct?m.snapshot.tick!==yf&&LT(Ct,O):Uc(O),yf=m.snapshot.tick,Ct){for(mr=Math.min(mr+t,en*4);mr>=en;){const pe={...ce,...Ct};Gh(pe,i,en,B.arenaHalf),Ct.x=pe.x,Ct.z=pe.z,Ct.heading=pe.heading,Ct.speed=pe.speed,Ct.turretYaw=pe.turretYaw,Ct.gunPitch=pe.gunPitch,mr-=en}ce.x=Ct.x,ce.z=Ct.z,ce.heading=Ct.heading,ce.speed=Ct.speed,ce.turretYaw=Ct.turretYaw,ce.gunPitch=Ct.gunPitch}const A=new Set(B.shells.map(pe=>pe.id));for(const pe of Ms.keys())A.has(pe)||Ms.delete(pe);for(const pe of B.shells)if(pe.owner===Qe&&!Ms.has(pe.id)){const me=DT();me&&Ms.set(pe.id,me)}s.push(...m.events),o=1}}Jt&&ht.connected&&(i.aimDir=yc(ce),ht.sendCommand(i)),Oi=0}else if(Jt&&B.phase!=="over")for(;Oi>=en;){const m=performance.now();yp(B,[i]),r+=performance.now()-m,s.push(...B.events),Oi-=en,o++}else Oi=0;(o>0||B.artilleryAim===null)&&(Pn.click=!1,Pn.cancel=!1);const a=performance.now();ce=B.tanks.find(m=>m.id===Qe)??B.tanks[0],ce.alive&&(tt=null,ea=null),Io(As,ce.hull,"player-hull"),Io(wn,ce.turret,"player-turret");const l=B.volcano.state,c=l==="erupt"?50:l==="rumble"?18:l==="cooldown"?10:3;for(Al+=t;Al>=1/c;){Al-=1/c;const m=l==="erupt",D=m?45:l==="rumble"?28:12,O=m&&Math.random()<.4;Et.spawn(ii.crater.x+(Math.random()-.5)*D,ii.crater.y+(Math.random()-.5)*8,ii.crater.z+(Math.random()-.5)*D,(Math.random()-.5)*(m?12:4)+(m?6:0),(m?16:6)+Math.random()*(m?14:5),(Math.random()-.5)*(m?12:4),(m?10:5)+Math.random()*(m?8:4),O?Re.hazard[0]:Re.smoke[0]*1.4,O?Re.hazard[1]:Re.smoke[1]*1.4,O?Re.hazard[2]:Re.smoke[2]*1.4,(m?12:l==="rumble"?6:2.5)+Math.random()*(m?18:5))}if(ii.volcanoMat.color.setHex(l==="erupt"?16739115:l==="rumble"?9062944:In[Vt.palette%In.length].dim),Jt&&B.phase==="play")for(const m of na.update(t,Math.random,xu(ce.heading,ce.turretYaw)))if(m.kind==="tracer")Et.spawn(m.pos[0],m.pos[1],m.pos[2],m.dir[0]*80,m.dir[1]*80,m.dir[2]*80,.18,Re.tracer[0],Re.tracer[1],Re.tracer[2],7);else{for(let D=0;D<10;D++){const O=Math.random()*Math.PI*2,Q=(Math.random()-.5)*2,A=Math.hypot(Math.sin(O),Q,Math.cos(O))||1;Et.spawn(m.pos[0],m.pos[1],m.pos[2],0,0,0,.28,1,.9,.55,3+Math.random()*2,Math.sin(O)/A,Q/A,Math.cos(O)/A)}for(let D=0;D<24;D++){const O=Math.random()*Math.PI*2,Q=(Math.random()-.5)*2,A=12+Math.random()*10;Et.spawn(m.pos[0],m.pos[1],m.pos[2],Math.sin(O)*A,Q*A,Math.cos(O)*A,1+Math.random()*.6,Re.hazard[0],Re.hazard[1],Re.hazard[2],1.5+Math.random()*1.5)}}else na.clear();Et.update(t);const f=B.bomber?.playerControlled?B.bomber:null,d=f?f.pos[0]:ce.x,u=f?f.pos[2]:ce.z,p=f?260:200,_=f?300:220;As.group.visible=ce.alive&&!B.bomber?.playerControlled;let x=0;for(const m of B.structures){let D=zc.get(m.id);D||(D=Np(m.grid,kp(m.kind)),D.group.position.set(m.x,0,m.z),Ye.add(D.group),zc.set(m.id,D)),BT(D,m.grid,`${m.kind}#${m.id}`),D.group.visible=Math.hypot(m.x-d,m.z-u)<p,D.group.visible&&x++}if(B.rubbleRev!==wf){wf=B.rubbleRev;const m=sT(B.rubble);xa.geometry.dispose(),va.geometry.dispose(),xa.geometry=m.faces,iu(va,m.edges),wa++}for(const m of B.chunks){let D=Uo.get(m.id);D||(D=vr(rT(m.cells),yu),Uo.set(m.id,D),Ye.add(D)),D.position.set(m.pos[0],m.pos[1],m.pos[2]),D.rotation.set(m.angle*.7,m.angle,0)}for(const[m,D]of Uo)B.chunks.some(O=>O.id===m)||(Ye.remove(D),D.geometry.dispose(),Uo.delete(m));for(const m of B.mines){let D=zo.get(m.id);if(!D){const O=Ft(GT,m.armed?Df:Pf);Ye.add(O),D={lines:O,armed:m.armed},zo.set(m.id,D)}D.armed!==m.armed&&(D.armed=m.armed,D.lines.material=m.armed?Df:Pf),D.lines.position.set(m.x,0,m.z),D.lines.visible=m.armed||Math.floor(B.tick/8)%2===0}for(const[m,D]of zo)B.mines.some(O=>O.id===m)||(Ye.remove(D.lines),D.lines.geometry.dispose(),zo.delete(m));for(const m of B.shells){const D=Ms.get(m.id),O=D?.[0]??0,Q=D?.[1]??0,A=D?.[2]??0;Et.spawn(m.pos[0]+O,m.pos[1]+Q,m.pos[2]+A,m.dir[0]*60,m.dir[1]*60,m.dir[2]*60,.06,Re.tracer[0],Re.tracer[1],Re.tracer[2],2.5)}for(const m of B.droneShots)Et.spawn(m.pos[0],m.pos[1],m.pos[2],m.dir[0]*45,m.dir[1]*45,m.dir[2]*45,.06,Re.hazard[0],Re.hazard[1],Re.hazard[2],2);for(const m of B.tanks){if(m.id===Qe)continue;let D=gr.get(m.id);if(!D){if(m.stationary){const O=it(m.team===0?3800939:16729139,2.4),Q=m.team===0?TT:bT,A=m.dormant?Q:O;D={hull:bs(m.hull,A),turret:bs(m.turret,A),turretMats:{active:O,dim:Q}}}else{const O=ht&&m.human?Cn.get(m.id)?.color:void 0,Q=ht?O!==void 0?Cf(O):fr:B.mode==="tdm"?m.team===0?Jo:fr:Ur;D={hull:bs(m.hull,Q),turret:bs(m.turret,Q)}}D.turret.group.position.set(m.turretPivot.x,m.turretPivot.y,m.turretPivot.z),D.turret.group.rotation.order="YXZ",D.hull.group.add(D.turret.group),Ye.add(D.hull.group),gr.set(m.id,D)}if(Io(D.hull,m.hull,`tank${m.id}-hull`),Io(D.turret,m.turret,`tank${m.id}-turret`),!D.turretMats){const O=ht&&m.human?Cn.get(m.id)?.color:void 0,Q=ht?O!==void 0?Cf(O):fr:B.mode==="tdm"?m.team===0?Jo:fr:Ur;D.hull.lines.material!==Q&&(D.hull.lines.material=Q,D.turret.lines.material=Q)}if(D.turretMats){const O=!m.dormant&&m.warmupUntil!==void 0&&B.tick<m.warmupUntil,Q=Math.floor(B.tick/5)%2===0,A=m.dormant||O&&!Q?D.turretMats.dim:D.turretMats.active;D.hull.lines.material!==A&&(D.hull.lines.material=A,D.turret.lines.material=A)}D.hull.group.visible=m.alive&&Math.hypot(m.x-d,m.z-u)<_,D.hull.group.position.set(m.x,0,m.z),D.hull.group.rotation.y=m.heading,D.turret.group.rotation.y=m.turretYaw,D.turret.group.rotation.x=-m.gunPitch}for(const[m,D]of gr)B.tanks.some(O=>O.id===m)||(Ye.remove(D.hull.group),gr.delete(m));for(const m of B.missiles){let D=No.get(m.id);if(!D){D=vr(sb(),AT);const Q=new zt(Kp,RT);Q.position.z=.25,D.add(Q);const A=new F0(ob);A.scale.set(1.6,1.6,1.6),D.add(A),No.set(m.id,D),Ye.add(D)}D.position.set(m.pos[0],m.pos[1],m.pos[2]),D.scale.setScalar(m.scale);const O=new F(m.dir[0],m.dir[1],m.dir[2]).normalize();D.quaternion.setFromUnitVectors(new F(0,0,1),O);for(let Q=0;Q<2;Q++){const A=(2.2+Q*.8)*m.scale;Et.spawn(m.pos[0]-O.x*A,m.pos[1]-O.y*A,m.pos[2]-O.z*A,-O.x*2+(Math.random()-.5),Math.random()-.5,-O.z*2+(Math.random()-.5),.45+Q*.15,Re.hazard[0],Re.hazard[1],Re.hazard[2],1.3*m.scale,O.x,O.y,O.z)}}for(const[m,D]of No)B.missiles.some(O=>O.id===m)||(Ye.remove(D),D.geometry.dispose(),No.delete(m));for(const m of B.defenseShots)Et.spawn(m.pos[0],m.pos[1],m.pos[2],m.dir[0]*60,m.dir[1]*60,m.dir[2]*60,.06,Re.tracer[0],Re.tracer[1],Re.tracer[2],1.3);B.bomber?(jn||(jn=vr(ab(),Dp),Ye.add(jn)),jn.position.set(B.bomber.pos[0],B.bomber.pos[1],B.bomber.pos[2]),jn.rotation.y=Math.atan2(B.bomber.dir[0],B.bomber.dir[2])):jn&&(Ye.remove(jn),jn.geometry.dispose(),jn=null),B.bomber?.playerControlled&&B.bomberAim?(ws.visible=!0,ws.position.set(B.bomberAim.x,.1,B.bomberAim.z),ws.rotation.y=Math.atan2(B.bomber.dir[0],B.bomber.dir[2])):ws.visible=!1,B.artilleryAim?(Ps.visible=!0,Ps.position.set(B.artilleryAim.x,.15,B.artilleryAim.z),Ps.rotation.y=n/4e3,Wp.opacity=.55+.45*(.5+.5*Math.sin(n/160))):Ps.visible=!1;for(const m of B.drones){if(!m.active||!m.alive)continue;let D=ko.get(m.id);D||(D=Ft(qT,m.team===0?Jo:fr),Ye.add(D),ko.set(m.id,D)),D.position.set(m.x,m.y+Math.sin(n/180+m.id)*.25,m.z),D.rotation.y=Math.atan2(m.dirX,m.dirZ)}for(const[m,D]of ko){const O=B.drones.find(Q=>Q.id===m);O&&O.active&&O.alive||(Ye.remove(D),D.geometry.dispose(),ko.delete(m))}const g=new Set;for(const m of B.telegraphs){const D=.5+.5*Math.sin(n/90),O=m.kind==="volcano"?32:m.kind==="artillery"?24:16;for(let Q=0;Q<O;Q++){const A=Q/O*Math.PI*2;Et.spawn(m.x+Math.sin(A)*m.radius,.05,m.z+Math.cos(A)*m.radius,0,0,0,.12,Re.hazard[0]*D,Re.hazard[1]*D,Re.hazard[2]*D,m.kind==="volcano"?1.2:m.kind==="artillery"?.9:.5,Math.cos(A),0,-Math.sin(A))}if(m.kind==="volcano"||m.kind==="meteor"||m.kind==="artillery"){const A=1-Math.max(0,m.impactTick-B.tick)/90,pe=85*(1-A)*(1-A)+1;for(let me=0;me<7;me++)Et.spawn(m.x+Math.sin(me*.7+n/200)*.5,pe+me*1.4,m.z+Math.cos(me*.7+n/200)*.5,-1.5,-22,-1.5,.25,Re.hazard[0],Re.hazard[1],Re.hazard[2],2.2)}if(m.kind==="bomb"){const Q=`${m.impactTick}:${m.x.toFixed(2)}:${m.z.toFixed(2)}`;g.add(Q);let A=Ho.get(Q);A||(A=Ft(ZT,jT),Ye.add(A),Ho.set(Q,A));const pe=m.startTick??m.impactTick-90,me=Math.max(1,m.impactTick-pe),Me=Math.max(0,Math.min(1,(B.tick-pe)/me)),de=m.sx??m.x,ot=m.sy??22,Ae=m.sz??m.z,Oe=de+(m.x-de)*Me,yt=Ae+(m.z-Ae)*Me,_t=ot*(1-Me*Me)+.25;A.position.set(Oe,_t,yt),A.rotation.set(n/90+m.x,n/140+m.z,n/110),Et.spawn(Oe,_t+.15,yt,0,-3,0,.12,Re.hazard[0],Re.hazard[1],Re.hazard[2],.7)}}for(const[m,D]of Ho)g.has(m)||(Ye.remove(D),D.geometry.dispose(),Ho.delete(m));for(const m of B.fences){const D=da(B,m);let O=Sl.get(m.id);if(D&&!O){const Q=[],A=Math.hypot(m.bx-m.ax,m.bz-m.az),pe=Math.max(2,Math.floor(A/.6));for(let me=0;me<=pe;me++){const Me=me/pe,de=m.ax+(m.bx-m.ax)*Me,ot=m.az+(m.bz-m.az)*Me;Q.push(de,0,ot,de,m.height,ot)}Q.push(m.ax,m.height,m.az,m.bx,m.height,m.bz),Q.push(m.ax,.05,m.az,m.bx,.05,m.bz),O=Ft(Q,m.kind==="gate"?If:Lf),Sl.set(m.id,O),Ye.add(O)}else!D&&O&&(Ye.remove(O),O.geometry.dispose(),Sl.delete(m.id))}const h=.45+.25*Math.sin(n/180);Lf.opacity=h,If.opacity=h;const T=B.stormUntil>B.tick;if(Ma.visible=T,T){let m=0;for(let D=0;D<3;D++)for(let O=0;O<24;O++){const Q=O/24*Math.PI*2,A=(O+1)/24*Math.PI*2,pe=130+D*18+Math.sin(Q*3+n/400+D)*10,me=130+D*18+Math.sin(A*3+n/400+D)*10;xi[m++]=Math.sin(Q)*520,xi[m++]=pe,xi[m++]=Math.cos(Q)*520,xi[m++]=Math.sin(A)*520,xi[m++]=me,xi[m++]=Math.cos(A)*520}cr(Ma,xi),Vp.opacity=.3+.25*Math.sin(n/300)}if(B.sky.meteors)for(El+=t;El>.35;){El-=.35;const m=Math.random()*Math.PI*2;Et.spawn(Math.sin(m)*400,150+Math.random()*60,Math.cos(m)*400,-Math.sin(m)*60-20,-35,-Math.cos(m)*60,1.2,Re.tracer[0],Re.tracer[1],Re.tracer[2],6)}ln*=Math.exp(-t*6);const b=B.lavaPools.map(m=>`${m.x.toFixed(1)},${m.z.toFixed(1)},${m.markerRadius.toFixed(1)},${m.untilTick}`).join("|");if(b!==Uf){Uf=b;const m=[],D=[];for(const O of B.lavaPools){const Q=O.markerRadius;for(let A=0;A<32;A++){const pe=A/32*Math.PI*2,me=(A+1)/32*Math.PI*2;m.push(O.x+Math.sin(pe)*Q,.07,O.z+Math.cos(pe)*Q,O.x+Math.sin(me)*Q,.07,O.z+Math.cos(me)*Q),D.push(O.x,.03,O.z,O.x+Math.sin(pe)*Q,.03,O.z+Math.cos(pe)*Q,O.x+Math.sin(me)*Q,.03,O.z+Math.cos(me)*Q)}}cr(Nc,m.length?m:new Float32Array(6)),Nc.visible=B.lavaPools.length>0,Rs.geometry.dispose(),Rs.geometry=new lt,Rs.geometry.setAttribute("position",new rt(D,3)),Rs.visible=D.length>0}for(Fp.opacity=.65+.35*(.5+.5*Math.sin(n/180)),Op.opacity=.1+.06*(.5+.5*Math.sin(n/180)),yl+=t;yl>.12&&B.lavaPools.length;){yl-=.12;const m=B.lavaPools[Math.floor(Math.random()*B.lavaPools.length)];Et.spawn(m.x+(Math.random()-.5)*m.radius,.1,m.z+(Math.random()-.5)*m.radius,(Math.random()-.5)*1.5,3+Math.random()*4,(Math.random()-.5)*1.5,.8,Re.hazard[0],Re.hazard[1],Re.hazard[2],.7)}const y=B.caltrops.map(m=>`${m.id}:${m.x.toFixed(1)}:${m.z.toFixed(1)}`).join("|");if(y!==zf){zf=y;const m=[],D=[];for(const O of B.caltrops){const Q=O.radius;for(let A=0;A<16;A+=2){const pe=A/16*Math.PI*2,me=(A+1)/16*Math.PI*2;m.push(O.x+Math.sin(pe)*Q,.09,O.z+Math.cos(pe)*Q,O.x+Math.sin(me)*Q,.09,O.z+Math.cos(me)*Q)}for(let A=0;A<16;A++){const pe=A/16*Math.PI*2,me=(A+1)/16*Math.PI*2;D.push(O.x,.03,O.z,O.x+Math.sin(pe)*Q,.03,O.z+Math.cos(pe)*Q,O.x+Math.sin(me)*Q,.03,O.z+Math.cos(me)*Q)}for(let A=0;A<24;A++){const pe=Nf(O.id*31+A)*Math.PI*2,me=Math.sqrt(Nf(O.id*57+A+7))*Q*.82,Me=O.x+Math.sin(pe)*me,de=O.z+Math.cos(pe)*me;m.push(Me-.26,.16,de,Me+.26,.16,de,Me,.16,de-.26,Me,.16,de+.26,Me,.02,de,Me,.46,de,Me-.2,.04,de,Me+.2,.34,de,Me+.2,.04,de,Me-.2,.34,de,Me,.04,de-.2,Me,.34,de+.2,Me,.04,de+.2,Me,.34,de-.2)}}cr(kc,m.length?m:new Float32Array(6)),kc.visible=B.caltrops.length>0,Cs.geometry.dispose(),Cs.geometry=new lt,Cs.geometry.setAttribute("position",new rt(D,3)),Cs.visible=D.length>0}if(Bp.opacity=.8+.2*(.5+.5*Math.sin(n/220)),Gp.opacity=.04+.03*(.5+.5*Math.sin(n/220)),Sa.visible=Fr,Fr){let m=0;const D=(...O)=>{for(const Q of O)Ff[m++]=Q};for(const O of B.tanks){const Q=B.brains.get(O.id);if(!(!Q||!O.alive)&&(Q.debug.intent&&D(O.x,1.4,O.z,Q.debug.intent[0],1.4,Q.debug.intent[2]),Q.aim)){const A=O.heading+O.turretYaw,pe=Q.debug.err||.05;for(const me of[-1,1])D(O.x,1.4,O.z,O.x+Math.sin(A+pe*me)*20,1.4,O.z+Math.cos(A+pe*me)*20)}}cr(Sa,Ff.subarray(0,m))}for(const m of s){if(m.kind==="superSpawn")Dt.alert("SUPERTANK INBOUND");else if(m.kind==="bomberInbound")Dt.alert("BOMBER RUN");else if(m.kind==="volcanoRumble")Dt.alert("VOLCANO RUMBLING — ERUPTION IMMINENT");else if(m.kind==="volcanoErupt")Dt.alert("ERUPTION");else if(m.kind==="matchEnd")Dt.alert("MATCH COMPLETE");else if(m.kind==="kill"&&m.what==="bomber")Dt.alert("BOMBER DOWN");else if(m.kind==="scanPing")m.owner===void 0?(Dt.alert("SCAN PING"),m.pos&&vs.push({x:m.pos[0],z:m.pos[2],born:n})):m.owner===Qe&&m.pos&&vs.push({x:m.pos[0],z:m.pos[2],born:n});else if(m.kind==="powerupEarned"){const D=m.powerup==="missile"?"MISSILE STRIKE [1]":m.powerup==="supertank"?"SUPERTANK [2]":m.powerup==="bomber"?"BOMBER RUN [3]":"ARTILLERY BOMBARD [4]";Dt.alert(`${D} READY`)}else if(m.kind==="powerupUsed"&&m.powerup!=="artillery"){const D=m.powerup==="missile"?"MISSILE AWAY":m.powerup==="supertank"?"SUPERTANK ONLINE":"BOMBER RUN STARTED";Dt.alert(D)}else m.kind==="baseCaptured"?Dt.alert(`${m.team===0?"GREEN":"RED"} CAPTURED THE ${m.baseTeam===0?"GREEN":"RED"} BASE`):m.kind==="baseStageCaptured"?Dt.alert(`${m.team===0?"GREEN":"RED"} TOOK ${m.baseTeam===0?"GREEN":"RED"} BASE STAGE ${m.stage}/${m.stages}`):m.kind==="droneLaunched"?Dt.alert(m.team===1?"ENEMY BASE DRONES DEPLOYED":"DEFENSE DRONES DEPLOYED"):m.kind==="ionStorm"?Dt.alert("ION STORM — RADAR DOWN"):m.kind==="meteorInbound"?Dt.alert("METEOR INBOUND"):m.kind==="missileLock"||(m.kind==="selfDestructArmed"&&m.id===Qe?Dt.alert("SELF-DESTRUCT ARMED — 10s"):m.kind==="bombTelegraph"?Of=n:m.kind==="artilleryCalled"&&Dt.alert("ARTILLERY INBOUND — 4 SHELLS"));if(m.kind==="fire"&&m.owner===Qe&&(ln=Math.min(.35,ln+.035)),m.kind==="explosion"){const D=Math.hypot(m.pos[0]-ce.x,m.pos[2]-ce.z);ln=Math.min(1,ln+gT(D,m.radius,m.source))}if(m.kind==="tankKilled"&&m.id===Qe&&(ln=Math.min(.8,ln+.3)),m.kind==="tankKilled"){if(m.id===Qe){Af=m.by,tt=yT(n,m.pos,m.by,B.bomber?.id??null),ea=`KILLED BY: ${ST({by:m.by,cause:m.cause,source:m.source,killerKind:m.by===null?void 0:B.brains.get(m.by)?.kind})}`,Fn=null;const D=m.by!==null?Cn.get(m.by)?.name:null;vi.push({text:m.cause==="selfDestruct"?"YOU SELF-DESTRUCTED":m.by===null?"THE ZONE KILLED YOU":D?`${D} KILLED YOU`:"ENEMY KILLED YOU",born:n})}else if(m.cause==="selfDestruct")vi.push({text:"ENEMY SELF-DESTRUCTED",born:n});else if(m.by===Qe){const D=Cn.get(m.id)?.name;vi.push({text:D?`YOU KILLED ${D}`:`YOU KILLED ${B.brains.get(m.id)?.kind==="super"?"SUPERTANK":"TANK"}`,born:n})}else if(ht){const D=m.by!==null?Cn.get(m.by)?.name:null,O=Cn.get(m.id)?.name;D?vi.push({text:`${D} KILLED ${O??"TANK"}`,born:n}):O&&vi.push({text:`${O} DESTROYED`,born:n})}}else m.kind==="kill"&&m.by===Qe&&vi.push({text:m.what==="bomber"?"YOU DOWNED BOMBER":"YOU DOWNED MISSILE",born:n});if(m.kind==="blockDestroyed"&&m.by!==Qe&&Math.hypot(m.pos[0]-ce.x,m.pos[2]-ce.z)<4&&(ln=Math.min(.5,ln+_T(Math.hypot(m.pos[0]-ce.x,m.pos[2]-ce.z)))),m.kind==="fire"){const D=m.owner===Qe?Lc(ce):null,O=D?.[0]??m.pos[0],Q=D?.[1]??m.pos[1],A=D?.[2]??m.pos[2];for(let pe=0;pe<8;pe++)Et.spawn(O,Q,A,m.dir[0]*12+(Math.random()-.5)*6,m.dir[1]*12+(Math.random()-.5)*6,m.dir[2]*12+(Math.random()-.5)*6,.15,Re.tracer[0],Re.tracer[1],Re.tracer[2],.6)}else if(m.kind==="blockDestroyed")for(let D=0;D<6;D++)Et.spawn(m.pos[0],m.pos[1],m.pos[2],(Math.random()-.5)*8,Math.random()*6,(Math.random()-.5)*8,.4,Re.spark[0],Re.spark[1],Re.spark[2],.4);else if(m.kind==="shellImpact"){Rl(m.pos[0],m.pos[2],1.2);for(let D=0;D<10;D++)Et.spawn(m.pos[0],m.pos[1]+.1,m.pos[2],(Math.random()-.5)*7,Math.random()*5,(Math.random()-.5)*7,.35,Re.spark[0],Re.spark[1],Re.spark[2],.4)}else if(m.kind==="explosion"){m.pos[1]<5&&Rl(m.pos[0],m.pos[2],m.radius);for(let D=0;D<40;D++){const O=Math.random()*Math.PI*2,Q=4+Math.random()*8;Et.spawn(m.pos[0],m.pos[1]+.2,m.pos[2],Math.sin(O)*Q,Math.random()*9,Math.cos(O)*Q,.7,Re.hazard[0],Re.hazard[1],Re.hazard[2],.8)}}else if(m.kind==="tankKilled"){Rl(m.pos[0],m.pos[2],2.5);for(let D=0;D<60;D++){const O=Math.random()*Math.PI*2,Q=3+Math.random()*10;Et.spawn(m.pos[0],m.pos[1],m.pos[2],Math.sin(O)*Q,Math.random()*12,Math.cos(O)*Q,1,Re.hazard[0],Re.hazard[1],Re.hazard[2],.9)}}}const C=ce.alive||ht?[]:wp(B.tanks,Qe);if(!ce.alive&&tt){const m=tt.stage,D=tt.killerId,O=D!==null&&(B.bomber?.alive===!0&&B.bomber.id===D||C.some(Q=>Q.id===D));tt=ET(tt,n,O),m==="explosion"&&tt.stage==="killer"&&!tt.focusPos&&(tt={...tt,focusPos:[Je.position.x,Je.position.y,Je.position.z]})}const R=!tt||tt.stage==="spectator";ce.alive?Fn=null:R&&C.length&&(Fn===null?Fn=C.find(m=>m.id===Af)?.id??C[0].id:C.some(m=>m.id===Fn)||(Fn=C[0].id));const U=R?C.find(m=>m.id===Fn)??null:null;B.phase==="over"&&!Bf&&R&&(Bf=!0,ib()),As.group.position.set(ce.x,0,ce.z),As.group.rotation.y=ce.heading,wn.group.position.set(ce.turretPivot.x,ce.turretPivot.y,ce.turretPivot.z),wn.group.rotation.y=ce.turretYaw,wn.group.rotation.x=-ce.gunPitch;const N=B.artilleryAim!==null||B.tick<B.artilleryWatchUntil;if(Sf.near=N?300:60,Sf.far=N?900:260,Tl=!1,ia.cam)Je.position.set(...ia.cam.p),Je.lookAt(...ia.cam.l);else if(N)Tl=!0,Je.position.set(0,QT,.01),Je.lookAt(0,0,0);else if(!ht&&tt?.stage==="explosion"){const D=(n-tt.startedAt)/1e3*.25;Je.position.set(tt.pos[0]+Math.sin(D)*7,tt.pos[1]+3.5,tt.pos[2]+Math.cos(D)*7),Je.lookAt(tt.pos[0],tt.pos[1],tt.pos[2])}else if(!ht&&tt?.stage==="killer"){tt.focusPos&&Je.position.set(...tt.focusPos);const m=tt.killerId,D=B.bomber?.alive&&B.bomber.id===m?B.bomber:null,O=B.tanks.find(Q=>Q.alive&&Q.id===m);D?Je.lookAt(D.pos[0],D.pos[1],D.pos[2]):O?Je.lookAt(O.x,1.2,O.z):Je.lookAt(tt.pos[0],tt.pos[1],tt.pos[2])}else if(!ce.alive&&U)Je.position.set(U.x-Math.sin(U.heading)*12,6.5,U.z-Math.cos(U.heading)*12),Je.lookAt(U.x,1.2,U.z);else if(!ce.alive)Je.position.set(ce.x+6,4,ce.z+6),Je.lookAt(ce.x,1,ce.z);else if(B.bomber?.playerControlled){const m=B.bomber;Hc&&B.bomberAim?(Je.position.set(m.pos[0]-m.dir[0]*1.5,m.pos[1]-4,m.pos[2]-m.dir[2]*1.5),Je.lookAt(B.bomberAim.x,.3,B.bomberAim.z)):(Je.position.set(m.pos[0]-m.dir[0]*18,m.pos[1]+6,m.pos[2]-m.dir[2]*18),Je.lookAt(m.pos[0]+m.dir[0]*20,m.pos[1]-2,m.pos[2]+m.dir[2]*20))}else ya?(Je.position.set(ce.x-Math.sin(ce.heading)*12,6.5,ce.z-Math.cos(ce.heading)*12),Je.lookAt(ce.x,1.2,ce.z)):(Vf.set(0,ce.turret.size.y*ye+.25,-.9),wn.group.updateWorldMatrix(!0,!1),Je.position.copy(Vf).applyMatrix4(wn.group.matrixWorld),Je.quaternion.setFromRotationMatrix(wn.group.matrixWorld).multiply(lb));Vt.shake&&ln>.001&&tt?.stage!=="killer"&&(Je.position.x+=(Math.random()-.5)*ln,Je.position.y+=(Math.random()-.5)*ln,Je.position.z+=(Math.random()-.5)*ln);const E=performance.now()-a;bt.info.reset();const M=performance.now();Bn.render(n/1e3);const P=performance.now()-M,z=bt.info.render.calls,Y=bt.info.render.triangles,q=performance.now();if(ce.alive){const m=yc(ce),D=Br(ce,[0,ye,ce.turret.size.z/2*ye+.15]),O=sy(B,D,m,400,0);Rt[0]=D[0],Rt[1]=D[1],Rt[2]=D[2],Rt[3]=O.pos[0],Rt[4]=O.pos[1],Rt[5]=O.pos[2];const Q=.5;Rt[6]=O.pos[0]-Q,Rt[7]=O.pos[1],Rt[8]=O.pos[2],Rt[9]=O.pos[0]+Q,Rt[10]=O.pos[1],Rt[11]=O.pos[2],Rt[12]=O.pos[0],Rt[13]=O.pos[1],Rt[14]=O.pos[2]-Q,Rt[15]=O.pos[0],Rt[16]=O.pos[1],Rt[17]=O.pos[2]+Q,cr(ta,Rt),ta.visible=!0}else ta.visible=!1;const L=performance.now()-q,I=performance.now(),W=new Set,H=new Map,ee=new Map;for(const m of B.tanks)H.set(m.id,m.heading),ee.set(m.id,m.turretYaw),(B.brains.get(m.id)?.kind==="super"||m.variant==="super")&&W.add(m.id);const ie=B.structures.filter(m=>(m.kind==="scan"||m.kind==="beacon"&&m.owner===Qe)&&m.grid.cells.some(D=>D)).map(m=>({x:m.x,z:m.z}));for(;vs.length&&n-vs[0].born>=1200;)vs.shift();const ge=vs.map(m=>({x:m.x,z:m.z,progress:DE(n,m.born)})).filter(m=>m.progress!==null),be=B.abilities.get(Qe),Ke=B.bases.find(m=>m.team===0),Ze=B.mode==="tdm"&&ce.alive&&Ke!==void 0&&Math.hypot(ce.x-Ke.repairX,ce.z-Ke.repairZ)<=Ke.repairRadius,$e=B.mode==="tdm"?B.tanks.filter(m=>m.id!==Qe&&m.alive&&m.team===0).map(m=>({id:m.id,x:m.x,z:m.z,heading:m.heading,turretYaw:m.turretYaw,super:B.brains.get(m.id)?.kind==="super"})):[],j=be?su.find(m=>m.id===be.id):void 0,ne=be&&j&&Gs.includes(be.id)?{code:j.code,charges:be.charges,cooldownFrac:be.cooldownUntil<=B.tick?1:1-(be.cooldownUntil-B.tick)/Math.max(1,lS(be.id))}:null;Dt.draw({tick:B.tick,heading:ce.heading,turretYaw:ce.turretYaw,x:ce.x,z:ce.z,radarRange:Yi,known:B.awareness.get(Qe),contactColors:ht?new Map([...Cn.values()].filter(m=>m.id!==Qe).map(m=>[m.id,m.color])):new Map,tankHeadings:H,tankTurrets:ee,missiles:B.missiles.map(m=>({id:m.id,x:m.pos[0],z:m.pos[2],heading:Math.atan2(m.dir[0],m.dir[2]),targeted:m.targetId===Qe,scale:m.scale,mode:m.mode,owner:m.owner,owned:m.owner===Qe})),missileLocks:B.missiles.filter(m=>m.alive&&m.targetId===Qe).length,pointDefense:ce.pointDefense===!0,scanners:ie,scanPulses:ge,bomber:B.bomber?{x:B.bomber.pos[0],z:B.bomber.pos[2],heading:Math.atan2(B.bomber.dir[0],B.bomber.dir[2])}:null,bomberBlip:B.bomber?.playerControlled===!0||n-Of<3e3,superIds:W,storm:B.stormUntil>B.tick,score:ht?An?.score??0:B.score,lives:ht?An?.lives??0:B.lives,mode:B.mode,teamScores:B.teamScores,allies:$e,bases:B.bases.flatMap(m=>m.stages.map(D=>({team:m.team,x:D.x,z:D.z,radius:D.radius}))),captures:B.captures,repairing:Ze,cooldownFrac:1-Math.min(1,ce.cooldown/(qh*ce.stats.fireRateMul)),secondsLeft:Math.max(0,(Xs-B.tick)/60),palette:In[Vt.palette%In.length],alive:ce.alive,status:bf.get(Qe)??hT(ce),killfeed:vi,threatBearing:Yp(),elevation:ce.gunPitch,selfDestructSeconds:ht||ce.selfDestructTick===null?null:Math.max(0,(ce.selfDestructTick-B.tick)/60),spectator:!ht&&U?{label:mT(U,B.brains.get(U.id)?.kind),secondsLeft:Math.max(0,(B.respawnTick-B.tick)/60)}:null,deathcam:!ht&&tt&&tt.stage!=="spectator"?ea:null,respawnReady:ht?!ce.alive&&An!==null&&An.respawnTick>0&&B.tick>=An.respawnTick:R&&!ce.alive&&B.respawnTick>0&&B.tick>=B.respawnTick,ability:ne,mineBlips:B.mines.filter(m=>m.owner===Qe).map(m=>({x:m.x,z:m.z,armed:m.armed})),caltropBlips:B.caltrops.filter(m=>m.owner===Qe).map(m=>({x:m.x,z:m.z})),shieldLines:B.fences.filter(m=>m.owner===Qe&&da(B,m)).map(m=>({ax:m.ax,az:m.az,bx:m.bx,bz:m.bz})),streak:ht?An?.streak??0:B.playerStreak,powerups:ht?An?.powerups??{missile:!1,supertank:!1,bomber:!1,artillery:!1}:B.powerups,artilleryAim:B.artilleryAim!==null,bomberRun:B.bomber?.playerControlled===!0,bomberSecondsLeft:B.bomber?.playerControlled===!0?Math.max(0,((B.bomber.runUntilTick??B.tick)-B.tick)/60):null,now:n});const Ee=performance.now()-I;cb({t:n,total:performance.now()-e,sim:r,sync:E,render:P,trace:L,hud:Ee,calls:z,tris:Y,structs:B.structures.length,visibleStructs:x,tanks:B.tanks.length,shells:B.shells.length,drones:B.drones.filter(m=>m.alive&&m.active).length,x:ce.x,z:ce.z,tick:B.tick}),Cl++,Fo+=t,Fo>=.5&&(Kf=Math.round(Cl/Fo),Cl=0,Fo=0),jo.textContent=`FPS ${Kf} · calls ${bt.info.render.calls} · tick ${B.tick} · v ${ce.speed.toFixed(1)} m/s · aa ${na.activeCount} · ${Vt.mode}/${Vt.ability} · ${ya?"chase":"scope"} [C]`}requestAnimationFrame(Qp);window.addEventListener("resize",()=>{Je.aspect=window.innerWidth/window.innerHeight,Je.updateProjectionMatrix(),bt.setSize(window.innerWidth,window.innerHeight),Bn.resize(window.innerWidth,window.innerHeight),Ih(window.innerWidth,window.innerHeight)});export{hb as M,db as P,yp as a,Sn as b,cf as c,SE as d,da as f,Hi as n,fb as s,ca as t};
