(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();const sx="modulepreload",rx=function(t,e){return new URL(t,e).href},Af={},ym=function(e,n,i){let s=Promise.resolve();if(n&&n.length>0){let l=function(d){return Promise.all(d.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),c=a?.nonce||a?.getAttribute("nonce");s=l(n.map(d=>{if(d=rx(d,i),d in Af)return;Af[d]=!0;const f=d.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(i)for(let g=o.length-1;g>=0;g--){const _=o[g];if(_.href===d&&(!f||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${u}`))return;const p=document.createElement("link");if(p.rel=f?"stylesheet":sx,f||(p.as="script"),p.crossOrigin="",p.href=d,c&&p.setAttribute("nonce",c),document.head.appendChild(p),f)return new Promise((g,_)=>{p.addEventListener("load",g),p.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};const Td="180",ox=0,Rf=1,ax=2,Sm=1,cx=2,Ri=3,rs=0,mn=1,hn=2,Ii=0,Rr=1,Ho=2,Cf=3,wf=4,lx=5,Ms=100,ux=101,dx=102,fx=103,hx=104,px=200,mx=201,gx=202,xx=203,ou=204,au=205,vx=206,_x=207,Mx=208,yx=209,Sx=210,Ex=211,bx=212,Tx=213,Ax=214,cu=0,lu=1,uu=2,Nr=3,du=4,fu=5,hu=6,pu=7,Em=0,Rx=1,Cx=2,is=0,wx=1,Px=2,Lx=3,Dx=4,Ix=5,kx=6,zx=7,bm=300,Fr=301,Or=302,mu=303,gu=304,Gc=306,xu=1e3,Es=1001,vu=1002,In=1003,Ux=1004,ha=1005,mi=1006,il=1007,bs=1008,ii=1009,Tm=1010,Am=1011,Bo=1012,Ad=1013,Ns=1014,Li=1015,ki=1016,Rd=1017,Cd=1018,Go=1020,Rm=35902,Cm=35899,wm=1021,Pm=1022,ei=1023,Vo=1026,Wo=1027,Lm=1028,wd=1029,Dm=1030,Pd=1031,Ld=1033,lc=33776,uc=33777,dc=33778,fc=33779,_u=35840,Mu=35841,yu=35842,Su=35843,Eu=36196,bu=37492,Tu=37496,Au=37808,Ru=37809,Cu=37810,wu=37811,Pu=37812,Lu=37813,Du=37814,Iu=37815,ku=37816,zu=37817,Uu=37818,Nu=37819,Fu=37820,Ou=37821,Hu=36492,Bu=36494,Gu=36495,Vu=36283,Wu=36284,Xu=36285,qu=36286,Nx=3200,Fx=3201,Ox=0,Hx=1,ji="",wn="srgb",Hr="srgb-linear",Tc="linear",Mt="srgb",Ws=7680,Pf=519,Bx=512,Gx=513,Vx=514,Im=515,Wx=516,Xx=517,qx=518,Yx=519,Yu=35044,Lf=35048,Df="300 es",gi=2e3,Ac=2001;class Kr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let If=1234567;const wo=Math.PI/180,Xo=180/Math.PI;function zi(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[t&255]+tn[t>>8&255]+tn[t>>16&255]+tn[t>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[n&63|128]+tn[n>>8&255]+"-"+tn[n>>16&255]+tn[n>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function Qe(t,e,n){return Math.max(e,Math.min(n,t))}function Dd(t,e){return(t%e+e)%e}function Kx(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function $x(t,e,n){return t!==e?(n-t)/(e-t):0}function Po(t,e,n){return(1-n)*t+n*e}function Zx(t,e,n,i){return Po(t,e,1-Math.exp(-n*i))}function jx(t,e=1){return e-Math.abs(Dd(t,e*2)-e)}function Jx(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function Qx(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function ev(t,e){return t+Math.floor(Math.random()*(e-t+1))}function tv(t,e){return t+Math.random()*(e-t)}function nv(t){return t*(.5-Math.random())}function iv(t){t!==void 0&&(If=t);let e=If+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sv(t){return t*wo}function rv(t){return t*Xo}function ov(t){return(t&t-1)===0&&t!==0}function av(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function cv(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function lv(t,e,n,i,s){const r=Math.cos,o=Math.sin,a=r(n/2),c=o(n/2),l=r((e+i)/2),d=o((e+i)/2),f=r((e-i)/2),u=o((e-i)/2),p=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":t.set(a*d,c*f,c*u,a*l);break;case"YZY":t.set(c*u,a*d,c*f,a*l);break;case"ZXZ":t.set(c*f,c*u,a*d,a*l);break;case"XZX":t.set(a*d,c*g,c*p,a*l);break;case"YXY":t.set(c*p,a*d,c*g,a*l);break;case"ZYZ":t.set(c*g,c*p,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function xt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const uv={DEG2RAD:wo,RAD2DEG:Xo,generateUUID:zi,clamp:Qe,euclideanModulo:Dd,mapLinear:Kx,inverseLerp:$x,lerp:Po,damp:Zx,pingpong:jx,smoothstep:Jx,smootherstep:Qx,randInt:ev,randFloat:tv,randFloatSpread:nv,seededRandom:iv,degToRad:sv,radToDeg:rv,isPowerOfTwo:ov,ceilPowerOfTwo:av,floorPowerOfTwo:cv,setQuaternionFromProperEuler:lv,normalize:xt,denormalize:Qn};class De{constructor(e=0,n=0){De.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Qe(this.x,e.x,n.x),this.y=Qe(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Qe(this.x,e,n),this.y=Qe(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gs{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,o,a){let c=i[s+0],l=i[s+1],d=i[s+2],f=i[s+3];const u=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[n+0]=c,e[n+1]=l,e[n+2]=d,e[n+3]=f;return}if(a===1){e[n+0]=u,e[n+1]=p,e[n+2]=g,e[n+3]=_;return}if(f!==_||c!==u||l!==p||d!==g){let x=1-a;const m=c*u+l*p+d*g+f*_,S=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const R=Math.sqrt(y),C=Math.atan2(R,m*S);x=Math.sin(x*C)/R,a=Math.sin(a*C)/R}const M=a*S;if(c=c*x+u*M,l=l*x+p*M,d=d*x+g*M,f=f*x+_*M,x===1-a){const R=1/Math.sqrt(c*c+l*l+d*d+f*f);c*=R,l*=R,d*=R,f*=R}}e[n]=c,e[n+1]=l,e[n+2]=d,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],d=i[s+3],f=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return e[n]=a*g+d*f+c*p-l*u,e[n+1]=c*g+d*u+l*f-a*p,e[n+2]=l*g+d*p+a*u-c*f,e[n+3]=d*g-a*f-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),d=a(s/2),f=a(r/2),u=c(i/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*d*f+l*p*g,this._y=l*p*f-u*d*g,this._z=l*d*g+u*p*f,this._w=l*d*f-u*p*g;break;case"YXZ":this._x=u*d*f+l*p*g,this._y=l*p*f-u*d*g,this._z=l*d*g-u*p*f,this._w=l*d*f+u*p*g;break;case"ZXY":this._x=u*d*f-l*p*g,this._y=l*p*f+u*d*g,this._z=l*d*g+u*p*f,this._w=l*d*f-u*p*g;break;case"ZYX":this._x=u*d*f-l*p*g,this._y=l*p*f+u*d*g,this._z=l*d*g-u*p*f,this._w=l*d*f+u*p*g;break;case"YZX":this._x=u*d*f+l*p*g,this._y=l*p*f+u*d*g,this._z=l*d*g-u*p*f,this._w=l*d*f-u*p*g;break;case"XZY":this._x=u*d*f-l*p*g,this._y=l*p*f-u*d*g,this._z=l*d*g+u*p*f,this._w=l*d*f+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],c=n[9],l=n[2],d=n[6],f=n[10],u=i+a+f;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(d-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+d)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,s=e._y,r=e._z,o=e._w,a=n._x,c=n._y,l=n._z,d=n._w;return this._x=i*d+o*a+s*l-r*c,this._y=s*d+o*c+r*a-i*l,this._z=r*d+o*l+i*c-s*a,this._w=o*d-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-n;return this._w=p*o+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*r+n*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),f=Math.sin((1-n)*d)/l,u=Math.sin(n*d)/l;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,n=0,i=0){O.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(kf.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(kf.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),d=2*(a*n-r*s),f=2*(r*i-o*n);return this.x=n+c*l+o*f-a*d,this.y=i+c*d+a*l-r*f,this.z=s+c*f+r*d-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Qe(this.x,e.x,n.x),this.y=Qe(this.y,e.y,n.y),this.z=Qe(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Qe(this.x,e,n),this.y=Qe(this.y,e,n),this.z=Qe(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,s=e.y,r=e.z,o=n.x,a=n.y,c=n.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sl.copy(this).projectOnVector(e),this.sub(sl)}reflect(e){return this.sub(sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sl=new O,kf=new Gs;class et{constructor(e,n,i,s,r,o,a,c,l){et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,a,c,l)}set(e,n,i,s,r,o,a,c,l){const d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=n,d[4]=r,d[5]=c,d[6]=i,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],d=i[4],f=i[7],u=i[2],p=i[5],g=i[8],_=s[0],x=s[3],m=s[6],S=s[1],y=s[4],M=s[7],R=s[2],C=s[5],P=s[8];return r[0]=o*_+a*S+c*R,r[3]=o*x+a*y+c*C,r[6]=o*m+a*M+c*P,r[1]=l*_+d*S+f*R,r[4]=l*x+d*y+f*C,r[7]=l*m+d*M+f*P,r[2]=u*_+p*S+g*R,r[5]=u*x+p*y+g*C,r[8]=u*m+p*M+g*P,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8];return n*o*d-n*a*l-i*r*d+i*a*c+s*r*l-s*o*c}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8],f=d*o-a*l,u=a*c-d*r,p=l*r-o*c,g=n*f+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=f*_,e[1]=(s*l-d*i)*_,e[2]=(a*i-s*o)*_,e[3]=u*_,e[4]=(d*n-s*c)*_,e[5]=(s*r-a*n)*_,e[6]=p*_,e[7]=(i*c-l*n)*_,e[8]=(o*n-i*r)*_,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(rl.makeScale(e,n)),this}rotate(e){return this.premultiply(rl.makeRotation(-e)),this}translate(e,n){return this.premultiply(rl.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const rl=new et;function km(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Rc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function dv(){const t=Rc("canvas");return t.style.display="block",t}const zf={};function qo(t){t in zf||(zf[t]=!0,console.warn(t))}function fv(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}const Uf=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nf=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hv(){const t={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?Tc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Hr]:{primaries:e,whitePoint:i,transfer:Tc,toXYZ:Uf,fromXYZ:Nf,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:Uf,fromXYZ:Nf,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),t}const ft=hv();function Ui(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Cr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Xs;class pv{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Xs===void 0&&(Xs=Rc("canvas")),Xs.width=e.width,Xs.height=e.height;const s=Xs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Xs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Rc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ui(n[i]/255)*255):n[i]=Ui(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let mv=0;class Id{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mv++}),this.uuid=zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ol(s[o].image)):r.push(ol(s[o]))}else r=ol(s);i.url=r}return n||(e.images[this.uuid]=i),i}}function ol(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?pv.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gv=0;const al=new O;class on extends Kr{constructor(e=on.DEFAULT_IMAGE,n=on.DEFAULT_MAPPING,i=Es,s=Es,r=mi,o=bs,a=ei,c=ii,l=on.DEFAULT_ANISOTROPY,d=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=zi(),this.name="",this.source=new Id(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(al).x}get height(){return this.source.getSize(al).y}get depth(){return this.source.getSize(al).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xu:e.x=e.x-Math.floor(e.x);break;case Es:e.x=e.x<0?0:1;break;case vu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xu:e.y=e.y-Math.floor(e.y);break;case Es:e.y=e.y<0?0:1;break;case vu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=bm;on.DEFAULT_ANISOTROPY=1;class Tt{constructor(e=0,n=0,i=0,s=1){Tt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r;const c=e.elements,l=c[0],d=c[4],f=c[8],u=c[1],p=c[5],g=c[9],_=c[2],x=c[6],m=c[10];if(Math.abs(d-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-x)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+x)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const y=(l+1)/2,M=(p+1)/2,R=(m+1)/2,C=(d+u)/4,P=(f+_)/4,D=(g+x)/4;return y>M&&y>R?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=C/i,r=P/i):M>R?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=C/s,r=D/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=P/r,s=D/r),this.set(i,s,r,n),this}let S=Math.sqrt((x-g)*(x-g)+(f-_)*(f-_)+(u-d)*(u-d));return Math.abs(S)<.001&&(S=1),this.x=(x-g)/S,this.y=(f-_)/S,this.z=(u-d)/S,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Qe(this.x,e.x,n.x),this.y=Qe(this.y,e.y,n.y),this.z=Qe(this.z,e.z,n.z),this.w=Qe(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Qe(this.x,e,n),this.y=Qe(this.y,e,n),this.z=Qe(this.z,e,n),this.w=Qe(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xv extends Kr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Tt(0,0,e,n),this.scissorTest=!1,this.viewport=new Tt(0,0,e,n);const s={width:e,height:n,depth:i.depth},r=new on(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const n={minFilter:mi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const s=Object.assign({},e.textures[n].image);this.textures[n].source=new Id(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kn extends xv{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class zm extends on{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class vv extends on{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cs{constructor(e=new O(1/0,1/0,1/0),n=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Yn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Yn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Yn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pa.copy(i.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(no),ma.subVectors(this.max,no),qs.subVectors(e.a,no),Ys.subVectors(e.b,no),Ks.subVectors(e.c,no),Hi.subVectors(Ys,qs),Bi.subVectors(Ks,Ys),ds.subVectors(qs,Ks);let n=[0,-Hi.z,Hi.y,0,-Bi.z,Bi.y,0,-ds.z,ds.y,Hi.z,0,-Hi.x,Bi.z,0,-Bi.x,ds.z,0,-ds.x,-Hi.y,Hi.x,0,-Bi.y,Bi.x,0,-ds.y,ds.x,0];return!cl(n,qs,Ys,Ks,ma)||(n=[1,0,0,0,1,0,0,0,1],!cl(n,qs,Ys,Ks,ma))?!1:(ga.crossVectors(Hi,Bi),n=[ga.x,ga.y,ga.z],cl(n,qs,Ys,Ks,ma))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const yi=[new O,new O,new O,new O,new O,new O,new O,new O],Yn=new O,pa=new cs,qs=new O,Ys=new O,Ks=new O,Hi=new O,Bi=new O,ds=new O,no=new O,ma=new O,ga=new O,fs=new O;function cl(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){fs.fromArray(t,r);const a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),c=e.dot(fs),l=n.dot(fs),d=i.dot(fs);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const _v=new cs,io=new O,ll=new O;class $r{constructor(e=new O,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):_v.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);const n=io.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(io,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ll.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(ll)),this.expandByPoint(io.copy(e.center).sub(ll))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Si=new O,ul=new O,xa=new O,Gi=new O,dl=new O,va=new O,fl=new O;class kd{constructor(e=new O,n=new O(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Si.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,n),Si.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){ul.copy(e).add(n).multiplyScalar(.5),xa.copy(n).sub(e).normalize(),Gi.copy(this.origin).sub(ul);const r=e.distanceTo(n)*.5,o=-this.direction.dot(xa),a=Gi.dot(this.direction),c=-Gi.dot(xa),l=Gi.lengthSq(),d=Math.abs(1-o*o);let f,u,p,g;if(d>0)if(f=o*c-a,u=o*a-c,g=r*d,f>=0)if(u>=-g)if(u<=g){const _=1/d;f*=_,u*=_,p=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ul).addScaledVector(xa,u),p}intersectSphere(e,n){Si.subVectors(e.center,this.origin);const i=Si.dot(this.direction),s=Si.dot(Si)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,o,a,c;const l=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),d>=0?(r=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,n,i,s,r){dl.subVectors(n,e),va.subVectors(i,e),fl.crossVectors(dl,va);let o=this.direction.dot(fl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gi.subVectors(this.origin,e);const c=a*this.direction.dot(va.crossVectors(Gi,va));if(c<0)return null;const l=a*this.direction.dot(dl.cross(Gi));if(l<0||c+l>o)return null;const d=-a*Gi.dot(fl);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class It{constructor(e,n,i,s,r,o,a,c,l,d,f,u,p,g,_,x){It.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,a,c,l,d,f,u,p,g,_,x)}set(e,n,i,s,r,o,a,c,l,d,f,u,p,g,_,x){const m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=d,m[10]=f,m[14]=u,m[3]=p,m[7]=g,m[11]=_,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new It().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,s=1/$s.setFromMatrixColumn(e,0).length(),r=1/$s.setFromMatrixColumn(e,1).length(),o=1/$s.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const u=o*d,p=o*f,g=a*d,_=a*f;n[0]=c*d,n[4]=-c*f,n[8]=l,n[1]=p+g*l,n[5]=u-_*l,n[9]=-a*c,n[2]=_-u*l,n[6]=g+p*l,n[10]=o*c}else if(e.order==="YXZ"){const u=c*d,p=c*f,g=l*d,_=l*f;n[0]=u+_*a,n[4]=g*a-p,n[8]=o*l,n[1]=o*f,n[5]=o*d,n[9]=-a,n[2]=p*a-g,n[6]=_+u*a,n[10]=o*c}else if(e.order==="ZXY"){const u=c*d,p=c*f,g=l*d,_=l*f;n[0]=u-_*a,n[4]=-o*f,n[8]=g+p*a,n[1]=p+g*a,n[5]=o*d,n[9]=_-u*a,n[2]=-o*l,n[6]=a,n[10]=o*c}else if(e.order==="ZYX"){const u=o*d,p=o*f,g=a*d,_=a*f;n[0]=c*d,n[4]=g*l-p,n[8]=u*l+_,n[1]=c*f,n[5]=_*l+u,n[9]=p*l-g,n[2]=-l,n[6]=a*c,n[10]=o*c}else if(e.order==="YZX"){const u=o*c,p=o*l,g=a*c,_=a*l;n[0]=c*d,n[4]=_-u*f,n[8]=g*f+p,n[1]=f,n[5]=o*d,n[9]=-a*d,n[2]=-l*d,n[6]=p*f+g,n[10]=u-_*f}else if(e.order==="XZY"){const u=o*c,p=o*l,g=a*c,_=a*l;n[0]=c*d,n[4]=-f,n[8]=l*d,n[1]=u*f+_,n[5]=o*d,n[9]=p*f-g,n[2]=g*f-p,n[6]=a*d,n[10]=_*f+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mv,e,yv)}lookAt(e,n,i){const s=this.elements;return Tn.subVectors(e,n),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Vi.crossVectors(i,Tn),Vi.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Vi.crossVectors(i,Tn)),Vi.normalize(),_a.crossVectors(Tn,Vi),s[0]=Vi.x,s[4]=_a.x,s[8]=Tn.x,s[1]=Vi.y,s[5]=_a.y,s[9]=Tn.y,s[2]=Vi.z,s[6]=_a.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],d=i[1],f=i[5],u=i[9],p=i[13],g=i[2],_=i[6],x=i[10],m=i[14],S=i[3],y=i[7],M=i[11],R=i[15],C=s[0],P=s[4],D=s[8],E=s[12],b=s[1],I=s[5],F=s[9],w=s[13],L=s[2],U=s[6],G=s[10],K=s[14],V=s[3],ie=s[7],te=s[11],fe=s[15];return r[0]=o*C+a*b+c*L+l*V,r[4]=o*P+a*I+c*U+l*ie,r[8]=o*D+a*F+c*G+l*te,r[12]=o*E+a*w+c*K+l*fe,r[1]=d*C+f*b+u*L+p*V,r[5]=d*P+f*I+u*U+p*ie,r[9]=d*D+f*F+u*G+p*te,r[13]=d*E+f*w+u*K+p*fe,r[2]=g*C+_*b+x*L+m*V,r[6]=g*P+_*I+x*U+m*ie,r[10]=g*D+_*F+x*G+m*te,r[14]=g*E+_*w+x*K+m*fe,r[3]=S*C+y*b+M*L+R*V,r[7]=S*P+y*I+M*U+R*ie,r[11]=S*D+y*F+M*G+R*te,r[15]=S*E+y*w+M*K+R*fe,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],d=e[2],f=e[6],u=e[10],p=e[14],g=e[3],_=e[7],x=e[11],m=e[15];return g*(+r*c*f-s*l*f-r*a*u+i*l*u+s*a*p-i*c*p)+_*(+n*c*p-n*l*u+r*o*u-s*o*p+s*l*d-r*c*d)+x*(+n*l*f-n*a*p-r*o*f+i*o*p+r*a*d-i*l*d)+m*(-s*a*d-n*c*f+n*a*u+s*o*f-i*o*u+i*c*d)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8],f=e[9],u=e[10],p=e[11],g=e[12],_=e[13],x=e[14],m=e[15],S=f*x*l-_*u*l+_*c*p-a*x*p-f*c*m+a*u*m,y=g*u*l-d*x*l-g*c*p+o*x*p+d*c*m-o*u*m,M=d*_*l-g*f*l+g*a*p-o*_*p-d*a*m+o*f*m,R=g*f*c-d*_*c-g*a*u+o*_*u+d*a*x-o*f*x,C=n*S+i*y+s*M+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/C;return e[0]=S*P,e[1]=(_*u*r-f*x*r-_*s*p+i*x*p+f*s*m-i*u*m)*P,e[2]=(a*x*r-_*c*r+_*s*l-i*x*l-a*s*m+i*c*m)*P,e[3]=(f*c*r-a*u*r-f*s*l+i*u*l+a*s*p-i*c*p)*P,e[4]=y*P,e[5]=(d*x*r-g*u*r+g*s*p-n*x*p-d*s*m+n*u*m)*P,e[6]=(g*c*r-o*x*r-g*s*l+n*x*l+o*s*m-n*c*m)*P,e[7]=(o*u*r-d*c*r+d*s*l-n*u*l-o*s*p+n*c*p)*P,e[8]=M*P,e[9]=(g*f*r-d*_*r-g*i*p+n*_*p+d*i*m-n*f*m)*P,e[10]=(o*_*r-g*a*r+g*i*l-n*_*l-o*i*m+n*a*m)*P,e[11]=(d*a*r-o*f*r-d*i*l+n*f*l+o*i*p-n*a*p)*P,e[12]=R*P,e[13]=(d*_*s-g*f*s+g*i*u-n*_*u-d*i*x+n*f*x)*P,e[14]=(g*a*s-o*_*s-g*i*c+n*_*c+o*i*x-n*a*x)*P,e[15]=(o*f*s-d*a*s+d*i*c-n*f*c-o*i*u+n*a*u)*P,this}scale(e){const n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,d=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+i,d*c-s*o,0,l*c-s*a,d*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){const s=this.elements,r=n._x,o=n._y,a=n._z,c=n._w,l=r+r,d=o+o,f=a+a,u=r*l,p=r*d,g=r*f,_=o*d,x=o*f,m=a*f,S=c*l,y=c*d,M=c*f,R=i.x,C=i.y,P=i.z;return s[0]=(1-(_+m))*R,s[1]=(p+M)*R,s[2]=(g-y)*R,s[3]=0,s[4]=(p-M)*C,s[5]=(1-(u+m))*C,s[6]=(x+S)*C,s[7]=0,s[8]=(g+y)*P,s[9]=(x-S)*P,s[10]=(1-(u+_))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){const s=this.elements;let r=$s.set(s[0],s[1],s[2]).length();const o=$s.set(s[4],s[5],s[6]).length(),a=$s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Kn.copy(this);const l=1/r,d=1/o,f=1/a;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=d,Kn.elements[5]*=d,Kn.elements[6]*=d,Kn.elements[8]*=f,Kn.elements[9]*=f,Kn.elements[10]*=f,n.setFromRotationMatrix(Kn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,n,i,s,r,o,a=gi,c=!1){const l=this.elements,d=2*r/(n-e),f=2*r/(i-s),u=(n+e)/(n-e),p=(i+s)/(i-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===gi)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ac)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,s,r,o,a=gi,c=!1){const l=this.elements,d=2/(n-e),f=2/(i-s),u=-(n+e)/(n-e),p=-(i+s)/(i-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===gi)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ac)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const $s=new O,Kn=new It,Mv=new O(0,0,0),yv=new O(1,1,1),Vi=new O,_a=new O,Tn=new O,Ff=new It,Of=new Gs;class si{constructor(e=0,n=0,i=0,s=si.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],d=s[9],f=s[2],u=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Ff.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ff,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Of.setFromEuler(this),this.setFromQuaternion(Of,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}si.DEFAULT_ORDER="XYZ";class zd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Sv=0;const Hf=new O,Zs=new Gs,Ei=new It,Ma=new O,so=new O,Ev=new O,bv=new Gs,Bf=new O(1,0,0),Gf=new O(0,1,0),Vf=new O(0,0,1),Wf={type:"added"},Tv={type:"removed"},js={type:"childadded",child:null},hl={type:"childremoved",child:null};class gn extends Kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const e=new O,n=new si,i=new Gs,s=new O(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new et}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Zs.setFromAxisAngle(e,n),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,n){return Zs.setFromAxisAngle(e,n),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(Bf,e)}rotateY(e){return this.rotateOnAxis(Gf,e)}rotateZ(e){return this.rotateOnAxis(Vf,e)}translateOnAxis(e,n){return Hf.copy(e).applyQuaternion(this.quaternion),this.position.add(Hf.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Bf,e)}translateY(e){return this.translateOnAxis(Gf,e)}translateZ(e){return this.translateOnAxis(Vf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Ma.copy(e):Ma.set(e,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(so,Ma,this.up):Ei.lookAt(Ma,so,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(Ei),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wf),js.child=e,this.dispatchEvent(js),js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Tv),hl.child=e,this.dispatchEvent(hl),hl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wf),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,e,Ev),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,bv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(n){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),d=o(e.images),f=o(e.shapes),u=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}gn.DEFAULT_UP=new O(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $n=new O,bi=new O,pl=new O,Ti=new O,Js=new O,Qs=new O,Xf=new O,ml=new O,gl=new O,xl=new O,vl=new Tt,_l=new Tt,Ml=new Tt;class Wn{constructor(e=new O,n=new O,i=new O){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),$n.subVectors(e,n),s.cross($n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){$n.subVectors(s,n),bi.subVectors(i,n),pl.subVectors(e,n);const o=$n.dot($n),a=$n.dot(bi),c=$n.dot(pl),l=bi.dot(bi),d=bi.dot(pl),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,p=(l*c-a*d)*u,g=(o*d-a*c)*u;return r.set(1-p-g,g,p)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,n,i,s,r,o,a,c){return this.getBarycoord(e,n,i,s,Ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ti.x),c.addScaledVector(o,Ti.y),c.addScaledVector(a,Ti.z),c)}static getInterpolatedAttribute(e,n,i,s,r,o){return vl.setScalar(0),_l.setScalar(0),Ml.setScalar(0),vl.fromBufferAttribute(e,n),_l.fromBufferAttribute(e,i),Ml.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(vl,r.x),o.addScaledVector(_l,r.y),o.addScaledVector(Ml,r.z),o}static isFrontFacing(e,n,i,s){return $n.subVectors(i,n),bi.subVectors(e,n),$n.cross(bi).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),$n.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Wn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Wn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return Wn.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return Wn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Wn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,s=this.b,r=this.c;let o,a;Js.subVectors(s,i),Qs.subVectors(r,i),ml.subVectors(e,i);const c=Js.dot(ml),l=Qs.dot(ml);if(c<=0&&l<=0)return n.copy(i);gl.subVectors(e,s);const d=Js.dot(gl),f=Qs.dot(gl);if(d>=0&&f<=d)return n.copy(s);const u=c*f-d*l;if(u<=0&&c>=0&&d<=0)return o=c/(c-d),n.copy(i).addScaledVector(Js,o);xl.subVectors(e,r);const p=Js.dot(xl),g=Qs.dot(xl);if(g>=0&&p<=g)return n.copy(r);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),n.copy(i).addScaledVector(Qs,a);const x=d*g-p*f;if(x<=0&&f-d>=0&&p-g>=0)return Xf.subVectors(r,s),a=(f-d)/(f-d+(p-g)),n.copy(s).addScaledVector(Xf,a);const m=1/(x+_+u);return o=_*m,a=u*m,n.copy(i).addScaledVector(Js,o).addScaledVector(Qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},ya={h:0,s:0,l:0};function yl(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Je{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=ft.workingColorSpace){return this.r=e,this.g=n,this.b=i,ft.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=ft.workingColorSpace){if(e=Dd(e,1),n=Qe(n,0,1),i=Qe(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=yl(o,r,e+1/3),this.g=yl(o,r,e),this.b=yl(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,n=wn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=wn){const i=Um[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return ft.workingToColorSpace(nn.copy(this),e),Math.round(Qe(nn.r*255,0,255))*65536+Math.round(Qe(nn.g*255,0,255))*256+Math.round(Qe(nn.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ft.workingColorSpace){ft.workingToColorSpace(nn.copy(this),n);const i=nn.r,s=nn.g,r=nn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const d=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=d<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,n=ft.workingColorSpace){return ft.workingToColorSpace(nn.copy(this),n),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=wn){ft.workingToColorSpace(nn.copy(this),e);const n=nn.r,i=nn.g,s=nn.b;return e!==wn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+n,Wi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Wi),e.getHSL(ya);const i=Po(Wi.h,ya.h,n),s=Po(Wi.s,ya.s,n),r=Po(Wi.l,ya.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new Je;Je.NAMES=Um;let Av=0;class Zr extends Kr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=Rr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ou,this.blendDst=au,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Rr&&(i.blending=this.blending),this.side!==rs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ou&&(i.blendSrc=this.blendSrc),this.blendDst!==au&&(i.blendDst=this.blendDst),this.blendEquation!==Ms&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Nr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(n){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class qn extends Zr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Em,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ot=new O,Sa=new De;let Rv=0;class zn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rv++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Yu,this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Sa.fromBufferAttribute(this,n),Sa.applyMatrix3(e),this.setXY(n,Sa.x,Sa.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.applyMatrix3(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.applyMatrix4(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.applyNormalMatrix(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.transformDirection(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Qn(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=xt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Qn(n,this.array)),n}setX(e,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Qn(n,this.array)),n}setY(e,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Qn(n,this.array)),n}setZ(e,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Qn(n,this.array)),n}setW(e,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array),s=xt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yu&&(e.usage=this.usage),e}}class Nm extends zn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Fm extends zn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class rt extends zn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let Cv=0;const Fn=new It,Sl=new gn,er=new O,An=new cs,ro=new cs,Kt=new O;class ht extends Kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(km(e)?Fm:Nm)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,n,i){return Fn.makeTranslation(e,n,i),this.applyMatrix4(Fn),this}scale(e,n,i){return Fn.makeScale(e,n,i),this.applyMatrix4(Fn),this}lookAt(e){return Sl.lookAt(e),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(i,3))}else{const i=Math.min(e.length,n.count);for(let s=0;s<i;s++){const r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $r);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(An.setFromBufferAttribute(e),n)for(let r=0,o=n.length;r<o;r++){const a=n[r];ro.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(An.min,ro.min),An.expandByPoint(Kt),Kt.addVectors(An.max,ro.max),An.expandByPoint(Kt)):(An.expandByPoint(ro.min),An.expandByPoint(ro.max))}An.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Kt));if(n)for(let r=0,o=n.length;r<o;r++){const a=n[r],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)Kt.fromBufferAttribute(a,l),c&&(er.fromBufferAttribute(e,l),Kt.add(er)),s=Math.max(s,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<i.count;D++)a[D]=new O,c[D]=new O;const l=new O,d=new O,f=new O,u=new De,p=new De,g=new De,_=new O,x=new O;function m(D,E,b){l.fromBufferAttribute(i,D),d.fromBufferAttribute(i,E),f.fromBufferAttribute(i,b),u.fromBufferAttribute(r,D),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,b),d.sub(l),f.sub(l),p.sub(u),g.sub(u);const I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(I),x.copy(f).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(I),a[D].add(_),a[E].add(_),a[b].add(_),c[D].add(x),c[E].add(x),c[b].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let D=0,E=S.length;D<E;++D){const b=S[D],I=b.start,F=b.count;for(let w=I,L=I+F;w<L;w+=3)m(e.getX(w+0),e.getX(w+1),e.getX(w+2))}const y=new O,M=new O,R=new O,C=new O;function P(D){R.fromBufferAttribute(s,D),C.copy(R);const E=a[D];y.copy(E),y.sub(R.multiplyScalar(R.dot(E))).normalize(),M.crossVectors(C,E);const I=M.dot(c[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,I)}for(let D=0,E=S.length;D<E;++D){const b=S[D],I=b.start,F=b.count;for(let w=I,L=I+F;w<L;w+=3)P(e.getX(w+0)),P(e.getX(w+1)),P(e.getX(w+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new zn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,d=new O,f=new O;if(e)for(let u=0,p=e.count;u<p;u+=3){const g=e.getX(u+0),_=e.getX(u+1),x=e.getX(u+2);s.fromBufferAttribute(n,g),r.fromBufferAttribute(n,_),o.fromBufferAttribute(n,x),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,x),a.add(d),c.add(d),l.add(d),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,p=n.count;u<p;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),o.fromBufferAttribute(n,u+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Kt.fromBufferAttribute(e,n),Kt.normalize(),e.setXYZ(n,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,c){const l=a.array,d=a.itemSize,f=a.normalized,u=new l.constructor(c.length*d);let p=0,g=0;for(let _=0,x=c.length;_<x;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*d;for(let m=0;m<d;m++)u[g++]=l[p++]}return new zn(u,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new ht,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,i);n.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let d=0,f=l.length;d<f;d++){const u=l[d],p=e(u,i);c.push(p)}n.morphAttributes[a]=c}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let f=0,u=l.length;f<u;f++){const p=l[f];d.push(p.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(n))}const r=e.morphAttributes;for(const l in r){const d=[],f=r[l];for(let u=0,p=f.length;u<p;u++)d.push(f[u].clone(n));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,d=o.length;l<d;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qf=new It,hs=new kd,Ea=new $r,Yf=new O,ba=new O,Ta=new O,Aa=new O,El=new O,Ra=new O,Kf=new O,Ca=new O;class Ut extends gn{constructor(e=new ht,n=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,n){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Ra.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const d=a[c],f=r[c];d!==0&&(El.fromBufferAttribute(f,e),o?Ra.addScaledVector(El,d):Ra.addScaledVector(El.sub(n),d))}n.add(Ra)}return n}raycast(e,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(Ea.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Ea,Yf)===null||hs.origin.distanceToSquared(Yf)>(e.far-e.near)**2))&&(qf.copy(r).invert(),hs.copy(e.ray).applyMatrix4(qf),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,hs)))}_computeIntersections(e,n,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const x=u[g],m=o[x.materialIndex],S=Math.max(x.start,p.start),y=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let M=S,R=y;M<R;M+=3){const C=a.getX(M),P=a.getX(M+1),D=a.getX(M+2);s=wa(this,m,e,i,l,d,f,C,P,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,n.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let x=g,m=_;x<m;x+=3){const S=a.getX(x),y=a.getX(x+1),M=a.getX(x+2);s=wa(this,o,e,i,l,d,f,S,y,M),s&&(s.faceIndex=Math.floor(x/3),n.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const x=u[g],m=o[x.materialIndex],S=Math.max(x.start,p.start),y=Math.min(c.count,Math.min(x.start+x.count,p.start+p.count));for(let M=S,R=y;M<R;M+=3){const C=M,P=M+1,D=M+2;s=wa(this,m,e,i,l,d,f,C,P,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,n.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let x=g,m=_;x<m;x+=3){const S=x,y=x+1,M=x+2;s=wa(this,o,e,i,l,d,f,S,y,M),s&&(s.faceIndex=Math.floor(x/3),n.push(s))}}}}function wv(t,e,n,i,s,r,o,a){let c;if(e.side===mn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===rs,a),c===null)return null;Ca.copy(a),Ca.applyMatrix4(t.matrixWorld);const l=n.ray.origin.distanceTo(Ca);return l<n.near||l>n.far?null:{distance:l,point:Ca.clone(),object:t}}function wa(t,e,n,i,s,r,o,a,c,l){t.getVertexPosition(a,ba),t.getVertexPosition(c,Ta),t.getVertexPosition(l,Aa);const d=wv(t,e,n,i,ba,Ta,Aa,Kf);if(d){const f=new O;Wn.getBarycoord(Kf,ba,Ta,Aa,f),s&&(d.uv=Wn.getInterpolatedAttribute(s,a,c,l,f,new De)),r&&(d.uv1=Wn.getInterpolatedAttribute(r,a,c,l,f,new De)),o&&(d.normal=Wn.getInterpolatedAttribute(o,a,c,l,f,new O),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new O,materialIndex:0};Wn.getNormal(ba,Ta,Aa,u.normal),d.face=u,d.barycoord=f}return d}class ea extends ht{constructor(e=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],d=[],f=[];let u=0,p=0;g("z","y","x",-1,-1,i,n,e,o,r,0),g("z","y","x",1,-1,i,n,-e,o,r,1),g("x","z","y",1,1,e,i,n,s,o,2),g("x","z","y",1,-1,e,i,-n,s,o,3),g("x","y","z",1,-1,e,n,i,s,r,4),g("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function g(_,x,m,S,y,M,R,C,P,D,E){const b=M/P,I=R/D,F=M/2,w=R/2,L=C/2,U=P+1,G=D+1;let K=0,V=0;const ie=new O;for(let te=0;te<G;te++){const fe=te*I-w;for(let Se=0;Se<U;Se++){const Xe=Se*b-F;ie[_]=Xe*S,ie[x]=fe*y,ie[m]=L,l.push(ie.x,ie.y,ie.z),ie[_]=0,ie[x]=0,ie[m]=C>0?1:-1,d.push(ie.x,ie.y,ie.z),f.push(Se/P),f.push(1-te/D),K+=1}}for(let te=0;te<D;te++)for(let fe=0;fe<P;fe++){const Se=u+fe+U*te,Xe=u+fe+U*(te+1),$=u+(fe+1)+U*(te+1),Q=u+(fe+1)+U*te;c.push(Se,Xe,Q),c.push(Xe,$,Q),V+=6}a.addGroup(p,V,E),p+=V,u+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ea(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Br(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function un(t){const e={};for(let n=0;n<t.length;n++){const i=Br(t[n]);for(const s in i)e[s]=i[s]}return e}function Pv(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Om(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const Gr={clone:Br,merge:un};var Lv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends Zr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lv,this.fragmentShader=Dv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Br(e.uniforms),this.uniformsGroups=Pv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class Hm extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xi=new O,$f=new De,Zf=new De;class Gn extends Hm{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Xo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xo*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,n){return this.getViewBounds(e,$f,Zf),n.subVectors(Zf,$f)}setViewOffset(e,n,i,s,r,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(wo*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,n-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const tr=-90,nr=1;class Iv extends gn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Gn(tr,nr,e,n);s.layers=this.layers,this.add(s);const r=new Gn(tr,nr,e,n);r.layers=this.layers,this.add(r);const o=new Gn(tr,nr,e,n);o.layers=this.layers,this.add(o);const a=new Gn(tr,nr,e,n);a.layers=this.layers,this.add(a);const c=new Gn(tr,nr,e,n);c.layers=this.layers,this.add(c);const l=new Gn(tr,nr,e,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,c]=n;for(const l of n)this.remove(l);if(e===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ac)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of n)this.add(l),l.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,d]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,o),e.setRenderTarget(i,2,s),e.render(n,a),e.setRenderTarget(i,3,s),e.render(n,c),e.setRenderTarget(i,4,s),e.render(n,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(n,d),e.setRenderTarget(f,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Bm extends on{constructor(e=[],n=Fr,i,s,r,o,a,c,l,d){super(e,n,i,s,r,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class kv extends kn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Bm(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ea(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:Ii});r.uniforms.tEquirect.value=n;const o=new Ut(s,r),a=n.minFilter;return n.minFilter===bs&&(n.minFilter=mi),new Iv(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,s);e.setRenderTarget(r)}}class Ts extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zv={type:"move"};class bl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ts,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ts,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ts,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const x=n.getJointPose(_,i),m=this._getHandJoint(l,_);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}const d=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=d.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Ts;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}class Ud{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=n,this.far=i}clone(){return new Ud(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Uv extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Gm{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Yu,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=n.array[i+s];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const cn=new O;class xi{constructor(e,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)cn.fromBufferAttribute(this,n),cn.applyMatrix4(e),this.setXYZ(n,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)cn.fromBufferAttribute(this,n),cn.applyNormalMatrix(e),this.setXYZ(n,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)cn.fromBufferAttribute(this,n),cn.transformDirection(e),this.setXYZ(n,cn.x,cn.y,cn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=Qn(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=xt(i,this.array)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=Qn(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=Qn(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=Qn(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=Qn(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array),s=xt(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new zn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new xi(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Vm extends Zr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ir;const oo=new O,sr=new O,rr=new O,or=new De,ao=new De,Wm=new It,Pa=new O,co=new O,La=new O,jf=new De,Tl=new De,Jf=new De;class Nv extends gn{constructor(e=new Vm){if(super(),this.isSprite=!0,this.type="Sprite",ir===void 0){ir=new ht;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Gm(n,5);ir.setIndex([0,1,2,0,2,3]),ir.setAttribute("position",new xi(i,3,0,!1)),ir.setAttribute("uv",new xi(i,2,3,!1))}this.geometry=ir,this.material=e,this.center=new De(.5,.5),this.count=1}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sr.setFromMatrixScale(this.matrixWorld),Wm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),rr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sr.multiplyScalar(-rr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Da(Pa.set(-.5,-.5,0),rr,o,sr,s,r),Da(co.set(.5,-.5,0),rr,o,sr,s,r),Da(La.set(.5,.5,0),rr,o,sr,s,r),jf.set(0,0),Tl.set(1,0),Jf.set(1,1);let a=e.ray.intersectTriangle(Pa,co,La,!1,oo);if(a===null&&(Da(co.set(-.5,.5,0),rr,o,sr,s,r),Tl.set(0,1),a=e.ray.intersectTriangle(Pa,La,co,!1,oo),a===null))return;const c=e.ray.origin.distanceTo(oo);c<e.near||c>e.far||n.push({distance:c,point:oo.clone(),uv:Wn.getInterpolation(oo,Pa,co,La,jf,Tl,Jf,new De),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Da(t,e,n,i,s,r){or.subVectors(t,n).addScalar(.5).multiply(i),s!==void 0?(ao.x=r*or.x-s*or.y,ao.y=s*or.x+r*or.y):ao.copy(or),t.copy(e),t.x+=ao.x,t.y+=ao.y,t.applyMatrix4(Wm)}const Al=new O,Fv=new O,Ov=new et;class $i{constructor(e=new O(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const s=Al.subVectors(i,n).cross(Fv.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(Al),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||Ov.getNormalMatrix(e),s=this.coplanarPoint(Al).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ps=new $r,Hv=new De(.5,.5),Ia=new O;class Xm{constructor(e=new $i,n=new $i,i=new $i,s=new $i,r=new $i,o=new $i){this.planes=[e,n,i,s,r,o]}set(e,n,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=gi,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],d=r[4],f=r[5],u=r[6],p=r[7],g=r[8],_=r[9],x=r[10],m=r[11],S=r[12],y=r[13],M=r[14],R=r[15];if(s[0].setComponents(l-o,p-d,m-g,R-S).normalize(),s[1].setComponents(l+o,p+d,m+g,R+S).normalize(),s[2].setComponents(l+a,p+f,m+_,R+y).normalize(),s[3].setComponents(l-a,p-f,m-_,R-y).normalize(),i)s[4].setComponents(c,u,x,M).normalize(),s[5].setComponents(l-c,p-u,m-x,R-M).normalize();else if(s[4].setComponents(l-c,p-u,m-x,R-M).normalize(),n===gi)s[5].setComponents(l+c,p+u,m+x,R+M).normalize();else if(n===Ac)s[5].setComponents(c,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ps.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);const n=Hv.distanceTo(e.center);return ps.radius=.7071067811865476+n,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){const n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(Ia.x=s.normal.x>0?e.max.x:e.min.x,Ia.y=s.normal.y>0?e.max.y:e.min.y,Ia.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Nd extends Zr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Cc=new O,wc=new O,Qf=new It,lo=new kd,ka=new $r,Rl=new O,eh=new O;class Bv extends gn{constructor(e=new ht,n=new Nd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)Cc.fromBufferAttribute(n,s-1),wc.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=Cc.distanceTo(wc);e.setAttribute("lineDistance",new rt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ka.copy(i.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,e.ray.intersectsSphere(ka)===!1)return;Qf.copy(s).invert(),lo.copy(e.ray).applyMatrix4(Qf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=p,x=g-1;_<x;_+=l){const m=d.getX(_),S=d.getX(_+1),y=za(this,e,lo,c,m,S,_);y&&n.push(y)}if(this.isLineLoop){const _=d.getX(g-1),x=d.getX(p),m=za(this,e,lo,c,_,x,g-1);m&&n.push(m)}}else{const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=p,x=g-1;_<x;_+=l){const m=za(this,e,lo,c,_,_+1,_);m&&n.push(m)}if(this.isLineLoop){const _=za(this,e,lo,c,g-1,p,g-1);_&&n.push(_)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function za(t,e,n,i,s,r,o){const a=t.geometry.attributes.position;if(Cc.fromBufferAttribute(a,s),wc.fromBufferAttribute(a,r),n.distanceSqToSegment(Cc,wc,Rl,eh)>i)return;Rl.applyMatrix4(t.matrixWorld);const l=e.ray.origin.distanceTo(Rl);if(!(l<e.near||l>e.far))return{distance:l,point:eh.clone().applyMatrix4(t.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:t}}const th=new O,nh=new O;class qm extends Bv{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let s=0,r=n.count;s<r;s+=2)th.fromBufferAttribute(n,s),nh.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+th.distanceTo(nh);e.setAttribute("lineDistance",new rt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ih extends on{constructor(e,n){super({width:e,height:n}),this.isFramebufferTexture=!0,this.magFilter=In,this.minFilter=In,this.generateMipmaps=!1,this.needsUpdate=!0}}class Gv extends on{constructor(e,n,i,s,r,o,a,c,l){super(e,n,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ym extends on{constructor(e,n,i=Ns,s,r,o,a=In,c=In,l,d=Vo,f=1){if(d!==Vo&&d!==Wo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:n,depth:f};super(u,s,r,o,a,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Id(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class Km extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Fd extends ht{constructor(e=1,n=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const d=[],f=[],u=[],p=[];let g=0;const _=[],x=i/2;let m=0;S(),o===!1&&(e>0&&y(!0),n>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new rt(f,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(p,2));function S(){const M=new O,R=new O;let C=0;const P=(n-e)/i;for(let D=0;D<=r;D++){const E=[],b=D/r,I=b*(n-e)+e;for(let F=0;F<=s;F++){const w=F/s,L=w*c+a,U=Math.sin(L),G=Math.cos(L);R.x=I*U,R.y=-b*i+x,R.z=I*G,f.push(R.x,R.y,R.z),M.set(U,P,G).normalize(),u.push(M.x,M.y,M.z),p.push(w,1-b),E.push(g++)}_.push(E)}for(let D=0;D<s;D++)for(let E=0;E<r;E++){const b=_[E][D],I=_[E+1][D],F=_[E+1][D+1],w=_[E][D+1];(e>0||E!==0)&&(d.push(b,I,w),C+=3),(n>0||E!==r-1)&&(d.push(I,F,w),C+=3)}l.addGroup(m,C,0),m+=C}function y(M){const R=g,C=new De,P=new O;let D=0;const E=M===!0?e:n,b=M===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,x*b,0),u.push(0,b,0),p.push(.5,.5),g++;const I=g;for(let F=0;F<=s;F++){const L=F/s*c+a,U=Math.cos(L),G=Math.sin(L);P.x=E*G,P.y=x*b,P.z=E*U,f.push(P.x,P.y,P.z),u.push(0,b,0),C.x=U*.5+.5,C.y=G*.5*b+.5,p.push(C.x,C.y),g++}for(let F=0;F<s;F++){const w=R+F,L=I+F;M===!0?d.push(L,L+1,w):d.push(L+1,L,w),D+=3}l.addGroup(m,D,M===!0?1:2),m+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fd(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Od extends Fd{constructor(e=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,n,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Od(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ta extends ht{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};const r=e/2,o=n/2,a=Math.floor(i),c=Math.floor(s),l=a+1,d=c+1,f=e/a,u=n/c,p=[],g=[],_=[],x=[];for(let m=0;m<d;m++){const S=m*u-o;for(let y=0;y<l;y++){const M=y*f-r;g.push(M,-S,0),_.push(0,0,1),x.push(y/a),x.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<a;S++){const y=S+l*m,M=S+l*(m+1),R=S+1+l*(m+1),C=S+1+l*m;p.push(y,M,C),p.push(M,R,C)}this.setIndex(p),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ta(e.width,e.height,e.widthSegments,e.heightSegments)}}class Hd extends ht{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const d=[],f=new O,u=new O,p=[],g=[],_=[],x=[];for(let m=0;m<=i;m++){const S=[],y=m/i;let M=0;m===0&&o===0?M=.5/n:m===i&&c===Math.PI&&(M=-.5/n);for(let R=0;R<=n;R++){const C=R/n;f.x=-e*Math.cos(s+C*r)*Math.sin(o+y*a),f.y=e*Math.cos(o+y*a),f.z=e*Math.sin(s+C*r)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),x.push(C+M,1-y),S.push(l++)}d.push(S)}for(let m=0;m<i;m++)for(let S=0;S<n;S++){const y=d[m][S+1],M=d[m][S],R=d[m+1][S],C=d[m+1][S+1];(m!==0||o>0)&&p.push(y,M,C),(m!==i-1||c<Math.PI)&&p.push(M,R,C)}this.setIndex(p),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hd(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Vv extends ht{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const n=[],i=new Set,s=new O,r=new O;if(e.index!==null){const o=e.attributes.position,a=e.index;let c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,d=c.length;l<d;++l){const f=c[l],u=f.start,p=f.count;for(let g=u,_=u+p;g<_;g+=3)for(let x=0;x<3;x++){const m=a.getX(g+x),S=a.getX(g+(x+1)%3);s.fromBufferAttribute(o,m),r.fromBufferAttribute(o,S),sh(s,r,i)===!0&&(n.push(s.x,s.y,s.z),n.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){const d=3*a+l,f=3*a+(l+1)%3;s.fromBufferAttribute(o,d),r.fromBufferAttribute(o,f),sh(s,r,i)===!0&&(n.push(s.x,s.y,s.z),n.push(r.x,r.y,r.z))}}this.setAttribute("position",new rt(n,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function sh(t,e,n){const i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`;return n.has(i)===!0||n.has(s)===!0?!1:(n.add(i),n.add(s),!0)}class Wv extends Zr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xv extends Zr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class $m extends Hm{constructor(e=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+n,c=s-n;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class qv extends ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Yv extends Gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Kv{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}class Ku extends Gm{constructor(e,n,i=1){super(e,n),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const n=super.clone(e);return n.meshPerAttribute=this.meshPerAttribute,n}toJSON(e){const n=super.toJSON(e);return n.isInstancedInterleavedBuffer=!0,n.meshPerAttribute=this.meshPerAttribute,n}}const rh=new It;class $v{constructor(e,n,i=0,s=1/0){this.ray=new kd(e,n),this.near=i,this.far=s,this.camera=null,this.layers=new zd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return rh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rh),this}intersectObject(e,n=!0,i=[]){return $u(e,this,i,n),i.sort(oh),i}intersectObjects(e,n=!0,i=[]){for(let s=0,r=e.length;s<r;s++)$u(e[s],this,i,n);return i.sort(oh),i}}function oh(t,e){return t.distance-e.distance}function $u(t,e,n,i){let s=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(s=!1),s===!0&&i===!0){const r=t.children;for(let o=0,a=r.length;o<a;o++)$u(r[o],e,n,!0)}}const ah=new O,Ua=new O,ar=new O,cr=new O,Cl=new O,Zv=new O,jv=new O;class Jv{constructor(e=new O,n=new O){this.start=e,this.end=n}set(e,n){return this.start.copy(e),this.end.copy(n),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,n){return this.delta(n).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,n){ah.subVectors(e,this.start),Ua.subVectors(this.end,this.start);const i=Ua.dot(Ua);let r=Ua.dot(ah)/i;return n&&(r=Qe(r,0,1)),r}closestPointToPoint(e,n,i){const s=this.closestPointToPointParameter(e,n);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,n=Zv,i=jv){const s=10000000000000001e-32;let r,o;const a=this.start,c=e.start,l=this.end,d=e.end;ar.subVectors(l,a),cr.subVectors(d,c),Cl.subVectors(a,c);const f=ar.dot(ar),u=cr.dot(cr),p=cr.dot(Cl);if(f<=s&&u<=s)return n.copy(a),i.copy(c),n.sub(i),n.dot(n);if(f<=s)r=0,o=p/u,o=Qe(o,0,1);else{const g=ar.dot(Cl);if(u<=s)o=0,r=Qe(-g/f,0,1);else{const _=ar.dot(cr),x=f*u-_*_;x!==0?r=Qe((_*p-g*u)/x,0,1):r=0,o=(_*r+p)/u,o<0?(o=0,r=Qe(-g/f,0,1)):o>1&&(o=1,r=Qe((_-g)/f,0,1))}}return n.copy(a).add(ar.multiplyScalar(r)),i.copy(c).add(cr.multiplyScalar(o)),n.sub(i),n.dot(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class Qv extends qm{constructor(e=10,n=10,i=4473924,s=8947848){i=new Je(i),s=new Je(s);const r=n/2,o=e/n,a=e/2,c=[],l=[];for(let u=0,p=0,g=-a;u<=n;u++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);const _=u===r?i:s;_.toArray(l,p),p+=3,_.toArray(l,p),p+=3,_.toArray(l,p),p+=3,_.toArray(l,p),p+=3}const d=new ht;d.setAttribute("position",new rt(c,3)),d.setAttribute("color",new rt(l,3));const f=new Nd({vertexColors:!0,toneMapped:!1});super(d,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function ch(t,e,n,i){const s=e_(i);switch(n){case wm:return t*e;case Lm:return t*e/s.components*s.byteLength;case wd:return t*e/s.components*s.byteLength;case Dm:return t*e*2/s.components*s.byteLength;case Pd:return t*e*2/s.components*s.byteLength;case Pm:return t*e*3/s.components*s.byteLength;case ei:return t*e*4/s.components*s.byteLength;case Ld:return t*e*4/s.components*s.byteLength;case lc:case uc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case dc:case fc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Mu:case Su:return Math.max(t,16)*Math.max(e,8)/4;case _u:case yu:return Math.max(t,8)*Math.max(e,8)/2;case Eu:case bu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Tu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Au:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ru:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Cu:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case wu:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Lu:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Du:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Iu:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case ku:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case zu:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Nu:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Fu:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Ou:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Hu:case Bu:case Gu:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Vu:case Wu:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Xu:case qu:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function e_(t){switch(t){case ii:case Tm:return{byteLength:1,components:1};case Bo:case Am:case ki:return{byteLength:2,components:1};case Rd:case Cd:return{byteLength:2,components:4};case Ns:case Ad:case Li:return{byteLength:4,components:1};case Rm:case Cm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Td}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Td);function Zm(){let t=null,e=!1,n=null,i=null;function s(r,o){n(r,o),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function t_(t){const e=new WeakMap;function n(a,c){const l=a.array,d=a.usage,f=l.byteLength,u=t.createBuffer();t.bindBuffer(c,u),t.bufferData(c,l,d),a.onUploadCallback();let p;if(l instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=t.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=t.SHORT;else if(l instanceof Uint32Array)p=t.UNSIGNED_INT;else if(l instanceof Int32Array)p=t.INT;else if(l instanceof Int8Array)p=t.BYTE;else if(l instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const d=c.array,f=c.updateRanges;if(t.bindBuffer(l,a),f.length===0)t.bufferSubData(l,0,d);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){const g=f[u],_=f[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,f[u]=_)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){const _=f[p];t.bufferSubData(l,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(t.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,n(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var n_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i_=`#ifdef USE_ALPHAHASH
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
#endif`,s_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c_=`#ifdef USE_AOMAP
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
#endif`,l_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u_=`#ifdef USE_BATCHING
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
#endif`,d_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m_=`#ifdef USE_IRIDESCENCE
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
#endif`,g_=`#ifdef USE_BUMPMAP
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
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,S_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,E_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,b_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,T_=`#define PI 3.141592653589793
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
} // validated`,A_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,R_=`vec3 transformedNormal = objectNormal;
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
#endif`,C_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D_="gl_FragColor = linearToOutputTexel( gl_FragColor );",I_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k_=`#ifdef USE_ENVMAP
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
#endif`,z_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,U_=`#ifdef USE_ENVMAP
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
#endif`,N_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F_=`#ifdef USE_ENVMAP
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
#endif`,O_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V_=`#ifdef USE_GRADIENTMAP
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
}`,W_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y_=`uniform bool receiveShadow;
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
#endif`,K_=`#ifdef USE_ENVMAP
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
#endif`,$_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q_=`PhysicalMaterial material;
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
#endif`,eM=`struct PhysicalMaterial {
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
}`,tM=`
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
#endif`,nM=`#if defined( RE_IndirectDiffuse )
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
#endif`,iM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dM=`#if defined( USE_POINTS_UV )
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
#endif`,fM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xM=`#ifdef USE_MORPHTARGETS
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
#endif`,vM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_M=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,MM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,SM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,EM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bM=`#ifdef USE_NORMALMAP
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
#endif`,TM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,AM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,RM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,CM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,PM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,LM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,DM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,UM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,NM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,FM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,HM=`float getShadowMask() {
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
}`,BM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,GM=`#ifdef USE_SKINNING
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
#endif`,VM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,WM=`#ifdef USE_SKINNING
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
#endif`,XM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,YM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,KM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$M=`#ifdef USE_TRANSMISSION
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
#endif`,ZM=`#ifdef USE_TRANSMISSION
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
#endif`,jM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ty=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ny=`uniform sampler2D t2D;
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
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`#include <common>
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
}`,cy=`#if DEPTH_PACKING == 3200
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
}`,ly=`#define DISTANCE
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
}`,uy=`#define DISTANCE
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
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`uniform float scale;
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#include <common>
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
}`,gy=`uniform vec3 diffuse;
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
}`,xy=`#define LAMBERT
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
}`,vy=`#define LAMBERT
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
}`,_y=`#define MATCAP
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
}`,My=`#define MATCAP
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
}`,yy=`#define NORMAL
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
}`,Sy=`#define NORMAL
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
}`,Ey=`#define PHONG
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
}`,by=`#define PHONG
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
}`,Ty=`#define STANDARD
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
}`,Ay=`#define STANDARD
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
}`,Ry=`#define TOON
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
}`,Cy=`#define TOON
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
}`,wy=`uniform float size;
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
}`,Py=`uniform vec3 diffuse;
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
}`,Ly=`#include <common>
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
}`,Dy=`uniform vec3 color;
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
}`,Iy=`uniform float rotation;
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
}`,ky=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:n_,alphahash_pars_fragment:i_,alphamap_fragment:s_,alphamap_pars_fragment:r_,alphatest_fragment:o_,alphatest_pars_fragment:a_,aomap_fragment:c_,aomap_pars_fragment:l_,batching_pars_vertex:u_,batching_vertex:d_,begin_vertex:f_,beginnormal_vertex:h_,bsdfs:p_,iridescence_fragment:m_,bumpmap_pars_fragment:g_,clipping_planes_fragment:x_,clipping_planes_pars_fragment:v_,clipping_planes_pars_vertex:__,clipping_planes_vertex:M_,color_fragment:y_,color_pars_fragment:S_,color_pars_vertex:E_,color_vertex:b_,common:T_,cube_uv_reflection_fragment:A_,defaultnormal_vertex:R_,displacementmap_pars_vertex:C_,displacementmap_vertex:w_,emissivemap_fragment:P_,emissivemap_pars_fragment:L_,colorspace_fragment:D_,colorspace_pars_fragment:I_,envmap_fragment:k_,envmap_common_pars_fragment:z_,envmap_pars_fragment:U_,envmap_pars_vertex:N_,envmap_physical_pars_fragment:K_,envmap_vertex:F_,fog_vertex:O_,fog_pars_vertex:H_,fog_fragment:B_,fog_pars_fragment:G_,gradientmap_pars_fragment:V_,lightmap_pars_fragment:W_,lights_lambert_fragment:X_,lights_lambert_pars_fragment:q_,lights_pars_begin:Y_,lights_toon_fragment:$_,lights_toon_pars_fragment:Z_,lights_phong_fragment:j_,lights_phong_pars_fragment:J_,lights_physical_fragment:Q_,lights_physical_pars_fragment:eM,lights_fragment_begin:tM,lights_fragment_maps:nM,lights_fragment_end:iM,logdepthbuf_fragment:sM,logdepthbuf_pars_fragment:rM,logdepthbuf_pars_vertex:oM,logdepthbuf_vertex:aM,map_fragment:cM,map_pars_fragment:lM,map_particle_fragment:uM,map_particle_pars_fragment:dM,metalnessmap_fragment:fM,metalnessmap_pars_fragment:hM,morphinstance_vertex:pM,morphcolor_vertex:mM,morphnormal_vertex:gM,morphtarget_pars_vertex:xM,morphtarget_vertex:vM,normal_fragment_begin:_M,normal_fragment_maps:MM,normal_pars_fragment:yM,normal_pars_vertex:SM,normal_vertex:EM,normalmap_pars_fragment:bM,clearcoat_normal_fragment_begin:TM,clearcoat_normal_fragment_maps:AM,clearcoat_pars_fragment:RM,iridescence_pars_fragment:CM,opaque_fragment:wM,packing:PM,premultiplied_alpha_fragment:LM,project_vertex:DM,dithering_fragment:IM,dithering_pars_fragment:kM,roughnessmap_fragment:zM,roughnessmap_pars_fragment:UM,shadowmap_pars_fragment:NM,shadowmap_pars_vertex:FM,shadowmap_vertex:OM,shadowmask_pars_fragment:HM,skinbase_vertex:BM,skinning_pars_vertex:GM,skinning_vertex:VM,skinnormal_vertex:WM,specularmap_fragment:XM,specularmap_pars_fragment:qM,tonemapping_fragment:YM,tonemapping_pars_fragment:KM,transmission_fragment:$M,transmission_pars_fragment:ZM,uv_pars_fragment:jM,uv_pars_vertex:JM,uv_vertex:QM,worldpos_vertex:ey,background_vert:ty,background_frag:ny,backgroundCube_vert:iy,backgroundCube_frag:sy,cube_vert:ry,cube_frag:oy,depth_vert:ay,depth_frag:cy,distanceRGBA_vert:ly,distanceRGBA_frag:uy,equirect_vert:dy,equirect_frag:fy,linedashed_vert:hy,linedashed_frag:py,meshbasic_vert:my,meshbasic_frag:gy,meshlambert_vert:xy,meshlambert_frag:vy,meshmatcap_vert:_y,meshmatcap_frag:My,meshnormal_vert:yy,meshnormal_frag:Sy,meshphong_vert:Ey,meshphong_frag:by,meshphysical_vert:Ty,meshphysical_frag:Ay,meshtoon_vert:Ry,meshtoon_frag:Cy,points_vert:wy,points_frag:Py,shadow_vert:Ly,shadow_frag:Dy,sprite_vert:Iy,sprite_frag:ky},xe={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Sn={basic:{uniforms:un([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:un([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Je(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:un([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:un([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:un([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Je(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:un([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:un([xe.points,xe.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:un([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:un([xe.common,xe.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:un([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:un([xe.sprite,xe.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:un([xe.common,xe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:un([xe.lights,xe.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Sn.physical={uniforms:un([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const Na={r:0,b:0,g:0},ms=new si,zy=new It;function Uy(t,e,n,i,s,r,o){const a=new Je(0);let c=r===!0?0:1,l,d,f=null,u=0,p=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?n:e).get(M)),M}function _(y){let M=!1;const R=g(y);R===null?m(a,c):R&&R.isColor&&(m(R,1),M=!0);const C=t.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(y,M){const R=g(M);R&&(R.isCubeTexture||R.mapping===Gc)?(d===void 0&&(d=new Ut(new ea(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Br(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),ms.copy(M.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),d.material.uniforms.envMap.value=R,d.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(zy.makeRotationFromEuler(ms)),d.material.toneMapped=ft.getTransfer(R.colorSpace)!==Mt,(f!==R||u!==R.version||p!==t.toneMapping)&&(d.material.needsUpdate=!0,f=R,u=R.version,p=t.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Ut(new ta(2,2),new pn({name:"BackgroundMaterial",uniforms:Br(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ft.getTransfer(R.colorSpace)!==Mt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||u!==R.version||p!==t.toneMapping)&&(l.material.needsUpdate=!0,f=R,u=R.version,p=t.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(Na,Om(t)),i.buffers.color.setClear(Na.r,Na.g,Na.b,M,o)}function S(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),c=M,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:_,addToRenderList:x,dispose:S}}function Ny(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(b,I,F,w,L){let U=!1;const G=f(w,F,I);r!==G&&(r=G,l(r.object)),U=p(b,w,F,L),U&&g(b,w,F,L),L!==null&&e.update(L,t.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,M(b,I,F,w),L!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return t.createVertexArray()}function l(b){return t.bindVertexArray(b)}function d(b){return t.deleteVertexArray(b)}function f(b,I,F){const w=F.wireframe===!0;let L=i[b.id];L===void 0&&(L={},i[b.id]=L);let U=L[I.id];U===void 0&&(U={},L[I.id]=U);let G=U[w];return G===void 0&&(G=u(c()),U[w]=G),G}function u(b){const I=[],F=[],w=[];for(let L=0;L<n;L++)I[L]=0,F[L]=0,w[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:w,object:b,attributes:{},index:null}}function p(b,I,F,w){const L=r.attributes,U=I.attributes;let G=0;const K=F.getAttributes();for(const V in K)if(K[V].location>=0){const te=L[V];let fe=U[V];if(fe===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(fe=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(fe=b.instanceColor)),te===void 0||te.attribute!==fe||fe&&te.data!==fe.data)return!0;G++}return r.attributesNum!==G||r.index!==w}function g(b,I,F,w){const L={},U=I.attributes;let G=0;const K=F.getAttributes();for(const V in K)if(K[V].location>=0){let te=U[V];te===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(te=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(te=b.instanceColor));const fe={};fe.attribute=te,te&&te.data&&(fe.data=te.data),L[V]=fe,G++}r.attributes=L,r.attributesNum=G,r.index=w}function _(){const b=r.newAttributes;for(let I=0,F=b.length;I<F;I++)b[I]=0}function x(b){m(b,0)}function m(b,I){const F=r.newAttributes,w=r.enabledAttributes,L=r.attributeDivisors;F[b]=1,w[b]===0&&(t.enableVertexAttribArray(b),w[b]=1),L[b]!==I&&(t.vertexAttribDivisor(b,I),L[b]=I)}function S(){const b=r.newAttributes,I=r.enabledAttributes;for(let F=0,w=I.length;F<w;F++)I[F]!==b[F]&&(t.disableVertexAttribArray(F),I[F]=0)}function y(b,I,F,w,L,U,G){G===!0?t.vertexAttribIPointer(b,I,F,L,U):t.vertexAttribPointer(b,I,F,w,L,U)}function M(b,I,F,w){_();const L=w.attributes,U=F.getAttributes(),G=I.defaultAttributeValues;for(const K in U){const V=U[K];if(V.location>=0){let ie=L[K];if(ie===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(ie=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(ie=b.instanceColor)),ie!==void 0){const te=ie.normalized,fe=ie.itemSize,Se=e.get(ie);if(Se===void 0)continue;const Xe=Se.buffer,$=Se.type,Q=Se.bytesPerElement,W=$===t.INT||$===t.UNSIGNED_INT||ie.gpuType===Ad;if(ie.isInterleavedBufferAttribute){const J=ie.data,re=J.stride,Ae=ie.offset;if(J.isInstancedInterleavedBuffer){for(let ge=0;ge<V.locationSize;ge++)m(V.location+ge,J.meshPerAttribute);b.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ge=0;ge<V.locationSize;ge++)x(V.location+ge);t.bindBuffer(t.ARRAY_BUFFER,Xe);for(let ge=0;ge<V.locationSize;ge++)y(V.location+ge,fe/V.locationSize,$,te,re*Q,(Ae+fe/V.locationSize*ge)*Q,W)}else{if(ie.isInstancedBufferAttribute){for(let J=0;J<V.locationSize;J++)m(V.location+J,ie.meshPerAttribute);b.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let J=0;J<V.locationSize;J++)x(V.location+J);t.bindBuffer(t.ARRAY_BUFFER,Xe);for(let J=0;J<V.locationSize;J++)y(V.location+J,fe/V.locationSize,$,te,fe*Q,fe/V.locationSize*J*Q,W)}}else if(G!==void 0){const te=G[K];if(te!==void 0)switch(te.length){case 2:t.vertexAttrib2fv(V.location,te);break;case 3:t.vertexAttrib3fv(V.location,te);break;case 4:t.vertexAttrib4fv(V.location,te);break;default:t.vertexAttrib1fv(V.location,te)}}}}S()}function R(){D();for(const b in i){const I=i[b];for(const F in I){const w=I[F];for(const L in w)d(w[L].object),delete w[L];delete I[F]}delete i[b]}}function C(b){if(i[b.id]===void 0)return;const I=i[b.id];for(const F in I){const w=I[F];for(const L in w)d(w[L].object),delete w[L];delete I[F]}delete i[b.id]}function P(b){for(const I in i){const F=i[I];if(F[b.id]===void 0)continue;const w=F[b.id];for(const L in w)d(w[L].object),delete w[L];delete F[b.id]}}function D(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:x,disableUnusedAttributes:S}}function Fy(t,e,n){let i;function s(l){i=l}function r(l,d){t.drawArrays(i,l,d),n.update(d,i,1)}function o(l,d,f){f!==0&&(t.drawArraysInstanced(i,l,d,f),n.update(d,i,f))}function a(l,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,f);let p=0;for(let g=0;g<f;g++)p+=d[g];n.update(p,i,1)}function c(l,d,f,u){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],d[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,d,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=d[_]*u[_];n.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Oy(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==ei&&i.convert(P)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const D=P===ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==ii&&i.convert(P)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Li&&!D)}function c(P){if(P==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const f=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),x=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),S=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,C=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:R,maxSamples:C}}function Hy(t){const e=this;let n=null,i=0,s=!1,r=!1;const o=new $i,a=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){n=d(f,u,0)},this.setState=function(f,u,p){const g=f.clippingPlanes,_=f.clipIntersection,x=f.clipShadows,m=t.get(f);if(!s||g===null||g.length===0||r&&!x)r?d(null):l();else{const S=r?0:i,y=S*4;let M=m.clippingState||null;c.value=M,M=d(g,u,y,p);for(let R=0;R!==y;++R)M[R]=n[R];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,u,p,g){const _=f!==null?f.length:0;let x=null;if(_!==0){if(x=c.value,g!==!0||x===null){const m=p+_*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<m)&&(x=new Float32Array(m));for(let y=0,M=p;y!==_;++y,M+=4)o.copy(f[y]).applyMatrix4(S,a),o.normal.toArray(x,M),x[M+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}function By(t){let e=new WeakMap;function n(o,a){return a===mu?o.mapping=Fr:a===gu&&(o.mapping=Or),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===mu||a===gu)if(e.has(o)){const c=e.get(o).texture;return n(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new kv(c.height);return l.fromEquirectangularTexture(t,o),e.set(o,l),o.addEventListener("dispose",s),n(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const _r=4,lh=[.125,.215,.35,.446,.526,.582],ys=20,wl=new $m,uh=new Je;let Pl=null,Ll=0,Dl=0,Il=!1;const _s=(1+Math.sqrt(5))/2,lr=1/_s,dh=[new O(-_s,lr,0),new O(_s,lr,0),new O(-lr,0,_s),new O(lr,0,_s),new O(0,_s,-lr),new O(0,_s,lr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Gy=new O;class fh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,s=100,r={}){const{size:o=256,position:a=Gy}=r;Pl=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pl,Ll,Dl),this._renderer.xr.enabled=Il,e.scissorTest=!1,Fa(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Fr||e.mapping===Or?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pl=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:mi,minFilter:mi,generateMipmaps:!1,type:ki,format:ei,colorSpace:Hr,depthBuffer:!1},s=hh(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hh(e,n,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vy(r)),this._blurMaterial=Wy(r,e,n)}return s}_compileMaterial(e){const n=new Ut(this._lodPlanes[0],e);this._renderer.compile(n,wl)}_sceneToCubeUV(e,n,i,s,r){const c=new Gn(90,1,n,i),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(uh),f.toneMapping=is,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const _=new qn({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),x=new Ut(new ea,_);let m=!1;const S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,m=!0):(_.color.copy(uh),m=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[y],r.y,r.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[y]));const R=this._cubeSize;Fa(s,M*R,y>2?R:0,R,R),f.setRenderTarget(s),m&&f.render(x,c),f.render(e,c)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=p,f.autoClear=u,e.background=S}_textureToCubeUV(e,n){const i=this._renderer,s=e.mapping===Fr||e.mapping===Or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ph());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Fa(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(o,wl)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dh[(s-r-1)%dh.length];this._blur(e,r-1,r,o,a)}n.autoClear=i}_blur(e,n,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new Ut(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ys-1),_=r/g,x=isFinite(r)?1+Math.floor(d*_):ys;x>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ys}`);const m=[];let S=0;for(let P=0;P<ys;++P){const D=P/_,E=Math.exp(-D*D/2);m.push(E),P===0?S+=E:P<x&&(S+=2*E)}for(let P=0;P<m.length;P++)m[P]=m[P]/S;u.envMap.value=e.texture,u.samples.value=x,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-i;const M=this._sizeLods[s],R=3*M*(s>y-_r?s-y+_r:0),C=4*(this._cubeSize-M);Fa(n,R,C,3*M,2*M),c.setRenderTarget(n),c.render(f,wl)}}function Vy(t){const e=[],n=[],i=[];let s=t;const r=t-_r+1+lh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);n.push(a);let c=1/a;o>t-_r?c=lh[o-t+_r-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),d=-l,f=1+l,u=[d,d,f,d,f,f,d,d,f,f,d,f],p=6,g=6,_=3,x=2,m=1,S=new Float32Array(_*g*p),y=new Float32Array(x*g*p),M=new Float32Array(m*g*p);for(let C=0;C<p;C++){const P=C%3*2/3-1,D=C>2?0:-1,E=[P,D,0,P+2/3,D,0,P+2/3,D+1,0,P,D,0,P+2/3,D+1,0,P,D+1,0];S.set(E,_*g*C),y.set(u,x*g*C);const b=[C,C,C,C,C,C];M.set(b,m*g*C)}const R=new ht;R.setAttribute("position",new zn(S,_)),R.setAttribute("uv",new zn(y,x)),R.setAttribute("faceIndex",new zn(M,m)),e.push(R),s>_r&&s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function hh(t,e,n){const i=new kn(t,e,n);return i.texture.mapping=Gc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fa(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function Wy(t,e,n){const i=new Float32Array(ys),s=new O(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bd(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function ph(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bd(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function mh(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Bd(){return`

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
	`}function Xy(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===mu||c===gu,d=c===Fr||c===Or;if(l||d){let f=e.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return n===null&&(n=new fh(t)),f=l?n.fromEquirectangular(a,f):n.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return l&&p&&p.height>0||d&&p&&s(p)?(n===null&&(n=new fh(t)),f=l?n.fromEquirectangular(a):n.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function qy(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&qo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Yy(t,e,n,i){const s={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];const p=r.get(u);p&&(e.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,n.memory.geometries++),u}function c(f){const u=f.attributes;for(const p in u)e.update(u[p],t.ARRAY_BUFFER)}function l(f){const u=[],p=f.index,g=f.attributes.position;let _=0;if(p!==null){const S=p.array;_=p.version;for(let y=0,M=S.length;y<M;y+=3){const R=S[y+0],C=S[y+1],P=S[y+2];u.push(R,C,C,P,P,R)}}else if(g!==void 0){const S=g.array;_=g.version;for(let y=0,M=S.length/3-1;y<M;y+=3){const R=y+0,C=y+1,P=y+2;u.push(R,C,C,P,P,R)}}else return;const x=new(km(u)?Fm:Nm)(u,1);x.version=_;const m=r.get(f);m&&e.remove(m),r.set(f,x)}function d(f){const u=r.get(f);if(u){const p=f.index;p!==null&&u.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:d}}function Ky(t,e,n){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,p){t.drawElements(i,p,r,u*o),n.update(p,i,1)}function l(u,p,g){g!==0&&(t.drawElementsInstanced(i,p,r,u*o,g),n.update(p,i,g))}function d(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,g);let x=0;for(let m=0;m<g;m++)x+=p[m];n.update(x,i,1)}function f(u,p,g,_){if(g===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<u.length;m++)l(u[m]/o,p[m],_[m]);else{x.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,_,0,g);let m=0;for(let S=0;S<g;S++)m+=p[S]*_[S];n.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function $y(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Zy(t,e,n){const i=new WeakMap,s=new Tt;function r(o,a,c){const l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0;let u=i.get(a);if(u===void 0||u.count!==f){let E=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let y=0;p===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let M=a.attributes.position.count*y,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const C=new Float32Array(M*R*4*f),P=new zm(C,M,R,f);P.type=Li,P.needsUpdate=!0;const D=y*4;for(let b=0;b<f;b++){const I=x[b],F=m[b],w=S[b],L=M*R*4*b;for(let U=0;U<I.count;U++){const G=U*D;p===!0&&(s.fromBufferAttribute(I,U),C[L+G+0]=s.x,C[L+G+1]=s.y,C[L+G+2]=s.z,C[L+G+3]=0),g===!0&&(s.fromBufferAttribute(F,U),C[L+G+4]=s.x,C[L+G+5]=s.y,C[L+G+6]=s.z,C[L+G+7]=0),_===!0&&(s.fromBufferAttribute(w,U),C[L+G+8]=s.x,C[L+G+9]=s.y,C[L+G+10]=s.z,C[L+G+11]=w.itemSize===4?s.w:1)}}u={count:f,texture:P,size:new De(M,R)},i.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];const g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(t,"morphTargetBaseInfluence",g),c.getUniforms().setValue(t,"morphTargetInfluences",l)}c.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function jy(t,e,n,i){let s=new WeakMap;function r(c){const l=i.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:r,dispose:o}}const jm=new on,gh=new Ym(1,1),Jm=new zm,Qm=new vv,e0=new Bm,xh=[],vh=[],_h=new Float32Array(16),Mh=new Float32Array(9),yh=new Float32Array(4);function jr(t,e,n){const i=t[0];if(i<=0||i>0)return t;const s=e*n;let r=xh[s];if(r===void 0&&(r=new Float32Array(s),xh[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function qt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Yt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Vc(t,e){let n=vh[e];n===void 0&&(n=new Int32Array(e),vh[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Jy(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function Qy(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(qt(n,e))return;t.uniform2fv(this.addr,e),Yt(n,e)}}function eS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(qt(n,e))return;t.uniform3fv(this.addr,e),Yt(n,e)}}function tS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(qt(n,e))return;t.uniform4fv(this.addr,e),Yt(n,e)}}function nS(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(qt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Yt(n,e)}else{if(qt(n,i))return;yh.set(i),t.uniformMatrix2fv(this.addr,!1,yh),Yt(n,i)}}function iS(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(qt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Yt(n,e)}else{if(qt(n,i))return;Mh.set(i),t.uniformMatrix3fv(this.addr,!1,Mh),Yt(n,i)}}function sS(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(qt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Yt(n,e)}else{if(qt(n,i))return;_h.set(i),t.uniformMatrix4fv(this.addr,!1,_h),Yt(n,i)}}function rS(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function oS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(qt(n,e))return;t.uniform2iv(this.addr,e),Yt(n,e)}}function aS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(qt(n,e))return;t.uniform3iv(this.addr,e),Yt(n,e)}}function cS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(qt(n,e))return;t.uniform4iv(this.addr,e),Yt(n,e)}}function lS(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function uS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(qt(n,e))return;t.uniform2uiv(this.addr,e),Yt(n,e)}}function dS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(qt(n,e))return;t.uniform3uiv(this.addr,e),Yt(n,e)}}function fS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(qt(n,e))return;t.uniform4uiv(this.addr,e),Yt(n,e)}}function hS(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?(gh.compareFunction=Im,r=gh):r=jm,n.setTexture2D(e||r,s)}function pS(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||Qm,s)}function mS(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||e0,s)}function gS(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||Jm,s)}function xS(t){switch(t){case 5126:return Jy;case 35664:return Qy;case 35665:return eS;case 35666:return tS;case 35674:return nS;case 35675:return iS;case 35676:return sS;case 5124:case 35670:return rS;case 35667:case 35671:return oS;case 35668:case 35672:return aS;case 35669:case 35673:return cS;case 5125:return lS;case 36294:return uS;case 36295:return dS;case 36296:return fS;case 35678:case 36198:case 36298:case 36306:case 35682:return hS;case 35679:case 36299:case 36307:return pS;case 35680:case 36300:case 36308:case 36293:return mS;case 36289:case 36303:case 36311:case 36292:return gS}}function vS(t,e){t.uniform1fv(this.addr,e)}function _S(t,e){const n=jr(e,this.size,2);t.uniform2fv(this.addr,n)}function MS(t,e){const n=jr(e,this.size,3);t.uniform3fv(this.addr,n)}function yS(t,e){const n=jr(e,this.size,4);t.uniform4fv(this.addr,n)}function SS(t,e){const n=jr(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function ES(t,e){const n=jr(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function bS(t,e){const n=jr(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function TS(t,e){t.uniform1iv(this.addr,e)}function AS(t,e){t.uniform2iv(this.addr,e)}function RS(t,e){t.uniform3iv(this.addr,e)}function CS(t,e){t.uniform4iv(this.addr,e)}function wS(t,e){t.uniform1uiv(this.addr,e)}function PS(t,e){t.uniform2uiv(this.addr,e)}function LS(t,e){t.uniform3uiv(this.addr,e)}function DS(t,e){t.uniform4uiv(this.addr,e)}function IS(t,e,n){const i=this.cache,s=e.length,r=Vc(n,s);qt(i,r)||(t.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)n.setTexture2D(e[o]||jm,r[o])}function kS(t,e,n){const i=this.cache,s=e.length,r=Vc(n,s);qt(i,r)||(t.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)n.setTexture3D(e[o]||Qm,r[o])}function zS(t,e,n){const i=this.cache,s=e.length,r=Vc(n,s);qt(i,r)||(t.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)n.setTextureCube(e[o]||e0,r[o])}function US(t,e,n){const i=this.cache,s=e.length,r=Vc(n,s);qt(i,r)||(t.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||Jm,r[o])}function NS(t){switch(t){case 5126:return vS;case 35664:return _S;case 35665:return MS;case 35666:return yS;case 35674:return SS;case 35675:return ES;case 35676:return bS;case 5124:case 35670:return TS;case 35667:case 35671:return AS;case 35668:case 35672:return RS;case 35669:case 35673:return CS;case 5125:return wS;case 36294:return PS;case 36295:return LS;case 36296:return DS;case 35678:case 36198:case 36298:case 36306:case 35682:return IS;case 35679:case 36299:case 36307:return kS;case 35680:case 36300:case 36308:case 36293:return zS;case 36289:case 36303:case 36311:case 36292:return US}}class FS{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=xS(n.type)}}class OS{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=NS(n.type)}}class HS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,n[a.id],i)}}}const kl=/(\w+)(\])?(\[|\.)?/g;function Sh(t,e){t.seq.push(e),t.map[e.id]=e}function BS(t,e,n){const i=t.name,s=i.length;for(kl.lastIndex=0;;){const r=kl.exec(i),o=kl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Sh(n,l===void 0?new FS(a,t,e):new OS(a,t,e));break}else{let f=n.map[a];f===void 0&&(f=new HS(a),Sh(n,f)),n=f}}}class hc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(n,s),o=e.getUniformLocation(n,r.name);BS(r,o,this)}}setValue(e,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){const s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,o=n.length;r!==o;++r){const a=n[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,n){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in n&&i.push(o)}return i}}function Eh(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const GS=37297;let VS=0;function WS(t,e){const n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const bh=new et;function XS(t){ft._getMatrix(bh,ft.workingColorSpace,t);const e=`mat3( ${bh.elements.map(n=>n.toFixed(4))} )`;switch(ft.getTransfer(t)){case Tc:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Th(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+WS(t.getShaderSource(e),a)}else return r}function qS(t,e){const n=XS(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function YS(t,e){let n;switch(e){case wx:n="Linear";break;case Px:n="Reinhard";break;case Lx:n="Cineon";break;case Dx:n="ACESFilmic";break;case kx:n="AgX";break;case zx:n="Neutral";break;case Ix:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Oa=new O;function KS(){ft.getLuminanceCoefficients(Oa);const t=Oa.x.toFixed(4),e=Oa.y.toFixed(4),n=Oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $S(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function ZS(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function jS(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=t.getActiveAttrib(e,s),o=r.name;let a=1;r.type===t.FLOAT_MAT2&&(a=2),r.type===t.FLOAT_MAT3&&(a=3),r.type===t.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function So(t){return t!==""}function Ah(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rh(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const JS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(t){return t.replace(JS,eE)}const QS=new Map;function eE(t,e){let n=tt[e];if(n===void 0){const i=QS.get(e);if(i!==void 0)n=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Zu(n)}const tE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ch(t){return t.replace(tE,nE)}function nE(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wh(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function iE(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Sm?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===cx?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Ri&&(e="SHADOWMAP_TYPE_VSM"),e}function sE(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Fr:case Or:e="ENVMAP_TYPE_CUBE";break;case Gc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function rE(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===Or&&(e="ENVMAP_MODE_REFRACTION"),e}function oE(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Em:e="ENVMAP_BLENDING_MULTIPLY";break;case Rx:e="ENVMAP_BLENDING_MIX";break;case Cx:e="ENVMAP_BLENDING_ADD";break}return e}function aE(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function cE(t,e,n,i){const s=t.getContext(),r=n.defines;let o=n.vertexShader,a=n.fragmentShader;const c=iE(n),l=sE(n),d=rE(n),f=oE(n),u=aE(n),p=$S(n),g=ZS(r),_=s.createProgram();let x,m,S=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(So).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(So).join(`
`),m.length>0&&(m+=`
`)):(x=[wh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),m=[wh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+d:"",n.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==is?"#define TONE_MAPPING":"",n.toneMapping!==is?tt.tonemapping_pars_fragment:"",n.toneMapping!==is?YS("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,qS("linearToOutputTexel",n.outputColorSpace),KS(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(So).join(`
`)),o=Zu(o),o=Ah(o,n),o=Rh(o,n),a=Zu(a),a=Ah(a,n),a=Rh(a,n),o=Ch(o),a=Ch(a),n.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",n.glslVersion===Df?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=S+x+o,M=S+m+a,R=Eh(s,s.VERTEX_SHADER,y),C=Eh(s,s.FRAGMENT_SHADER,M);s.attachShader(_,R),s.attachShader(_,C),n.index0AttributeName!==void 0?s.bindAttribLocation(_,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(I){if(t.debug.checkShaderErrors){const F=s.getProgramInfoLog(_)||"",w=s.getShaderInfoLog(R)||"",L=s.getShaderInfoLog(C)||"",U=F.trim(),G=w.trim(),K=L.trim();let V=!0,ie=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,_,R,C);else{const te=Th(s,R,"vertex"),fe=Th(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+te+`
`+fe)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(G===""||K==="")&&(ie=!1);ie&&(I.diagnostics={runnable:V,programLog:U,vertexShader:{log:G,prefix:x},fragmentShader:{log:K,prefix:m}})}s.deleteShader(R),s.deleteShader(C),D=new hc(s,_),E=jS(s,_)}let D;this.getUniforms=function(){return D===void 0&&P(this),D};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let b=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,GS)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=VS++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=C,this}let lE=0;class uE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new dE(e),n.set(e,i)),i}}class dE{constructor(e){this.id=lE++,this.code=e,this.usedTimes=0}}function fE(t,e,n,i,s,r,o){const a=new zd,c=new uE,l=new Set,d=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function x(E,b,I,F,w){const L=F.fog,U=w.geometry,G=E.isMeshStandardMaterial?F.environment:null,K=(E.isMeshStandardMaterial?n:e).get(E.envMap||G),V=K&&K.mapping===Gc?K.image.height:null,ie=g[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const te=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,fe=te!==void 0?te.length:0;let Se=0;U.morphAttributes.position!==void 0&&(Se=1),U.morphAttributes.normal!==void 0&&(Se=2),U.morphAttributes.color!==void 0&&(Se=3);let Xe,$,Q,W;if(ie){const mt=Sn[ie];Xe=mt.vertexShader,$=mt.fragmentShader}else Xe=E.vertexShader,$=E.fragmentShader,c.update(E),Q=c.getVertexShaderID(E),W=c.getFragmentShaderID(E);const J=t.getRenderTarget(),re=t.state.buffers.depth.getReversed(),Ae=w.isInstancedMesh===!0,ge=w.isBatchedMesh===!0,Ie=!!E.map,at=!!E.matcap,z=!!K,ct=!!E.aoMap,Ve=!!E.lightMap,Ue=!!E.bumpMap,Ce=!!E.normalMap,St=!!E.displacementMap,we=!!E.emissiveMap,Ke=!!E.metalnessMap,Ft=!!E.roughnessMap,Pt=E.anisotropy>0,h=E.clearcoat>0,v=E.dispersion>0,A=E.iridescence>0,N=E.sheen>0,X=E.transmission>0,H=Pt&&!!E.anisotropyMap,se=h&&!!E.clearcoatMap,ee=h&&!!E.clearcoatNormalMap,he=h&&!!E.clearcoatRoughnessMap,ye=A&&!!E.iridescenceMap,oe=A&&!!E.iridescenceThicknessMap,_e=N&&!!E.sheenColorMap,ke=N&&!!E.sheenRoughnessMap,Re=!!E.specularMap,pe=!!E.specularColorMap,We=!!E.specularIntensityMap,B=X&&!!E.transmissionMap,ce=X&&!!E.thicknessMap,me=!!E.gradientMap,Ee=!!E.alphaMap,ae=E.alphaTest>0,ne=!!E.alphaHash,Le=!!E.extensions;let $e=is;E.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&($e=t.toneMapping);const Et={shaderID:ie,shaderType:E.type,shaderName:E.name,vertexShader:Xe,fragmentShader:$,defines:E.defines,customVertexShaderID:Q,customFragmentShaderID:W,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:ge,batchingColor:ge&&w._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&w.instanceColor!==null,instancingMorph:Ae&&w.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:J===null?t.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Hr,alphaToCoverage:!!E.alphaToCoverage,map:Ie,matcap:at,envMap:z,envMapMode:z&&K.mapping,envMapCubeUVHeight:V,aoMap:ct,lightMap:Ve,bumpMap:Ue,normalMap:Ce,displacementMap:u&&St,emissiveMap:we,normalMapObjectSpace:Ce&&E.normalMapType===Hx,normalMapTangentSpace:Ce&&E.normalMapType===Ox,metalnessMap:Ke,roughnessMap:Ft,anisotropy:Pt,anisotropyMap:H,clearcoat:h,clearcoatMap:se,clearcoatNormalMap:ee,clearcoatRoughnessMap:he,dispersion:v,iridescence:A,iridescenceMap:ye,iridescenceThicknessMap:oe,sheen:N,sheenColorMap:_e,sheenRoughnessMap:ke,specularMap:Re,specularColorMap:pe,specularIntensityMap:We,transmission:X,transmissionMap:B,thicknessMap:ce,gradientMap:me,opaque:E.transparent===!1&&E.blending===Rr&&E.alphaToCoverage===!1,alphaMap:Ee,alphaTest:ae,alphaHash:ne,combine:E.combine,mapUv:Ie&&_(E.map.channel),aoMapUv:ct&&_(E.aoMap.channel),lightMapUv:Ve&&_(E.lightMap.channel),bumpMapUv:Ue&&_(E.bumpMap.channel),normalMapUv:Ce&&_(E.normalMap.channel),displacementMapUv:St&&_(E.displacementMap.channel),emissiveMapUv:we&&_(E.emissiveMap.channel),metalnessMapUv:Ke&&_(E.metalnessMap.channel),roughnessMapUv:Ft&&_(E.roughnessMap.channel),anisotropyMapUv:H&&_(E.anisotropyMap.channel),clearcoatMapUv:se&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:ee&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:ke&&_(E.sheenRoughnessMap.channel),specularMapUv:Re&&_(E.specularMap.channel),specularColorMapUv:pe&&_(E.specularColorMap.channel),specularIntensityMapUv:We&&_(E.specularIntensityMap.channel),transmissionMapUv:B&&_(E.transmissionMap.channel),thicknessMapUv:ce&&_(E.thicknessMap.channel),alphaMapUv:Ee&&_(E.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ce||Pt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!U.attributes.uv&&(Ie||Ee),fog:!!L,useFog:E.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:re,skinning:w.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Se,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:$e,decodeVideoTexture:Ie&&E.map.isVideoTexture===!0&&ft.getTransfer(E.map.colorSpace)===Mt,decodeVideoTextureEmissive:we&&E.emissiveMap.isVideoTexture===!0&&ft.getTransfer(E.emissiveMap.colorSpace)===Mt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===hn,flipSided:E.side===mn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Le&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&E.extensions.multiDraw===!0||ge)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function m(E){const b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(const I in E.defines)b.push(I),b.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(S(b,E),y(b,E),b.push(t.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function S(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function y(E,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){const b=g[E.type];let I;if(b){const F=Sn[b];I=Gr.clone(F.uniforms)}else I=E.uniforms;return I}function R(E,b){let I;for(let F=0,w=d.length;F<w;F++){const L=d[F];if(L.cacheKey===b){I=L,++I.usedTimes;break}}return I===void 0&&(I=new cE(t,b,E,r),d.push(I)),I}function C(E){if(--E.usedTimes===0){const b=d.indexOf(E);d[b]=d[d.length-1],d.pop(),E.destroy()}}function P(E){c.remove(E)}function D(){c.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:M,acquireProgram:R,releaseProgram:C,releaseShaderCache:P,programs:d,dispose:D}}function hE(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function s(o,a,c){t.get(o)[a]=c}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function pE(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Ph(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Lh(){const t=[];let e=0;const n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(f,u,p,g,_,x){let m=t[e];return m===void 0?(m={id:f.id,object:f,geometry:u,material:p,groupOrder:g,renderOrder:f.renderOrder,z:_,group:x},t[e]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=p,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=_,m.group=x),e++,m}function a(f,u,p,g,_,x){const m=o(f,u,p,g,_,x);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):n.push(m)}function c(f,u,p,g,_,x){const m=o(f,u,p,g,_,x);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):n.unshift(m)}function l(f,u){n.length>1&&n.sort(f||pE),i.length>1&&i.sort(u||Ph),s.length>1&&s.sort(u||Ph)}function d(){for(let f=e,u=t.length;f<u;f++){const p=t[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:d,sort:l}}function mE(){let t=new WeakMap;function e(i,s){const r=t.get(i);let o;return r===void 0?(o=new Lh,t.set(i,[o])):s>=r.length?(o=new Lh,r.push(o)):o=r[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function gE(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new O,color:new Je};break;case"SpotLight":n={position:new O,direction:new O,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new Je,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":n={color:new Je,position:new O,halfWidth:new O,halfHeight:new O};break}return t[e.id]=n,n}}}function xE(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let vE=0;function _E(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function ME(t){const e=new gE,n=xE(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);const s=new O,r=new It,o=new It;function a(l){let d=0,f=0,u=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let p=0,g=0,_=0,x=0,m=0,S=0,y=0,M=0,R=0,C=0,P=0;l.sort(_E);for(let E=0,b=l.length;E<b;E++){const I=l[E],F=I.color,w=I.intensity,L=I.distance,U=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=F.r*w,f+=F.g*w,u+=F.b*w;else if(I.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(I.sh.coefficients[G],w);P++}else if(I.isDirectionalLight){const G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const K=I.shadow,V=n.get(I);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=U,i.directionalShadowMatrix[p]=I.shadow.matrix,S++}i.directional[p]=G,p++}else if(I.isSpotLight){const G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(F).multiplyScalar(w),G.distance=L,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,i.spot[_]=G;const K=I.shadow;if(I.map&&(i.spotLightMap[R]=I.map,R++,K.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[_]=K.matrix,I.castShadow){const V=n.get(I);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,i.spotShadow[_]=V,i.spotShadowMap[_]=U,M++}_++}else if(I.isRectAreaLight){const G=e.get(I);G.color.copy(F).multiplyScalar(w),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),i.rectArea[x]=G,x++}else if(I.isPointLight){const G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){const K=I.shadow,V=n.get(I);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=I.shadow.matrix,y++}i.point[g]=G,g++}else if(I.isHemisphereLight){const G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(w),G.groundColor.copy(I.groundColor).multiplyScalar(w),i.hemi[m]=G,m++}}x>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=u;const D=i.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==x||D.hemiLength!==m||D.numDirectionalShadows!==S||D.numPointShadows!==y||D.numSpotShadows!==M||D.numSpotMaps!==R||D.numLightProbes!==P)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=x,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=M+R-C,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=P,D.directionalLength=p,D.pointLength=g,D.spotLength=_,D.rectAreaLength=x,D.hemiLength=m,D.numDirectionalShadows=S,D.numPointShadows=y,D.numSpotShadows=M,D.numSpotMaps=R,D.numLightProbes=P,i.version=vE++)}function c(l,d){let f=0,u=0,p=0,g=0,_=0;const x=d.matrixWorldInverse;for(let m=0,S=l.length;m<S;m++){const y=l[m];if(y.isDirectionalLight){const M=i.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),f++}else if(y.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),p++}else if(y.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const M=i.point[u];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),u++}else if(y.isHemisphereLight){const M=i.hemi[_];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(x),_++}}}return{setup:a,setupView:c,state:i}}function Dh(t){const e=new ME(t),n=[],i=[];function s(d){l.camera=d,n.length=0,i.length=0}function r(d){n.push(d)}function o(d){i.push(d)}function a(){e.setup(n)}function c(d){e.setupView(n,d)}const l={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function yE(t){let e=new WeakMap;function n(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Dh(t),e.set(s,[a])):r>=o.length?(a=new Dh(t),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const SE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,EE=`uniform sampler2D shadow_pass;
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
}`;function bE(t,e,n){let i=new Xm;const s=new De,r=new De,o=new Tt,a=new Wv({depthPacking:Fx}),c=new Xv,l={},d=n.maxTextureSize,f={[rs]:mn,[mn]:rs,[hn]:hn},u=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:SE,fragmentShader:EE}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new ht;g.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ut(g,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sm;let m=this.type;this.render=function(C,P,D){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;const E=t.getRenderTarget(),b=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),F=t.state;F.setBlending(Ii),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const w=m!==Ri&&this.type===Ri,L=m===Ri&&this.type!==Ri;for(let U=0,G=C.length;U<G;U++){const K=C[U],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const ie=V.getFrameExtents();if(s.multiply(ie),r.copy(V.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ie.x),s.x=r.x*ie.x,V.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ie.y),s.y=r.y*ie.y,V.mapSize.y=r.y)),V.map===null||w===!0||L===!0){const fe=this.type!==Ri?{minFilter:In,magFilter:In}:{};V.map!==null&&V.map.dispose(),V.map=new kn(s.x,s.y,fe),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}t.setRenderTarget(V.map),t.clear();const te=V.getViewportCount();for(let fe=0;fe<te;fe++){const Se=V.getViewport(fe);o.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),F.viewport(o),V.updateMatrices(K,fe),i=V.getFrustum(),M(P,D,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===Ri&&S(V,D),V.needsUpdate=!1}m=this.type,x.needsUpdate=!1,t.setRenderTarget(E,b,I)};function S(C,P){const D=e.update(_);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new kn(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,t.setRenderTarget(C.mapPass),t.clear(),t.renderBufferDirect(P,null,D,u,_,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,t.setRenderTarget(C.map),t.clear(),t.renderBufferDirect(P,null,D,p,_,null)}function y(C,P,D,E){let b=null;const I=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)b=I;else if(b=D.isPointLight===!0?c:a,t.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const F=b.uuid,w=P.uuid;let L=l[F];L===void 0&&(L={},l[F]=L);let U=L[w];U===void 0&&(U=b.clone(),L[w]=U,P.addEventListener("dispose",R)),b=U}if(b.visible=P.visible,b.wireframe=P.wireframe,E===Ri?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:f[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const F=t.properties.get(b);F.light=D}return b}function M(C,P,D,E,b){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===Ri)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);const w=e.update(C),L=C.material;if(Array.isArray(L)){const U=w.groups;for(let G=0,K=U.length;G<K;G++){const V=U[G],ie=L[V.materialIndex];if(ie&&ie.visible){const te=y(C,ie,E,b);C.onBeforeShadow(t,C,P,D,w,te,V),t.renderBufferDirect(D,null,w,te,C,V),C.onAfterShadow(t,C,P,D,w,te,V)}}}else if(L.visible){const U=y(C,L,E,b);C.onBeforeShadow(t,C,P,D,w,U,null),t.renderBufferDirect(D,null,w,U,C,null),C.onAfterShadow(t,C,P,D,w,U,null)}}const F=C.children;for(let w=0,L=F.length;w<L;w++)M(F[w],P,D,E,b)}function R(C){C.target.removeEventListener("dispose",R);for(const D in l){const E=l[D],b=C.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}const TE={[cu]:lu,[uu]:hu,[du]:pu,[Nr]:fu,[lu]:cu,[hu]:uu,[pu]:du,[fu]:Nr};function AE(t,e){function n(){let B=!1;const ce=new Tt;let me=null;const Ee=new Tt(0,0,0,0);return{setMask:function(ae){me!==ae&&!B&&(t.colorMask(ae,ae,ae,ae),me=ae)},setLocked:function(ae){B=ae},setClear:function(ae,ne,Le,$e,Et){Et===!0&&(ae*=$e,ne*=$e,Le*=$e),ce.set(ae,ne,Le,$e),Ee.equals(ce)===!1&&(t.clearColor(ae,ne,Le,$e),Ee.copy(ce))},reset:function(){B=!1,me=null,Ee.set(-1,0,0,0)}}}function i(){let B=!1,ce=!1,me=null,Ee=null,ae=null;return{setReversed:function(ne){if(ce!==ne){const Le=e.get("EXT_clip_control");ne?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),ce=ne;const $e=ae;ae=null,this.setClear($e)}},getReversed:function(){return ce},setTest:function(ne){ne?J(t.DEPTH_TEST):re(t.DEPTH_TEST)},setMask:function(ne){me!==ne&&!B&&(t.depthMask(ne),me=ne)},setFunc:function(ne){if(ce&&(ne=TE[ne]),Ee!==ne){switch(ne){case cu:t.depthFunc(t.NEVER);break;case lu:t.depthFunc(t.ALWAYS);break;case uu:t.depthFunc(t.LESS);break;case Nr:t.depthFunc(t.LEQUAL);break;case du:t.depthFunc(t.EQUAL);break;case fu:t.depthFunc(t.GEQUAL);break;case hu:t.depthFunc(t.GREATER);break;case pu:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Ee=ne}},setLocked:function(ne){B=ne},setClear:function(ne){ae!==ne&&(ce&&(ne=1-ne),t.clearDepth(ne),ae=ne)},reset:function(){B=!1,me=null,Ee=null,ae=null,ce=!1}}}function s(){let B=!1,ce=null,me=null,Ee=null,ae=null,ne=null,Le=null,$e=null,Et=null;return{setTest:function(mt){B||(mt?J(t.STENCIL_TEST):re(t.STENCIL_TEST))},setMask:function(mt){ce!==mt&&!B&&(t.stencilMask(mt),ce=mt)},setFunc:function(mt,Mi,ri){(me!==mt||Ee!==Mi||ae!==ri)&&(t.stencilFunc(mt,Mi,ri),me=mt,Ee=Mi,ae=ri)},setOp:function(mt,Mi,ri){(ne!==mt||Le!==Mi||$e!==ri)&&(t.stencilOp(mt,Mi,ri),ne=mt,Le=Mi,$e=ri)},setLocked:function(mt){B=mt},setClear:function(mt){Et!==mt&&(t.clearStencil(mt),Et=mt)},reset:function(){B=!1,ce=null,me=null,Ee=null,ae=null,ne=null,Le=null,$e=null,Et=null}}}const r=new n,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let d={},f={},u=new WeakMap,p=[],g=null,_=!1,x=null,m=null,S=null,y=null,M=null,R=null,C=null,P=new Je(0,0,0),D=0,E=!1,b=null,I=null,F=null,w=null,L=null;const U=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,K=0;const V=t.getParameter(t.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=K>=2);let ie=null,te={};const fe=t.getParameter(t.SCISSOR_BOX),Se=t.getParameter(t.VIEWPORT),Xe=new Tt().fromArray(fe),$=new Tt().fromArray(Se);function Q(B,ce,me,Ee){const ae=new Uint8Array(4),ne=t.createTexture();t.bindTexture(B,ne),t.texParameteri(B,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(B,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Le=0;Le<me;Le++)B===t.TEXTURE_3D||B===t.TEXTURE_2D_ARRAY?t.texImage3D(ce,0,t.RGBA,1,1,Ee,0,t.RGBA,t.UNSIGNED_BYTE,ae):t.texImage2D(ce+Le,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ae);return ne}const W={};W[t.TEXTURE_2D]=Q(t.TEXTURE_2D,t.TEXTURE_2D,1),W[t.TEXTURE_CUBE_MAP]=Q(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[t.TEXTURE_2D_ARRAY]=Q(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),W[t.TEXTURE_3D]=Q(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(t.DEPTH_TEST),o.setFunc(Nr),Ue(!1),Ce(Rf),J(t.CULL_FACE),ct(Ii);function J(B){d[B]!==!0&&(t.enable(B),d[B]=!0)}function re(B){d[B]!==!1&&(t.disable(B),d[B]=!1)}function Ae(B,ce){return f[B]!==ce?(t.bindFramebuffer(B,ce),f[B]=ce,B===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=ce),B===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=ce),!0):!1}function ge(B,ce){let me=p,Ee=!1;if(B){me=u.get(ce),me===void 0&&(me=[],u.set(ce,me));const ae=B.textures;if(me.length!==ae.length||me[0]!==t.COLOR_ATTACHMENT0){for(let ne=0,Le=ae.length;ne<Le;ne++)me[ne]=t.COLOR_ATTACHMENT0+ne;me.length=ae.length,Ee=!0}}else me[0]!==t.BACK&&(me[0]=t.BACK,Ee=!0);Ee&&t.drawBuffers(me)}function Ie(B){return g!==B?(t.useProgram(B),g=B,!0):!1}const at={[Ms]:t.FUNC_ADD,[ux]:t.FUNC_SUBTRACT,[dx]:t.FUNC_REVERSE_SUBTRACT};at[fx]=t.MIN,at[hx]=t.MAX;const z={[px]:t.ZERO,[mx]:t.ONE,[gx]:t.SRC_COLOR,[ou]:t.SRC_ALPHA,[Sx]:t.SRC_ALPHA_SATURATE,[Mx]:t.DST_COLOR,[vx]:t.DST_ALPHA,[xx]:t.ONE_MINUS_SRC_COLOR,[au]:t.ONE_MINUS_SRC_ALPHA,[yx]:t.ONE_MINUS_DST_COLOR,[_x]:t.ONE_MINUS_DST_ALPHA,[Ex]:t.CONSTANT_COLOR,[bx]:t.ONE_MINUS_CONSTANT_COLOR,[Tx]:t.CONSTANT_ALPHA,[Ax]:t.ONE_MINUS_CONSTANT_ALPHA};function ct(B,ce,me,Ee,ae,ne,Le,$e,Et,mt){if(B===Ii){_===!0&&(re(t.BLEND),_=!1);return}if(_===!1&&(J(t.BLEND),_=!0),B!==lx){if(B!==x||mt!==E){if((m!==Ms||M!==Ms)&&(t.blendEquation(t.FUNC_ADD),m=Ms,M=Ms),mt)switch(B){case Rr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ho:t.blendFunc(t.ONE,t.ONE);break;case Cf:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case wf:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Rr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ho:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Cf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}S=null,y=null,R=null,C=null,P.set(0,0,0),D=0,x=B,E=mt}return}ae=ae||ce,ne=ne||me,Le=Le||Ee,(ce!==m||ae!==M)&&(t.blendEquationSeparate(at[ce],at[ae]),m=ce,M=ae),(me!==S||Ee!==y||ne!==R||Le!==C)&&(t.blendFuncSeparate(z[me],z[Ee],z[ne],z[Le]),S=me,y=Ee,R=ne,C=Le),($e.equals(P)===!1||Et!==D)&&(t.blendColor($e.r,$e.g,$e.b,Et),P.copy($e),D=Et),x=B,E=!1}function Ve(B,ce){B.side===hn?re(t.CULL_FACE):J(t.CULL_FACE);let me=B.side===mn;ce&&(me=!me),Ue(me),B.blending===Rr&&B.transparent===!1?ct(Ii):ct(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);const Ee=B.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),we(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?J(t.SAMPLE_ALPHA_TO_COVERAGE):re(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(B){b!==B&&(B?t.frontFace(t.CW):t.frontFace(t.CCW),b=B)}function Ce(B){B!==ox?(J(t.CULL_FACE),B!==I&&(B===Rf?t.cullFace(t.BACK):B===ax?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):re(t.CULL_FACE),I=B}function St(B){B!==F&&(G&&t.lineWidth(B),F=B)}function we(B,ce,me){B?(J(t.POLYGON_OFFSET_FILL),(w!==ce||L!==me)&&(t.polygonOffset(ce,me),w=ce,L=me)):re(t.POLYGON_OFFSET_FILL)}function Ke(B){B?J(t.SCISSOR_TEST):re(t.SCISSOR_TEST)}function Ft(B){B===void 0&&(B=t.TEXTURE0+U-1),ie!==B&&(t.activeTexture(B),ie=B)}function Pt(B,ce,me){me===void 0&&(ie===null?me=t.TEXTURE0+U-1:me=ie);let Ee=te[me];Ee===void 0&&(Ee={type:void 0,texture:void 0},te[me]=Ee),(Ee.type!==B||Ee.texture!==ce)&&(ie!==me&&(t.activeTexture(me),ie=me),t.bindTexture(B,ce||W[B]),Ee.type=B,Ee.texture=ce)}function h(){const B=te[ie];B!==void 0&&B.type!==void 0&&(t.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function v(){try{t.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function A(){try{t.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function N(){try{t.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function X(){try{t.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function H(){try{t.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(){try{t.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{t.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{t.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ye(){try{t.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function oe(){try{t.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _e(B){Xe.equals(B)===!1&&(t.scissor(B.x,B.y,B.z,B.w),Xe.copy(B))}function ke(B){$.equals(B)===!1&&(t.viewport(B.x,B.y,B.z,B.w),$.copy(B))}function Re(B,ce){let me=l.get(ce);me===void 0&&(me=new WeakMap,l.set(ce,me));let Ee=me.get(B);Ee===void 0&&(Ee=t.getUniformBlockIndex(ce,B.name),me.set(B,Ee))}function pe(B,ce){const Ee=l.get(ce).get(B);c.get(ce)!==Ee&&(t.uniformBlockBinding(ce,Ee,B.__bindingPointIndex),c.set(ce,Ee))}function We(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},ie=null,te={},f={},u=new WeakMap,p=[],g=null,_=!1,x=null,m=null,S=null,y=null,M=null,R=null,C=null,P=new Je(0,0,0),D=0,E=!1,b=null,I=null,F=null,w=null,L=null,Xe.set(0,0,t.canvas.width,t.canvas.height),$.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:re,bindFramebuffer:Ae,drawBuffers:ge,useProgram:Ie,setBlending:ct,setMaterial:Ve,setFlipSided:Ue,setCullFace:Ce,setLineWidth:St,setPolygonOffset:we,setScissorTest:Ke,activeTexture:Ft,bindTexture:Pt,unbindTexture:h,compressedTexImage2D:v,compressedTexImage3D:A,texImage2D:ye,texImage3D:oe,updateUBOMapping:Re,uniformBlockBinding:pe,texStorage2D:ee,texStorage3D:he,texSubImage2D:N,texSubImage3D:X,compressedTexSubImage2D:H,compressedTexSubImage3D:se,scissor:_e,viewport:ke,reset:We}}function RE(t,e,n,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,d=new WeakMap;let f;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(h,v){return p?new OffscreenCanvas(h,v):Rc("canvas")}function _(h,v,A){let N=1;const X=Pt(h);if((X.width>A||X.height>A)&&(N=A/Math.max(X.width,X.height)),N<1)if(typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&h instanceof ImageBitmap||typeof VideoFrame<"u"&&h instanceof VideoFrame){const H=Math.floor(N*X.width),se=Math.floor(N*X.height);f===void 0&&(f=g(H,se));const ee=v?g(H,se):f;return ee.width=H,ee.height=se,ee.getContext("2d").drawImage(h,0,0,H,se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+H+"x"+se+")."),ee}else return"data"in h&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),h;return h}function x(h){return h.generateMipmaps}function m(h){t.generateMipmap(h)}function S(h){return h.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:h.isWebGL3DRenderTarget?t.TEXTURE_3D:h.isWebGLArrayRenderTarget||h.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function y(h,v,A,N,X=!1){if(h!==null){if(t[h]!==void 0)return t[h];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+h+"'")}let H=v;if(v===t.RED&&(A===t.FLOAT&&(H=t.R32F),A===t.HALF_FLOAT&&(H=t.R16F),A===t.UNSIGNED_BYTE&&(H=t.R8)),v===t.RED_INTEGER&&(A===t.UNSIGNED_BYTE&&(H=t.R8UI),A===t.UNSIGNED_SHORT&&(H=t.R16UI),A===t.UNSIGNED_INT&&(H=t.R32UI),A===t.BYTE&&(H=t.R8I),A===t.SHORT&&(H=t.R16I),A===t.INT&&(H=t.R32I)),v===t.RG&&(A===t.FLOAT&&(H=t.RG32F),A===t.HALF_FLOAT&&(H=t.RG16F),A===t.UNSIGNED_BYTE&&(H=t.RG8)),v===t.RG_INTEGER&&(A===t.UNSIGNED_BYTE&&(H=t.RG8UI),A===t.UNSIGNED_SHORT&&(H=t.RG16UI),A===t.UNSIGNED_INT&&(H=t.RG32UI),A===t.BYTE&&(H=t.RG8I),A===t.SHORT&&(H=t.RG16I),A===t.INT&&(H=t.RG32I)),v===t.RGB_INTEGER&&(A===t.UNSIGNED_BYTE&&(H=t.RGB8UI),A===t.UNSIGNED_SHORT&&(H=t.RGB16UI),A===t.UNSIGNED_INT&&(H=t.RGB32UI),A===t.BYTE&&(H=t.RGB8I),A===t.SHORT&&(H=t.RGB16I),A===t.INT&&(H=t.RGB32I)),v===t.RGBA_INTEGER&&(A===t.UNSIGNED_BYTE&&(H=t.RGBA8UI),A===t.UNSIGNED_SHORT&&(H=t.RGBA16UI),A===t.UNSIGNED_INT&&(H=t.RGBA32UI),A===t.BYTE&&(H=t.RGBA8I),A===t.SHORT&&(H=t.RGBA16I),A===t.INT&&(H=t.RGBA32I)),v===t.RGB&&(A===t.UNSIGNED_INT_5_9_9_9_REV&&(H=t.RGB9_E5),A===t.UNSIGNED_INT_10F_11F_11F_REV&&(H=t.R11F_G11F_B10F)),v===t.RGBA){const se=X?Tc:ft.getTransfer(N);A===t.FLOAT&&(H=t.RGBA32F),A===t.HALF_FLOAT&&(H=t.RGBA16F),A===t.UNSIGNED_BYTE&&(H=se===Mt?t.SRGB8_ALPHA8:t.RGBA8),A===t.UNSIGNED_SHORT_4_4_4_4&&(H=t.RGBA4),A===t.UNSIGNED_SHORT_5_5_5_1&&(H=t.RGB5_A1)}return(H===t.R16F||H===t.R32F||H===t.RG16F||H===t.RG32F||H===t.RGBA16F||H===t.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function M(h,v){let A;return h?v===null||v===Ns||v===Go?A=t.DEPTH24_STENCIL8:v===Li?A=t.DEPTH32F_STENCIL8:v===Bo&&(A=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ns||v===Go?A=t.DEPTH_COMPONENT24:v===Li?A=t.DEPTH_COMPONENT32F:v===Bo&&(A=t.DEPTH_COMPONENT16),A}function R(h,v){return x(h)===!0||h.isFramebufferTexture&&h.minFilter!==In&&h.minFilter!==mi?Math.log2(Math.max(v.width,v.height))+1:h.mipmaps!==void 0&&h.mipmaps.length>0?h.mipmaps.length:h.isCompressedTexture&&Array.isArray(h.image)?v.mipmaps.length:1}function C(h){const v=h.target;v.removeEventListener("dispose",C),D(v),v.isVideoTexture&&d.delete(v)}function P(h){const v=h.target;v.removeEventListener("dispose",P),b(v)}function D(h){const v=i.get(h);if(v.__webglInit===void 0)return;const A=h.source,N=u.get(A);if(N){const X=N[v.__cacheKey];X.usedTimes--,X.usedTimes===0&&E(h),Object.keys(N).length===0&&u.delete(A)}i.remove(h)}function E(h){const v=i.get(h);t.deleteTexture(v.__webglTexture);const A=h.source,N=u.get(A);delete N[v.__cacheKey],o.memory.textures--}function b(h){const v=i.get(h);if(h.depthTexture&&(h.depthTexture.dispose(),i.remove(h.depthTexture)),h.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(v.__webglFramebuffer[N]))for(let X=0;X<v.__webglFramebuffer[N].length;X++)t.deleteFramebuffer(v.__webglFramebuffer[N][X]);else t.deleteFramebuffer(v.__webglFramebuffer[N]);v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer[N])}else{if(Array.isArray(v.__webglFramebuffer))for(let N=0;N<v.__webglFramebuffer.length;N++)t.deleteFramebuffer(v.__webglFramebuffer[N]);else t.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&t.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let N=0;N<v.__webglColorRenderbuffer.length;N++)v.__webglColorRenderbuffer[N]&&t.deleteRenderbuffer(v.__webglColorRenderbuffer[N]);v.__webglDepthRenderbuffer&&t.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const A=h.textures;for(let N=0,X=A.length;N<X;N++){const H=i.get(A[N]);H.__webglTexture&&(t.deleteTexture(H.__webglTexture),o.memory.textures--),i.remove(A[N])}i.remove(h)}let I=0;function F(){I=0}function w(){const h=I;return h>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+h+" texture units while this GPU supports only "+s.maxTextures),I+=1,h}function L(h){const v=[];return v.push(h.wrapS),v.push(h.wrapT),v.push(h.wrapR||0),v.push(h.magFilter),v.push(h.minFilter),v.push(h.anisotropy),v.push(h.internalFormat),v.push(h.format),v.push(h.type),v.push(h.generateMipmaps),v.push(h.premultiplyAlpha),v.push(h.flipY),v.push(h.unpackAlignment),v.push(h.colorSpace),v.join()}function U(h,v){const A=i.get(h);if(h.isVideoTexture&&Ke(h),h.isRenderTargetTexture===!1&&h.isExternalTexture!==!0&&h.version>0&&A.__version!==h.version){const N=h.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(A,h,v);return}}else h.isExternalTexture&&(A.__webglTexture=h.sourceTexture?h.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,A.__webglTexture,t.TEXTURE0+v)}function G(h,v){const A=i.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&A.__version!==h.version){W(A,h,v);return}n.bindTexture(t.TEXTURE_2D_ARRAY,A.__webglTexture,t.TEXTURE0+v)}function K(h,v){const A=i.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&A.__version!==h.version){W(A,h,v);return}n.bindTexture(t.TEXTURE_3D,A.__webglTexture,t.TEXTURE0+v)}function V(h,v){const A=i.get(h);if(h.version>0&&A.__version!==h.version){J(A,h,v);return}n.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+v)}const ie={[xu]:t.REPEAT,[Es]:t.CLAMP_TO_EDGE,[vu]:t.MIRRORED_REPEAT},te={[In]:t.NEAREST,[Ux]:t.NEAREST_MIPMAP_NEAREST,[ha]:t.NEAREST_MIPMAP_LINEAR,[mi]:t.LINEAR,[il]:t.LINEAR_MIPMAP_NEAREST,[bs]:t.LINEAR_MIPMAP_LINEAR},fe={[Bx]:t.NEVER,[Yx]:t.ALWAYS,[Gx]:t.LESS,[Im]:t.LEQUAL,[Vx]:t.EQUAL,[qx]:t.GEQUAL,[Wx]:t.GREATER,[Xx]:t.NOTEQUAL};function Se(h,v){if(v.type===Li&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===mi||v.magFilter===il||v.magFilter===ha||v.magFilter===bs||v.minFilter===mi||v.minFilter===il||v.minFilter===ha||v.minFilter===bs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(h,t.TEXTURE_WRAP_S,ie[v.wrapS]),t.texParameteri(h,t.TEXTURE_WRAP_T,ie[v.wrapT]),(h===t.TEXTURE_3D||h===t.TEXTURE_2D_ARRAY)&&t.texParameteri(h,t.TEXTURE_WRAP_R,ie[v.wrapR]),t.texParameteri(h,t.TEXTURE_MAG_FILTER,te[v.magFilter]),t.texParameteri(h,t.TEXTURE_MIN_FILTER,te[v.minFilter]),v.compareFunction&&(t.texParameteri(h,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(h,t.TEXTURE_COMPARE_FUNC,fe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===In||v.minFilter!==ha&&v.minFilter!==bs||v.type===Li&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const A=e.get("EXT_texture_filter_anisotropic");t.texParameterf(h,A.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Xe(h,v){let A=!1;h.__webglInit===void 0&&(h.__webglInit=!0,v.addEventListener("dispose",C));const N=v.source;let X=u.get(N);X===void 0&&(X={},u.set(N,X));const H=L(v);if(H!==h.__cacheKey){X[H]===void 0&&(X[H]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,A=!0),X[H].usedTimes++;const se=X[h.__cacheKey];se!==void 0&&(X[h.__cacheKey].usedTimes--,se.usedTimes===0&&E(v)),h.__cacheKey=H,h.__webglTexture=X[H].texture}return A}function $(h,v,A){return Math.floor(Math.floor(h/A)/v)}function Q(h,v,A,N){const H=h.updateRanges;if(H.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,v.width,v.height,A,N,v.data);else{H.sort((oe,_e)=>oe.start-_e.start);let se=0;for(let oe=1;oe<H.length;oe++){const _e=H[se],ke=H[oe],Re=_e.start+_e.count,pe=$(ke.start,v.width,4),We=$(_e.start,v.width,4);ke.start<=Re+1&&pe===We&&$(ke.start+ke.count-1,v.width,4)===pe?_e.count=Math.max(_e.count,ke.start+ke.count-_e.start):(++se,H[se]=ke)}H.length=se+1;const ee=t.getParameter(t.UNPACK_ROW_LENGTH),he=t.getParameter(t.UNPACK_SKIP_PIXELS),ye=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,v.width);for(let oe=0,_e=H.length;oe<_e;oe++){const ke=H[oe],Re=Math.floor(ke.start/4),pe=Math.ceil(ke.count/4),We=Re%v.width,B=Math.floor(Re/v.width),ce=pe,me=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,We),t.pixelStorei(t.UNPACK_SKIP_ROWS,B),n.texSubImage2D(t.TEXTURE_2D,0,We,B,ce,me,A,N,v.data)}h.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,ee),t.pixelStorei(t.UNPACK_SKIP_PIXELS,he),t.pixelStorei(t.UNPACK_SKIP_ROWS,ye)}}function W(h,v,A){let N=t.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(N=t.TEXTURE_2D_ARRAY),v.isData3DTexture&&(N=t.TEXTURE_3D);const X=Xe(h,v),H=v.source;n.bindTexture(N,h.__webglTexture,t.TEXTURE0+A);const se=i.get(H);if(H.version!==se.__version||X===!0){n.activeTexture(t.TEXTURE0+A);const ee=ft.getPrimaries(ft.workingColorSpace),he=v.colorSpace===ji?null:ft.getPrimaries(v.colorSpace),ye=v.colorSpace===ji||ee===he?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let oe=_(v.image,!1,s.maxTextureSize);oe=Ft(v,oe);const _e=r.convert(v.format,v.colorSpace),ke=r.convert(v.type);let Re=y(v.internalFormat,_e,ke,v.colorSpace,v.isVideoTexture);Se(N,v);let pe;const We=v.mipmaps,B=v.isVideoTexture!==!0,ce=se.__version===void 0||X===!0,me=H.dataReady,Ee=R(v,oe);if(v.isDepthTexture)Re=M(v.format===Wo,v.type),ce&&(B?n.texStorage2D(t.TEXTURE_2D,1,Re,oe.width,oe.height):n.texImage2D(t.TEXTURE_2D,0,Re,oe.width,oe.height,0,_e,ke,null));else if(v.isDataTexture)if(We.length>0){B&&ce&&n.texStorage2D(t.TEXTURE_2D,Ee,Re,We[0].width,We[0].height);for(let ae=0,ne=We.length;ae<ne;ae++)pe=We[ae],B?me&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,pe.width,pe.height,_e,ke,pe.data):n.texImage2D(t.TEXTURE_2D,ae,Re,pe.width,pe.height,0,_e,ke,pe.data);v.generateMipmaps=!1}else B?(ce&&n.texStorage2D(t.TEXTURE_2D,Ee,Re,oe.width,oe.height),me&&Q(v,oe,_e,ke)):n.texImage2D(t.TEXTURE_2D,0,Re,oe.width,oe.height,0,_e,ke,oe.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){B&&ce&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ee,Re,We[0].width,We[0].height,oe.depth);for(let ae=0,ne=We.length;ae<ne;ae++)if(pe=We[ae],v.format!==ei)if(_e!==null)if(B){if(me)if(v.layerUpdates.size>0){const Le=ch(pe.width,pe.height,v.format,v.type);for(const $e of v.layerUpdates){const Et=pe.data.subarray($e*Le/pe.data.BYTES_PER_ELEMENT,($e+1)*Le/pe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,$e,pe.width,pe.height,1,_e,Et)}v.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,pe.width,pe.height,oe.depth,_e,pe.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ae,Re,pe.width,pe.height,oe.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?me&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,pe.width,pe.height,oe.depth,_e,ke,pe.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ae,Re,pe.width,pe.height,oe.depth,0,_e,ke,pe.data)}else{B&&ce&&n.texStorage2D(t.TEXTURE_2D,Ee,Re,We[0].width,We[0].height);for(let ae=0,ne=We.length;ae<ne;ae++)pe=We[ae],v.format!==ei?_e!==null?B?me&&n.compressedTexSubImage2D(t.TEXTURE_2D,ae,0,0,pe.width,pe.height,_e,pe.data):n.compressedTexImage2D(t.TEXTURE_2D,ae,Re,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?me&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,pe.width,pe.height,_e,ke,pe.data):n.texImage2D(t.TEXTURE_2D,ae,Re,pe.width,pe.height,0,_e,ke,pe.data)}else if(v.isDataArrayTexture)if(B){if(ce&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ee,Re,oe.width,oe.height,oe.depth),me)if(v.layerUpdates.size>0){const ae=ch(oe.width,oe.height,v.format,v.type);for(const ne of v.layerUpdates){const Le=oe.data.subarray(ne*ae/oe.data.BYTES_PER_ELEMENT,(ne+1)*ae/oe.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ne,oe.width,oe.height,1,_e,ke,Le)}v.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,_e,ke,oe.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Re,oe.width,oe.height,oe.depth,0,_e,ke,oe.data);else if(v.isData3DTexture)B?(ce&&n.texStorage3D(t.TEXTURE_3D,Ee,Re,oe.width,oe.height,oe.depth),me&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,_e,ke,oe.data)):n.texImage3D(t.TEXTURE_3D,0,Re,oe.width,oe.height,oe.depth,0,_e,ke,oe.data);else if(v.isFramebufferTexture){if(ce)if(B)n.texStorage2D(t.TEXTURE_2D,Ee,Re,oe.width,oe.height);else{let ae=oe.width,ne=oe.height;for(let Le=0;Le<Ee;Le++)n.texImage2D(t.TEXTURE_2D,Le,Re,ae,ne,0,_e,ke,null),ae>>=1,ne>>=1}}else if(We.length>0){if(B&&ce){const ae=Pt(We[0]);n.texStorage2D(t.TEXTURE_2D,Ee,Re,ae.width,ae.height)}for(let ae=0,ne=We.length;ae<ne;ae++)pe=We[ae],B?me&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,_e,ke,pe):n.texImage2D(t.TEXTURE_2D,ae,Re,_e,ke,pe);v.generateMipmaps=!1}else if(B){if(ce){const ae=Pt(oe);n.texStorage2D(t.TEXTURE_2D,Ee,Re,ae.width,ae.height)}me&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,_e,ke,oe)}else n.texImage2D(t.TEXTURE_2D,0,Re,_e,ke,oe);x(v)&&m(N),se.__version=H.version,v.onUpdate&&v.onUpdate(v)}h.__version=v.version}function J(h,v,A){if(v.image.length!==6)return;const N=Xe(h,v),X=v.source;n.bindTexture(t.TEXTURE_CUBE_MAP,h.__webglTexture,t.TEXTURE0+A);const H=i.get(X);if(X.version!==H.__version||N===!0){n.activeTexture(t.TEXTURE0+A);const se=ft.getPrimaries(ft.workingColorSpace),ee=v.colorSpace===ji?null:ft.getPrimaries(v.colorSpace),he=v.colorSpace===ji||se===ee?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const ye=v.isCompressedTexture||v.image[0].isCompressedTexture,oe=v.image[0]&&v.image[0].isDataTexture,_e=[];for(let ne=0;ne<6;ne++)!ye&&!oe?_e[ne]=_(v.image[ne],!0,s.maxCubemapSize):_e[ne]=oe?v.image[ne].image:v.image[ne],_e[ne]=Ft(v,_e[ne]);const ke=_e[0],Re=r.convert(v.format,v.colorSpace),pe=r.convert(v.type),We=y(v.internalFormat,Re,pe,v.colorSpace),B=v.isVideoTexture!==!0,ce=H.__version===void 0||N===!0,me=X.dataReady;let Ee=R(v,ke);Se(t.TEXTURE_CUBE_MAP,v);let ae;if(ye){B&&ce&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ee,We,ke.width,ke.height);for(let ne=0;ne<6;ne++){ae=_e[ne].mipmaps;for(let Le=0;Le<ae.length;Le++){const $e=ae[Le];v.format!==ei?Re!==null?B?me&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le,0,0,$e.width,$e.height,Re,$e.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le,We,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le,0,0,$e.width,$e.height,Re,pe,$e.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le,We,$e.width,$e.height,0,Re,pe,$e.data)}}}else{if(ae=v.mipmaps,B&&ce){ae.length>0&&Ee++;const ne=Pt(_e[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ee,We,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(oe){B?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,_e[ne].width,_e[ne].height,Re,pe,_e[ne].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,We,_e[ne].width,_e[ne].height,0,Re,pe,_e[ne].data);for(let Le=0;Le<ae.length;Le++){const Et=ae[Le].image[ne].image;B?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le+1,0,0,Et.width,Et.height,Re,pe,Et.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le+1,We,Et.width,Et.height,0,Re,pe,Et.data)}}else{B?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Re,pe,_e[ne]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,We,Re,pe,_e[ne]);for(let Le=0;Le<ae.length;Le++){const $e=ae[Le];B?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le+1,0,0,Re,pe,$e.image[ne]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Le+1,We,Re,pe,$e.image[ne])}}}x(v)&&m(t.TEXTURE_CUBE_MAP),H.__version=X.version,v.onUpdate&&v.onUpdate(v)}h.__version=v.version}function re(h,v,A,N,X,H){const se=r.convert(A.format,A.colorSpace),ee=r.convert(A.type),he=y(A.internalFormat,se,ee,A.colorSpace),ye=i.get(v),oe=i.get(A);if(oe.__renderTarget=v,!ye.__hasExternalTextures){const _e=Math.max(1,v.width>>H),ke=Math.max(1,v.height>>H);X===t.TEXTURE_3D||X===t.TEXTURE_2D_ARRAY?n.texImage3D(X,H,he,_e,ke,v.depth,0,se,ee,null):n.texImage2D(X,H,he,_e,ke,0,se,ee,null)}n.bindFramebuffer(t.FRAMEBUFFER,h),we(v)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,N,X,oe.__webglTexture,0,St(v)):(X===t.TEXTURE_2D||X>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,N,X,oe.__webglTexture,H),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ae(h,v,A){if(t.bindRenderbuffer(t.RENDERBUFFER,h),v.depthBuffer){const N=v.depthTexture,X=N&&N.isDepthTexture?N.type:null,H=M(v.stencilBuffer,X),se=v.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ee=St(v);we(v)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ee,H,v.width,v.height):A?t.renderbufferStorageMultisample(t.RENDERBUFFER,ee,H,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,H,v.width,v.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,se,t.RENDERBUFFER,h)}else{const N=v.textures;for(let X=0;X<N.length;X++){const H=N[X],se=r.convert(H.format,H.colorSpace),ee=r.convert(H.type),he=y(H.internalFormat,se,ee,H.colorSpace),ye=St(v);A&&we(v)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,ye,he,v.width,v.height):we(v)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ye,he,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,he,v.width,v.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ge(h,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,h),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const N=i.get(v.depthTexture);N.__renderTarget=v,(!N.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),U(v.depthTexture,0);const X=N.__webglTexture,H=St(v);if(v.depthTexture.format===Vo)we(v)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,X,0,H):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,X,0);else if(v.depthTexture.format===Wo)we(v)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,X,0,H):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,X,0);else throw new Error("Unknown depthTexture format")}function Ie(h){const v=i.get(h),A=h.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==h.depthTexture){const N=h.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),N){const X=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,N.removeEventListener("dispose",X)};N.addEventListener("dispose",X),v.__depthDisposeCallback=X}v.__boundDepthTexture=N}if(h.depthTexture&&!v.__autoAllocateDepthBuffer){if(A)throw new Error("target.depthTexture not supported in Cube render targets");const N=h.texture.mipmaps;N&&N.length>0?ge(v.__webglFramebuffer[0],h):ge(v.__webglFramebuffer,h)}else if(A){v.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[N]),v.__webglDepthbuffer[N]===void 0)v.__webglDepthbuffer[N]=t.createRenderbuffer(),Ae(v.__webglDepthbuffer[N],h,!1);else{const X=h.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,H=v.__webglDepthbuffer[N];t.bindRenderbuffer(t.RENDERBUFFER,H),t.framebufferRenderbuffer(t.FRAMEBUFFER,X,t.RENDERBUFFER,H)}}else{const N=h.texture.mipmaps;if(N&&N.length>0?n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=t.createRenderbuffer(),Ae(v.__webglDepthbuffer,h,!1);else{const X=h.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,H=v.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,H),t.framebufferRenderbuffer(t.FRAMEBUFFER,X,t.RENDERBUFFER,H)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function at(h,v,A){const N=i.get(h);v!==void 0&&re(N.__webglFramebuffer,h,h.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),A!==void 0&&Ie(h)}function z(h){const v=h.texture,A=i.get(h),N=i.get(v);h.addEventListener("dispose",P);const X=h.textures,H=h.isWebGLCubeRenderTarget===!0,se=X.length>1;if(se||(N.__webglTexture===void 0&&(N.__webglTexture=t.createTexture()),N.__version=v.version,o.memory.textures++),H){A.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(v.mipmaps&&v.mipmaps.length>0){A.__webglFramebuffer[ee]=[];for(let he=0;he<v.mipmaps.length;he++)A.__webglFramebuffer[ee][he]=t.createFramebuffer()}else A.__webglFramebuffer[ee]=t.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){A.__webglFramebuffer=[];for(let ee=0;ee<v.mipmaps.length;ee++)A.__webglFramebuffer[ee]=t.createFramebuffer()}else A.__webglFramebuffer=t.createFramebuffer();if(se)for(let ee=0,he=X.length;ee<he;ee++){const ye=i.get(X[ee]);ye.__webglTexture===void 0&&(ye.__webglTexture=t.createTexture(),o.memory.textures++)}if(h.samples>0&&we(h)===!1){A.__webglMultisampledFramebuffer=t.createFramebuffer(),A.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,A.__webglMultisampledFramebuffer);for(let ee=0;ee<X.length;ee++){const he=X[ee];A.__webglColorRenderbuffer[ee]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,A.__webglColorRenderbuffer[ee]);const ye=r.convert(he.format,he.colorSpace),oe=r.convert(he.type),_e=y(he.internalFormat,ye,oe,he.colorSpace,h.isXRRenderTarget===!0),ke=St(h);t.renderbufferStorageMultisample(t.RENDERBUFFER,ke,_e,h.width,h.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ee,t.RENDERBUFFER,A.__webglColorRenderbuffer[ee])}t.bindRenderbuffer(t.RENDERBUFFER,null),h.depthBuffer&&(A.__webglDepthRenderbuffer=t.createRenderbuffer(),Ae(A.__webglDepthRenderbuffer,h,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(H){n.bindTexture(t.TEXTURE_CUBE_MAP,N.__webglTexture),Se(t.TEXTURE_CUBE_MAP,v);for(let ee=0;ee<6;ee++)if(v.mipmaps&&v.mipmaps.length>0)for(let he=0;he<v.mipmaps.length;he++)re(A.__webglFramebuffer[ee][he],h,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he);else re(A.__webglFramebuffer[ee],h,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);x(v)&&m(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(se){for(let ee=0,he=X.length;ee<he;ee++){const ye=X[ee],oe=i.get(ye);let _e=t.TEXTURE_2D;(h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(_e=h.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(_e,oe.__webglTexture),Se(_e,ye),re(A.__webglFramebuffer,h,ye,t.COLOR_ATTACHMENT0+ee,_e,0),x(ye)&&m(_e)}n.unbindTexture()}else{let ee=t.TEXTURE_2D;if((h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(ee=h.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ee,N.__webglTexture),Se(ee,v),v.mipmaps&&v.mipmaps.length>0)for(let he=0;he<v.mipmaps.length;he++)re(A.__webglFramebuffer[he],h,v,t.COLOR_ATTACHMENT0,ee,he);else re(A.__webglFramebuffer,h,v,t.COLOR_ATTACHMENT0,ee,0);x(v)&&m(ee),n.unbindTexture()}h.depthBuffer&&Ie(h)}function ct(h){const v=h.textures;for(let A=0,N=v.length;A<N;A++){const X=v[A];if(x(X)){const H=S(h),se=i.get(X).__webglTexture;n.bindTexture(H,se),m(H),n.unbindTexture()}}}const Ve=[],Ue=[];function Ce(h){if(h.samples>0){if(we(h)===!1){const v=h.textures,A=h.width,N=h.height;let X=t.COLOR_BUFFER_BIT;const H=h.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,se=i.get(h),ee=v.length>1;if(ee)for(let ye=0;ye<v.length;ye++)n.bindFramebuffer(t.FRAMEBUFFER,se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ye,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ye,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer);const he=h.texture.mipmaps;he&&he.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let ye=0;ye<v.length;ye++){if(h.resolveDepthBuffer&&(h.depthBuffer&&(X|=t.DEPTH_BUFFER_BIT),h.stencilBuffer&&h.resolveStencilBuffer&&(X|=t.STENCIL_BUFFER_BIT)),ee){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,se.__webglColorRenderbuffer[ye]);const oe=i.get(v[ye]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,oe,0)}t.blitFramebuffer(0,0,A,N,0,0,A,N,X,t.NEAREST),c===!0&&(Ve.length=0,Ue.length=0,Ve.push(t.COLOR_ATTACHMENT0+ye),h.depthBuffer&&h.resolveDepthBuffer===!1&&(Ve.push(H),Ue.push(H),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Ue)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ve))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ee)for(let ye=0;ye<v.length;ye++){n.bindFramebuffer(t.FRAMEBUFFER,se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ye,t.RENDERBUFFER,se.__webglColorRenderbuffer[ye]);const oe=i.get(v[ye]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ye,t.TEXTURE_2D,oe,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(h.depthBuffer&&h.resolveDepthBuffer===!1&&c){const v=h.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[v])}}}function St(h){return Math.min(s.maxSamples,h.samples)}function we(h){const v=i.get(h);return h.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ke(h){const v=o.render.frame;d.get(h)!==v&&(d.set(h,v),h.update())}function Ft(h,v){const A=h.colorSpace,N=h.format,X=h.type;return h.isCompressedTexture===!0||h.isVideoTexture===!0||A!==Hr&&A!==ji&&(ft.getTransfer(A)===Mt?(N!==ei||X!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",A)),v}function Pt(h){return typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement?(l.width=h.naturalWidth||h.width,l.height=h.naturalHeight||h.height):typeof VideoFrame<"u"&&h instanceof VideoFrame?(l.width=h.displayWidth,l.height=h.displayHeight):(l.width=h.width,l.height=h.height),l}this.allocateTextureUnit=w,this.resetTextureUnits=F,this.setTexture2D=U,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=V,this.rebindTextures=at,this.setupRenderTarget=z,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=re,this.useMultisampledRTT=we}function CE(t,e){function n(i,s=ji){let r;const o=ft.getTransfer(s);if(i===ii)return t.UNSIGNED_BYTE;if(i===Rd)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Cd)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Rm)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Cm)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tm)return t.BYTE;if(i===Am)return t.SHORT;if(i===Bo)return t.UNSIGNED_SHORT;if(i===Ad)return t.INT;if(i===Ns)return t.UNSIGNED_INT;if(i===Li)return t.FLOAT;if(i===ki)return t.HALF_FLOAT;if(i===wm)return t.ALPHA;if(i===Pm)return t.RGB;if(i===ei)return t.RGBA;if(i===Vo)return t.DEPTH_COMPONENT;if(i===Wo)return t.DEPTH_STENCIL;if(i===Lm)return t.RED;if(i===wd)return t.RED_INTEGER;if(i===Dm)return t.RG;if(i===Pd)return t.RG_INTEGER;if(i===Ld)return t.RGBA_INTEGER;if(i===lc||i===uc||i===dc||i===fc)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===lc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===lc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===uc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===dc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_u||i===Mu||i===yu||i===Su)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_u)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Su)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Eu||i===bu||i===Tu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Eu||i===bu)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Tu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Au||i===Ru||i===Cu||i===wu||i===Pu||i===Lu||i===Du||i===Iu||i===ku||i===zu||i===Uu||i===Nu||i===Fu||i===Ou)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Au)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ru)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Du)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Iu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ku)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ou)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hu||i===Bu||i===Gu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Hu)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vu||i===Wu||i===Xu||i===qu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Go?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const wE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PE=`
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

}`;class LE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Km(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new pn({vertexShader:wE,fragmentShader:PE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ut(new ta(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class DE extends Kr{constructor(e,n){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,d=null,f=null,u=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",x=new LE,m={},S=n.getContextAttributes();let y=null,M=null;const R=[],C=[],P=new De;let D=null;const E=new Gn;E.viewport=new Tt;const b=new Gn;b.viewport=new Tt;const I=[E,b],F=new Yv;let w=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let J=R[W];return J===void 0&&(J=new bl,R[W]=J),J.getTargetRaySpace()},this.getControllerGrip=function(W){let J=R[W];return J===void 0&&(J=new bl,R[W]=J),J.getGripSpace()},this.getHand=function(W){let J=R[W];return J===void 0&&(J=new bl,R[W]=J),J.getHandSpace()};function U(W){const J=C.indexOf(W.inputSource);if(J===-1)return;const re=R[J];re!==void 0&&(re.update(W.inputSource,W.frame,l||o),re.dispatchEvent({type:W.type,data:W.inputSource}))}function G(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let W=0;W<R.length;W++){const J=C[W];J!==null&&(C[W]=null,R[W].disconnect(J))}w=null,L=null,x.reset();for(const W in m)delete m[W];e.setRenderTarget(y),p=null,u=null,f=null,s=null,M=null,Q.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,n)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),S.xrCompatible!==!0&&await n.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,Ae=null,ge=null;S.depth&&(ge=S.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,re=S.stencil?Wo:Vo,Ae=S.stencil?Go:Ns);const Ie={colorFormat:n.RGBA8,depthFormat:ge,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ie),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new kn(u.textureWidth,u.textureHeight,{format:ei,type:ii,depthTexture:new Ym(u.textureWidth,u.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const re={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,re),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new kn(p.framebufferWidth,p.framebufferHeight,{format:ei,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Q.setContext(s),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(W){for(let J=0;J<W.removed.length;J++){const re=W.removed[J],Ae=C.indexOf(re);Ae>=0&&(C[Ae]=null,R[Ae].disconnect(re))}for(let J=0;J<W.added.length;J++){const re=W.added[J];let Ae=C.indexOf(re);if(Ae===-1){for(let Ie=0;Ie<R.length;Ie++)if(Ie>=C.length){C.push(re),Ae=Ie;break}else if(C[Ie]===null){C[Ie]=re,Ae=Ie;break}if(Ae===-1)break}const ge=R[Ae];ge&&ge.connect(re)}}const V=new O,ie=new O;function te(W,J,re){V.setFromMatrixPosition(J.matrixWorld),ie.setFromMatrixPosition(re.matrixWorld);const Ae=V.distanceTo(ie),ge=J.projectionMatrix.elements,Ie=re.projectionMatrix.elements,at=ge[14]/(ge[10]-1),z=ge[14]/(ge[10]+1),ct=(ge[9]+1)/ge[5],Ve=(ge[9]-1)/ge[5],Ue=(ge[8]-1)/ge[0],Ce=(Ie[8]+1)/Ie[0],St=at*Ue,we=at*Ce,Ke=Ae/(-Ue+Ce),Ft=Ke*-Ue;if(J.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Ft),W.translateZ(Ke),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),ge[10]===-1)W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Pt=at+Ke,h=z+Ke,v=St-Ft,A=we+(Ae-Ft),N=ct*z/h*Pt,X=Ve*z/h*Pt;W.projectionMatrix.makePerspective(v,A,N,X,Pt,h),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function fe(W,J){J===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(J.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let J=W.near,re=W.far;x.texture!==null&&(x.depthNear>0&&(J=x.depthNear),x.depthFar>0&&(re=x.depthFar)),F.near=b.near=E.near=J,F.far=b.far=E.far=re,(w!==F.near||L!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),w=F.near,L=F.far),F.layers.mask=W.layers.mask|6,E.layers.mask=F.layers.mask&3,b.layers.mask=F.layers.mask&5;const Ae=W.parent,ge=F.cameras;fe(F,Ae);for(let Ie=0;Ie<ge.length;Ie++)fe(ge[Ie],Ae);ge.length===2?te(F,E,b):F.projectionMatrix.copy(E.projectionMatrix),Se(W,F,Ae)};function Se(W,J,re){re===null?W.matrix.copy(J.matrixWorld):(W.matrix.copy(re.matrixWorld),W.matrix.invert(),W.matrix.multiply(J.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Xo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(F)},this.getCameraTexture=function(W){return m[W]};let Xe=null;function $(W,J){if(d=J.getViewerPose(l||o),g=J,d!==null){const re=d.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Ae=!1;re.length!==F.cameras.length&&(F.cameras.length=0,Ae=!0);for(let z=0;z<re.length;z++){const ct=re[z];let Ve=null;if(p!==null)Ve=p.getViewport(ct);else{const Ce=f.getViewSubImage(u,ct);Ve=Ce.viewport,z===0&&(e.setRenderTargetTextures(M,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(M))}let Ue=I[z];Ue===void 0&&(Ue=new Gn,Ue.layers.enable(z),Ue.viewport=new Tt,I[z]=Ue),Ue.matrix.fromArray(ct.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(ct.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),z===0&&(F.matrix.copy(Ue.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ae===!0&&F.cameras.push(Ue)}const ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();const z=f.getDepthInformation(re[0]);z&&z.isValid&&z.texture&&x.init(z,s.renderState)}if(ge&&ge.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let z=0;z<re.length;z++){const ct=re[z].camera;if(ct){let Ve=m[ct];Ve||(Ve=new Km,m[ct]=Ve);const Ue=f.getCameraImage(ct);Ve.sourceTexture=Ue}}}}for(let re=0;re<R.length;re++){const Ae=C[re],ge=R[re];Ae!==null&&ge!==void 0&&ge.update(Ae,J,l||o)}Xe&&Xe(W,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}const Q=new Zm;Q.setAnimationLoop($),this.setAnimationLoop=function(W){Xe=W},this.dispose=function(){}}}const gs=new si,IE=new It;function kE(t,e){function n(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,Om(t)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,S,y,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),f(x,m)):m.isMeshPhongMaterial?(r(x,m),d(x,m)):m.isMeshStandardMaterial?(r(x,m),u(x,m),m.isMeshPhysicalMaterial&&p(x,m,M)):m.isMeshMatcapMaterial?(r(x,m),g(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),_(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?c(x,m,S,y):m.isSpriteMaterial?l(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,n(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,n(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,n(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===mn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,n(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===mn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,n(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,n(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);const S=e.get(m),y=S.envMap,M=S.envMapRotation;y&&(x.envMap.value=y,gs.copy(M),gs.x*=-1,gs.y*=-1,gs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),x.envMapRotation.value.setFromMatrix4(IE.makeRotationFromEuler(gs)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,n(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function c(x,m,S,y){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*S,x.scale.value=y*.5,m.map&&(x.map.value=m.map,n(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,n(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function l(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,n(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,n(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function d(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function f(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function u(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,S){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,m){m.matcap&&(x.matcap.value=m.matcap)}function _(x,m){const S=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function zE(t,e,n,i){let s={},r={},o=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,y){const M=y.program;i.uniformBlockBinding(S,M)}function l(S,y){let M=s[S.id];M===void 0&&(g(S),M=d(S),s[S.id]=M,S.addEventListener("dispose",x));const R=y.program;i.updateUBOMapping(S,R);const C=e.render.frame;r[S.id]!==C&&(u(S),r[S.id]=C)}function d(S){const y=f();S.__bindingPointIndex=y;const M=t.createBuffer(),R=S.__size,C=S.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,R,C),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,y,M),M}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){const y=s[S.id],M=S.uniforms,R=S.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let C=0,P=M.length;C<P;C++){const D=Array.isArray(M[C])?M[C]:[M[C]];for(let E=0,b=D.length;E<b;E++){const I=D[E];if(p(I,C,E,R)===!0){const F=I.__offset,w=Array.isArray(I.value)?I.value:[I.value];let L=0;for(let U=0;U<w.length;U++){const G=w[U],K=_(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,t.bufferSubData(t.UNIFORM_BUFFER,F+L,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,L),L+=K.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,F,I.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(S,y,M,R){const C=S.value,P=y+"_"+M;if(R[P]===void 0)return typeof C=="number"||typeof C=="boolean"?R[P]=C:R[P]=C.clone(),!0;{const D=R[P];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return R[P]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function g(S){const y=S.uniforms;let M=0;const R=16;for(let P=0,D=y.length;P<D;P++){const E=Array.isArray(y[P])?y[P]:[y[P]];for(let b=0,I=E.length;b<I;b++){const F=E[b],w=Array.isArray(F.value)?F.value:[F.value];for(let L=0,U=w.length;L<U;L++){const G=w[L],K=_(G),V=M%R,ie=V%K.boundary,te=V+ie;M+=ie,te!==0&&R-te<K.storage&&(M+=R-te),F.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=K.storage}}}const C=M%R;return C>0&&(M+=R-C),S.__size=M,S.__cache={},this}function _(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function x(S){const y=S.target;y.removeEventListener("dispose",x);const M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),t.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const S in s)t.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class UE{constructor(e={}){const{canvas:n=dv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let x=null,m=null;const S=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=is,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let R=!1;this._outputColorSpace=wn;let C=0,P=0,D=null,E=-1,b=null;const I=new Tt,F=new Tt;let w=null;const L=new Je(0);let U=0,G=n.width,K=n.height,V=1,ie=null,te=null;const fe=new Tt(0,0,G,K),Se=new Tt(0,0,G,K);let Xe=!1;const $=new Xm;let Q=!1,W=!1;const J=new It,re=new O,Ae=new Tt,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ie=!1;function at(){return D===null?V:1}let z=i;function ct(T,q){return n.getContext(T,q)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Td}`),n.addEventListener("webglcontextlost",me,!1),n.addEventListener("webglcontextrestored",Ee,!1),n.addEventListener("webglcontextcreationerror",ae,!1),z===null){const q="webgl2";if(z=ct(q,T),z===null)throw ct(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ve,Ue,Ce,St,we,Ke,Ft,Pt,h,v,A,N,X,H,se,ee,he,ye,oe,_e,ke,Re,pe,We;function B(){Ve=new qy(z),Ve.init(),Re=new CE(z,Ve),Ue=new Oy(z,Ve,e,Re),Ce=new AE(z,Ve),Ue.reversedDepthBuffer&&u&&Ce.buffers.depth.setReversed(!0),St=new $y(z),we=new hE,Ke=new RE(z,Ve,Ce,we,Ue,Re,St),Ft=new By(M),Pt=new Xy(M),h=new t_(z),pe=new Ny(z,h),v=new Yy(z,h,St,pe),A=new jy(z,v,h,St),oe=new Zy(z,Ue,Ke),ee=new Hy(we),N=new fE(M,Ft,Pt,Ve,Ue,pe,ee),X=new kE(M,we),H=new mE,se=new yE(Ve),ye=new Uy(M,Ft,Pt,Ce,A,p,c),he=new bE(M,A,Ue),We=new zE(z,St,Ue,Ce),_e=new Fy(z,Ve,St),ke=new Ky(z,Ve,St),St.programs=N.programs,M.capabilities=Ue,M.extensions=Ve,M.properties=we,M.renderLists=H,M.shadowMap=he,M.state=Ce,M.info=St}B();const ce=new DE(M,z);this.xr=ce,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const T=Ve.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ve.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){T!==void 0&&(V=T,this.setSize(G,K,!1))},this.getSize=function(T){return T.set(G,K)},this.setSize=function(T,q,Z=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=T,K=q,n.width=Math.floor(T*V),n.height=Math.floor(q*V),Z===!0&&(n.style.width=T+"px",n.style.height=q+"px"),this.setViewport(0,0,T,q)},this.getDrawingBufferSize=function(T){return T.set(G*V,K*V).floor()},this.setDrawingBufferSize=function(T,q,Z){G=T,K=q,V=Z,n.width=Math.floor(T*Z),n.height=Math.floor(q*Z),this.setViewport(0,0,T,q)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(fe)},this.setViewport=function(T,q,Z,j){T.isVector4?fe.set(T.x,T.y,T.z,T.w):fe.set(T,q,Z,j),Ce.viewport(I.copy(fe).multiplyScalar(V).round())},this.getScissor=function(T){return T.copy(Se)},this.setScissor=function(T,q,Z,j){T.isVector4?Se.set(T.x,T.y,T.z,T.w):Se.set(T,q,Z,j),Ce.scissor(F.copy(Se).multiplyScalar(V).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(T){Ce.setScissorTest(Xe=T)},this.setOpaqueSort=function(T){ie=T},this.setTransparentSort=function(T){te=T},this.getClearColor=function(T){return T.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(T=!0,q=!0,Z=!0){let j=0;if(T){let Y=!1;if(D!==null){const le=D.texture.format;Y=le===Ld||le===Pd||le===wd}if(Y){const le=D.texture.type,Me=le===ii||le===Ns||le===Bo||le===Go||le===Rd||le===Cd,Pe=ye.getClearColor(),be=ye.getClearAlpha(),Oe=Pe.r,Be=Pe.g,ze=Pe.b;Me?(g[0]=Oe,g[1]=Be,g[2]=ze,g[3]=be,z.clearBufferuiv(z.COLOR,0,g)):(_[0]=Oe,_[1]=Be,_[2]=ze,_[3]=be,z.clearBufferiv(z.COLOR,0,_))}else j|=z.COLOR_BUFFER_BIT}q&&(j|=z.DEPTH_BUFFER_BIT),Z&&(j|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",me,!1),n.removeEventListener("webglcontextrestored",Ee,!1),n.removeEventListener("webglcontextcreationerror",ae,!1),ye.dispose(),H.dispose(),se.dispose(),we.dispose(),Ft.dispose(),Pt.dispose(),A.dispose(),pe.dispose(),We.dispose(),N.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",ri),ce.removeEventListener("sessionend",Mf),ls.stop()};function me(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const T=St.autoReset,q=he.enabled,Z=he.autoUpdate,j=he.needsUpdate,Y=he.type;B(),St.autoReset=T,he.enabled=q,he.autoUpdate=Z,he.needsUpdate=j,he.type=Y}function ae(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ne(T){const q=T.target;q.removeEventListener("dispose",ne),Le(q)}function Le(T){$e(T),we.remove(T)}function $e(T){const q=we.get(T).programs;q!==void 0&&(q.forEach(function(Z){N.releaseProgram(Z)}),T.isShaderMaterial&&N.releaseShaderCache(T))}this.renderBufferDirect=function(T,q,Z,j,Y,le){q===null&&(q=ge);const Me=Y.isMesh&&Y.matrixWorld.determinant()<0,Pe=Jg(T,q,Z,j,Y);Ce.setMaterial(j,Me);let be=Z.index,Oe=1;if(j.wireframe===!0){if(be=v.getWireframeAttribute(Z),be===void 0)return;Oe=2}const Be=Z.drawRange,ze=Z.attributes.position;let st=Be.start*Oe,_t=(Be.start+Be.count)*Oe;le!==null&&(st=Math.max(st,le.start*Oe),_t=Math.min(_t,(le.start+le.count)*Oe)),be!==null?(st=Math.max(st,0),_t=Math.min(_t,be.count)):ze!=null&&(st=Math.max(st,0),_t=Math.min(_t,ze.count));const kt=_t-st;if(kt<0||kt===1/0)return;pe.setup(Y,j,Pe,Z,be);let At,yt=_e;if(be!==null&&(At=h.get(be),yt=ke,yt.setIndex(At)),Y.isMesh)j.wireframe===!0?(Ce.setLineWidth(j.wireframeLinewidth*at()),yt.setMode(z.LINES)):yt.setMode(z.TRIANGLES);else if(Y.isLine){let Ne=j.linewidth;Ne===void 0&&(Ne=1),Ce.setLineWidth(Ne*at()),Y.isLineSegments?yt.setMode(z.LINES):Y.isLineLoop?yt.setMode(z.LINE_LOOP):yt.setMode(z.LINE_STRIP)}else Y.isPoints?yt.setMode(z.POINTS):Y.isSprite&&yt.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)qo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))yt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Ne=Y._multiDrawStarts,Lt=Y._multiDrawCounts,lt=Y._multiDrawCount,En=be?h.get(be).bytesPerElement:1,Vs=we.get(j).currentProgram.getUniforms();for(let bn=0;bn<lt;bn++)Vs.setValue(z,"_gl_DrawID",bn),yt.render(Ne[bn]/En,Lt[bn])}else if(Y.isInstancedMesh)yt.renderInstances(st,kt,Y.count);else if(Z.isInstancedBufferGeometry){const Ne=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Lt=Math.min(Z.instanceCount,Ne);yt.renderInstances(st,kt,Lt)}else yt.render(st,kt)};function Et(T,q,Z){T.transparent===!0&&T.side===hn&&T.forceSinglePass===!1?(T.side=mn,T.needsUpdate=!0,fa(T,q,Z),T.side=rs,T.needsUpdate=!0,fa(T,q,Z),T.side=hn):fa(T,q,Z)}this.compile=function(T,q,Z=null){Z===null&&(Z=T),m=se.get(Z),m.init(q),y.push(m),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),T!==Z&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();const j=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const le=Y.material;if(le)if(Array.isArray(le))for(let Me=0;Me<le.length;Me++){const Pe=le[Me];Et(Pe,Z,Y),j.add(Pe)}else Et(le,Z,Y),j.add(le)}),m=y.pop(),j},this.compileAsync=function(T,q,Z=null){const j=this.compile(T,q,Z);return new Promise(Y=>{function le(){if(j.forEach(function(Me){we.get(Me).currentProgram.isReady()&&j.delete(Me)}),j.size===0){Y(T);return}setTimeout(le,10)}Ve.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let mt=null;function Mi(T){mt&&mt(T)}function ri(){ls.stop()}function Mf(){ls.start()}const ls=new Zm;ls.setAnimationLoop(Mi),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(T){mt=T,ce.setAnimationLoop(T),T===null?ls.stop():ls.start()},ce.addEventListener("sessionstart",ri),ce.addEventListener("sessionend",Mf),this.render=function(T,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(q),q=ce.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,q,D),m=se.get(T,y.length),m.init(q),y.push(m),J.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),$.setFromProjectionMatrix(J,gi,q.reversedDepth),W=this.localClippingEnabled,Q=ee.init(this.clippingPlanes,W),x=H.get(T,S.length),x.init(),S.push(x),ce.enabled===!0&&ce.isPresenting===!0){const le=M.xr.getDepthSensingMesh();le!==null&&tl(le,q,-1/0,M.sortObjects)}tl(T,q,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(ie,te),Ie=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Ie&&ye.addToRenderList(x,T),this.info.render.frame++,Q===!0&&ee.beginShadows();const Z=m.state.shadowsArray;he.render(Z,T,q),Q===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=x.opaque,Y=x.transmissive;if(m.setupLights(),q.isArrayCamera){const le=q.cameras;if(Y.length>0)for(let Me=0,Pe=le.length;Me<Pe;Me++){const be=le[Me];Sf(j,Y,T,be)}Ie&&ye.render(T);for(let Me=0,Pe=le.length;Me<Pe;Me++){const be=le[Me];yf(x,T,be,be.viewport)}}else Y.length>0&&Sf(j,Y,T,q),Ie&&ye.render(T),yf(x,T,q);D!==null&&P===0&&(Ke.updateMultisampleRenderTarget(D),Ke.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(M,T,q),pe.resetDefaultState(),E=-1,b=null,y.pop(),y.length>0?(m=y[y.length-1],Q===!0&&ee.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function tl(T,q,Z,j){if(T.visible===!1)return;if(T.layers.test(q.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(q);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||$.intersectsSprite(T)){j&&Ae.setFromMatrixPosition(T.matrixWorld).applyMatrix4(J);const Me=A.update(T),Pe=T.material;Pe.visible&&x.push(T,Me,Pe,Z,Ae.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||$.intersectsObject(T))){const Me=A.update(T),Pe=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ae.copy(T.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ae.copy(Me.boundingSphere.center)),Ae.applyMatrix4(T.matrixWorld).applyMatrix4(J)),Array.isArray(Pe)){const be=Me.groups;for(let Oe=0,Be=be.length;Oe<Be;Oe++){const ze=be[Oe],st=Pe[ze.materialIndex];st&&st.visible&&x.push(T,Me,st,Z,Ae.z,ze)}}else Pe.visible&&x.push(T,Me,Pe,Z,Ae.z,null)}}const le=T.children;for(let Me=0,Pe=le.length;Me<Pe;Me++)tl(le[Me],q,Z,j)}function yf(T,q,Z,j){const Y=T.opaque,le=T.transmissive,Me=T.transparent;m.setupLightsView(Z),Q===!0&&ee.setGlobalState(M.clippingPlanes,Z),j&&Ce.viewport(I.copy(j)),Y.length>0&&da(Y,q,Z),le.length>0&&da(le,q,Z),Me.length>0&&da(Me,q,Z),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Sf(T,q,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new kn(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?ki:ii,minFilter:bs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));const le=m.state.transmissionRenderTarget[j.id],Me=j.viewport||I;le.setSize(Me.z*M.transmissionResolutionScale,Me.w*M.transmissionResolutionScale);const Pe=M.getRenderTarget(),be=M.getActiveCubeFace(),Oe=M.getActiveMipmapLevel();M.setRenderTarget(le),M.getClearColor(L),U=M.getClearAlpha(),U<1&&M.setClearColor(16777215,.5),M.clear(),Ie&&ye.render(Z);const Be=M.toneMapping;M.toneMapping=is;const ze=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),Q===!0&&ee.setGlobalState(M.clippingPlanes,j),da(T,Z,j),Ke.updateMultisampleRenderTarget(le),Ke.updateRenderTargetMipmap(le),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let _t=0,kt=q.length;_t<kt;_t++){const At=q[_t],yt=At.object,Ne=At.geometry,Lt=At.material,lt=At.group;if(Lt.side===hn&&yt.layers.test(j.layers)){const En=Lt.side;Lt.side=mn,Lt.needsUpdate=!0,Ef(yt,Z,j,Ne,Lt,lt),Lt.side=En,Lt.needsUpdate=!0,st=!0}}st===!0&&(Ke.updateMultisampleRenderTarget(le),Ke.updateRenderTargetMipmap(le))}M.setRenderTarget(Pe,be,Oe),M.setClearColor(L,U),ze!==void 0&&(j.viewport=ze),M.toneMapping=Be}function da(T,q,Z){const j=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,le=T.length;Y<le;Y++){const Me=T[Y],Pe=Me.object,be=Me.geometry,Oe=Me.group;let Be=Me.material;Be.allowOverride===!0&&j!==null&&(Be=j),Pe.layers.test(Z.layers)&&Ef(Pe,q,Z,be,Be,Oe)}}function Ef(T,q,Z,j,Y,le){T.onBeforeRender(M,q,Z,j,Y,le),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(M,q,Z,j,T,le),Y.transparent===!0&&Y.side===hn&&Y.forceSinglePass===!1?(Y.side=mn,Y.needsUpdate=!0,M.renderBufferDirect(Z,q,j,Y,T,le),Y.side=rs,Y.needsUpdate=!0,M.renderBufferDirect(Z,q,j,Y,T,le),Y.side=hn):M.renderBufferDirect(Z,q,j,Y,T,le),T.onAfterRender(M,q,Z,j,Y,le)}function fa(T,q,Z){q.isScene!==!0&&(q=ge);const j=we.get(T),Y=m.state.lights,le=m.state.shadowsArray,Me=Y.state.version,Pe=N.getParameters(T,Y.state,le,q,Z),be=N.getProgramCacheKey(Pe);let Oe=j.programs;j.environment=T.isMeshStandardMaterial?q.environment:null,j.fog=q.fog,j.envMap=(T.isMeshStandardMaterial?Pt:Ft).get(T.envMap||j.environment),j.envMapRotation=j.environment!==null&&T.envMap===null?q.environmentRotation:T.envMapRotation,Oe===void 0&&(T.addEventListener("dispose",ne),Oe=new Map,j.programs=Oe);let Be=Oe.get(be);if(Be!==void 0){if(j.currentProgram===Be&&j.lightsStateVersion===Me)return Tf(T,Pe),Be}else Pe.uniforms=N.getUniforms(T),T.onBeforeCompile(Pe,M),Be=N.acquireProgram(Pe,be),Oe.set(be,Be),j.uniforms=Pe.uniforms;const ze=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ze.clippingPlanes=ee.uniform),Tf(T,Pe),j.needsLights=ex(T),j.lightsStateVersion=Me,j.needsLights&&(ze.ambientLightColor.value=Y.state.ambient,ze.lightProbe.value=Y.state.probe,ze.directionalLights.value=Y.state.directional,ze.directionalLightShadows.value=Y.state.directionalShadow,ze.spotLights.value=Y.state.spot,ze.spotLightShadows.value=Y.state.spotShadow,ze.rectAreaLights.value=Y.state.rectArea,ze.ltc_1.value=Y.state.rectAreaLTC1,ze.ltc_2.value=Y.state.rectAreaLTC2,ze.pointLights.value=Y.state.point,ze.pointLightShadows.value=Y.state.pointShadow,ze.hemisphereLights.value=Y.state.hemi,ze.directionalShadowMap.value=Y.state.directionalShadowMap,ze.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ze.spotShadowMap.value=Y.state.spotShadowMap,ze.spotLightMatrix.value=Y.state.spotLightMatrix,ze.spotLightMap.value=Y.state.spotLightMap,ze.pointShadowMap.value=Y.state.pointShadowMap,ze.pointShadowMatrix.value=Y.state.pointShadowMatrix),j.currentProgram=Be,j.uniformsList=null,Be}function bf(T){if(T.uniformsList===null){const q=T.currentProgram.getUniforms();T.uniformsList=hc.seqWithValue(q.seq,T.uniforms)}return T.uniformsList}function Tf(T,q){const Z=we.get(T);Z.outputColorSpace=q.outputColorSpace,Z.batching=q.batching,Z.batchingColor=q.batchingColor,Z.instancing=q.instancing,Z.instancingColor=q.instancingColor,Z.instancingMorph=q.instancingMorph,Z.skinning=q.skinning,Z.morphTargets=q.morphTargets,Z.morphNormals=q.morphNormals,Z.morphColors=q.morphColors,Z.morphTargetsCount=q.morphTargetsCount,Z.numClippingPlanes=q.numClippingPlanes,Z.numIntersection=q.numClipIntersection,Z.vertexAlphas=q.vertexAlphas,Z.vertexTangents=q.vertexTangents,Z.toneMapping=q.toneMapping}function Jg(T,q,Z,j,Y){q.isScene!==!0&&(q=ge),Ke.resetTextureUnits();const le=q.fog,Me=j.isMeshStandardMaterial?q.environment:null,Pe=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Hr,be=(j.isMeshStandardMaterial?Pt:Ft).get(j.envMap||Me),Oe=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Be=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ze=!!Z.morphAttributes.position,st=!!Z.morphAttributes.normal,_t=!!Z.morphAttributes.color;let kt=is;j.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(kt=M.toneMapping);const At=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,yt=At!==void 0?At.length:0,Ne=we.get(j),Lt=m.state.lights;if(Q===!0&&(W===!0||T!==b)){const an=T===b&&j.id===E;ee.setState(j,T,an)}let lt=!1;j.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Lt.state.version||Ne.outputColorSpace!==Pe||Y.isBatchedMesh&&Ne.batching===!1||!Y.isBatchedMesh&&Ne.batching===!0||Y.isBatchedMesh&&Ne.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ne.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ne.instancing===!1||!Y.isInstancedMesh&&Ne.instancing===!0||Y.isSkinnedMesh&&Ne.skinning===!1||!Y.isSkinnedMesh&&Ne.skinning===!0||Y.isInstancedMesh&&Ne.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ne.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ne.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ne.instancingMorph===!1&&Y.morphTexture!==null||Ne.envMap!==be||j.fog===!0&&Ne.fog!==le||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ee.numPlanes||Ne.numIntersection!==ee.numIntersection)||Ne.vertexAlphas!==Oe||Ne.vertexTangents!==Be||Ne.morphTargets!==ze||Ne.morphNormals!==st||Ne.morphColors!==_t||Ne.toneMapping!==kt||Ne.morphTargetsCount!==yt)&&(lt=!0):(lt=!0,Ne.__version=j.version);let En=Ne.currentProgram;lt===!0&&(En=fa(j,q,Y));let Vs=!1,bn=!1,to=!1;const Dt=En.getUniforms(),Un=Ne.uniforms;if(Ce.useProgram(En.program)&&(Vs=!0,bn=!0,to=!0),j.id!==E&&(E=j.id,bn=!0),Vs||b!==T){Ce.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Dt.setValue(z,"projectionMatrix",T.projectionMatrix),Dt.setValue(z,"viewMatrix",T.matrixWorldInverse);const xn=Dt.map.cameraPosition;xn!==void 0&&xn.setValue(z,re.setFromMatrixPosition(T.matrixWorld)),Ue.logarithmicDepthBuffer&&Dt.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Dt.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,bn=!0,to=!0)}if(Y.isSkinnedMesh){Dt.setOptional(z,Y,"bindMatrix"),Dt.setOptional(z,Y,"bindMatrixInverse");const an=Y.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Dt.setValue(z,"boneTexture",an.boneTexture,Ke))}Y.isBatchedMesh&&(Dt.setOptional(z,Y,"batchingTexture"),Dt.setValue(z,"batchingTexture",Y._matricesTexture,Ke),Dt.setOptional(z,Y,"batchingIdTexture"),Dt.setValue(z,"batchingIdTexture",Y._indirectTexture,Ke),Dt.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Dt.setValue(z,"batchingColorTexture",Y._colorsTexture,Ke));const Nn=Z.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&oe.update(Y,Z,En),(bn||Ne.receiveShadow!==Y.receiveShadow)&&(Ne.receiveShadow=Y.receiveShadow,Dt.setValue(z,"receiveShadow",Y.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Un.envMap.value=be,Un.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&q.environment!==null&&(Un.envMapIntensity.value=q.environmentIntensity),bn&&(Dt.setValue(z,"toneMappingExposure",M.toneMappingExposure),Ne.needsLights&&Qg(Un,to),le&&j.fog===!0&&X.refreshFogUniforms(Un,le),X.refreshMaterialUniforms(Un,j,V,K,m.state.transmissionRenderTarget[T.id]),hc.upload(z,bf(Ne),Un,Ke)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(hc.upload(z,bf(Ne),Un,Ke),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Dt.setValue(z,"center",Y.center),Dt.setValue(z,"modelViewMatrix",Y.modelViewMatrix),Dt.setValue(z,"normalMatrix",Y.normalMatrix),Dt.setValue(z,"modelMatrix",Y.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const an=j.uniformsGroups;for(let xn=0,nl=an.length;xn<nl;xn++){const us=an[xn];We.update(us,En),We.bind(us,En)}}return En}function Qg(T,q){T.ambientLightColor.needsUpdate=q,T.lightProbe.needsUpdate=q,T.directionalLights.needsUpdate=q,T.directionalLightShadows.needsUpdate=q,T.pointLights.needsUpdate=q,T.pointLightShadows.needsUpdate=q,T.spotLights.needsUpdate=q,T.spotLightShadows.needsUpdate=q,T.rectAreaLights.needsUpdate=q,T.hemisphereLights.needsUpdate=q}function ex(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,q,Z){const j=we.get(T);j.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),we.get(T.texture).__webglTexture=q,we.get(T.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Z,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,q){const Z=we.get(T);Z.__webglFramebuffer=q,Z.__useDefaultFramebuffer=q===void 0};const tx=z.createFramebuffer();this.setRenderTarget=function(T,q=0,Z=0){D=T,C=q,P=Z;let j=!0,Y=null,le=!1,Me=!1;if(T){const be=we.get(T);if(be.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(z.FRAMEBUFFER,null),j=!1;else if(be.__webglFramebuffer===void 0)Ke.setupRenderTarget(T);else if(be.__hasExternalTextures)Ke.rebindTextures(T,we.get(T.texture).__webglTexture,we.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const ze=T.depthTexture;if(be.__boundDepthTexture!==ze){if(ze!==null&&we.has(ze)&&(T.width!==ze.image.width||T.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(T)}}const Oe=T.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Me=!0);const Be=we.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Be[q])?Y=Be[q][Z]:Y=Be[q],le=!0):T.samples>0&&Ke.useMultisampledRTT(T)===!1?Y=we.get(T).__webglMultisampledFramebuffer:Array.isArray(Be)?Y=Be[Z]:Y=Be,I.copy(T.viewport),F.copy(T.scissor),w=T.scissorTest}else I.copy(fe).multiplyScalar(V).floor(),F.copy(Se).multiplyScalar(V).floor(),w=Xe;if(Z!==0&&(Y=tx),Ce.bindFramebuffer(z.FRAMEBUFFER,Y)&&j&&Ce.drawBuffers(T,Y),Ce.viewport(I),Ce.scissor(F),Ce.setScissorTest(w),le){const be=we.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+q,be.__webglTexture,Z)}else if(Me){const be=q;for(let Oe=0;Oe<T.textures.length;Oe++){const Be=we.get(T.textures[Oe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Oe,Be.__webglTexture,Z,be)}}else if(T!==null&&Z!==0){const be=we.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,be.__webglTexture,Z)}E=-1},this.readRenderTargetPixels=function(T,q,Z,j,Y,le,Me,Pe=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=we.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me]),be){Ce.bindFramebuffer(z.FRAMEBUFFER,be);try{const Oe=T.textures[Pe],Be=Oe.format,ze=Oe.type;if(!Ue.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=T.width-j&&Z>=0&&Z<=T.height-Y&&(T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pe),z.readPixels(q,Z,j,Y,Re.convert(Be),Re.convert(ze),le))}finally{const Oe=D!==null?we.get(D).__webglFramebuffer:null;Ce.bindFramebuffer(z.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(T,q,Z,j,Y,le,Me,Pe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=we.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me]),be)if(q>=0&&q<=T.width-j&&Z>=0&&Z<=T.height-Y){Ce.bindFramebuffer(z.FRAMEBUFFER,be);const Oe=T.textures[Pe],Be=Oe.format,ze=Oe.type;if(!Ue.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,st),z.bufferData(z.PIXEL_PACK_BUFFER,le.byteLength,z.STREAM_READ),T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pe),z.readPixels(q,Z,j,Y,Re.convert(Be),Re.convert(ze),0);const _t=D!==null?we.get(D).__webglFramebuffer:null;Ce.bindFramebuffer(z.FRAMEBUFFER,_t);const kt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await fv(z,kt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,st),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,le),z.deleteBuffer(st),z.deleteSync(kt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,q=null,Z=0){const j=Math.pow(2,-Z),Y=Math.floor(T.image.width*j),le=Math.floor(T.image.height*j),Me=q!==null?q.x:0,Pe=q!==null?q.y:0;Ke.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,Z,0,0,Me,Pe,Y,le),Ce.unbindTexture()};const nx=z.createFramebuffer(),ix=z.createFramebuffer();this.copyTextureToTexture=function(T,q,Z=null,j=null,Y=0,le=null){le===null&&(Y!==0?(qo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=Y,Y=0):le=0);let Me,Pe,be,Oe,Be,ze,st,_t,kt;const At=T.isCompressedTexture?T.mipmaps[le]:T.image;if(Z!==null)Me=Z.max.x-Z.min.x,Pe=Z.max.y-Z.min.y,be=Z.isBox3?Z.max.z-Z.min.z:1,Oe=Z.min.x,Be=Z.min.y,ze=Z.isBox3?Z.min.z:0;else{const Nn=Math.pow(2,-Y);Me=Math.floor(At.width*Nn),Pe=Math.floor(At.height*Nn),T.isDataArrayTexture?be=At.depth:T.isData3DTexture?be=Math.floor(At.depth*Nn):be=1,Oe=0,Be=0,ze=0}j!==null?(st=j.x,_t=j.y,kt=j.z):(st=0,_t=0,kt=0);const yt=Re.convert(q.format),Ne=Re.convert(q.type);let Lt;q.isData3DTexture?(Ke.setTexture3D(q,0),Lt=z.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Ke.setTexture2DArray(q,0),Lt=z.TEXTURE_2D_ARRAY):(Ke.setTexture2D(q,0),Lt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,q.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,q.unpackAlignment);const lt=z.getParameter(z.UNPACK_ROW_LENGTH),En=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Vs=z.getParameter(z.UNPACK_SKIP_PIXELS),bn=z.getParameter(z.UNPACK_SKIP_ROWS),to=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,At.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,At.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Oe),z.pixelStorei(z.UNPACK_SKIP_ROWS,Be),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ze);const Dt=T.isDataArrayTexture||T.isData3DTexture,Un=q.isDataArrayTexture||q.isData3DTexture;if(T.isDepthTexture){const Nn=we.get(T),an=we.get(q),xn=we.get(Nn.__renderTarget),nl=we.get(an.__renderTarget);Ce.bindFramebuffer(z.READ_FRAMEBUFFER,xn.__webglFramebuffer),Ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,nl.__webglFramebuffer);for(let us=0;us<be;us++)Dt&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,we.get(T).__webglTexture,Y,ze+us),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,we.get(q).__webglTexture,le,kt+us)),z.blitFramebuffer(Oe,Be,Me,Pe,st,_t,Me,Pe,z.DEPTH_BUFFER_BIT,z.NEAREST);Ce.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||we.has(T)){const Nn=we.get(T),an=we.get(q);Ce.bindFramebuffer(z.READ_FRAMEBUFFER,nx),Ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,ix);for(let xn=0;xn<be;xn++)Dt?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nn.__webglTexture,Y,ze+xn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Nn.__webglTexture,Y),Un?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,an.__webglTexture,le,kt+xn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,an.__webglTexture,le),Y!==0?z.blitFramebuffer(Oe,Be,Me,Pe,st,_t,Me,Pe,z.COLOR_BUFFER_BIT,z.NEAREST):Un?z.copyTexSubImage3D(Lt,le,st,_t,kt+xn,Oe,Be,Me,Pe):z.copyTexSubImage2D(Lt,le,st,_t,Oe,Be,Me,Pe);Ce.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Un?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Lt,le,st,_t,kt,Me,Pe,be,yt,Ne,At.data):q.isCompressedArrayTexture?z.compressedTexSubImage3D(Lt,le,st,_t,kt,Me,Pe,be,yt,At.data):z.texSubImage3D(Lt,le,st,_t,kt,Me,Pe,be,yt,Ne,At):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,le,st,_t,Me,Pe,yt,Ne,At.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,le,st,_t,At.width,At.height,yt,At.data):z.texSubImage2D(z.TEXTURE_2D,le,st,_t,Me,Pe,yt,Ne,At);z.pixelStorei(z.UNPACK_ROW_LENGTH,lt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,En),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Vs),z.pixelStorei(z.UNPACK_SKIP_ROWS,bn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,to),le===0&&q.generateMipmaps&&z.generateMipmap(Lt),Ce.unbindTexture()},this.initRenderTarget=function(T){we.get(T).__webglFramebuffer===void 0&&Ke.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ke.setTextureCube(T,0):T.isData3DTexture?Ke.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ke.setTexture2DArray(T,0):Ke.setTexture2D(T,0),Ce.unbindTexture()},this.resetState=function(){C=0,P=0,D=null,Ce.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),n.unpackColorSpace=ft._getUnpackColorSpace()}}const Ih=new cs,Ha=new O;class Gd extends qv{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new rt(e,3)),this.setAttribute("uv",new rt(n,2))}applyMatrix4(e){const n=this.attributes.instanceStart,i=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(e),i.applyMatrix4(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const i=new Ku(n,6,1);return this.setAttribute("instanceStart",new xi(i,3,0)),this.setAttribute("instanceEnd",new xi(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const i=new Ku(n,6,1);return this.setAttribute("instanceColorStart",new xi(i,3,0)),this.setAttribute("instanceColorEnd",new xi(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Vv(e.geometry)),this}fromLineSegments(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;e!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Ih.setFromBufferAttribute(n),this.boundingBox.union(Ih))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $r),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(e!==void 0&&n!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ha.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ha)),Ha.fromBufferAttribute(n,r),s=Math.max(s,i.distanceToSquared(Ha));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}xe.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new De(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Sn.line={uniforms:Gr.merge([xe.common,xe.fog,xe.line]),vertexShader:`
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
		`};class t0 extends pn{constructor(e){super({type:"LineMaterial",uniforms:Gr.clone(Sn.line.uniforms),vertexShader:Sn.line.vertexShader,fragmentShader:Sn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const zl=new Tt,kh=new O,zh=new O,jt=new Tt,Jt=new Tt,oi=new Tt,Ul=new O,Nl=new It,en=new Jv,Uh=new O,Ba=new cs,Ga=new $r,ai=new Tt;let fi,ks;function Nh(t,e,n){return ai.set(0,0,-e,1).applyMatrix4(t.projectionMatrix),ai.multiplyScalar(1/ai.w),ai.x=ks/n.width,ai.y=ks/n.height,ai.applyMatrix4(t.projectionMatrixInverse),ai.multiplyScalar(1/ai.w),Math.abs(Math.max(ai.x,ai.y))}function NE(t,e){const n=t.matrixWorld,i=t.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,c=o;a<c;a++){en.start.fromBufferAttribute(s,a),en.end.fromBufferAttribute(r,a),en.applyMatrix4(n);const l=new O,d=new O;fi.distanceSqToSegment(en.start,en.end,d,l),d.distanceTo(l)<ks*.5&&e.push({point:d,pointOnLine:l,distance:fi.origin.distanceTo(d),object:t,face:null,faceIndex:a,uv:null,uv1:null})}}function FE(t,e,n){const i=e.projectionMatrix,r=t.material.resolution,o=t.matrixWorld,a=t.geometry,c=a.attributes.instanceStart,l=a.attributes.instanceEnd,d=Math.min(a.instanceCount,c.count),f=-e.near;fi.at(1,oi),oi.w=1,oi.applyMatrix4(e.matrixWorldInverse),oi.applyMatrix4(i),oi.multiplyScalar(1/oi.w),oi.x*=r.x/2,oi.y*=r.y/2,oi.z=0,Ul.copy(oi),Nl.multiplyMatrices(e.matrixWorldInverse,o);for(let u=0,p=d;u<p;u++){if(jt.fromBufferAttribute(c,u),Jt.fromBufferAttribute(l,u),jt.w=1,Jt.w=1,jt.applyMatrix4(Nl),Jt.applyMatrix4(Nl),jt.z>f&&Jt.z>f)continue;if(jt.z>f){const y=jt.z-Jt.z,M=(jt.z-f)/y;jt.lerp(Jt,M)}else if(Jt.z>f){const y=Jt.z-jt.z,M=(Jt.z-f)/y;Jt.lerp(jt,M)}jt.applyMatrix4(i),Jt.applyMatrix4(i),jt.multiplyScalar(1/jt.w),Jt.multiplyScalar(1/Jt.w),jt.x*=r.x/2,jt.y*=r.y/2,Jt.x*=r.x/2,Jt.y*=r.y/2,en.start.copy(jt),en.start.z=0,en.end.copy(Jt),en.end.z=0;const _=en.closestPointToPointParameter(Ul,!0);en.at(_,Uh);const x=uv.lerp(jt.z,Jt.z,_),m=x>=-1&&x<=1,S=Ul.distanceTo(Uh)<ks*.5;if(m&&S){en.start.fromBufferAttribute(c,u),en.end.fromBufferAttribute(l,u),en.start.applyMatrix4(o),en.end.applyMatrix4(o);const y=new O,M=new O;fi.distanceSqToSegment(en.start,en.end,M,y),n.push({point:M,pointOnLine:y,distance:fi.origin.distanceTo(M),object:t,face:null,faceIndex:u,uv:null,uv1:null})}}}class n0 extends Ut{constructor(e=new Gd,n=new t0({color:Math.random()*16777215})){super(e,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,n=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*n.count);for(let o=0,a=0,c=n.count;o<c;o++,a+=2)kh.fromBufferAttribute(n,o),zh.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+kh.distanceTo(zh);const r=new Ku(s,2,1);return e.setAttribute("instanceDistanceStart",new xi(r,1,0)),e.setAttribute("instanceDistanceEnd",new xi(r,1,1)),this}raycast(e,n){const i=this.material.worldUnits,s=e.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;fi=e.ray;const o=this.matrixWorld,a=this.geometry,c=this.material;ks=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Ga.copy(a.boundingSphere).applyMatrix4(o);let l;if(i)l=ks*.5;else{const f=Math.max(s.near,Ga.distanceToPoint(fi.origin));l=Nh(s,f,c.resolution)}if(Ga.radius+=l,fi.intersectsSphere(Ga)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Ba.copy(a.boundingBox).applyMatrix4(o);let d;if(i)d=ks*.5;else{const f=Math.max(s.near,Ba.distanceToPoint(fi.origin));d=Nh(s,f,c.resolution)}Ba.expandByScalar(d),fi.intersectsBox(Ba)!==!1&&(i?NE(this,n):FE(this,s,n))}onBeforeRender(e){const n=this.material.uniforms;n&&n.resolution&&(e.getViewport(zl),this.material.uniforms.resolution.value.set(zl.z,zl.w))}}const i0=[];function ot(t,e,n={}){const i=new t0({color:t,linewidth:e,transparent:n.transparent??!1,opacity:n.opacity??1,fog:n.fog??!0,depthWrite:!1,alphaToCoverage:!0});return i.userData.baseWidth=e,i0.push(i),i}function s0(t){return t.attributes.position.array}function Lo(t,e){const n=new Gd,i=s0(t);i.length<6?n.setPositions([0,0,0,0,0,0]):n.setPositions(i);const s=new n0(n,e);return s.frustumCulled=!1,s.visible=i.length>=6,s}function Xt(t,e){const n=new Gd;n.setPositions(t);const i=new n0(n,e);return i.frustumCulled=!1,i}function Vd(t,e){const n=s0(e);if(n.length<6){t.visible=!1;return}t.visible=!0,t.geometry.setPositions(n)}function uo(t,e){if(e.length<6){t.visible=!1;return}t.visible=!0,t.geometry.setPositions(e)}function r0(t,e,n=1){for(const i of i0)i.resolution.set(t,e),i.linewidth=i.userData.baseWidth*n}const OE=["mines","scanner","shield","caltrops"],na=["mines","caltrops","scanner","shield"],HE=3,o0=90,BE=60,GE=3600,VE=1.6,Wd=2.2,a0=3,WE=2,c0=120,l0=2.2,XE=1800,qE=2,YE=5,KE=.97,u0=3600,$E=1800,ZE=90,jE=90,d0=2400,JE=6,QE=1200,e1=6,t1=2,Fh=5.5;function ju(t){return t==="mines"||t==="caltrops"}function n1(t){return t==="mines"?HE:t==="caltrops"?WE:0}function i1(t){return t==="mines"?o0:t==="caltrops"?c0:t==="scanner"?u0:t==="shield"?d0:0}function Vr(t){return{id:t,charges:n1(t),cooldownUntil:0}}const Xd=[{id:"mines",label:"Mine Layer",code:"MINE",description:"Deploy limited pressure mines with an arming delay."},{id:"scanner",label:"Scanner Beacon",code:"SCAN",description:"Deploy a destructible team scanner pulse that reveals enemies through cover."},{id:"shield",label:"Shield Emitter",code:"SHLD",description:"Raise a small temporary shell barrier."},{id:"caltrops",label:"Caltrops",code:"CAL",description:"Scatter ground hazards that slow and damage treads."}];function qd(t){let e=t>>>0;const n=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:n,int:(i,s)=>i+Math.floor(n()*(s-i+1)),state:()=>e}}const ue=.3,ia={hull:3,tread:2,gun:2,engine:2,core:1,ammo:1,scanner:6},s1={hull:1,tread:1.2,gun:.8,engine:1.5,core:1,ammo:1,scanner:3},r1={H:"hull",T:"tread",G:"gun",E:"engine",C:"core",A:"ammo",S:"scanner"};function Wc(t){return{size:t,cells:new Array(t.x*t.y*t.z).fill(null),rev:0}}function Yd(t,e,n,i){return e>=0&&n>=0&&i>=0&&e<t.size.x&&n<t.size.y&&i<t.size.z}function Kd(t,e,n,i){return e+n*t.size.x+i*t.size.x*t.size.y}function Nt(t,e,n,i){return Yd(t,e,n,i)?t.cells[Kd(t,e,n,i)]:null}function os(t,e,n,i,s){Yd(t,e,n,i)&&(t.cells[Kd(t,e,n,i)]=s,t.rev++)}function $d(t,e){let n=0;for(const i of t.cells)i&&i.type===e&&n++;return n}function Ct(t){const e=t.length,n=Math.max(...t.map(r=>r.length)),i=Math.max(...t.map(r=>Math.max(...r.map(o=>o.length)))),s=Wc({x:i,y:e,z:n});for(let r=0;r<e;r++)for(let o=0;o<n;o++){const a=t[r][o]??"";for(let c=0;c<i;c++){const l=r1[a[c]??"."];l&&(s.cells[Kd(s,c,r,o)]={type:l,hp:ia[l]})}}return s.rev=1,s}function Vn(t,e){let n=0;for(const i of t.cells)i&&i.type===e&&(n+=i.hp);return n}function Zd(t,e){return{hull:Vn(t,"hull")+Vn(e,"hull"),core:Vn(t,"core"),tread:Vn(t,"tread"),gun:Vn(e,"gun"),engine:Vn(t,"engine")}}function Fl(t,e){return e<=0?0:Math.max(0,Math.min(1,t/e))}function Pc(t){if(t.systems)return t.systems;const e=Fl(Vn(t.hull,"tread"),t.maxHp.tread),n=Fl(Vn(t.hull,"engine"),t.maxHp.engine),i=Fl(Vn(t.turret,"gun"),t.maxHp.gun);return t.systems={drive:Math.max(0,Math.min(1,e*(.8+.2*n))),weapon:Math.max(0,Math.min(1,i))},t.systems}function o1(t){return Math.max(0,Math.min(1,t))}function a1(t){return Math.max(0,Math.min(1,t))}function c1(t){return .3+.7*Math.max(0,Math.min(1,t))}function l1(t){return .4+.6*Math.max(0,Math.min(1,t))}function u1(t){return 1+1.5*(1-Math.max(0,Math.min(1,t)))}const wi=()=>({throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1,firePressed:!1,deploy:!1,deployPressed:!1}),Ju=[Array(10).fill("TT.......TT"),["TTHHEEEHHTT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHCHHHHT","TTHHHHCHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TT.HHHHH.TT","TT..HHH..TT"],["....E.E....",".TTEEEEETT.",".TTHHHHHTT.",".TTHHHHHTT.",".TTHHHHHTT.",".TTHHHHHTT.",".TT.HHH.TT.",".TT..H..TT.","...........","..........."]],Qu=[[".HHH.","HHHHH","HHGHH",".GGG.",".GGG.",".GGG."],[".....",".HHH.",".HHH.","..G..","..G..","..G.."]],f0=-.09,h0=1.05,d1=1.4,Ci=(t,e,n)=>t<e?e:t>n?n:t;function p0(t,e){let n=0;for(const r of[t,e])for(const o of r.cells)o&&(n+=s1[o.type]);const i=90/Math.sqrt(n),s=$d(t,"tread");return{mass:n,topSpeed:i,accel:i/2.5,turnRate:1.8*Ci(s/72,.5,1.5),turretSlew:2.2,fireRateMul:1,damageTakenMul:1}}function Mr(t,e,n,i,s=0,r=t===0){const o=Ct(Ju),a=Ct(Qu);return{id:t,team:s,hull:o,turret:a,hullBlueprint:Ct(Ju),turretBlueprint:Ct(Qu),x:e,z:n,heading:i,speed:0,turretYaw:0,gunPitch:0,stats:p0(o,a),maxHp:Zd(o,a),turretPivot:{x:0,y:o.size.y*ue,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,selfDestructBy:null,pointDefense:!1,human:r,variant:"player"}}const f1=Ju,h1=Qu,p1=[Array(14).fill("TT.........TT"),["TTHHEEEEEHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TT.HHHHHHH.TT","TT..HHHHH..TT","TT...HHH...TT"],[".............",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHCHHHTT.",".TTHHHCHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TT.HHHHH.TT.",".TT..HHH..TT.",".TT...H...TT.","............."]],m1=[[".HHHH.","HHHHHH","HHGGHH",".HGGH.",".GGGG.",".GGGG.",".GGGG.",".GGGG.",".GGGG."],["......",".HHHH.",".HGGH.","..GG..","..GG..","..GG..","..GG..","..GG..","..GG.."]];function jd(t,e,n,i,s,r=1,o=!1){const a=e==="slow"?f1:p1,c=e==="slow"?h1:m1,l=Ct(a),d=Ct(c),f=p0(l,d),u=e==="super",p=u?1.8:1;return f.topSpeed*=p,f.accel=f.topSpeed/(u?1.8:2.5),f.turretSlew=u?2.8:1.4,u&&(f.turnRate*=1.12,f.fireRateMul=.5,f.damageTakenMul=.5),{id:t,team:r,hull:l,turret:d,hullBlueprint:Ct(a),turretBlueprint:Ct(c),x:n,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:f,maxHp:Zd(l,d),turretPivot:{x:0,y:l.size.y*ue,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,selfDestructBy:null,pointDefense:u,human:o,variant:e}}function m0(t,e){const n=Math.cos(t.heading),i=Math.sin(t.heading);return[t.x+e[0]*n+e[2]*i,e[1],t.z-e[0]*i+e[2]*n]}function Xc(t,e){const n=Math.cos(t.heading),i=Math.sin(t.heading),s=e[0]-t.x,r=e[2]-t.z;return[s*n-r*i,e[1],s*i+r*n]}function Jr(t,e){const n=Math.cos(t.gunPitch),i=Math.sin(t.gunPitch),s=e[1]*n+e[2]*i,r=-e[1]*i+e[2]*n,o=Math.cos(t.turretYaw),a=Math.sin(t.turretYaw),c=e[0]*o+r*a,l=-e[0]*a+r*o;return m0(t,[c+t.turretPivot.x,s+t.turretPivot.y,l+t.turretPivot.z])}function g0(t,e){const n=Xc(t,e),i=n[0]-t.turretPivot.x,s=n[1]-t.turretPivot.y,r=n[2]-t.turretPivot.z,o=Math.cos(t.turretYaw),a=Math.sin(t.turretYaw),c=i*o-r*a,l=i*a+r*o,d=Math.cos(t.gunPitch),f=Math.sin(t.gunPitch);return[c,s*d-l*f,s*f+l*d]}function ed(t){const e=t.heading+t.turretYaw,n=Math.cos(t.gunPitch);return[n*Math.sin(e),Math.sin(t.gunPitch),n*Math.cos(e)]}function x0(t,e,n,i){const s=Pc(t),r=Ci(e.throttle,-1,1)*t.stats.topSpeed*o1(s.drive),o=t.stats.accel*c1(s.drive)*n;t.speed+=Ci(r-t.speed,-o,o),t.heading+=Ci(e.turn,-1,1)*t.stats.turnRate*a1(s.drive)*n,t.x+=Math.sin(t.heading)*t.speed*n,t.z+=Math.cos(t.heading)*t.speed*n;const a=i-1.5;t.x=Ci(t.x,-a,a),t.z=Ci(t.z,-a,a),t.turretYaw+=Ci(e.turretYaw,-1,1)*t.stats.turretSlew*l1(s.weapon)*n,t.gunPitch=Ci(t.gunPitch+Ci(e.gunPitch,-1,1)*d1*n,f0,h0)}const Oh=[[".HHH.","HHHHH","HHCHH","HHHHH",".HHH."],["HHHHH","HHHHH","HHHHH","HHHHH","HHHHH"],[".HHH.","HHHHH","HHHHH","HHHHH",".HHH."]],Hh=[["..G..",".GGG.","GGGGG",".GGG.","..G..","..G..","..G..","..G..","..G.."],[".....","..G..","..G..","..G..","..G..","..G..","..G..","..G..","....."]];function v0(t,e,n,i,s){const r=Ct(Oh),o=Ct(Hh);return{id:t,team:e,hull:r,turret:o,hullBlueprint:Ct(Oh),turretBlueprint:Ct(Hh),x:n,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:{mass:1,topSpeed:0,accel:0,turnRate:0,turretSlew:1.6,fireRateMul:1,damageTakenMul:1},maxHp:Zd(r,o),turretPivot:{x:0,y:r.size.y*ue,z:0},alive:!0,cooldown:0,spawnTick:-1e3,selfDestructTick:null,selfDestructBy:null,stationary:!0}}const wr=17,Ol=5;function g1(t,e,n){const i=(wr-1)/2;for(let s=0;s<wr;s++)for(let r=0;r<wr;r++){const o=r-i,a=s-i;o*o+a*a<=n*n&&os(t,r,e,s,{type:"hull",hp:ia.hull})}}function x1(){const t=Wc({x:wr,y:40,z:wr}),e=Math.floor((wr-Ol)/2);for(let n=e;n<e+Ol;n++)for(let i=e;i<e+Ol;i++)for(let s=0;s<=18;s++)os(t,i,s,n,{type:"hull",hp:ia.hull});for(let n=14;n<40;n++){const i=(n-14)/25;g1(t,n,Math.max(1,Math.round(8*(1-i))))}return t.rev=1,t}function v1(t){return x1()}const _1=[{kind:"pine",x:24,z:30},{kind:"pine",x:-38,z:12},{kind:"pine",x:60,z:-45},{kind:"pine",x:-70,z:-60},{kind:"pine",x:10,z:-90},{kind:"pine",x:95,z:70},{kind:"pine",x:-110,z:85},{kind:"pine",x:-15,z:55},{kind:"pine",x:45,z:80},{kind:"pine",x:-60,z:-20},{kind:"pine",x:80,z:-10},{kind:"pine",x:-95,z:-105},{kind:"pine",x:130,z:20}],M1=[["HHHHHHHHHH"],["HHHHHHHHHH"],["HHHHHHHHHH"]],y1=Array.from({length:12},()=>["H".repeat(40),"H".repeat(40),"H".repeat(40)]),S1=Array.from({length:12},()=>Array(40).fill("HHH")),E1=[["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH"]],b1=[["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"]],T1=[["HHHH","HAAH","HAAH","HHHH"],["HHHH","HAAH","HAAH","HHHH"]],A1=[["HH.","HHH",".HH"],["HH.",".H.","..."]],R1=[["H"],["H"],["H"],["G"]];function Bh(t){const e=t===9,n=e?11:6,i=Wc({x:t,y:n,z:3}),s=(t-1)/2,r=(l,d,f)=>{os(i,l,d,f,{type:"scanner",hp:ia.scanner})};for(let l=0;l<3;l++)for(let d=s-1;d<=s+1;d++)r(d,0,l);const o=e?4:2;for(let l=1;l<=o;l++)r(s,l,1);const a=e?7:3,c=e?3.6:2;for(let l=0;l<n;l++)for(let d=0;d<t;d++){const f=d-s,u=l-a,p=Math.hypot(f,u);p>c||(r(d,l,1),p>c-1.2&&r(d,l,2))}return r(s,a,2),i.rev=1,i}const C1=Array.from({length:12},()=>["H".repeat(60),"H".repeat(60),"H".repeat(60)]),w1=Array.from({length:12},()=>Array(60).fill("HHH")),P1=Array.from({length:12},()=>["H".repeat(100),"H".repeat(100),"H".repeat(100)]),L1=Array.from({length:12},()=>Array(100).fill("HHH"));function D1(t){switch(t){case"mazeWallX":return Ct(C1);case"mazeWallZ":return Ct(w1);case"mazeWallX30":return Ct(P1);case"mazeWallZ30":return Ct(L1);case"wall":return Ct(M1);case"baseWallX":return Ct(y1);case"baseWallZ":return Ct(S1);case"bunker":return Ct(E1);case"tower":return Ct(b1);case"depot":return Ct(T1);case"rocks":return Ct(A1);case"scan":return Bh(9);case"beacon":return Bh(5);case"pylon":return Ct(R1);case"pine":return v1()}}function jn(t,e,n,i,s,r=!1){return{id:t,kind:e,grid:D1(e),x:n,z:i,owner:s,indestructible:r}}function Wr(t){if(t.kind!=="scan"&&t.kind!=="beacon")return!0;const e=t.grid,n=Math.floor(e.size.y*.5);for(let i=0;i<e.size.z;i++)for(let s=n;s<e.size.y;s++)for(let r=0;r<e.size.x;r++)if(Nt(e,r,s,i))return!0;return!1}function _0(t,e){const n=[];for(let i=0;i<t.size.z;i++)for(let s=0;s<t.size.y;s++)for(let r=0;r<t.size.x;r++){const o=Nt(t,r,s,i);if(!o)continue;(e==="hull"?o.type==="core":e==="turret"?o.type==="gun":s===0)&&n.push([r,s,i])}return n}const I1=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function Do(t,e,n,i=1/0){if(e.length===0){const f=[];for(let u=0;u<t.size.z;u++)for(let p=0;p<t.size.y;p++)for(let g=0;g<t.size.x;g++){const _=Nt(t,g,p,u);_&&(f.length<i&&(f.push([g,p,u]),n&&n.push(_.type)),os(t,g,p,u,null))}return f}const s=t.size.x,r=t.size.y,o=t.size.z,a=new Uint8Array(s*r*o),c=(f,u,p)=>f+u*s+p*s*r,l=[];for(const f of e){const u=f[0],p=f[1],g=f[2];if(u<0||p<0||g<0||u>=s||p>=r||g>=o)continue;const _=c(u,p,g);a[_]||(a[_]=1,l.push(_))}for(;l.length;){const f=l.pop(),u=f%s,p=Math.floor(f/s)%r,g=Math.floor(f/(s*r));for(const _ of I1){const x=u+_[0],m=p+_[1],S=g+_[2];if(x<0||m<0||S<0||x>=s||m>=r||S>=o)continue;const y=c(x,m,S);a[y]||!t.cells[y]||(a[y]=1,l.push(y))}}const d=[];for(let f=0;f<o;f++)for(let u=0;u<r;u++)for(let p=0;p<s;p++){const g=c(p,u,f);!t.cells[g]||a[g]||(d.length<i&&(d.push([p,u,f]),n&&n.push(t.cells[g].type)),os(t,p,u,f,null))}return d}function Yo(t,e,n,i,s=!1){const r=ue,o=[e[0]/r+t.size.x/2,e[1]/r,e[2]/r+t.size.z/2],a=[n[0]/r,n[1]/r,n[2]/r];if(a[0]===0&&a[1]===0&&a[2]===0)return[];let c=0,l=i;for(let m=0;m<3;m++){const y=m===0?t.size.x:m===1?t.size.y:t.size.z;if(Math.abs(a[m])<1e-12){if(o[m]<0||o[m]>y)return[];continue}let M=(0-o[m])/a[m],R=(y-o[m])/a[m];if(M>R&&([M,R]=[R,M]),M>c&&(c=M),R<l&&(l=R),c>l)return[]}if(l<0)return[];const d=Math.min(i,l),f=[Math.floor(o[0]),Math.floor(o[1]),Math.floor(o[2])],u=[a[0]>0?1:a[0]<0?-1:0,a[1]>0?1:a[1]<0?-1:0,a[2]>0?1:a[2]<0?-1:0],p=[a[0]!==0?Math.abs(1/a[0]):1/0,a[1]!==0?Math.abs(1/a[1]):1/0,a[2]!==0?Math.abs(1/a[2]):1/0],g=[0,1,2].map(m=>a[m]===0?1/0:((u[m]>0?f[m]+1:f[m])-o[m])/a[m]),_=[];let x=0;for(let m=0;m<1024&&!(x>d||Yd(t,f[0],f[1],f[2])&&Nt(t,f[0],f[1],f[2])&&(_.push({cell:[f[0],f[1],f[2]],t:x}),s));m++){const S=g[0]<=g[1]?g[0]<=g[2]?0:2:g[1]<=g[2]?1:2;x=g[S],f[S]+=u[S],g[S]+=p[S]}return _}const Jd=120,M0=.9,k1=6,z1=1,y0=2.5,S0=3,E0=400,U1=72,Io=4096,td=36e3,b0=7200,N1=45,F1={hull:2,tread:2,gun:1.5,engine:2,core:3,ammo:1,scanner:5},T0=7,O1=6,Hl=4,zs=9,Ko=6.5,H1=7,Gh=100,Vh=12,B1=6,G1=2400,V1=3,W1=8,A0=600,X1=8,q1=8,Y1=180,K1=60,$1=5;function hr(t){const e=Math.max(0,Math.min(t,$1));return Y1+e*K1}const Z1=30,R0=150,j1=300,nd=180,J1=120;function As(t,e){const n=e.human===!0&&t.bomber?.playerControlled===!0&&t.bomber.owner===e.id;return e.alive&&t.tick-e.spawnTick>=J1&&!n}function Qd(t,e,n){let i=t.incomingFire.get(e);i||(i=new Map,t.incomingFire.set(e,i)),i.set(n,t.tick)}function C0(t,e,n=nd){const i=t.incomingFire.get(e);return i?[...i.entries()].filter(([,s])=>t.tick-s<=n).map(([s])=>s):[]}function Fs(t,e,n){const i=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return!0;const r=[i[0]/s,i[1]/s,i[2]/s];for(const o of t.structures){if(o.grid.cells.every(c=>!c))continue;const a=[e[0]-o.x,e[1],e[2]-o.z];if(Yo(o.grid,a,r,s,!0).length)return!1}return!0}function Q1(t,e,n,i,s){let r=i,o="max";if(n[1]<-1e-6){const a=-e[1]/n[1];a>=0&&a<r&&(r=a,o="ground")}for(const a of t.structures){if(a.grid.cells.every(d=>!d))continue;const c=[e[0]-a.x,e[1],e[2]-a.z],l=Yo(a.grid,c,n,r,!0);l.length&&l[0].t<r&&(r=l[0].t,o="grid")}for(const a of t.tanks)if(!(!a.alive||a.id===s))for(const c of["hull","turret"]){const l=c==="hull"?a.hull:a.turret,d=c==="hull"?Xc:g0,f=d(a,e),u=eb(d(a,[e[0]+n[0],e[1]+n[1],e[2]+n[2]]),f),p=Yo(l,f,u,r,!0);p.length&&p[0].t<r&&(r=p[0].t,o="grid")}return{pos:[e[0]+n[0]*r,e[1]+n[1]*r,e[2]+n[2]*r],hit:o}}const eb=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]];function fo(t,e,n,i){let s=t.awareness.get(e.id);s||(s=new Map,t.awareness.set(e.id,s)),s.set(n.id,{x:n.x,z:n.z,heading:n.heading,turretYaw:n.turretYaw,tick:t.tick,source:i})}function w0(t){for(const s of t.structures)s.untilTick===void 0||t.tick<s.untilTick||s.grid.cells.some(Boolean)&&(s.grid.cells.fill(null),s.grid.rev++);for(const[s,r]of t.incomingFire){for(const[o,a]of r)t.tick-a>nd&&r.delete(o);r.size||t.incomingFire.delete(s)}const e=t.tanks.filter(s=>s.alive),n=(s,r)=>t.mode==="ffa"?s.id!==r.id:s.team!==r.team,i=t.tick%6===0;for(const s of e){let r=t.awareness.get(s.id);r||(r=new Map,t.awareness.set(s.id,r));for(const[o,a]of r){const c=a.source==="gunfire"||a.source==="ping"?nd:j1;t.tick-a.tick>c&&r.delete(o)}if(!(t.stormUntil>t.tick))for(const o of t.tanks){if(o.id===s.id||!n(s,o)||!As(t,o))continue;const a=Math.hypot(o.x-s.x,o.z-s.z);a<=Z1?fo(t,s,o,"proximity"):i&&a<=R0&&Fs(t,[s.x,1.2,s.z],[o.x,1.2,o.z])&&fo(t,s,o,"los")}}for(const s of t.events)if(s.kind==="fire"){const r=t.tanks.find(o=>o.id===s.owner);if(!r||!As(t,r))continue;for(const o of e){if(o.id===r.id||!n(o,r))continue;fo(t,o,r,"gunfire");const a=[o.x-s.pos[0],1.2-s.pos[1],o.z-s.pos[2]],c=Math.max(0,Math.min(120,a[0]*s.dir[0]+a[1]*s.dir[1]+a[2]*s.dir[2]));Math.hypot(a[0]-s.dir[0]*c,a[1]-s.dir[1]*c,a[2]-s.dir[2]*c)<3.5&&(t.threats.set(o.id,{tick:t.tick,from:r.id}),Qd(t,o.id,r.id))}}else if(s.kind==="scanPing"&&s.owner===void 0)for(const r of e)for(const o of t.tanks)o.id!==r.id&&n(r,o)&&As(t,o)&&fo(t,r,o,"ping");if(t.tick%jE===0)for(const s of t.structures){if(s.kind!=="beacon"||s.owner===void 0||!s.grid.cells.some(Boolean))continue;const r=t.tanks.find(a=>a.id===s.owner&&a.alive);if(!r)continue;const o=t.mode==="tdm"||t.mode==="coop"?t.tanks.filter(a=>a.alive&&a.team===r.team):[r];for(const a of t.tanks)if(As(t,a)&&!(Math.hypot(a.x-s.x,a.z-s.z)>ZE))for(const c of o)c.id===a.id||!n(c,a)||fo(t,c,a,"ping");t.events.push({kind:"scanPing",owner:s.owner,pos:[s.x,.5,s.z]})}}function P0(t,e){const n=t.bases.find(r=>r.team===e)??t.bases[0];if(!n)return{x:0,z:0,heading:0};const i=n.stages[0],s=i?Math.atan2(i.x-n.spawnX,i.z-n.spawnZ):0;for(let r=0;r<30;r++){const o=t.rng.next()*Math.PI*2,a=1+t.rng.next()*6,c=Math.max(-190,Math.min(190,n.spawnX+Math.sin(o)*a)),l=Math.max(-190,Math.min(190,n.spawnZ+Math.cos(o)*a));let d=!0;for(const f of t.structures){if(!f.grid.cells.some(g=>g))continue;const u=f.grid.size.x*ue/2+2.5,p=f.grid.size.z*ue/2+2.5;if(Math.abs(c-f.x)<u&&Math.abs(l-f.z)<p){d=!1;break}}if(d&&!t.tanks.some(f=>f.alive&&Math.hypot(f.x-c,f.z-l)<4))return{x:c,z:l,heading:s}}return{x:n.spawnX,z:n.spawnZ,heading:s}}const L0=[{x:-170,z:0},{x:170,z:0},{x:0,z:-170},{x:0,z:170},{x:-120,z:-120},{x:120,z:-120},{x:-120,z:120},{x:120,z:120}];function D0(t){let e=null,n=-1/0;for(const s of t.spawns){let r=!0;for(const a of t.structures){if(!a.grid.cells.some(d=>d))continue;const c=a.grid.size.x*ue/2+3,l=a.grid.size.z*ue/2+3;if(Math.abs(s.x-a.x)<c&&Math.abs(s.z-a.z)<l){r=!1;break}}if(!r)continue;for(const a of t.mines)if(Math.hypot(s.x-a.x,s.z-a.z)<7){r=!1;break}if(!r)continue;for(const a of t.caltrops)if(Math.hypot(s.x-a.x,s.z-a.z)<a.radius+2){r=!1;break}if(!r)continue;let o=1/0;for(const a of t.tanks)a.alive&&(o=Math.min(o,Math.hypot(a.x-s.x,a.z-s.z)));o>n&&(n=o,e={x:s.x,z:s.z,heading:s.heading})}const i=t.spawns[0]??{x:0,z:0,heading:0};return e??i}function Ni(t,e){if(e.untilTick!==void 0&&t.tick>=e.untilTick||e.charges!==void 0&&e.charges<=0)return!1;if(e.kind==="shield")return!0;const n=t.structures.find(s=>s.id===e.pylonA),i=t.structures.find(s=>s.id===e.pylonB);return!!n&&!!i&&n.grid.cells.some(s=>s)&&i.grid.cells.some(s=>s)}function tb(t,e,n,i){if(e[1]>t.height||e[1]+n[1]*i<0)return null;const s=t.bx-t.ax,r=t.bz-t.az,o=n[0]*r-n[2]*s;if(Math.abs(o)<1e-9)return null;const a=t.ax-e[0],c=t.az-e[2],l=(a*r-c*s)/o,d=(a*n[2]-c*n[0])/o;return l<0||l>i||d<0||d>1?null:l}function nb(t,e,n,i){const s=t.bx-t.ax,r=t.bz-t.az,o=s*s+r*r;let a=((e-t.ax)*s+(n-t.az)*r)/o;a=Math.max(0,Math.min(1,a));const c=t.ax+s*a,l=t.az+r*a,d=e-c,f=n-l,u=Math.hypot(d,f);if(u>=i||u<1e-9)return null;const p=(i-u)/u;return{x:d*p,z:f*p}}const Fi={slow:{speedMul:.9,slew:1.4,thinkTicks:24,err:.105,cooldown:[.9,1.2],range:[60,100],turretShotChance:.1},super:{speedMul:1.2,slew:2.094,thinkTicks:15,err:.035,cooldown:[.6,.9],range:[40,80],turretShotChance:.15},turret:{speedMul:0,slew:1.6,thinkTicks:15,err:.03,cooldown:[.9,1.3],range:[0,50],turretShotChance:.2}};function qc(t,e=!1){return{kind:t,mode:"patrol",targetId:null,playerTracker:e,aim:null,aimY:.45,patrolGoal:null,investigateGoal:null,searchCenter:null,searchUntilTick:0,coverGoal:null,coverStructureId:null,nextCoverSeekTick:0,orbitAngle:null,orbitDirection:1,nextOrbitTick:0,fleeGoal:null,nextFleeSeekTick:0,avoidGoal:null,reposition:null,objective:null,path:[],pathGoal:null,pathTick:-9999,nextThink:0,lastTargetSwitchTick:-9999,stuckTicks:0,lastThrottle:0,lastShotTick:-9999,shotsAtContact:0,lastX:0,lastZ:0,debug:{intent:null,los:!1,err:0,evading:!1,outnumbered:!1,leash:!1}}}const je=(t,e,n)=>t<e?e:t>n?n:t,pr=(t,e)=>Math.atan2(e.x-t.x,e.z-t.z),hi=t=>{for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t},wt=(t,e)=>Math.hypot(t.x-e.x,t.z-e.z),ko=t=>t.id*37%9-4,Ln=2.4,Rs=24,li=Math.ceil(380/Rs),Wh=new WeakMap;function sa(t){const e=Wh.get(t);if(e&&e.tick===t.tick)return e.list;const n=t.structures.filter(i=>i.grid.cells.some(s=>s));return Wh.set(t,{tick:t.tick,list:n}),n}const Xh=new WeakMap;function ib(t){const e=Xh.get(t);if(e&&e.tick===t.tick)return e.buckets;const n=Array.from({length:li*li},()=>[]);for(const i of sa(t)){const s=i.grid.size.x*ue/2+Ln,r=i.grid.size.z*ue/2+Ln,o=je(Math.floor((i.x-s+190)/Rs),0,li-1),a=je(Math.floor((i.x+s+190)/Rs),0,li-1),c=je(Math.floor((i.z-r+190)/Rs),0,li-1),l=je(Math.floor((i.z+r+190)/Rs),0,li-1);for(let d=c;d<=l;d++)for(let f=o;f<=a;f++)n[d*li+f].push(i)}return Xh.set(t,{tick:t.tick,buckets:n}),n}function ef(t,e,n,i,s){if(Math.abs(n)>t.arenaHalf-s||Math.abs(i)>t.arenaHalf-s)return!0;const r=s===Ln?ib(t)[je(Math.floor((i+190)/Rs),0,li-1)*li+je(Math.floor((n+190)/Rs),0,li-1)]:e;for(const o of r){const a=o.grid.size.x*ue/2+s,c=o.grid.size.z*ue/2+s;if(Math.abs(n-o.x)<a&&Math.abs(i-o.z)<c)return!0}return!1}function I0(t,e,n,i=Ln){return ef(t,sa(t),e,n,i)||z0(t,e,n,i)}const qh=new WeakMap;function k0(t){const e=qh.get(t);if(e&&e.tick===t.tick)return e.list;const n=[];if(t.hardMode){for(const i of t.mines)t.tick<i.untilTick&&n.push({x:i.x,z:i.z,radius:Wd+.8});for(const i of t.caltrops)t.tick<i.untilTick&&n.push({x:i.x,z:i.z,radius:l0+.6});for(const i of t.lavaPools)t.tick<i.untilTick&&n.push({x:i.x,z:i.z,radius:i.radius+.6});for(const i of t.telegraphs)t.tick<i.impactTick&&n.push({x:i.x,z:i.z,radius:i.radius+.8})}return qh.set(t,{tick:t.tick,list:n}),n}function z0(t,e,n,i=Ln){if(!t.hardMode)return!1;for(const s of k0(t)){const r=s.radius+i,o=e-s.x,a=n-s.z;if(o*o+a*a<r*r)return!0}return!1}function Os(t,e,n,i=Ln,s=sa(t)){const r=wt(e,n),o=Math.max(1,Math.ceil(r/2));for(let a=1;a<=o;a++){const c=a/o,l=e.x+(n.x-e.x)*c,d=e.z+(n.z-e.z)*c;if(ef(t,s,l,d,i)||z0(t,l,d,i))return!1}return!0}function sb(t,e,n,i){const s=i.x-n.x,r=i.z-n.z,o=Math.hypot(s,r);if(o<.001)return i;const a=ko(e)*1.1,c={x:i.x+-r/o*a,z:i.z+s/o*a};return Os(t,n,c)?c:i}function rb(t,e){let n=0;for(const i of t.tanks){if(i.id===e.id||!i.alive||i.team!==e.team)continue;const s=i.x-e.x,r=i.z-e.z,o=Math.hypot(s,r);if(o<.1||o>7)continue;const a=hi(Math.atan2(s,r)-e.heading);Math.abs(a)>=.8||(n+=a>0?-.35:.35)}return je(n,-.5,.5)}function Yh(t,e,n,i,s){const r=pr(e,n),o=sa(t);if(Os(t,e,n,Ln,o)){const d=hi(r+rb(t,e)-e.heading);s.turn=Math.abs(d)<.025?0:je(d*1.6,-1,1),s.throttle=Math.abs(d)>1.1?Math.min(i,.2):i;return}let a=null;const c=[0,.35,-.35,.7,-.7,1.05,-1.05,1.4,-1.4,1.75,-1.75,2.1,-2.1];for(const d of c){const f=r+d,u={x:e.x+Math.sin(f)*7,z:e.z+Math.cos(f)*7};if(ef(t,o,u.x,u.z,Ln)||!Os(t,e,u,Ln,o))continue;const p=Math.abs(d)*1.4-Math.cos(hi(f-r))*.5;(!a||p<a.score)&&(a={angle:f,score:p})}if(!a){const d=hi(r+Math.PI-e.heading);s.turn=je(d*1.6,-1,1),s.throttle=-.35;return}const l=hi(a.angle-e.heading);s.turn=Math.abs(l)<.025?0:je(l*1.6,-1,1),s.throttle=Math.abs(l)>1.1?Math.min(i*.7,.2):i*.75}function ob(t,e,n){const i=t.awareness.get(e.id);if(!i)return null;const s=[];for(const[f,u]of i){const p=t.tanks.find(x=>x.id===f);if(!p||!As(t,p))continue;const g=wt(e,p)<=R0&&Fs(t,[e.x,1.2,e.z],[p.x,1.2,p.z]),_=g?wt(e,p):wt(e,u);n.kind==="turret"&&_>Fi.turret.range[1]||s.push({id:f,k:u,target:p,visual:g,distance:_})}const r=s.find(f=>f.id===n.targetId),o=s.filter(f=>f.visual);if(t.hardMode){if(o.length){let u=o[0];for(const p of o)p.distance<u.distance&&(u=p);return r?.visual&&r.distance<=u.distance+4?r:u}if(!s.length)return null;let f=s[0];for(const u of s)u.distance<f.distance&&(f=u);return f}const a=t.threats.get(e.id);if(a&&t.tick-a.tick<360){const f=s.find(u=>u.id===a.from);if(f&&(f.visual||!o.length))return f}const c=new Set(C0(t,e.id));if(c.size>1){n.debug.outnumbered=!0;const f=s.filter(g=>c.has(g.id)),u=f.filter(g=>g.visual);if(r?.visual&&!u.length)return r;if(r?.visual&&u.some(g=>g.id===r.id)){const g=[...u].sort((x,m)=>x.distance-m.distance)[0],_=t.tick-n.lastTargetSwitchTick<60;return!g||_||g.distance+12>=r.distance?r:g}const p=[...u.length?u:f].sort((g,_)=>g.distance-_.distance)[0];if(p)return p}n.debug.outnumbered=!1;const l=f=>t.tanks.find(u=>u.id===f)?.human===!0;if(n.playerTracker){const f=s.find(u=>l(u.id));if(f)return f}return r&&t.tick-n.lastTargetSwitchTick<180?r:s.filter(f=>!l(f.id)).sort((f,u)=>u.k.tick-f.k.tick)[0]??s.sort((f,u)=>u.k.tick-f.k.tick)[0]??null}const Vt=4,Wt=-190,Ye=Math.ceil((190-Wt)/Vt),Kh=new WeakMap;function ab(t){const e=Kh.get(t);if(e&&t.tick-e.tick<60)return e.blocked;const n=new Uint8Array(Ye*Ye),i=sa(t),s=t.arenaHalf-Ln;for(let r=0;r<Ye;r++){const o=Wt+(r+.5)*Vt,a=Math.abs(o)>s;for(let c=0;c<Ye;c++){const l=Wt+(c+.5)*Vt;(a||Math.abs(l)>s)&&(n[r*Ye+c]=1)}}for(const r of i){const o=r.grid.size.x*ue/2+Ln,a=r.grid.size.z*ue/2+Ln,c=je(Math.floor((r.x-o-Wt)/Vt),0,Ye-1),l=je(Math.floor((r.x+o-Wt)/Vt),0,Ye-1),d=je(Math.floor((r.z-a-Wt)/Vt),0,Ye-1),f=je(Math.floor((r.z+a-Wt)/Vt),0,Ye-1);for(let u=d;u<=f;u++){const p=Wt+(u+.5)*Vt;if(!(Math.abs(p-r.z)>=a))for(let g=c;g<=l;g++){const _=Wt+(g+.5)*Vt;Math.abs(_-r.x)<o&&(n[u*Ye+g]=1)}}}if(t.hardMode)for(const r of k0(t)){const o=r.radius+Ln,a=je(Math.floor((r.x-o-Wt)/Vt),0,Ye-1),c=je(Math.floor((r.x+o-Wt)/Vt),0,Ye-1),l=je(Math.floor((r.z-o-Wt)/Vt),0,Ye-1),d=je(Math.floor((r.z+o-Wt)/Vt),0,Ye-1);for(let f=l;f<=d;f++){const u=Wt+(f+.5)*Vt;for(let p=a;p<=c;p++){const _=Wt+(p+.5)*Vt-r.x,x=u-r.z;_*_+x*x<o*o&&(n[f*Ye+p]=1)}}}return Kh.set(t,{tick:t.tick,blocked:n}),n}function $h(t,e){const n=je(Math.floor((t-Wt)/Vt),0,Ye-1);return je(Math.floor((e-Wt)/Vt),0,Ye-1)*Ye+n}function Zh(t,e){if(!t[e])return e;const n=e%Ye,i=Math.floor(e/Ye);for(let s=1;s<=6;s++)for(let r=-s;r<=s;r++)for(let o=-s;o<=s;o++){if(Math.abs(o)!==s&&Math.abs(r)!==s)continue;const a=n+o,c=i+r;if(a<0||c<0||a>=Ye||c>=Ye)continue;const l=c*Ye+a;if(!t[l])return l}return null}const cb=new Float32Array(Ye*Ye),lb=new Float32Array(Ye*Ye),ub=new Int32Array(Ye*Ye),db=new Uint8Array(Ye*Ye);let fb=[];function hb(t,e,n){const i=ab(t),s=Zh(i,$h(e.x,e.z)),r=Zh(i,$h(n.x,n.z));if(s===null||r===null)return[];if(s===r)return[n];const o=cb.fill(1/0),a=lb.fill(1/0),c=ub.fill(-1),l=db.fill(0),d=fb;d.length=0;const f=r%Ye,u=Math.floor(r/Ye),p=m=>{const S=Math.abs(m%Ye-f),y=Math.abs(Math.floor(m/Ye)-u);return Math.max(S,y)+.4142*Math.min(S,y)},g=m=>{d.push(m);let S=d.length-1;for(;S>0;){const y=S-1>>1;if(a[d[y]]<=a[d[S]])break;[d[y],d[S]]=[d[S],d[y]],S=y}},_=()=>{const m=d[0],S=d.pop();if(d.length){d[0]=S;let y=0;for(;;){const M=y*2+1,R=M+1;let C=y;if(M<d.length&&a[d[M]]<a[d[C]]&&(C=M),R<d.length&&a[d[R]]<a[d[C]]&&(C=R),C===y)break;[d[y],d[C]]=[d[C],d[y]],y=C}}return m};o[s]=0,a[s]=p(s),g(s);let x=0;for(;d.length&&x++<18e3;){const m=_();if(l[m])continue;if(l[m]=1,m===r){const M=[];for(let D=m;D!==-1;D=c[D])M.push(D);M.reverse();const R=M.map(D=>({x:Wt+(D%Ye+.5)*Vt,z:Wt+(Math.floor(D/Ye)+.5)*Vt})),C=[];let P=0;for(;P<R.length-1;){let D=P+1;const E=Math.min(R.length-1,P+12);for(let b=E;b>P;b--)if(Os(t,R[P],R[b])){D=b;break}C.push(R[D]),P=D}return C}const S=m%Ye,y=Math.floor(m/Ye);for(let M=-1;M<=1;M++)for(let R=-1;R<=1;R++){if(R===0&&M===0)continue;const C=S+R,P=y+M;if(C<0||P<0||C>=Ye||P>=Ye)continue;const D=P*Ye+C;if(i[D]||l[D]||R!==0&&M!==0&&(i[y*Ye+C]||i[P*Ye+S]))continue;const E=R!==0&&M!==0?1.4142:1;o[m]+E>=o[D]||(c[D]=m,o[D]=o[m]+E,a[D]=o[D]+p(D),g(D))}}return[]}function pb(t,e,n,i,s,r){if((!n.path.length||t.tick-n.pathTick>15)&&Os(t,e,i)){n.path=[],n.pathGoal=null,Yh(t,e,i,s,r);return}for((!n.pathGoal||wt(n.pathGoal,i)>4||t.tick-n.pathTick>120)&&(n.path=hb(t,e,i),n.pathGoal={x:i.x,z:i.z},n.pathTick=t.tick);n.path.length&&wt(e,n.path[0])<2.5;)n.path.shift();Yh(t,e,sb(t,e,e,n.path[0]??i),s,r)}function id(t,e){let n={x:e.x,z:e.z};for(let i=0;i<12;i++){const s=t.rng.next()*Math.PI*2,r=45+t.rng.next()*65;if(n={x:je(e.x+Math.sin(s)*r,-190,190),z:je(e.z+Math.cos(s)*r,-190,190)},!I0(t,n.x,n.z)&&Os(t,e,n))break}return n}function mb(t,e){let n={x:e.x,z:e.z};for(let i=0;i<5;i++){const s=t.rng.next()*Math.PI*2,r=18+t.rng.next()*22;if(n={x:je(e.x+Math.sin(s)*r,-190,190),z:je(e.z+Math.cos(s)*r,-190,190)},!I0(t,n.x,n.z))break}return n}function gb(t){const e=t.kind==="pine",n=(e?1.5:t.grid.size.x*ue)/2+2.2,i=(e?1.5:t.grid.size.z*ue)/2+2.2,s=je(Math.ceil(t.grid.size.x*ue/4),2,4),r=je(Math.ceil(t.grid.size.z*ue/4),2,4),o=[];for(let a=0;a<=s;a++){const c=-n+2*n*a/s;o.push({x:t.x+c,z:t.z-i},{x:t.x+c,z:t.z+i})}for(let a=1;a<r;a++){const c=-i+2*i*a/r;o.push({x:t.x-n,z:t.z+c},{x:t.x+n,z:t.z+c})}return o.map(a=>({x:je(a.x,-190,190),z:je(a.z,-190,190)}))}function U0(t,e,n){return t.structures.some(i=>{if(i.id===n||!i.grid.cells.some(o=>o))return!1;const s=i.grid.size.x*ue/2+1.7,r=i.grid.size.z*ue/2+1.7;return Math.abs(e.x-i.x)<s&&Math.abs(e.z-i.z)<r})}function jh(t,e,n){return!Fs(t,[n.x,1.2,n.z],[e.x,.45,e.z])}function xb(t,e,n){for(const[i,s]of t.brains){if(i===e.id||s.coverStructureId!==n)continue;const r=t.tanks.find(o=>o.id===i);if(r?.alive&&(t.mode==="ffa"||r.team===e.team))return!0}return!1}function vb(t,e,n,i,s){const r=(i[0]+i[1])/2,o=s.length?s:[n];let a=null,c=1/0;for(const l of t.structures)if(!(!l.grid.cells.some(d=>d)||wt(e,l)>55||xb(t,e,l.id)))for(const d of gb(l)){const f=wt(e,d),u=wt(n,d);if(f>45||u<i[0]-15||u>i[1]+15||U0(t,d,l.id)||!Fs(t,[d.x,1.2,d.z],[n.x,.45,n.z])||!jh(t,d,n))continue;const p=o.filter(_=>jh(t,d,_)).length,g=f+Math.abs(u-r)*.7-p*4;g<c&&(c=g,a={x:d.x,z:d.z,structureId:l.id})}return a}function _b(t,e,n){const s=Fi[e.kind].turretShotChance*(t.tanks.find(r=>r.id===n)?.human?.5:1);e.aimY=t.rng.next()<s?1.2:.45+t.rng.next()*.12}function Jh(t,e,n){return t.mapId!=="maze"?480:Math.min(5e3,Math.max(900,Math.ceil(wt(e,n)*24)))}function Mb(t){const{x:e,y:n,z:i}=t.grid.size;for(let s=0;s<n;s++)for(let r=0;r<i;r++)for(let o=0;o<e;o++)if(Nt(t.grid,o,s,r))return{x:t.x+(o-e/2+.5)*ue,z:t.z+(r-i/2+.5)*ue,y:(s+.5)*ue};return{x:t.x,z:t.z,y:1.2}}function yb(t,e){if(t.mode!=="tdm"||e.team<0||e.team>1)return null;const n=t.teamOrders.get(e.team);if(n?.order==="follow"){const c=t.tanks.find(l=>l.id===n.sourceId&&l.alive);if(c){const l=ko(e)*1.4,d=9;return{x:je(c.x-Math.sin(c.heading)*d+Math.cos(c.heading)*l,-190,190),z:je(c.z-Math.cos(c.heading)*d-Math.sin(c.heading)*l,-190,190),holdRadius:4,siegeId:null,aim:null}}}if(n?.order==="defend"){const c=t.bases.find(d=>d.team===e.team),l=c?t.captures.find(d=>d.baseTeam===c.team):void 0;if(c&&l&&l.stage<c.stages.length){const d=c.stages[l.stage];return{x:d.x,z:d.z+ko(e)*.8,holdRadius:5,siegeId:null,aim:null}}}const i=t.bases.find(c=>c.team!==e.team);if(!i)return null;const s=t.captures.find(c=>c.baseTeam===i.team);if(!s||s.stage>=i.stages.length)return null;const r=i.stages[s.stage],o=t.fences.find(c=>c.kind==="gate"&&c.passTeam===i.team);if(o&&Ni(t,o)){const c=[o.pylonA,o.pylonB].map(l=>t.structures.find(d=>d.id===l)).filter(l=>!!l&&l.grid.cells.some(Boolean));if(c.length){const l=c.sort((g,_)=>wt(e,g)-wt(e,_))[0],d=-l.x,f=-l.z,u=Math.hypot(d,f)||1,p=12;return{x:l.x+d/u*p,z:l.z+f/u*p,holdRadius:2.5,siegeId:l.id,aim:Mb(l)}}}const a=ko(e)*1.2;return{x:r.x,z:r.z+a,holdRadius:Math.max(2.5,r.radius*.6),siegeId:null,aim:null}}function Qh(t,e,n,i,s){t.aim={x:t.aim?t.aim.x+(e-t.aim.x)*s:e,z:t.aim?t.aim.z+(n-t.aim.z)*s:n,y:i}}function N0(t,e,n){const i={throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1};if(t.tick<e.nextThink)return ur(t,e,n,i);e.nextThink=t.tick+(t.hardMode?Math.max(4,Math.round(Fi[e.kind].thinkTicks*.4)):Fi[e.kind].thinkTicks);const s=wt(n,{x:e.lastX,z:e.lastZ});if(e.stuckTicks=e.lastThrottle>.25&&s<.2?e.stuckTicks+Fi[e.kind].thinkTicks:0,e.lastX=n.x,e.lastZ=n.z,e.stuckTicks>180){e.stuckTicks=0;const u=t.rng.next()*Math.PI*2;let p={x:je(n.x+Math.sin(u)*30,-190,190),z:je(n.z+Math.cos(u)*30,-190,190)};for(let g=0;g<12&&(U0(t,p,-1)||!Os(t,n,p));g++){const _=t.rng.next()*Math.PI*2;p={x:je(n.x+Math.sin(_)*30,-190,190),z:je(n.z+Math.cos(_)*30,-190,190)}}e.mode==="engage"?e.avoidGoal=p:(e.mode="reposition",e.reposition=p)}if(e.objective=e.kind==="turret"?null:yb(t,n),t.mode==="coop"&&!n.human&&n.team===0&&n.id===t.coopWingmanId){const u=t.tanks.find(p=>p.human&&p.alive)??t.tanks.find(p=>p.human);if(u){const p=ko(n)*.8;e.objective={x:je(u.x-Math.sin(u.heading)*8+Math.cos(u.heading)*p,-190,190),z:je(u.z-Math.cos(u.heading)*8-Math.sin(u.heading)*p,-190,190),holdRadius:4,siegeId:null,aim:null}}}const o=t.tanks.find(u=>u.id===e.targetId);e.targetId!==null&&(!o||!o.alive)&&(e.targetId=null,e.aim=null,e.mode="patrol",e.patrolGoal=null,e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.shotsAtContact=0);const a=ob(t,n,e);if(!a)return e.mode==="investigate"&&e.investigateGoal&&t.tick<=e.searchUntilTick?(e.targetId=null,e.aim=null,e.debug.los=!1,e.debug.intent=[e.investigateGoal.x,.8,e.investigateGoal.z],ur(t,e,n,i)):(e.targetId=null,e.aim=null,e.mode="patrol",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,(!e.patrolGoal||wt(n,e.patrolGoal)<8)&&(e.patrolGoal=id(t,n)),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],e.debug.los=!1,ur(t,e,n,i));const c=e.targetId!==a.id;c&&(e.lastTargetSwitchTick=t.tick,e.shotsAtContact=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null),e.targetId=a.id;const l=a.target,d=a.k,f=a.visual;if(e.debug.los=f,f){e.mode="engage",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.reposition=null,(c||e.shotsAtContact===0||e.shotsAtContact%8===0)&&_b(t,e,l.id);const p=wt(n,l)/Jd*(t.hardMode?1:e.kind==="super"?.85:.65),g=l.x+Math.sin(l.heading)*l.speed*p,_=l.z+Math.cos(l.heading)*l.speed*p;return Qh(e,g,_,e.aimY,e.aim?t.hardMode?1:.35:1),e.debug.intent=[g,_,e.aimY],ur(t,e,n,i)}return e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.mode!=="investigate"&&e.mode!=="reposition"?(e.mode="investigate",e.searchCenter={x:d.x,z:d.z},e.searchUntilTick=t.tick+Jh(t,n,d),e.investigateGoal={x:d.x,z:d.z},e.reposition=null):(e.searchCenter={x:d.x,z:d.z},e.searchUntilTick=Math.max(e.searchUntilTick,t.tick+Jh(t,n,d)),(!e.investigateGoal||wt(n,e.investigateGoal)<6)&&(e.investigateGoal=mb(t,e.searchCenter))),t.tick>e.searchUntilTick?(e.mode="patrol",e.targetId=null,e.aim=null,e.investigateGoal=null,e.searchCenter=null,e.patrolGoal=id(t,n),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],ur(t,e,n,i)):(Qh(e,e.investigateGoal.x,e.investigateGoal.z,.8,e.aim?.25:1),e.debug.intent=[e.investigateGoal.x,.8,e.investigateGoal.z],ur(t,e,n,i))}function Sb(t,e){const n=t.awareness.get(e.id);return n?C0(t,e.id).map(i=>n.get(i)).filter(i=>!!i).map(i=>({x:i.x,z:i.z})):[]}function Eb(t,e){if(!t.hardMode)return null;const n=e.turretPivot.y+ue;let i=null,s=1/0;for(const r of t.missiles){if(!r.alive||r.targetKind!=="tank"||r.targetId!==e.id)continue;const o=Math.hypot(r.pos[0]-e.x,r.pos[1]-n,r.pos[2]-e.z);if(o>95)continue;const a=o/Math.max(8,r.speed);a>3.2||a>=s||(i=r,s=a)}return i}function bb(t,e){const n=t.turretPivot.y+ue;let i=e.pos[0],s=e.pos[1],r=e.pos[2];for(let o=0;o<3;o++){const a=Math.hypot(i-t.x,s-n,r-t.z)/Jd;i=e.pos[0]+e.dir[0]*e.speed*a,s=e.pos[1]+e.dir[1]*e.speed*a,r=e.pos[2]+e.dir[2]*e.speed*a}return{x:i,y:s,z:r}}function ur(t,e,n,i){const s=Tb(t,e,n,i);return e.lastThrottle=s.throttle,s}function Tb(t,e,n,i){const s=Fi[e.kind];e.debug.leash=!1;const r=t.tanks.find(y=>y.id===e.targetId);e.mode==="engage"&&(!r||!r.alive)&&(e.mode="patrol",e.targetId=null,e.aim=null,e.patrolGoal=null);const o=e.objective&&e.objective.siegeId!==null?e.objective.aim:null,a=e.mode==="patrol"&&!!e.objective&&e.objective.siegeId!==null,c=$d(n.turret,"gun")===0,l=Sb(t,n),d=l.length>1,f=t.threats.get(n.id),u=f!==void 0&&t.tick-f.tick<90;e.debug.outnumbered=d,e.debug.evading=u;let p=null,g=0;const _=t.mode==="coop"&&!n.human&&n.team===0&&n.id===t.coopWingmanId,x=t.mode==="tdm"?t.teamOrders.get(n.team)?.order:void 0,m=_||(x==="follow"||x==="defend")&&e.mode==="engage"?e.objective:null,S=!!m&&wt(n,m)>(_?10:x==="follow"?20:18);if(e.debug.leash=S,c)p=e.aim??e.investigateGoal??e.patrolGoal,g=1;else if(e.avoidGoal)p=e.avoidGoal,g=.8,wt(n,p)<3&&(e.avoidGoal=null);else if(S&&m)e.fleeGoal=null,e.coverGoal=null,e.coverStructureId=null,p=m,g=.95;else if(d){if(e.fleeGoal=null,p=null,i.throttle=-.8,r){const y=hi(pr(n,r)-n.heading);i.turn=Math.abs(y)>1.2?je(y*.8,-.35,.35):0}e.coverGoal=null,e.coverStructureId=null}else if(e.mode==="patrol"&&e.objective)e.fleeGoal=null,p=wt(n,e.objective)<=e.objective.holdRadius?null:e.objective,g=.7,e.objective.siegeId!==null&&e.objective.aim&&(e.aim=e.objective.aim,e.aimY=e.objective.aim.y);else if(e.mode==="patrol")e.fleeGoal=null,(!e.patrolGoal||wt(n,e.patrolGoal)<8)&&(e.patrolGoal=id(t,n)),p=e.patrolGoal,g=.85;else if(e.mode==="investigate")e.fleeGoal=null,p=e.investigateGoal,g=.95;else if(e.mode==="reposition")e.fleeGoal=null,p=e.reposition,g=.75,p&&wt(n,p)<6&&(e.reposition=null,e.mode=e.targetId?"investigate":"patrol");else if(e.mode==="engage"&&r){e.fleeGoal=null;const y=wt(n,r);if(e.coverStructureId!==null&&!t.structures.some(R=>R.id===e.coverStructureId&&R.grid.cells.some(C=>C))||t.tick>=e.nextCoverSeekTick){const R=vb(t,n,r,s.range,l);e.coverGoal=R?{x:R.x,z:R.z}:null,e.coverStructureId=R?.structureId??null,e.nextCoverSeekTick=t.tick+(u?45:90)}if(u&&y<s.range[1]+20&&(!e.coverGoal||wt(n,e.coverGoal)>18))p=null,i.throttle=-.8,i.turn=0;else if(y<s.range[0])e.coverGoal=null,p=null,i.throttle=-.65,i.turn=0;else if(e.coverGoal&&wt(n,e.coverGoal)<3)p=e.coverGoal,g=0;else if(e.coverGoal)p=e.coverGoal,g=.55;else if(y>s.range[1])e.coverGoal=null,p=r,g=.95;else if(e.coverGoal)p=e.coverGoal,g=.45;else{e.orbitAngle===null&&(e.orbitAngle=pr(r,n)),t.tick>=e.nextOrbitTick&&(e.orbitAngle+=e.orbitDirection*.16,e.nextOrbitTick=t.tick+30);const R=(s.range[0]+s.range[1])/2;p={x:je(r.x+Math.sin(e.orbitAngle)*R,-190,190),z:je(r.z+Math.cos(e.orbitAngle)*R,-190,190)},g=u?.5:.35}}if(p&&pb(t,n,e,p,g,i),c)return i;if(t.hardMode&&n.pointDefense!==!0){const y=Eb(t,n);if(y){i.throttle=0,i.turn=0;const M=bb(n,y),R=hi(pr(n,M)-n.heading),C=hi(R-n.turretYaw);i.turretYaw=Math.abs(C)<.004?0:je(C*3,-1,1);const P=Math.hypot(M.x-n.x,M.z-n.z),D=n.turretPivot.y+ue,b=Math.atan2(M.y-D,P)-n.gunPitch;return i.gunPitch=je(b*3,-1,1),e.debug.intent=[M.x,M.y,M.z],e.debug.los=!0,Math.abs(C)<.012&&Math.abs(b)<.005&&n.cooldown===0&&(i.fire=!0),i}}if(e.mode==="patrol"&&(i.turretYaw=Math.sin(t.tick*.01+n.id)*.35,!a))return i;if(e.aim){const y=hi(pr(n,e.aim)-n.heading),M=hi(y-n.turretYaw);i.turretYaw=Math.abs(M)<(t.hardMode?.004:.015)?0:je(M*3,-1,1);const R=Math.hypot(e.aim.x-n.x,e.aim.z-n.z),C=n.turretPivot.y+ue,D=Math.atan2(e.aim.y-C,R)-n.gunPitch;i.gunPitch=je(D*3,-1,1);const E=s.range[1]+(e.kind==="turret"?0:40),b=!!r&&e.debug.los&&Fs(t,[n.x,1.2,n.z],[r.x,1.2,r.z]);let I=!1;if(a&&o){const w=n.x-o.x,L=n.z-o.z,U=Math.hypot(w,L)||1,G=[o.x+w/U*1.2,o.y,o.z+L/U*1.2];I=Fs(t,[n.x,1.2,n.z],G)}const F=t.hardMode?Math.abs(M)<.012&&Math.abs(D)<.005:Math.abs(M)<.1;if((b||I)&&F&&R<E&&n.cooldown===0){const w=1+R/100+(r?r.speed*Math.abs(Math.sin(r.heading-pr(n,r)))/10:0),L=e.shotsAtContact===0?2:1,G=(t.scanOutages.find(V=>V.untilTick>t.tick&&Math.hypot(n.x-V.x,n.z-V.z)<V.radius)?.12:0)+(t.stormUntil>t.tick?.2:0),K=t.hardMode?G:(a?s.err*.2:s.err*w*L)+G;e.debug.err=K,K>0&&(n.turretYaw+=(t.rng.next()-.5)*2*K),i.fire=!0,e.shotsAtContact++,e.lastShotTick=t.tick}}return i}function Ab(t=td){return{state:"dormant",untilTick:t>0?t-b0:480*60,nextBomb:0,bombsLeft:0}}function Rb(t){const e=t.volcano;if(!t.sky.volcano)return;const n=t.matchTicks>0?t.matchTicks-b0:480*60;if(!(t.tick<n))if(e.state==="dormant")e.state="rumble",e.untilTick=t.tick+600,t.events.push({kind:"volcanoRumble"});else if(e.state==="rumble")t.tick>=e.untilTick&&(e.state="erupt",e.untilTick=t.tick+600,e.bombsLeft=10+Math.floor(t.rng.next()*7),e.nextBomb=t.tick+30,t.events.push({kind:"volcanoErupt"}));else if(e.state==="erupt"){if(e.bombsLeft>0&&t.tick>=e.nextBomb){const i=(t.rng.next()-.5)*320,s=(t.rng.next()-.5)*320;t.telegraphs.push({x:i,z:s,impactTick:t.tick+90,radius:T0,kind:"volcano"}),t.events.push({kind:"bombTelegraph",pos:[i,0,s]}),e.bombsLeft--,e.nextBomb=t.tick+45}t.tick>=e.untilTick&&(e.state="cooldown",e.untilTick=t.tick+1200)}else e.state==="cooldown"&&t.tick>=e.untilTick&&(e.state="rumble",e.untilTick=t.tick+600,t.events.push({kind:"volcanoRumble"}))}function Cb(t,e,n,i="volcano"){if(i==="volcano"){if(t.lavaPools.push({x:e,z:n,radius:B1+t.rng.next()*2,markerRadius:T0,untilTick:t.tick+G1}),t.rng.next()<.35){const s=Math.max(-190,Math.min(190,e+8)),r=Math.max(-190,Math.min(190,n+8));t.structures.push(jn(t.nextId++,"rocks",s,r))}}else if(t.lavaPools.push({x:e,z:n,radius:2.2+t.rng.next()*.8,markerRadius:4,untilTick:t.tick+600}),t.rng.next()<.6){const s=Math.max(-190,Math.min(190,e+6.5)),r=Math.max(-190,Math.min(190,n+6.5));t.structures.push(jn(t.nextId++,"rocks",s,r))}}const wb=3,Pb=4,zo={slow:100,missile:250,super:500,bomber:1e3,block:5},F0=7200,ep=90,Lb=4,Db=1200,Ib=3e3,tp=280,np=240,kb=.45,Va=1/60,Wa={player:2,light:1,super:6,bomber:5},Oi=(t,e,n)=>t<e?e:t>n?n:t,Xr=t=>{const e=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/e,t[1]/e,t[2]/e]};function sd(t,e,n){const i=Oi(t[0]*e[0]+t[1]*e[1]+t[2]*e[2],-1,1),s=Math.acos(i);if(s<=n||s<1e-6)return e;const r=n/s;return Xr([t[0]+(e[0]-t[0])*r,t[1]+(e[1]-t[1])*r,t[2]+(e[2]-t[2])*r])}function O0(t){const e=t.tanks.filter(n=>n.human&&n.alive);return e.length<=1?e[0]??t.tanks.find(n=>n.human):e[Math.floor(t.rng.next()*e.length)]}function zb(t,e){for(let i=0;i<24;i++){const s=t.rng.next()*Math.PI*2,r=100+t.rng.next()*40,o=Oi(e.x+Math.sin(s)*r,-190,190),a=Oi(e.z+Math.cos(s)*r,-190,190);let c=!0;for(const l of t.structures){if(!l.grid.cells.some(u=>u))continue;const d=l.grid.size.x*ue/2+5,f=l.grid.size.z*ue/2+5;if(Math.abs(o-l.x)<d&&Math.abs(a-l.z)<f){c=!1;break}}if(c&&t.tanks.every(l=>!l.alive||Math.hypot(l.x-o,l.z-a)>14))return{x:o,z:a}}const n=t.rng.next()*Math.PI*2;return{x:Math.sin(n)*170,z:Math.cos(n)*170}}function Di(t,e,n=1,i){const s=O0(t)??t.tanks[0];let r;if(i)r=i;else if(t.mode==="tdm")r=P0(t,n);else if(t.ffaEdgeSpawns)r=D0(t);else{const l=zb(t,s);r={...l,heading:Math.atan2(s.x-l.x,s.z-l.z)}}const o=r.heading??Math.atan2(s.x-r.x,s.z-r.z),a=jd(t.nextId++,e,r.x,r.z,o,n);a.spawnTick=t.tick,t.tanks.push(a);const c=qc(e);if(c.nextThink=a.id*13%Fi[e].thinkTicks,t.brains.set(a.id,c),t.rules.abilities)if(e==="slow"){const l=["scanner","mines","shield"][(a.id-1)%3];t.abilities.set(a.id,Vr(l))}else e==="super"&&t.abilities.set(a.id,Vr("caltrops"));e==="super"&&(t.events.push({kind:"superSpawn",pos:[r.x,1,r.z]}),t.nextSuperVolleyTick=t.tick+480)}function Ub(t){const e=t.tanks.filter(s=>!s.human&&s.alive&&t.brains.has(s.id));if(!e.length||e.filter(s=>t.brains.get(s.id).playerTracker).length===1)return;for(const s of e)t.brains.get(s.id).playerTracker=!1;const i=e.find(s=>t.brains.get(s.id).kind==="slow")??e[0];t.brains.get(i.id).playerTracker=!0}function Nb(t){const e=[];for(const n of t.tanks){if(!n.alive)continue;const i=t.brains.get(n.id)?.kind;e.push({kind:"tank",id:n.id,weight:n.human?Wa.player:i==="super"?Wa.super:Wa.light,pos:[n.x,1,n.z]})}return t.bomber?.alive&&e.push({kind:"bomber",id:t.bomber.id,weight:Wa.bomber,pos:[...t.bomber.pos]}),e}function Fb(t,e){const n=e.reduce((s,r)=>s+r.weight,0);let i=t.rng.next()*n;for(const s of e)if(i-=s.weight,i<=0)return s;return e[e.length-1]}function tf(t,e={}){if(t.rules.air==="ground"||t.stormUntil>t.tick)return;const n=Nb(t);if(!n.length&&!e.target)return;const i=n.filter(m=>m.kind==="tank"&&t.tanks.find(S=>S.id===m.id)?.human===!0),s=i.length?i[Math.floor(t.rng.next()*i.length)]:void 0,r=e.target??(s&&t.rng.next()<.55?s:Fb(t,n)),o=t.rng.next()*Math.PI*2,a=e.small?20+t.rng.next()*4:18+t.rng.next()*6,c=e.standOff?e.standOff[0]+t.rng.next()*(e.standOff[1]-e.standOff[0]):205,l=e.standOff?{x:r.pos[0],z:r.pos[2]}:{x:0,z:0},d=[Oi(l.x+Math.sin(o)*c,-250,250),a,Oi(l.z+Math.cos(o)*c,-250,250)],f=e.small?!0:t.rng.next()<.6,u=e.speed??[14,18],p=u[0]+t.rng.next()*(u[1]-u[0]),g=Math.hypot(r.pos[0]-d[0],r.pos[1]-d[1],r.pos[2]-d[2]),_=Oi(Math.ceil(g/p*60*1.6)+240,Db,Ib),x=t.nextId++;t.missiles.push({id:x,pos:d,dir:Xr([r.pos[0]-d[0],0,r.pos[2]-d[2]]),speed:p,age:0,maxAge:_,alive:!0,targetKind:r.kind,targetId:r.id,owner:e.owner,mode:"cruise",acquireRange:e.small?70:80,scale:e.small?.62:1,tracking:f,turnRate:f?.45:.25,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:-9999}),r.kind==="tank"&&t.tanks.find(m=>m.id===r.id)?.human&&t.events.push({kind:"missileLock",id:x,pos:d,targetId:r.id})}function ip(t,e){const n=e.kind==="bomber",i=n?3+Math.floor(t.rng.next()*3):3+Math.floor(t.rng.next()*2);for(let r=0;r<i;r++)tf(t,{target:e,small:!0,speed:[24,30],standOff:[90,140]});const s=n?540+Math.floor(t.rng.next()*300):720+Math.floor(t.rng.next()*360);n?t.nextBomberVolleyTick=t.tick+s:t.nextSuperVolleyTick=t.tick+s,t.events.push({kind:"defenseVolley",defenderId:e.id,count:i,pos:[...e.pos]})}function sp(t,e){return t.tanks.filter(n=>n.alive&&!n.human&&!n.stationary&&t.brains.has(n.id)&&n.team===e).length}function Ob(t){return t.rules.ai==="low"?[2,3]:t.rules.ai==="high"?[4,5]:[wb,Pb]}function Hb(t){if(t.phase!=="play")return;const[e,n]=Ob(t);if(t.tick===1){for(let s=0;s<e;s++)Di(t,"slow",0);for(let s=0;s<n;s++)Di(t,"slow",1);t.nextSpawnTick=t.tick+90;return}if(t.tick<t.nextSpawnTick)return;let i=!1;sp(t,0)<e&&t.tick>=t.aiRespawnTick[0]&&(Di(t,"slow",0),t.aiRespawnTick[0]=t.tick+90,i=!0),sp(t,1)<n&&t.tick>=t.aiRespawnTick[1]&&(Di(t,"slow",1),t.aiRespawnTick[1]=t.tick+90,i=!0),i&&(t.nextSpawnTick=t.tick+90)}const Bb=150,Gb=300;function Vb(t,e){const n=Math.max(1,t.players.size),i=3+Math.floor((n-1)/2)+(t.rules.ai==="low"?-1:t.rules.ai==="high"?1:0);return Math.max(2,Math.min(10,i+Math.floor((e-1)*.7)))}function rp(t){const e=t.tanks.find(a=>a.human&&a.alive)??t.tanks.find(a=>a.human)??t.tanks[0];if(!e)return;const n=e.heading+Math.PI/2,i=e.heading+Math.PI,s=Math.max(-190,Math.min(190,e.x+Math.sin(n)*5+Math.sin(i)*4)),r=Math.max(-190,Math.min(190,e.z+Math.cos(n)*5+Math.cos(i)*4));Di(t,"slow",0,{x:s,z:r,heading:e.heading});const o=t.tanks[t.tanks.length-1];t.coopWingmanId=o.id,t.coopWingmanRespawnTick=t.tick+480,t.events.push({kind:"coopWingman",pos:[s,1,r]})}function Wb(t){if(t.phase!=="play")return;if(t.tick===1){t.wave=0,t.waveState="preparing",t.nextWaveTick=t.tick+Bb,t.players.size===1&&rp(t);return}const e=t.coopWingmanId!==null&&t.tanks.some(s=>s.id===t.coopWingmanId&&s.alive);if(t.players.size===1&&!e&&t.tick>=t.coopWingmanRespawnTick&&rp(t),t.tick<t.nextWaveTick)return;if(t.waveState==="active"){if(t.tanks.some(r=>r.alive&&!r.human&&r.team===1))return;t.waveState="cleared",t.nextWaveTick=t.tick+Gb,t.events.push({kind:"waveCleared",wave:t.wave});return}t.waveState==="cleared"?t.wave++:t.wave=1;const n=Vb(t,t.wave),i=t.wave%3===0;for(let s=0;s<n;s++)Di(t,"slow",1);i&&Di(t,"super",1),t.waveState="active",t.events.push({kind:"waveStart",wave:t.wave,enemies:n+(i?1:0)})}function Xb(t){if(t.stormUntil<=t.tick)return;for(const n of t.missiles)n.alive&&(n.alive=!1,t.pendingExplosions.push({pos:[n.pos[0],.5,n.pos[2]],radius:3,damage:3,source:"missile",by:n.owner??null}));t.defenseShots.length=0;const e=t.bomber;e?.alive&&(t.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:4,damage:4,source:"bomb"}),t.events.push({kind:"kill",id:e.id,what:"bomber",by:null}),e.alive=!1,t.bomber=null,t.bomberAim=null,t.bomberCommand=null)}function qb(t){if(Xb(t),t.mode==="coop"){Wb(t),Gl(t),Bl(t),Vl(t),Wl(t);return}if(t.mode==="tdm"){Hb(t),Gl(t),Bl(t),Vl(t),Wl(t);return}if(t.phase==="play"){const e=t.rules.ai==="low"?2:t.rules.ai==="high"?6:Lb;let n=t.tanks.filter(a=>a.alive&&t.brains.get(a.id)?.kind==="slow").length;for(;n<e&&t.tick>=t.nextSpawnTick&&t.tick>=t.aiRespawnTick[1];)Di(t,"slow"),n++,t.nextSpawnTick=t.tick+90;!t.tanks.some(a=>a.alive&&t.brains.get(a.id)?.kind==="super")&&t.tick>=t.nextSuperTick&&(Di(t,"super"),t.nextSuperTick=t.tick+7200+Math.floor(t.rng.next()*3600)),Ub(t);const s=t.missiles.filter(a=>a.alive&&a.scale>=1).length;if(t.tick>=t.nextMissileTick&&t.stormUntil<=t.tick&&s<3&&t.missiles.length<12&&(tf(t),t.nextMissileTick=t.tick+1500+Math.floor(t.rng.next()*1800)),!t.bomber&&t.rules.air!=="ground"&&t.stormUntil<=t.tick&&t.tick>=t.nextBomberTick){const a=O0(t)??t.tanks.find(_=>_.alive)??t.tanks[0],c=a.x,l=a.z,f=Math.hypot(c,l)<1e-6?t.rng.next()*Math.PI*2:Math.atan2(c,l),u=[Math.sin(f),0,Math.cos(f)],p=a.x-u[0]*205,g=a.z-u[2]*205;t.bomber={id:t.nextId++,pos:[p,15,g],dir:u,speed:8,hp:3,alive:!0,nextBomb:t.tick+60,targetId:a.id},t.nextBomberTick=t.tick+F0,t.nextBomberVolleyTick=t.tick+360,t.events.push({kind:"bomberInbound",pos:[p,15,g]})}const r=t.bomber?.alive?{kind:"bomber",id:t.bomber.id,weight:0,pos:[...t.bomber.pos]}:null;r&&(t.nextBomberVolleyTick>=1e9&&(t.nextBomberVolleyTick=t.tick+360),t.tick>=t.nextBomberVolleyTick&&(t.missiles.length<10?ip(t,r):t.nextBomberVolleyTick=t.tick+120));const o=t.tanks.find(a=>a.alive&&t.brains.get(a.id)?.kind==="super");if(o&&(t.nextSuperVolleyTick>=1e9&&(t.nextSuperVolleyTick=t.tick+480),t.tick>=t.nextSuperVolleyTick)){const a={kind:"tank",id:o.id,weight:0,pos:[o.x,1,o.z]};t.missiles.length<10?ip(t,a):t.nextSuperVolleyTick=t.tick+120}}Gl(t),Bl(t),Vl(t),Wl(t)}function Yb(t,e){if(e.targetKind==="bomber"){const i=t.bomber;return i?.alive&&i.id===e.targetId?[...i.pos]:null}const n=t.tanks.find(i=>i.id===e.targetId);return n?.alive?[n.x,1,n.z]:null}function rd(t,e,n){const i=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],s=i[0]*i[0]+i[1]*i[1]+i[2]*i[2];if(s<1e-9)return Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2]);const r=Oi(((t[0]-e[0])*i[0]+(t[1]-e[1])*i[1]+(t[2]-e[2])*i[2])/s,0,1);return Math.hypot(t[0]-e[0]-i[0]*r,t[1]-e[1]-i[1]*r,t[2]-e[2]-i[2]*r)}function Kb(t,e){const n=t.bomber;if(n?.alive&&n.id===e)return[n.pos[0],n.pos[1]-.2,n.pos[2]];const i=t.tanks.find(s=>s.id===e&&s.alive);return i?Jr(i,[0,ue,i.turret.size.z/2*ue+.15]):null}function $b(t,e){if(e.interceptTick!==null||e.targetId===null)return;if(e.targetKind==="bomber"){const i=t.bomber;i?.alive&&i.id===e.targetId&&Math.hypot(i.pos[0]-e.pos[0],i.pos[1]-e.pos[1],i.pos[2]-e.pos[2])<(e.scale<1?32:26)&&(e.interceptorId=i.id,e.interceptTick=t.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=t.tick,e.lastDefenseTick=-9999);return}const n=t.tanks.find(i=>i.id===e.targetId&&i.alive);!n||n.pointDefense!==!0||Math.hypot(n.x-e.pos[0],1-e.pos[1],n.z-e.pos[2])<(e.scale<1?26:18)&&(e.interceptorId=n.id,e.interceptTick=t.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=t.tick,e.lastDefenseTick=-9999)}function Zb(t,e,n){const s=Math.hypot(e.pos[0]-n[0],e.pos[1]-n[1],e.pos[2]-n[2])/np,r=[e.pos[0]+e.dir[0]*s,e.pos[1]+e.dir[1]*s,e.pos[2]+e.dir[2]*s],o=e.defenseShotsFired+1,a=o>=4;if(!a){const l=Xr([e.dir[2],0,-e.dir[0]]),d=4-o;r[0]+=l[0]*d*.9,r[1]+=d*.35,r[2]+=l[2]*d*.9}const c=Xr([r[0]-n[0],r[1]-n[1],r[2]-n[2]]);t.defenseShots.push({id:t.nextId++,ownerId:e.interceptorId,missileId:e.id,pos:[...n],dir:c,speed:np,life:kb,canHit:a}),t.events.push({kind:"defenseFire",pos:n,dir:c,owner:e.interceptorId,missileId:e.id,shotNumber:o,canHit:a}),e.defenseShotsFired=o,e.nextDefenseShotTick=t.tick+4,e.lastDefenseTick=t.tick}function jb(t,e){if($b(t,e),e.interceptTick===null||e.interceptorId===null)return;const n=Kb(t,e.interceptorId);if(!n){e.interceptTick=null,e.interceptorId=null;return}if(e.defenseShotsFired<4&&t.tick>=e.nextDefenseShotTick){Zb(t,e,n);return}t.tick>=e.interceptTick&&(e.alive=!1,t.events.push({kind:"kill",id:e.id,what:"missile",by:e.interceptorId}),t.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:0,source:"airburst"}))}function Bl(t){for(const e of t.defenseShots){if(e.life<=0)continue;e.life-=Va;const n=[...e.pos];if(e.pos[0]+=e.dir[0]*e.speed*Va,e.pos[1]+=e.dir[1]*e.speed*Va,e.pos[2]+=e.dir[2]*e.speed*Va,!e.canHit)continue;const i=t.missiles.find(s=>s.id===e.missileId&&s.alive);i&&rd(i.pos,n,e.pos)<2.2&&(i.alive=!1,e.life=0,t.events.push({kind:"kill",id:i.id,what:"missile",by:e.ownerId}),t.events.push({kind:"explosion",pos:[...i.pos],radius:1.5,damage:0,source:"airburst"}))}t.defenseShots=t.defenseShots.filter(e=>e.life>0),t.missiles=t.missiles.filter(e=>e.alive)}function Jb(t,e,n){const i=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return null;const r=[i[0]/s,i[1]/s,i[2]/s];let o=s,a=null;for(const c of t.structures){if(!c.grid.cells.some(f=>f))continue;const l=[e[0]-c.x,e[1],e[2]-c.z],d=Yo(c.grid,l,r,o,!0);d.length&&d[0].t<o&&(o=d[0].t,a=[e[0]+r[0]*o,e[1]+r[1]*o,e[2]+r[2]*o])}return a}function Gl(t){for(const e of t.missiles){if(!e.alive||(e.age++,jb(t,e),!e.alive))continue;const n=Yb(t,e);if(n){const a=Math.hypot(n[0]-e.pos[0],n[2]-e.pos[2]);if(e.mode==="cruise")if(a<=e.acquireRange)e.mode="attack";else{const c=Xr([n[0]-e.pos[0],0,n[2]-e.pos[2]]);e.dir=sd(e.dir,c,(e.tracking?.16:.08)/60)}if(e.mode==="attack"){const c=Xr([n[0]-e.pos[0],n[1]-e.pos[1],n[2]-e.pos[2]]);e.dir=sd(e.dir,c,e.turnRate/60)}}const i=[...e.pos];e.pos[0]+=e.dir[0]*e.speed/60,e.pos[1]+=e.dir[1]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;for(const a of t.shells)if(Math.hypot(a.pos[0]-e.pos[0],a.pos[1]-e.pos[1],a.pos[2]-e.pos[2])<1.8*e.scale){e.alive=!1,a.alive=!1,t.events.push({kind:"kill",id:e.id,what:"missile",by:a.owner}),t.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:2,source:"airburst"});break}if(!e.alive)continue;const s=Jb(t,i,e.pos);if(s){e.alive=!1,t.pendingExplosions.push({pos:[s[0],Math.max(.5,s[1]),s[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}let r=!1;for(const a of t.tanks)if(a.alive&&rd([a.x,1,a.z],i,e.pos)<2.4*e.scale){r=!0;break}if(r){e.alive=!1,t.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}const o=t.bomber;if(o?.alive&&rd(o.pos,i,e.pos)<2.8*e.scale){e.alive=!1,o.alive=!1,t.events.push({kind:"kill",id:o.id,what:"bomber",by:null}),t.events.push({kind:"explosion",pos:[...o.pos],radius:3,damage:0,source:"airburst"});continue}e.pos[1]<=.35?(e.alive=!1,t.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null})):(e.age>e.maxAge||Math.abs(e.pos[0])>tp||Math.abs(e.pos[2])>tp)&&(e.alive=!1)}t.missiles=t.missiles.filter(e=>e.alive)}function Vl(t){const e=t.bomber;if(!e||!e.alive){e&&!e.alive&&(t.bomber=null),t.bomberAim=null;return}const n=(i,s)=>{t.telegraphs.push({x:i,z:s,impactTick:t.tick+ep,radius:2,kind:"bomb",ownerId:e.owner??e.id,sx:e.pos[0],sy:e.pos[1],sz:e.pos[2],startTick:t.tick}),t.events.push({kind:"bombTelegraph",pos:[i,0,s]}),e.nextBomb=t.tick+N1};if(e.playerControlled){const i=t.bomberCommand??wi(),s=Math.atan2(e.dir[0],e.dir[2])+Oi(i.turn,-1,1)*1/60;e.dir=[Math.sin(s),0,Math.cos(s)];const r=Math.max(6,20+22*Oi(i.throttle,-1,1));e.speed+=Math.max(-.7,Math.min(.6,r-e.speed)),e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;const o=e.speed*(ep/60);t.bomberAim={x:e.pos[0]+e.dir[0]*o,z:e.pos[2]+e.dir[2]*o},i.fire&&t.tick>=e.nextBomb&&n(t.bomberAim.x,t.bomberAim.z)}else{t.bomberAim=null;const i=t.tanks.find(s=>s.id===e.targetId&&s.alive)??t.tanks.find(s=>s.alive)??t.tanks[0];if(i.alive){const s=[i.x-e.pos[0],0,i.z-e.pos[2]],r=Math.hypot(s[0],s[2])||1;e.dir=sd(e.dir,[s[0]/r,0,s[2]/r],.0025)}if(e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60,t.tick>=e.nextBomb){let s=e.pos[0],r=e.pos[2];for(const o of t.tanks)if(o.alive&&Math.hypot(o.x-e.pos[0],o.z-e.pos[2])<4){s=o.x,r=o.z;break}n(s,r)}}for(const i of t.shells)if(i.pos[1]>10&&Math.abs(i.pos[1]-e.pos[1])<3.5&&Math.hypot(i.pos[0]-e.pos[0],i.pos[2]-e.pos[2])<5.5){e.hp--,i.alive=!1,e.hp<=0&&(e.alive=!1,t.events.push({kind:"kill",id:e.id,what:"bomber",by:i.owner}),t.events.push({kind:"explosion",pos:[e.pos[0],e.pos[1],e.pos[2]],radius:3,damage:0,source:"airburst"}));break}e.playerControlled&&e.runUntilTick!==void 0&&t.tick>=e.runUntilTick&&(e.alive=!1),(Math.abs(e.pos[0])>220||Math.abs(e.pos[2])>220)&&(e.alive=!1),e.alive||(t.bomber=null,t.bomberAim=null)}function Wl(t){const e=t.telegraphs.filter(n=>t.tick>=n.impactTick);if(e.length){t.telegraphs=t.telegraphs.filter(n=>t.tick<n.impactTick);for(const n of e){if(n.kind==="crush"){t.pendingExplosions.push({pos:[n.x,.5,n.z],radius:n.radius,damage:5,source:"crush",by:n.ownerId??null});continue}const i=n.kind==="volcano",s=n.kind==="meteor",r=n.kind==="artillery";t.pendingExplosions.push({pos:[n.x,.5,n.z],radius:i||r?n.radius:s?4:n.radius,damage:i?O1:r?H1:s?5:3,source:i?"volcano":r?"artillery":s?"meteor":"bomb",by:n.ownerId??null}),(n.kind==="volcano"||n.kind==="meteor")&&Cb(t,n.x,n.z,n.kind)}}}const Qb={missile:3,supertank:5,bomber:7,artillery:9},eT={missile:"MISSILE STRIKE",supertank:"SUPERTANK",bomber:"BOMBER RUN",artillery:"ARTILLERY BOMBARD"},Xa={missile:"1",supertank:"2",bomber:"3",artillery:"4"};function od(){return{missile:!1,supertank:!1,bomber:!1,artillery:!1}}const op=[{dc:0,dr:1,from:"n",to:"s"},{dc:1,dr:0,from:"e",to:"w"},{dc:0,dr:-1,from:"s",to:"n"},{dc:-1,dr:0,from:"w",to:"e"}],tT=()=>({n:!1,e:!1,s:!1,w:!1}),nT=t=>(t.n?1:0)+(t.e?1:0)+(t.s?1:0)+(t.w?1:0);function H0(t=7,e=334542){if(t<2)throw new Error("maze needs at least 2 cells per side");const n=qd(e),i=Array.from({length:t*t},tT),s=(c,l)=>l*t+c,r=(c,l)=>c>=0&&l>=0&&c<t&&l<t,o=new Uint8Array(t*t),a=[s(0,0)];for(o[0]=1;a.length;){const c=a[a.length-1],l=c%t,d=Math.floor(c/t),f=op.filter(g=>r(l+g.dc,d+g.dr)&&!o[s(l+g.dc,d+g.dr)]);if(!f.length){a.pop();continue}const u=f[Math.floor(n.next()*f.length)],p=s(l+u.dc,d+u.dr);i[c][u.from]=!0,i[p][u.to]=!0,o[p]=1,a.push(p)}for(;;){const c=i.findIndex(g=>nT(g)<=1);if(c<0)break;const l=c%t,d=Math.floor(c/t),f=op.filter(g=>r(l+g.dc,d+g.dr)&&!i[c][g.from]);if(!f.length)break;const u=f[Math.floor(n.next()*f.length)],p=s(l+u.dc,d+u.dr);i[c][u.from]=!0,i[p][u.to]=!0}return{n:t,cells:i}}const nf=H0(7),iT=H0(7,1217),sT=()=>_1.map(t=>({kind:t.kind,x:t.x,z:t.z})),rT=(t,e,n,i,s,r,o)=>({id:t,ax:e,az:n,bx:i,bz:s,pylonA:r,pylonB:o,height:2.4}),Yc=18,B0=30,Kc=nf.n,G0=Kc*Yc/2,oT=Kc*B0/2,V0=(t,e=Yc)=>(t-(Kc-1)/2)*e,aT=(t,e=Yc)=>(t+.5-(Kc-1)/2)*e,ad=[{side:"w",index:5},{side:"e",index:1},{side:"w",index:1},{side:"e",index:5},{side:"s",index:5},{side:"n",index:1},{side:"s",index:1},{side:"n",index:5},{side:"w",index:3},{side:"e",index:3},{side:"s",index:3},{side:"n",index:3}],cT=[{side:"w",index:3},{side:"e",index:3}],ap=t=>{const e=nf.n-1;return t.side==="w"?{c:0,r:t.index}:t.side==="e"?{c:e,r:t.index}:t.side==="s"?{c:t.index,r:0}:{c:t.index,r:e}},lT=t=>{const e=G0+12,n=V0(t.index);return t.side==="w"?{x:-e,z:n,heading:Math.PI/2}:t.side==="e"?{x:e,z:n,heading:-Math.PI/2}:t.side==="s"?{x:n,z:-e,heading:0}:{x:n,z:e,heading:Math.PI}},uT=ad.map(lT),cp=t=>{const e=[],n=(g,_,x)=>{e.push({kind:g,x:_,z:x,indestructible:!0})},i=t==="ffa"?nf:iT,s=i.n,r=t==="ffa"?Yc:B0,o=t==="ffa"?G0:oT,a=t==="ffa"?"mazeWallX":"mazeWallX30",c=t==="ffa"?"mazeWallZ":"mazeWallZ30",l=g=>V0(g,r),d=g=>aT(g,r),f=t==="ffa"?ad:cT,u=new Set(f.map(g=>{const{c:_,r:x}=ap(g);return`${_},${x}`})),p=(g,_)=>u.has(`${g},${_}`);for(let g=0;g<s;g++)for(let _=0;_<s;_++){const x=i.cells[g*s+_];_<s-1&&!x.e&&n(c,d(_),l(g)),g<s-1&&!x.n&&n(a,l(_),d(g)),_===0&&!x.w&&!p(_,g)&&n(c,-o,l(g)),_===s-1&&!x.e&&!p(_,g)&&n(c,o,l(g)),g===0&&!x.s&&!p(_,g)&&n(a,l(_),-o),g===s-1&&!x.n&&!p(_,g)&&n(a,l(_),o)}if(t==="ffa")for(const g of ad){const{c:_,r:x}=ap(g);if(g.side==="w"||g.side==="e"){const m=g.side==="w"?-1:1,S=l(x);n(a,m*(o+9),S-9),n(a,m*(o+9),S+9),n(c,m*(o+18),S)}else{const m=g.side==="s"?-1:1,S=l(_);n(c,S-9,m*(o+9)),n(c,S+9,m*(o+9)),n(a,S,m*(o+18))}}else for(const g of[-1,1])n(a,g*(o+15),-12),n(a,g*(o+15),12);return e},dT=()=>{const t=[];for(let e=-60;e<=60;e+=30)for(let n=-60;n<=60;n+=30)e===0&&n===0||t.push({kind:"pine",x:e,z:n});for(const e of[-150,150])for(const n of[-150,150])t.push({kind:"pine",x:e,z:n});return t},$o={classic:{id:"classic",label:"FOREST",placements:[{kind:"wall",x:-20,z:-35},{kind:"wall",x:35,z:55},{kind:"bunker",x:-55,z:40},{kind:"tower",x:70,z:-70},{kind:"depot",x:15,z:-55},{kind:"scan",x:-40,z:-80},{kind:"pylon",x:-6,z:70},{kind:"pylon",x:6,z:70},...sT(),{kind:"pine",x:-130,z:20},{kind:"pine",x:130,z:-60},{kind:"pine",x:-20,z:125},{kind:"pine",x:110,z:125},{kind:"pine",x:-140,z:120}],tdmPlacements:dT(),fences:[rT(300,-6,70,6,70,106,107)],hazard:"roll"},battleground:{id:"battleground",label:"BATTLEGROUND",placements:[],fences:[],hazard:"roll"},maze:{id:"maze",label:"MAZE",placements:cp("ffa"),tdmPlacements:cp("tdm"),fences:[],hazard:"calm",spawns:uT}},sf=["classic","battleground","maze"],lp=1800,fT=2700,up=.2,hT=18e3,dp=12,W0=40,X0=90,Ji=(t,e,n)=>Math.max(e,Math.min(n,t));function pT(t){const e=t.rng.next()*Math.PI*2,n=(t.rng.next()-.5)*120,i=Math.max(-150,Math.min(150,Math.cos(e)*n)),s=Math.max(-150,Math.min(150,-Math.sin(e)*n)),r=145,o=Math.sin(e),a=Math.cos(e);t.meteorShower={untilTick:t.tick+dp*W0+X0+120,nextSpawnTick:t.tick,spawned:0,count:dp,ax:Ji(i-o*r,-190,190),az:Ji(s-a*r,-190,190),bx:Ji(i+o*r,-190,190),bz:Ji(s+a*r,-190,190),dirX:Math.cos(e),dirZ:-Math.sin(e)},t.nextMeteorTick=t.tick+(t.rules.meteors==="frequent"?7e3:hT)+Math.floor(t.rng.next()*6e3),t.events.push({kind:"meteorInbound",pos:[i,0,s]})}function mT(t){const e=t.meteorShower,n=e.count>1?e.spawned/(e.count-1):0,i=30,s=Ji(e.ax+(e.bx-e.ax)*n+(t.rng.next()-.5)*i,-190,190),r=Ji(e.az+(e.bz-e.az)*n+(t.rng.next()-.5)*i,-190,190),o=Ji(s-e.dirX*75,-220,220),a=Ji(r-e.dirZ*75,-220,220);t.telegraphs.push({x:s,z:r,impactTick:t.tick+X0,radius:4,kind:"meteor",sx:o,sy:65,sz:a,startTick:t.tick})}function gT(t){const e=t.sky;if(e.storm&&t.stormUntil<=t.tick&&t.tick>=t.nextStormTick&&(t.rng.next()<t.stormChance?(t.stormUntil=t.tick+lp,t.stormChance=up,t.nextStormTick=t.tick+lp+3e3+Math.floor(t.rng.next()*1800),t.events.push({kind:"ionStorm"})):(t.stormChance=Math.min(1,Math.round((t.stormChance+up)*100)/100),t.nextStormTick=t.tick+fT)),!e.meteors)return;if(!t.meteorShower){if(t.tick<t.nextMeteorTick)return;pT(t)}const n=t.meteorShower;n.spawned<n.count&&t.tick>=n.nextSpawnTick&&(mT(t),n.spawned++,n.nextSpawnTick=t.tick+W0),t.tick>=n.untilTick&&(t.meteorShower=null)}const sn={clockMinutes:10,lives:3,objective:"standard",killTarget:25,hazard:"random",meteors:"on",air:"full",abilities:!0,rewards:!0,ai:"normal"},xT=[{id:"standard",label:"STANDARD",description:"The current 10-minute match with all systems online.",rules:{...sn}},{id:"endless",label:"ENDLESS",description:"No timer. Survive until lives run out.",rules:{clockMinutes:0,objective:"standard"}},{id:"sudden-death",label:"SUDDEN DEATH",description:"One life, no timer, last tank standing.",rules:{clockMinutes:0,lives:1,objective:"standard"}},{id:"marathon",label:"MARATHON",description:"No timer, five lives, long-form battle.",rules:{clockMinutes:0,lives:5,objective:"standard"}},{id:"team-control",label:"TEAM CONTROL",description:"TDM without a clock; capture the enemy base to win.",rules:{clockMinutes:0,objective:"capture"}},{id:"score-race",label:"SCORE RACE",description:"No timer; first to the kill target wins.",rules:{clockMinutes:0,objective:"score",killTarget:25}},{id:"ground-war",label:"GROUND WAR",description:"No missiles or bombers; tanks and artillery only.",rules:{air:"ground"}},{id:"bare-bones",label:"BARE BONES",description:"No abilities and no kill-streak rewards.",rules:{abilities:!1,rewards:!1}},{id:"hellfire",label:"HELLFIRE",description:"Volcano, frequent meteors, and no air support.",rules:{hazard:"volcano",meteors:"frequent",air:"ground"}}],vT=[0,5,10,20],_T=[0,1,3,5,10],MT=["standard","score","capture"],yT=["random","storm","volcano","calm"],ST=["off","on","frequent"],ET=["full","ground"],bT=["low","normal","high"],TT=(t,e,n)=>Math.max(e,Math.min(n,t));function Qr(t){const e={...sn,...t??{}};return vT.includes(e.clockMinutes)||(e.clockMinutes=sn.clockMinutes),_T.includes(e.lives)||(e.lives=sn.lives),MT.includes(e.objective)||(e.objective=sn.objective),Number.isFinite(e.killTarget)||(e.killTarget=sn.killTarget),e.killTarget=Math.round(TT(e.killTarget,5,100)),yT.includes(e.hazard)||(e.hazard=sn.hazard),ST.includes(e.meteors)||(e.meteors=sn.meteors),ET.includes(e.air)||(e.air=sn.air),typeof e.abilities!="boolean"&&(e.abilities=sn.abilities),typeof e.rewards!="boolean"&&(e.rewards=sn.rewards),bT.includes(e.ai)||(e.ai=sn.ai),e}function vi(t){const e=Qr(t);return["v1",e.clockMinutes,e.lives,e.objective,e.killTarget,e.hazard,e.meteors,e.air,e.abilities?1:0,e.rewards?1:0,e.ai].join("|")}function q0(t){if(!t)return{...sn};const e=t.split("|");return e[0]!=="v1"?{...sn}:Qr({clockMinutes:Number(e[1]),lives:Number(e[2]),objective:e[3],killTarget:Number(e[4]),hazard:e[5],meteors:e[6],air:e[7],abilities:e[8]==="1",rewards:e[9]==="1",ai:e[10]})}function Y0(t){const e=Qr(t),n=[];return n.push(e.clockMinutes>0?`${e.clockMinutes} MIN`:"ENDLESS"),n.push(e.lives>0?`${e.lives} LIVES`:"UNLIMITED LIVES"),e.objective==="capture"?n.push("CAPTURE ONLY"):e.objective==="score"&&n.push(`FIRST TO ${e.killTarget}`),e.hazard!=="random"&&n.push(e.hazard.toUpperCase()),e.meteors==="off"?n.push("NO METEORS"):e.meteors==="frequent"&&n.push("METEOR STORM"),e.air==="ground"&&n.push("GROUND WAR"),e.abilities||n.push("NO ABILITIES"),e.rewards||n.push("NO REWARDS"),e.ai!=="normal"&&n.push(`${e.ai.toUpperCase()} AI`),n}const pc=[{x:-140,z:0,radius:8,turrets:2,drones:0},{x:-160,z:0,radius:8,turrets:4,drones:2},{x:-184,z:-18,radius:8,turrets:4,drones:4}],Xl=pc.map(t=>({...t,x:-t.x})),AT=[{team:0,x:pc[0].x,z:0,radius:pc[0].radius,stages:pc,spawnX:-186,spawnZ:20,repairX:-186,repairZ:28,repairRadius:3.5},{team:1,x:Xl[0].x,z:0,radius:Xl[0].radius,stages:Xl,spawnX:186,spawnZ:20,repairX:186,repairZ:28,repairRadius:3.5}],rf=60,fn=1/rf,fp=30,ql=4;function RT(t,e,n,i=3){for(const s of t.structures){if(!s.grid.cells.some(a=>a))continue;const r=s.grid.size.x*ue/2+i,o=s.grid.size.z*ue/2+i;if(Math.abs(e-s.x)<r&&Math.abs(n-s.z)<o)return!0}return!1}function CT(t){for(const n of t.bases){const i=n.team===0?-1:1,s=-i,r=n.stages,o=r[0],a=r[r.length-1],c=12,l=36,d=a.x+i*12,f=a.x-i*12;for(let m=-30;m<=30;m+=12)t.structures.push(jn(t.nextId++,"baseWallZ",d,m));for(const m of[-l,l])for(const S of[6,18])t.structures.push(jn(t.nextId++,"baseWallX",d+s*S,m));for(const m of[-30,-18,18,30])t.structures.push(jn(t.nextId++,"baseWallZ",f,m));for(const m of[-c,c])for(const S of[6,18,30,42])t.structures.push(jn(t.nextId++,"baseWallX",f+s*S,m));const u=o.x-i*16,p=jn(t.nextId++,"pylon",u,-c),g=jn(t.nextId++,"pylon",u,c);t.structures.push(p,g),t.fences.push({id:t.nextId++,ax:u,az:-c,bx:u,bz:c,pylonA:p.id,pylonB:g.id,height:3,kind:"gate",charges:300,passTeam:n.team});const _=(m,S,y)=>{const M=t.nextId++,R=v0(M,n.team,S,y,s*Math.PI/2);R.defenseStage=m,R.defenseBaseTeam=n.team,R.dormant=m>0,t.tanks.push(R);const C=qc("turret");C.nextThink=M*7%Fi.turret.thinkTicks,t.brains.set(M,C)},x=[[{x:o.x+i*2,z:-9.5},{x:o.x+i*2,z:9.5}],[{x:r[1].x+i*7,z:-7},{x:r[1].x+i*7,z:7},{x:r[1].x-i*7,z:-7},{x:r[1].x-i*7,z:7}],[{x:a.x+i*7,z:a.z-7},{x:a.x+i*7,z:a.z+7},{x:a.x-i*7,z:a.z-7},{x:a.x-i*7,z:a.z+7}]];for(let m=0;m<x.length;m++)for(const S of x[m])_(m,S.x,S.z);for(let m=0;m<r.length;m++){const S=r[m];if(S.drones<=0)continue;const y=S.x+i*9.5,M=S.z;for(let R=0;R<S.drones;R++){const C=(R+.5)/Math.max(1,S.drones)*Math.PI*2;t.drones.push({id:t.nextId++,team:n.team,baseTeam:n.team,stage:m,x:y+i*Math.sin(C)*.7,y:1.2,z:M+Math.cos(C)*.7,dirX:i*Math.sin(C),dirZ:Math.cos(C),hp:3,alive:!0,active:!1,cooldown:0,angle:C*i,orbitDir:R%2===0?1:-1,targetId:null})}}}}const wT=[{x:-30,z:0},{x:30,z:0},{x:0,z:58}],PT=[{x:-52,z:30},{x:52,z:30},{x:0,z:-46}],LT=[{x:-40,z:0},{x:40,z:0},{x:0,z:40},{x:0,z:-40},{x:-70,z:0},{x:70,z:0},{x:0,z:70},{x:0,z:-70},{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130},{x:-80,z:-80},{x:80,z:80},{x:-80,z:80},{x:80,z:-80}],DT=[{x:-90,z:0},{x:90,z:0},{x:25,z:90},{x:-25,z:-90},{x:-25,z:25},{x:25,z:-25},{x:-55,z:55},{x:55,z:-55},{x:-55,z:-55},{x:55,z:55}],IT=[{x:0,z:150},{x:0,z:-150},{x:120,z:130},{x:-120,z:130},{x:120,z:-130},{x:-120,z:-130},{x:160,z:80},{x:-160,z:80},{x:160,z:-80},{x:-160,z:-80}],kT=[{x:80,z:150},{x:-80,z:150},{x:80,z:-150},{x:-80,z:-150},{x:150,z:150},{x:-150,z:150},{x:150,z:-150},{x:-150,z:-150}],K0=[{x:0,z:20},{x:20,z:0},{x:0,z:-20},{x:-20,z:0},{x:14,z:14},{x:-14,z:14},{x:14,z:-14},{x:-14,z:-14},{x:0,z:50},{x:50,z:0},{x:0,z:-50},{x:-50,z:0}],$0=[{x:0,z:32},{x:32,z:0},{x:0,z:-32},{x:-32,z:0},{x:24,z:24},{x:-24,z:24},{x:24,z:-24},{x:-24,z:-24},{x:0,z:72},{x:0,z:-72}],zT=[...K0,{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-75,z:-75},{x:75,z:-75},{x:-75,z:75},{x:75,z:75}],UT=[...$0,{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130}];function NT(t,e,n){const i=e==="battleground",s=i&&n!=="tdm",r=!i&&n!=="tdm",o=e==="classic"&&n==="tdm",a=s?zT:i?K0:o?IT:r?LT:wT,c=s?UT:i?$0:o?kT:r?DT:PT,l=i?5:4,d=(f,u,p)=>n==="tdm"||L0.every(g=>Math.hypot(f-g.x,u-g.z)>p);for(const f of a)if(d(f.x,f.z,30))for(let u=0;u<l;u++){const p=u/l*Math.PI*2;t.mines.push({id:t.nextId++,owner:-1,x:f.x+Math.sin(p)*2.2,z:f.z+Math.cos(p)*2.2,armedTick:0,untilTick:td+600,armed:!0})}for(const f of c)d(f.x,f.z,28)&&t.caltrops.push({id:t.nextId++,owner:-1,x:f.x,z:f.z,radius:i?4.5:4,untilTick:td+600})}function FT(t){const e=t.bases;for(let n=0;n<28;n++)for(let i=0;i<40;i++){const s=(t.rng.next()*2-1)*185,r=(t.rng.next()*2-1)*185;if(!(Math.abs(s)<18&&Math.abs(r)<18)&&!e.some(o=>{const a=Math.min(o.spawnX,o.stages[o.stages.length-1].x)-8,c=Math.max(o.spawnX,o.stages[0].x)+8;return s>a&&s<c&&Math.abs(r)<44})&&!t.tanks.some(o=>o.alive&&Math.hypot(o.x-s,o.z-r)<12)&&!RT(t,s,r,3)){t.structures.push(jn(t.nextId++,"pine",s,r));break}}}function OT(t,e){let n=t>>>0;for(let i=0;i<e.length;i++)n=Math.imul(n^e.charCodeAt(i),16777619)>>>0;return qd((n^2654435769)>>>0).next()<.5?"storm":"volcano"}function Yl(t,e="classic",n="mines",i="ffa",s={}){const r=$o[e],o=Qr(s.rules);i==="coop"&&o.objective!=="standard"&&(o.objective="standard"),i==="ffa"&&o.objective==="capture"&&(o.objective="standard");const a=Math.max(0,Math.floor(s.matchTicks??(o.clockMinutes>0?o.clockMinutes*60*rf:0))),c=s.hazard??(o.hazard!=="random"?o.hazard:r.hazard==="roll"?OT(t,e):"calm"),l={storm:c==="storm",volcano:c==="volcano",meteors:o.meteors!=="off"&&c!=="calm"},d=r.spawns??L0.map(D=>({x:D.x,z:D.z,heading:Math.atan2(-D.x,-D.z)})),f=Math.max(1,Math.min(d.length,Math.floor(s.humanCount??1))),u=f>1,p=i==="tdm"&&e==="classic",g=i==="coop"||i==="ffa"&&(e==="battleground"||e==="maze"||s.ffaEdgeSpawns===!0||u),_=i==="tdm"&&r.tdmPlacements?r.tdmPlacements:r.placements,x=p?_.filter(D=>D.kind==="pine"):_,m=i==="tdm"?AT.map(D=>({...D})):[],S=m[0],y=d[0],M=S?S.spawnX:g?y.x:0,R=S?S.spawnZ:g?y.z:0,C=S?Math.atan2(S.stages[0].x-S.spawnX,S.stages[0].z-S.spawnZ):g?y.heading:0,P={seed:t,mapId:e,matchTicks:a,spawns:d,teamOrders:new Map,mode:i,rules:o,wave:0,waveState:"preparing",nextWaveTick:0,tick:0,rng:qd(t),arenaHalf:200,ffaEdgeSpawns:g,tanks:Array.from({length:f},(D,E)=>{if(i==="tdm"){if(f===1)return Mr(0,M,R,C,0,!0);const I=E%2,F=m[I],w=Math.floor(E/2),L=Math.max(-195,Math.min(195,F.spawnX+(I===0?-1:1)*w*5)),U=F.spawnZ+(w===0?0:(w%2===0?1:-1)*Math.ceil(w/2)*5);return Mr(E,L,U,I===0?Math.PI/2:-Math.PI/2,I,!0)}if(E===0)return Mr(0,M,R,C,0,!0);const b=d[E];return Mr(E,b.x,b.z,b.heading,0,!0)}),players:new Map,aiRewards:new Map,multiplayer:u,hardMode:!1,bases:m,structures:x.map((D,E)=>jn(100+E,D.kind,D.x,D.z,void 0,D.indestructible)),shells:[],chunks:[],rubble:[],rubbleRev:0,events:[],pendingExplosions:[],nextId:100+Math.max(r.placements.length,r.tdmPlacements?.length??0),awareness:new Map,brains:new Map,threats:new Map,incomingFire:new Map,missiles:[],defenseShots:[],mines:[],caltrops:[],drones:[],droneShots:[],abilities:new Map(o.abilities?Array.from({length:f},(D,E)=>[E,Vr(n)]):[]),bomber:null,bomberAim:null,bomberCommand:null,artilleryAim:null,artilleryUsed:!1,artilleryWatchUntil:0,telegraphs:[],fences:p?[]:r.fences.map(D=>({...D})),hazard:c,sky:l,nextStormTick:l.storm?3600:1e9,nextMeteorTick:l.meteors?o.meteors==="frequent"?3e3:6e3:1e9,volcano:Ab(a),lavaPools:[],stormUntil:0,stormChance:l.storm?.2:0,meteorShower:null,coopWingmanId:null,coopWingmanRespawnTick:0,scanOutages:[],score:0,lives:o.lives,teamScores:[0,0],aiDeaths:[0,0],aiRespawnTick:[0,0],playerStreak:0,powerups:od(),captures:m.map(D=>({baseTeam:D.team,stage:0,progress:0,attackers:0,defenders:0})),matchWinner:null,phase:"play",nextSpawnTick:i==="ffa"?120:1e9,nextSuperTick:i==="ffa"?9e3:1e9,nextMissileTick:i==="ffa"?1800:1e9,nextBomberVolleyTick:1e9,nextSuperVolleyTick:1e9,nextBomberTick:i==="ffa"?F0:1e9,respawnTick:0,nextLifeAt:1e4,lastHitBy:new Map,lastHitSource:new Map};for(const D of P.tanks)D.human&&P.players.set(D.id,{tankId:D.id,human:!0,score:0,lives:o.lives,streak:0,powerups:D.id===0?P.powerups:od(),respawnTick:0,nextLifeAt:1e4,kills:0,deaths:0,artilleryAim:null,artilleryWatchUntil:0});return i==="tdm"&&CT(P),s.denseForest&&e==="classic"&&FT(P),e!=="maze"&&(p||e==="battleground"||i!=="tdm"&&g)&&NT(P,e,i),P}function Lc(t,e){return e==null?!1:t.tanks.find(n=>n.id===e)?.human===!0}function HT(t,e,n){return t.mode==="ffa"?e.id!==n.id:e.team!==n.team}function Pr(t,e){return e.human===!0&&t.bomber?.playerControlled===!0&&t.bomber.owner===e.id}function Z0(t,e){return e===0?t.powerups:t.players.get(e)?.powerups??t.aiRewards.get(e)?.powerups}function of(t,e){return e===0?t.playerStreak:t.players.get(e)?.streak??t.aiRewards.get(e)?.streak??0}function af(t,e,n){const i=t.players.get(e);i&&(i.streak=n);const s=t.aiRewards.get(e);s&&(s.streak=n),e===0&&(t.playerStreak=n)}function BT(t,e){let n=t.aiRewards.get(e);return n||(n={streak:0,powerups:od()},t.aiRewards.set(e,n)),n}function GT(t,e){return e===0?t.score:t.players.get(e)?.score??0}function cd(t,e,n){const i=t.players.get(e);i&&(i.score+=n),e===0&&(t.score+=n)}function VT(t,e){return e===0?t.lives:t.players.get(e)?.lives??0}function WT(t,e,n){const i=t.players.get(e);i&&(i.lives=n),e===0&&(t.lives=n)}function XT(t,e){return e===0?t.respawnTick:t.players.get(e)?.respawnTick??0}function mr(t,e,n){const i=t.players.get(e);i&&(i.respawnTick=n),e===0&&(t.respawnTick=n)}function hp(t,e){return e===0?t.nextLifeAt:t.players.get(e)?.nextLifeAt??1e4}function qT(t,e,n){const i=t.players.get(e);i&&(i.nextLifeAt=n),e===0&&(t.nextLifeAt=n)}function mc(t,e){return e===0?t.artilleryAim:t.players.get(e)?.artilleryAim??null}function Uo(t,e,n){const i=t.players.get(e);i&&(i.artilleryAim=n),e===0&&(t.artilleryAim=n)}function pp(t,e){return e===0?t.artilleryWatchUntil:t.players.get(e)?.artilleryWatchUntil??0}function j0(t,e,n){const i=t.players.get(e);i&&(i.artilleryWatchUntil=n),e===0&&(t.artilleryWatchUntil=n)}function YT(t,e,n,i,s){const r=t.bounds;if(r.r=Math.hypot(e.size.x*ue/2,e.size.y*ue/2,e.size.z*ue/2)+ue/2,r.cy=e.size.y*ue/2,s)r.cx=s.x,r.cz=s.z;else if(i==="turret"&&n){const o=Jr(n,[0,0,0]);r.cx=o[0],r.cy=o[1],r.cz=o[2]}else r.cx=n.x,r.cz=n.z}const mp=new WeakMap;function cf(t){const e=mp.get(t);if(e&&e.tick===t.tick&&e.structureCount===t.structures.length)return e.ctxs;const n=e?.ctxs??[];let i=0;const s=(r,o,a,c)=>{let l=n[i];l||(l={g:r,bounds:{cx:0,cy:0,cz:0,r:0}},n[i]=l),l.g=r,l.tank=o,l.part=a,l.structure=c,YT(l,r,o,a,c),i++};for(const r of t.structures)s(r.grid,void 0,void 0,r);for(const r of t.tanks)r.alive&&(s(r.hull,r,"hull"),s(r.turret,r,"turret"));return n.length=i,mp.set(t,{tick:t.tick,structureCount:t.structures.length,ctxs:n}),n}function KT(t,e,n,i,s,r,o){const a=i-t,c=s-e,l=r-n,d=t-o.cx,f=e-o.cy,u=n-o.cz,p=a*a+c*c+l*l;let g=p>1e-9?-(d*a+f*c+u*l)/p:0;g=g<0?0:g>1?1:g;const _=d+a*g,x=f+c*g,m=u+l*g;return _*_+x*x+m*m<=o.r*o.r}function $T(t,e){return[(e[0]-t.size.x/2+.5)*ue,(e[1]+.5)*ue,(e[2]-t.size.z/2+.5)*ue]}function ra(t,e){const n=$T(t.g,e);return t.structure?[t.structure.x+n[0],n[1],t.structure.z+n[2]]:t.part==="turret"?Jr(t.tank,n):m0(t.tank,n)}const Eo=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],J0=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],gc=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],ZT=(t,e)=>Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2]);function Q0(t){return t.tank?"metal":t.structure?.kind==="pine"?"wood":"stone"}function jT(t){return t.tank?"tank":t.structure?"structure":"ground"}function lf(t,e,n,i,s,r="shell"){const o=Nt(e.g,n[0],n[1],n[2]);if(!o)return;e.structure&&s!==null&&(e.structure.lastHitBy=s);const a=ra(e,n);os(e.g,n[0],n[1],n[2],null),i.set(e.g,e),e.tank&&(t.lastHitSource.set(e.tank.id,r),s!==null?(t.threats.set(e.tank.id,{tick:t.tick,from:s}),t.lastHitBy.set(e.tank.id,s),Qd(t,e.tank.id,s)):t.lastHitBy.set(e.tank.id,null)),t.events.push({kind:"blockDestroyed",pos:a,by:s,material:Q0(e)}),o.type==="ammo"&&t.pendingExplosions.push({pos:a,radius:y0,damage:S0,source:"ammo",by:s});for(const c of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const l=[n[0]+c[0],n[1]+c[1],n[2]+c[2]],d=Nt(e.g,l[0],l[1],l[2]);d&&(d.hp-=z1*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),d.hp<=0&&lf(t,e,l,i,s,r))}}function oa(t,e,n,i,s,r,o="shell"){if(e.structure?.indestructible||e.tank&&Pr(t,e.tank))return;const a=Nt(e.g,n[0],n[1],n[2]);a&&(e.structure&&r!==null&&(e.structure.lastHitBy=r),a.hp-=i*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),e.tank&&(t.lastHitSource.set(e.tank.id,o),r!==null?(t.threats.set(e.tank.id,{tick:t.tick,from:r}),t.lastHitBy.set(e.tank.id,r),Qd(t,e.tank.id,r)):t.lastHitBy.set(e.tank.id,null)),a.hp<=0&&lf(t,e,n,s,r,o))}function gp(t,e,n,i,s,r,o){const a=n-t,c=i-e,l=a*a+c*c,d=l>1e-9?Math.max(0,Math.min(1,((s-t)*a+(r-e)*c)/l)):1,f=t+a*d,u=e+c*d;return Math.hypot(s-f,r-u)<=o}function JT(t,e){const n=Jd*fn,i=cf(t);for(const r of t.shells){if(!r.alive||r.spawnedTick===t.tick)continue;let o=1/0,a=null;for(const g of t.fences){if(!Ni(t,g)||g.owner===r.owner||g.passTeam!==void 0&&t.tanks.find(m=>m.id===r.owner)?.team===g.passTeam)continue;const _=tb(g,r.pos,r.dir,n);_!==null&&_<o&&(o=_,a=g)}const c=r.pos[0]+r.dir[0]*n,l=r.pos[2]+r.dir[2]*n;let d=!1;if(r.pos[1]<1.5)for(let g=0;g<t.mines.length;g++){const _=t.mines[g];if(gp(r.pos[0],r.pos[2],c,l,_.x,_.z,.85)){t.mines.splice(g,1),t.pendingExplosions.push({pos:[_.x,.4,_.z],radius:Wd,damage:a0,source:"mine",by:_.owner<0?null:_.owner}),r.alive=!1,t.events.push({kind:"shellImpact",pos:[_.x,.4,_.z],surface:"ground"}),d=!0;break}}if(!d&&r.pos[1]<.9)for(let g=0;g<t.caltrops.length;g++){const _=t.caltrops[g];if(gp(r.pos[0],r.pos[2],c,l,_.x,_.z,_.radius)){t.caltrops.splice(g,1),t.pendingExplosions.push({pos:[_.x,.4,_.z],radius:3,damage:6,source:"caltrops",by:_.owner<0?null:_.owner}),r.alive=!1,t.events.push({kind:"shellImpact",pos:[_.x,.4,_.z],surface:"ground"}),d=!0;break}}if(d)continue;const f=[],u=r.pos[1]+r.dir[1]*n;for(const g of i){if(g.tank&&g.tank.id===r.owner||g.bounds&&!KT(r.pos[0],r.pos[1],r.pos[2],c,u,l,g.bounds))continue;let _,x;if(g.structure)_=[r.pos[0]-g.structure.x,r.pos[1],r.pos[2]-g.structure.z],x=r.dir;else{const m=g.part==="turret"?g0:Xc;_=m(g.tank,r.pos),x=J0(m(g.tank,Eo(r.pos,r.dir)),_)}for(const m of Yo(g.g,_,x,n))f.push({t:m.t,ctx:g,cell:m.cell})}if(f.sort((g,_)=>g.t-_.t),r.hitTanks||(r.hitTanks=[]),o!==1/0&&a&&(!f.length||o<=f[0].t)&&a){r.pos=Eo(r.pos,gc(r.dir,o)),r.alive=!1,a.charges!==void 0&&a.charges--,t.events.push({kind:"shellImpact",pos:[...r.pos],surface:"fence"});continue}for(const g of f){if(!r.alive||a&&Ni(t,a)&&g.t>=o)break;const _=Nt(g.ctx.g,g.cell[0],g.cell[1],g.cell[2]);if(!_)continue;const x=ra(g.ctx,g.cell);if(g.ctx.tank&&(t.lastHitBy.set(g.ctx.tank.id,r.owner),t.lastHitSource.set(g.ctx.tank.id,"shell"),r.hitTanks.includes(g.ctx.tank.id)||(r.hitTanks.push(g.ctx.tank.id),t.events.push({kind:"tankHit",id:g.ctx.tank.id,pos:x,by:r.owner}))),g.ctx.structure?.indestructible){r.alive=!1,t.events.push({kind:"shellImpact",pos:x,surface:"structure"});break}const m=F1[_.type];if(r.budget<m){oa(t,g.ctx,g.cell,1,e,r.owner),r.alive=!1,t.events.push({kind:"shellImpact",pos:x,surface:jT(g.ctx)});break}r.budget-=m,lf(t,g.ctx,g.cell,e,r.owner)}if(r.alive){if(o!==1/0&&a&&Ni(t,a)&&o<n){r.pos=Eo(r.pos,gc(r.dir,o)),r.alive=!1,a.charges!==void 0&&a.charges--,t.events.push({kind:"shellImpact",pos:[...r.pos],surface:"fence"});continue}r.pos=Eo(r.pos,gc(r.dir,n)),r.pos[1]<0?(r.alive=!1,t.events.push({kind:"shellImpact",pos:[r.pos[0],0,r.pos[2]],surface:"ground"})):(Math.abs(r.pos[0])>t.arenaHalf||Math.abs(r.pos[2])>t.arenaHalf)&&(r.alive=!1)}}let s=0;for(const r of t.shells)r.alive&&(t.shells[s++]=r);t.shells.length=s}function QT(t,e){const n=cf(t);for(;t.pendingExplosions.length;){const i=t.pendingExplosions.shift();t.events.push({kind:"explosion",pos:i.pos,radius:i.radius,damage:i.damage,source:i.source});for(const s of n)if(!(s.tank&&!s.tank.alive)){if(s.bounds){const r=s.bounds;if(Math.hypot(i.pos[0]-r.cx,i.pos[1]-r.cy,i.pos[2]-r.cz)>i.radius+r.r)continue}for(let r=0;r<s.g.size.z;r++)for(let o=0;o<s.g.size.y;o++)for(let a=0;a<s.g.size.x;a++){if(!Nt(s.g,a,o,r))continue;const c=[a,o,r];ZT(ra(s,c),i.pos)<=i.radius&&oa(t,s,c,i.damage,e,i.by??null,i.source)}}}}function Lr(t,e,n,i){if(!n.length)return;const s=n.map(a=>ra(e,a)),r=[0,0,0];for(const a of s)r[0]+=a[0]/s.length,r[1]+=a[1]/s.length,r[2]+=a[2]/s.length;const o={id:t.nextId++,pos:r,vel:[(t.rng.next()-.5)*3,2+t.rng.next()*2,(t.rng.next()-.5)*3],angle:0,spin:(t.rng.next()-.5)*6,settleTick:t.tick+U1,cells:n.map((a,c)=>({off:J0(s[c],r),type:i[c]??"hull"}))};if(t.chunks.push(o),t.events.push({kind:"chunkDetached",id:o.id,pos:[...r],material:Q0(e)}),e.structure&&n.length>=8&&r[1]>=4){const a=Math.min(5,1.2+Math.sqrt(n.length)*.5);t.telegraphs.push({x:r[0],z:r[2],impactTick:o.settleTick,radius:a,kind:"crush",ownerId:e.structure.lastHitBy??void 0})}}function eA(t,e){const n=new Set,i=cf(t);for(const[s,r]of e){if(r.tank&&(r.tank.systems=void 0),n.has(s))continue;n.add(s);const o=r.structure?"structure":r.part,a=[],c=_0(s,o);if(c.length===0){const l=Do(s,[],a,Io);if(Lr(t,r,l,a),r.tank&&r.part==="hull"){r.tank.alive=!1;const d=t.lastHitBy.get(r.tank.id)??null;t.events.push({kind:"tankKilled",id:r.tank.id,pos:[r.tank.x,1,r.tank.z],by:d,cause:"core",source:t.lastHitSource.get(r.tank.id)??"shell"}),ag(t,r.tank,d),r.tank.human?lg(t,r.tank):(og(t,r.tank.id),cg(t,r.tank));const f=i.find(u=>u.tank===r.tank&&u.part==="turret");if(f&&!n.has(f.g)){n.add(f.g);const u=[],p=Do(f.g,[],u,Io);Lr(t,f,p,u)}}}else{const l=Do(s,c,a,Io);l.length&&Lr(t,r,l,a)}r.structure?.kind==="scan"&&r.structure.downAt===void 0&&!Wr(r.structure)&&(r.structure.downAt=t.tick,t.scanOutages.push({x:r.structure.x,z:r.structure.z,untilTick:t.tick+900,radius:80}),t.events.push({kind:"radarDown",pos:[r.structure.x,1.2,r.structure.z],by:null}))}}function tA(t){if(t.stationary)return!0;const e=t.hull,n=e.size.y-1,i=(e.size.x-1)/2,s=(e.size.z-1)/2;for(let r=Math.floor(s-2);r<=Math.ceil(s+2);r++)for(let o=Math.floor(i-2);o<=Math.ceil(i+2);o++)if(Nt(e,o,n,r))return!0;return!1}function nA(t,e){for(const n of t.tanks){if(!n.alive)continue;if(n.selfDestructTick===null){if($d(n.turret,"gun")>0&&tA(n))continue;if(n.selfDestructBy=t.lastHitBy.get(n.id)??null,n.selfDestructTick=t.tick+A0,n.turret.cells.some(Boolean)){const s={g:n.turret,tank:n,part:"turret"},r=[],o=Do(n.turret,[],r,Io);Lr(t,s,o,r),e.set(n.turret,s)}t.events.push({kind:"selfDestructArmed",id:n.id,pos:[n.x,1,n.z],seconds:10});continue}if(t.tick<n.selfDestructTick)continue;t.pendingExplosions.push({pos:[n.x,.6,n.z],radius:X1,damage:q1,source:"selfDestruct"});for(const[s,r]of[[n.hull,"hull"],[n.turret,"turret"]]){const o={g:s,tank:n,part:r},a=[],c=Do(s,[],a,Io);Lr(t,o,c,a),e.set(s,o)}n.alive=!1;const i=n.selfDestructBy??null;t.events.push({kind:"tankKilled",id:n.id,pos:[n.x,1,n.z],by:i,cause:"selfDestruct",source:"selfDestruct"}),ag(t,n,i),n.human?lg(t,n):(og(t,n.id),cg(t,n))}}function iA(t){let e=0,n=!1;for(let i=0;i<t.chunks.length;i++){const s=t.chunks[i];if(s.vel[1]-=9.8*fn,s.pos=Eo(s.pos,gc(s.vel,fn)),s.angle+=s.spin*fn,s.pos[1]>.2&&t.tick<s.settleTick){t.chunks[e++]=s;continue}n=!0;for(const r of s.cells)t.rubble.push({x:s.pos[0]+r.off[0],z:s.pos[2]+r.off[2],type:r.type,born:t.tick})}if(n){for(t.chunks.length=e;t.rubble.length>E0;)t.rubble.shift();t.rubbleRev++,t.events.push({kind:"rubbleChanged"})}}function eg(t,e){const n=t.abilities.get(e.id);if(!n||n.id!=="mines"||n.charges<=0||t.tick<n.cooldownUntil||t.mines.filter(s=>s.owner>=0).length>=12)return;n.charges--,n.cooldownUntil=t.tick+o0;const i=2.6;t.mines.push({id:t.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),armedTick:t.tick+BE,untilTick:t.tick+GE,armed:!1})}function sA(t){if(t.rules.abilities&&t.tick%60===0)for(const e of t.tanks){if(e.human||!e.alive)continue;const n=t.abilities.get(e.id);if(!n||ju(n.id)&&n.charges<=0||t.tick<n.cooldownUntil||n.id!=="mines"&&n.id!=="caltrops"&&n.id!=="scanner"&&n.id!=="shield")continue;const i=t.brains.get(e.id);if(!i)continue;if(n.id==="scanner"){if(t.structures.some(l=>l.kind==="beacon"&&l.owner===e.id&&Wr(l))||i.mode==="engage"&&i.debug.los||t.tick%600!==0)continue;ng(t,e);continue}if(i.targetId===null)continue;const s=t.tanks.find(c=>c.id===i.targetId);if(!s||!s.alive)continue;const r=Math.hypot(s.x-e.x,s.z-e.z);if(r<8||r>55)continue;const o=t.threats.get(e.id),a=o!==void 0&&t.tick-o.tick<120;if(n.id==="shield"){if(!a&&i.mode!=="engage")continue;ig(t,e)}else if(n.id==="caltrops"){if(r>35||i.mode!=="engage"&&i.mode!=="reposition"&&!a)continue;tg(t,e)}else{if(r>38||i.mode!=="engage"&&i.mode!=="reposition"&&!a)continue;eg(t,e)}}}function rA(t){if(!t.hardMode||t.tick%30!==0)return;const e=t.tanks.filter(n=>n.alive&&n.human!==!0&&!n.stationary&&t.aiRewards.has(n.id)).map(n=>n.id);for(const n of e){const i=t.tanks.find(r=>r.id===n);if(!i?.alive)continue;const s=t.aiRewards.get(n);if(s){if(s.powerups.supertank){bo(t,i,"supertank");continue}if(s.powerups.bomber){bo(t,i,"bomber");continue}if(s.powerups.missile){bo(t,i,"missile");continue}s.powerups.artillery&&bo(t,i,"artillery")}}}function tg(t,e){const n=t.abilities.get(e.id);if(!n||n.id!=="caltrops"||n.charges<=0||t.tick<n.cooldownUntil||t.caltrops.length>=10)return;n.charges--,n.cooldownUntil=t.tick+c0;const i=4.2;t.caltrops.push({id:t.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),radius:l0,untilTick:t.tick+XE})}function ng(t,e){const n=t.abilities.get(e.id);if(!n||n.id!=="scanner"||t.tick<n.cooldownUntil||t.structures.filter(c=>c.kind==="beacon"&&c.owner===e.id&&Wr(c)).length>=2)return;n.cooldownUntil=t.tick+u0;const s=4.2,r=Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*s)),o=Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*s)),a=jn(t.nextId++,"beacon",r,o,e.id);a.untilTick=t.tick+$E,t.structures.push(a),t.events.push({kind:"scanPing",owner:e.id,pos:[r,.5,o]})}function ig(t,e){const n=t.abilities.get(e.id);if(!n||n.id!=="shield"||t.tick<n.cooldownUntil)return;n.cooldownUntil=t.tick+d0;const i=e.heading,s=Math.max(-190,Math.min(190,e.x+Math.sin(i)*Fh)),r=Math.max(-190,Math.min(190,e.z+Math.cos(i)*Fh)),o=e1/2,a=Math.cos(i)*o,c=-Math.sin(i)*o,l=Math.max(-190,Math.min(190,s+a)),d=Math.max(-190,Math.min(190,r+c)),f=Math.max(-190,Math.min(190,s-a)),u=Math.max(-190,Math.min(190,r-c));t.fences.push({id:t.nextId++,ax:l,az:d,bx:f,bz:u,pylonA:0,pylonB:0,height:t1,owner:e.id,kind:"shield",charges:JE,untilTick:t.tick+QE})}function Qi(t,e,n){if(!t.rules.rewards)return;const i=Z0(t,e);if(!i||i[n])return;const s=of(t,e);s===Qb[n]&&(n==="artillery"&&t.artilleryUsed||(i[n]=!0,t.events.push({kind:"powerupEarned",powerup:n,streak:s,owner:e})))}function sg(t,e){const n=t.players.get(e);n&&(n.kills++,af(t,e,of(t,e)+1),Qi(t,e,"missile"),Qi(t,e,"supertank"),Qi(t,e,"bomber"),Qi(t,e,"artillery"))}function rg(t,e){t.hardMode&&(BT(t,e),af(t,e,of(t,e)+1),Qi(t,e,"missile"),Qi(t,e,"supertank"),Qi(t,e,"bomber"),Qi(t,e,"artillery"))}function og(t,e){t.aiRewards.delete(e)}function ag(t,e,n){const i=n===null?void 0:t.tanks.find(s=>s.id===n);if(!(!i||!HT(t,i,e)))if(t.mode==="tdm"&&(t.teamScores[i.team]+=1),n!==null&&Lc(t,n)){if(sg(t,n),!e.human){const s=t.brains.get(e.id);cd(t,n,s?.kind==="super"?zo.super:zo.slow)}}else t.hardMode&&i.human!==!0&&!i.stationary&&rg(t,i.id)}function cg(t,e){e.team<0||e.team>1||e.stationary||t.brains.get(e.id)?.kind==="slow"&&(t.aiDeaths[e.team]++,t.aiRespawnTick[e.team]=Math.max(t.aiRespawnTick[e.team],t.tick+hr(t.aiDeaths[e.team])))}function lg(t,e){const n=t.players.get(e.id);if(!n)return;if(n.deaths++,af(t,e.id,0),Uo(t,e.id,null),j0(t,e.id,0),t.mode==="coop"){if(t.rules.lives===0){mr(t,e.id,t.tick+hr(n.deaths));return}t.lives=Math.max(0,t.lives-1);for(const s of t.players.values())s.lives=t.lives;t.lives<=0?(t.phase="over",t.matchWinner=1):mr(t,e.id,t.tick+hr(n.deaths));return}if(t.mode==="tdm"||t.multiplayer){mr(t,e.id,t.tick+hr(n.deaths));return}if(t.rules.lives===0){mr(t,e.id,t.tick+hr(n.deaths));return}const i=VT(t,e.id)-1;WT(t,e.id,i),i<=0?t.phase="over":mr(t,e.id,t.tick+hr(n.deaths))}function bo(t,e,n){if(!t.rules.rewards||t.rules.air==="ground"&&(n==="missile"||n==="bomber")||t.stormUntil>t.tick&&(n==="missile"||n==="bomber"||n==="artillery"))return!1;const i=Z0(t,e.id);if(!i||!i[n]||!e.alive)return!1;const r=t.tanks.filter(o=>o.alive&&o.id!==e.id&&(t.mode==="ffa"||o.team!==e.team)).reduce((o,a)=>o?Math.hypot(a.x-e.x,a.z-e.z)<Math.hypot(o.x-e.x,o.z-e.z)?a:o:a,null);if(n==="artillery")return t.artilleryUsed?!1:e.human===!0?mc(t,e.id)?!1:(t.artilleryUsed=!0,i.artillery=!1,Uo(t,e.id,{x:e.x,z:e.z}),t.events.push({kind:"powerupUsed",powerup:"artillery",owner:e.id}),!0):r?(t.artilleryUsed=!0,i.artillery=!1,ug(t,e.id,r.x,r.z),t.events.push({kind:"powerupUsed",powerup:"artillery",owner:e.id}),!0):!1;if(n==="missile"){if(!r)return!1;tf(t,{target:{kind:"tank",id:r.id,weight:1,pos:[r.x,1,r.z]},owner:e.id})}else if(n==="supertank"){const o=e.human===!0,a=jd(e.id,"super",e.x,e.z,e.heading,e.team,o);a.turretYaw=e.turretYaw,a.gunPitch=e.gunPitch,a.speed=e.speed,a.cooldown=e.cooldown,a.spawnTick=e.spawnTick,a.selfDestructTick=e.selfDestructTick,a.selfDestructBy=e.selfDestructBy??null;const c=t.tanks.findIndex(l=>l.id===e.id);if(c>=0&&(t.tanks[c]=a),!o){const l=t.brains.get(e.id);l&&(l.kind="super")}t.rules.abilities&&t.abilities.set(e.id,Vr(t.abilities.get(e.id)?.id??"mines"))}else{if(t.bomber)return!1;const o=r?Math.atan2(r.x-e.x,r.z-e.z):e.heading,a=Math.max(-190,Math.min(190,e.x-Math.sin(o)*165)),c=Math.max(-190,Math.min(190,e.z-Math.cos(o)*165)),l=e.human===!0;t.bomber={id:t.nextId++,pos:[a,22,c],dir:[Math.sin(o),0,Math.cos(o)],speed:30,hp:4,alive:!0,nextBomb:t.tick+30,targetId:r?.id??e.id,owner:e.id,playerControlled:l,runUntilTick:l?t.tick+1500:void 0}}return i[n]=!1,t.events.push({kind:"powerupUsed",powerup:n,owner:e.id}),!0}function ug(t,e,n,i){const s=t.arenaHalf-(zs+Ko),r=Math.max(-s,Math.min(s,n)),o=Math.max(-s,Math.min(s,i));for(let a=0;a<Hl;a++){const c=a/Hl*Math.PI*2,l=r+Math.sin(c)*zs,d=o+Math.cos(c)*zs;t.telegraphs.push({x:l,z:d,impactTick:t.tick+Gh+a*Vh,radius:Ko,kind:"artillery",ownerId:e}),t.events.push({kind:"bombTelegraph",pos:[l,0,d]})}j0(t,e,t.tick+Gh+Vh*(Hl-1)+30),t.events.push({kind:"artilleryCalled",pos:[r,0,o],owner:e})}function oA(t,e){if(!t.caltrops.length)return;const n=t.tick%30===0;for(const s of t.caltrops){if(t.tick>=s.untilTick)continue;const r=t.tanks.find(o=>o.id===s.owner);for(const o of t.tanks){if(!o.alive||Math.hypot(o.x-s.x,o.z-s.z)>s.radius||t.mode!=="ffa"&&r&&o.team===r.team||(o.speed*=KE,!n))continue;const a=[];for(let c=0;c<o.hull.size.z;c++)for(let l=0;l<o.hull.size.y;l++)for(let d=0;d<o.hull.size.x;d++)Nt(o.hull,d,l,c)?.type==="tread"&&a.push([d,l,c]);if(a.length)for(let c=0;c<YE&&a.length;c++){const l=a.splice(Math.floor(t.rng.next()*a.length),1)[0];oa(t,{g:o.hull,tank:o,part:"hull"},l,qE,e,s.owner<0?null:s.owner,"caltrops")}}}let i=0;for(const s of t.caltrops)t.tick<s.untilTick&&(t.caltrops[i++]=s);t.caltrops.length=i}function aA(t){let e=0;for(const n of t.mines){if(t.tick>=n.untilTick)continue;!n.armed&&t.tick>=n.armedTick&&(n.armed=!0);let i=!1;if(n.armed){const s=t.tanks.find(r=>r.id===n.owner);for(const r of t.tanks)if(!(!r.alive||r.id===n.owner||!As(t,r))&&!(t.mode!=="ffa"&&s&&r.team===s.team)&&Math.hypot(r.x-n.x,r.z-n.z)<=VE){i=!0;break}}i?t.pendingExplosions.push({pos:[n.x,.4,n.z],radius:Wd,damage:a0,source:"mine",by:n.owner<0?null:n.owner}):t.mines[e++]=n}t.mines.length=e}function cA(t){let e=0;for(const n of[t.hull,t.turret])for(const i of n.cells){if(e>=ql)break;if(!i)continue;const s=ia[i.type];i.hp>=s||(i.hp=Math.min(s,i.hp+1),e++)}if(e<ql){const n=[[t.hull,t.hullBlueprint],[t.turret,t.turretBlueprint]];for(const[i,s]of n)for(let r=0;r<i.cells.length&&e<ql;r++){if(i.cells[r])continue;const o=s.cells[r];o&&(i.cells[r]={type:o.type,hp:o.hp},i.rev++,e++)}}e&&(t.systems=void 0)}function lA(t){if(t.tick%30===0)for(const e of t.bases)for(const n of t.tanks)!n.alive||n.team!==e.team||Pr(t,n)||Math.hypot(n.x-e.repairX,n.z-e.repairZ)>e.repairRadius||cA(n);for(const e of t.bases){const n=t.captures.find(o=>o.baseTeam===e.team);if(!n||n.stage>=e.stages.length)continue;const i=e.stages[n.stage];let s=0,r=0;for(const o of t.tanks)o.alive&&(Pr(t,o)||Math.hypot(o.x-i.x,o.z-i.z)>i.radius||(o.team===e.team?r++:s++));if(n.attackers=s,n.defenders=r,s>0&&r===0?n.progress+=fn/fp*(1+.7*(s-1)):r>0&&(n.progress-=fn/(fp*2)),n.progress=Math.max(0,Math.min(1,n.progress)),n.progress>=1){const o=s>0?e.team===0?1:0:null;o!==null?(n.stage+=1,n.progress=0,t.events.push({kind:"baseStageCaptured",team:o,baseTeam:e.team,stage:n.stage,stages:e.stages.length}),n.stage>=e.stages.length&&(t.matchWinner=o,t.phase="over",t.events.push({kind:"baseCaptured",team:o,baseTeam:e.team}))):n.progress=0}}}function uA(t,e){const n=t.droneShots;let i=0;for(let r=0;r<n.length;r++){const o=n[r];if(o.life-=1,o.pos[0]+=o.dir[0]*o.speed/60,o.pos[1]+=o.dir[1]*o.speed/60,o.pos[2]+=o.dir[2]*o.speed/60,o.life<=0)continue;let a=!1;for(const c of t.tanks){if(!c.alive||c.team===o.team||Pr(t,c)||Math.hypot(c.x-o.pos[0],1-o.pos[1],c.z-o.pos[2])>1.8)continue;const l={g:c.hull,tank:c,part:"hull"},d=[];for(let f=0;f<c.hull.size.z;f++)for(let u=0;u<c.hull.size.y;u++)for(let p=0;p<c.hull.size.x;p++)Nt(c.hull,p,u,f)&&d.push([p,u,f]);if(d.length){const f=d[Math.floor(t.rng.next()*d.length)];oa(t,l,f,2,e,null,"drone")}t.events.push({kind:"explosion",pos:[...o.pos],radius:.5,damage:0,source:"airburst"}),a=!0;break}a||(n[i++]=o)}n.length=i;for(const r of t.drones)if(r.alive){for(const o of t.shells)if(o.alive&&!(Math.hypot(o.pos[0]-r.x,o.pos[1]-r.y,o.pos[2]-r.z)>2.4)){if(o.alive=!1,r.hp-=1,r.hp<=0){r.alive=!1;const a=t.tanks.find(c=>c.id===o.owner);a&&a.team!==r.team&&(t.teamScores[a.team]+=1),o.owner!==void 0&&a&&a.team!==r.team&&(Lc(t,o.owner)?sg(t,o.owner):t.hardMode&&a.human!==!0&&!a.stationary&&rg(t,o.owner)),t.events.push({kind:"droneKilled",id:r.id,team:r.team,by:o.owner,pos:[r.x,r.y,r.z]}),t.events.push({kind:"explosion",pos:[r.x,r.y,r.z],radius:2,damage:0,source:"airburst"})}break}}for(const r of t.drones){if(!r.alive)continue;const o=t.bases.find(y=>y.team===r.baseTeam),a=t.captures.find(y=>y.baseTeam===r.baseTeam);if(!o||!a)continue;if(!r.active){if(a.stage<r.stage||!o.stages[r.stage]||!t.tanks.some(R=>R.alive&&R.team!==r.baseTeam&&!Pr(t,R)&&Math.hypot(R.x-o.x,R.z-o.z)<=62))continue;r.active=!0,r.cooldown=t.tick+30,t.events.push({kind:"droneLaunched",id:r.id,team:r.team,pos:[r.x,r.y,r.z]})}let c=null,l=25;for(const y of t.tanks){if(!y.alive||y.team===r.baseTeam||!As(t,y)||Pr(t,y))continue;const M=Math.hypot(y.x-r.x,y.z-r.z);M>=l||Fs(t,[r.x,r.y,r.z],[y.x,1.2,y.z])&&(l=M,c=y)}r.targetId=c?.id??null,r.angle+=r.orbitDir*.45/60;const d=o.stages[Math.min(r.stage,o.stages.length-1)],f=c??d,u=c?26:16,p=f.x+Math.sin(r.angle)*u,g=f.z+Math.cos(r.angle)*u,_=p-r.x,x=g-r.z,m=Math.hypot(_,x),S=Math.min(m,14/60);if(m>1e-6&&(r.dirX=_/m,r.dirZ=x/m,r.x+=r.dirX*S,r.z+=r.dirZ*S),r.x=Math.max(-190,Math.min(190,r.x)),r.z=Math.max(-190,Math.min(190,r.z)),r.y+=((c?9:8)-r.y)*.05,c&&t.tick>=r.cooldown&&l<=25){const y=Math.hypot(c.x-r.x,1.2-r.y,c.z-r.z)||1;t.droneShots.push({id:t.nextId++,droneId:r.id,team:r.team,pos:[r.x,r.y,r.z],dir:[(c.x-r.x)/y,(1.2-r.y)/y,(c.z-r.z)/y],speed:60,life:90}),r.cooldown=t.tick+90+Math.floor(t.rng.next()*60)}}let s=0;for(const r of t.drones)r.alive&&(t.drones[s++]=r);t.drones.length=s}function dg(t){return t.kind==="baseWallX"||t.kind==="baseWallZ"}function xp(t){return Math.max(t.hull.size.x,t.hull.size.z)*ue*.45}function dA(t){for(let e=0;e<t.tanks.length;e++){const n=t.tanks[e];if(n.alive)for(let i=e+1;i<t.tanks.length;i++){const s=t.tanks[i];if(!s.alive||n.stationary&&s.stationary)continue;const r=xp(n),o=xp(s),a=r+o;let c=s.x-n.x,l=s.z-n.z,d=Math.hypot(c,l);if(d>=a)continue;if(d<1e-5){const x=(n.id*37+s.id*91)%360*(Math.PI/180);c=Math.sin(x),l=Math.cos(x),d=1}const f=c/d,u=l/d,p=a-d,g=n.stationary?0:s.stationary?1:.5,_=s.stationary?0:n.stationary?1:.5;n.x=Math.max(-t.arenaHalf+1.5,Math.min(t.arenaHalf-1.5,n.x-f*p*g)),n.z=Math.max(-t.arenaHalf+1.5,Math.min(t.arenaHalf-1.5,n.z-u*p*g)),s.x=Math.max(-t.arenaHalf+1.5,Math.min(t.arenaHalf-1.5,s.x+f*p*_)),s.z=Math.max(-t.arenaHalf+1.5,Math.min(t.arenaHalf-1.5,s.z+u*p*_))}}}function fA(t,e){const n=e.hull.size.x*ue/2,i=e.hull.size.z*ue/2,s=Math.hypot(n,i)*.9,r=ue/2,o=e.hull.size.y*ue,a=Math.sin(e.heading),c=Math.cos(e.heading);for(let l=0;l<6;l++){let d=0,f=0,u=0;for(const g of t.structures){if(!dg(g)&&!g.indestructible||!g.grid.cells.some(R=>R))continue;const _=g.grid.size.x*ue/2,x=g.grid.size.z*ue/2;if(e.x<g.x-_-s||e.x>g.x+_+s||e.z<g.z-x-s||e.z>g.z+x+s)continue;const m=Math.max(0,Math.floor((e.x-s-g.x)/ue+g.grid.size.x/2)),S=Math.min(g.grid.size.x-1,Math.floor((e.x+s-g.x)/ue+g.grid.size.x/2)),y=Math.max(0,Math.floor((e.z-s-g.z)/ue+g.grid.size.z/2)),M=Math.min(g.grid.size.z-1,Math.floor((e.z+s-g.z)/ue+g.grid.size.z/2));for(let R=y;R<=M;R++)for(let C=m;C<=S;C++){let P=!1;for(let V=0;V<g.grid.size.y&&V*ue<o;V++)if(Nt(g.grid,C,V,R)){P=!0;break}if(!P)continue;const D=g.x+(C-g.grid.size.x/2+.5)*ue,E=g.z+(R-g.grid.size.z/2+.5)*ue,b=Math.max(D-r,Math.min(e.x,D+r)),I=Math.max(E-r,Math.min(e.z,E+r)),F=e.x-b,w=e.z-I,L=Math.hypot(F,w);if(L>=s)continue;let U,G,K;if(L>1e-6)U=F/L,G=w/L,K=s-L;else{const V=r+s-Math.abs(e.x-D),ie=r+s-Math.abs(e.z-E);V<ie?(U=e.x>=D?1:-1,G=0,K=V):(U=0,G=e.z>=E?1:-1,K=ie)}K>d&&(d=K,f=U,u=G)}}if(d<=0)break;e.x+=f*d,e.z+=u*d,a*f+c*u<-.995&&(e.speed*=.5)}}function fg(t,e=[]){if(t.events.length=0,t.phase==="over")return;t.tick+=1;const n=new Map;if(t.mode==="tdm")for(const r of t.tanks){if(!r.human||!r.alive)continue;const o=e[r.id]?.aiOrder;o&&(t.teamOrders.set(r.team,{order:o,sourceId:r.id,tick:t.tick}),t.events.push({kind:"aiOrder",team:r.team,order:o,by:r.id}))}if(t.phase==="play")for(let r=0;r<t.tanks.length;r++){const o=t.tanks[r];if(!o.human||o.alive)continue;const a=XT(t,o.id);if(a<=0||t.tick<a)continue;const c=e[o.id];if(t.mode==="ffa"&&!c?.firePressed)continue;let l,d,f;if(t.mode==="tdm"){const p=P0(t,o.team);l=p.x,d=p.z,f=p.heading}else if(t.ffaEdgeSpawns){const p=D0(t);l=p.x,d=p.z,f=p.heading}else{const p=t.rng.next()*Math.PI*2;l=Math.sin(p)*120,d=Math.cos(p)*120,f=t.rng.next()*Math.PI*2}const u=Mr(o.id,l,d,f,o.team,!0);u.spawnTick=t.tick,t.tanks[r]=u,t.rules.abilities&&t.abilities.set(o.id,Vr(t.abilities.get(o.id)?.id??"mines")),mr(t,o.id,0)}if(t.mode==="tdm")for(const r of t.tanks){if(!r.stationary||r.defenseBaseTeam===void 0)continue;const o=t.captures.find(a=>a.baseTeam===r.defenseBaseTeam);r.dormant&&(!o||o.stage>=(r.defenseStage??0))&&(r.dormant=!1,r.warmupUntil=t.tick+90)}for(const r of t.tanks){if(!r.human||!r.alive)continue;const o=e[r.id],a=t.bomber?.playerControlled===!0&&t.bomber.owner===r.id,c=mc(t,r.id)!==null||t.tick<pp(t,r.id);o?.powerup&&!a&&!c&&bo(t,r,o.powerup)}for(const r of t.tanks){if(!r.human)continue;const o=mc(t,r.id);if(!o)continue;const a=e[r.id]??wi();if(t.stormUntil>t.tick){Uo(t,r.id,null);continue}if(!r.alive||a.artilleryCancel){Uo(t,r.id,null);continue}if(a.artilleryAim){const c=t.arenaHalf-(zs+Ko);o.x=Math.max(-c,Math.min(c,a.artilleryAim.x)),o.z=Math.max(-c,Math.min(c,a.artilleryAim.z))}a.artilleryFire&&(ug(t,r.id,o.x,o.z),Uo(t,r.id,null))}const i=t.bomber?.playerControlled===!0?t.bomber.owner:void 0;t.bomberCommand=i!==void 0?e[i]??wi():null;const s=t.stormUntil>t.tick;for(let r=0;r<t.tanks.length;r++){const o=t.tanks[r];if(!o.alive||o.dormant||o.warmupUntil!==void 0&&t.tick<o.warmupUntil)continue;const a=t.brains.get(o.id),c=t.bomber?.playerControlled===!0&&t.bomber.owner===o.id,l=mc(t,o.id)!==null||t.tick<pp(t,o.id);let d=o.human?c||l?wi():e[o.id]??wi():a?N0(t,a,o):wi();if(s&&(d={...d,throttle:d.throttle*.45,turn:d.turn*.5,turretYaw:d.turretYaw*.4,gunPitch:d.gunPitch*.4}),o.human&&d.selfDestruct&&o.selfDestructTick===null&&Pc(o).drive<=0&&(o.selfDestructTick=t.tick+A0,t.events.push({kind:"selfDestructArmed",id:o.id,pos:[o.x,1,o.z],seconds:10})),t.rules.abilities&&d.deployPressed){const f=t.abilities.get(o.id);f?.id==="caltrops"?tg(t,o):f?.id==="scanner"?ng(t,o):f?.id==="shield"?ig(t,o):eg(t,o)}if(x0(o,d,fn,t.arenaHalf),o.cooldown=Math.max(0,o.cooldown-fn),d.fire&&o.cooldown===0&&_0(o.turret,"turret").length>0){const f=d.aimDir??ed(o),u=Jr(o,[0,ue,o.turret.size.z/2*ue+.15]);t.shells.push({id:t.nextId++,owner:o.id,pos:u,dir:f,budget:k1,alive:!0,spawnedTick:t.tick});const p=t.brains.get(o.id)?.kind,g=p?Fi[p].cooldown:null,_=u1(Pc(o).weapon);o.cooldown=(g?g[0]+t.rng.next()*(g[1]-g[0]):M0)*_*o.stats.fireRateMul,t.events.push({kind:"fire",pos:u,dir:f,owner:o.id})}}if(JT(t,n),qb(t),Rb(t),gT(t),t.scanOutages.length&&t.tick%60===0&&(t.scanOutages=t.scanOutages.filter(r=>r.untilTick>t.tick)),sA(t),rA(t),aA(t),t.tick%600===0){for(const r of t.structures)if(r.kind==="scan"&&Wr(r)){t.events.push({kind:"scanPing",pos:[r.x,.5,r.z]});break}}QT(t,n),dA(t);for(const r of t.tanks)r.alive&&fA(t,r);for(const r of t.tanks){if(!r.alive||Math.abs(r.speed)<.5)continue;const o=r.hull.size.x*ue/2,a=r.hull.size.z*ue/2,c=Math.hypot(o,a)+ue,l=r.hull.size.y*ue;for(const d of t.structures){if(dg(d)||d.indestructible)continue;const f=d.grid.size.x*ue/2+c,u=d.grid.size.z*ue/2+c;if(Math.abs(r.x-d.x)>f||Math.abs(r.z-d.z)>u)continue;const p=r.x-d.x,g=r.z-d.z,_=Math.max(0,Math.floor((p-c)/ue+d.grid.size.x/2)),x=Math.min(d.grid.size.x-1,Math.ceil((p+c)/ue+d.grid.size.x/2)),m=Math.max(0,Math.floor((g-c)/ue+d.grid.size.z/2)),S=Math.min(d.grid.size.z-1,Math.ceil((g+c)/ue+d.grid.size.z/2)),y=[];for(let P=m;P<=S;P++)for(let D=_;D<=x;D++)for(let E=0;E<d.grid.size.y&&!(E*ue>=l);E++){if(!Nt(d.grid,D,E,P))continue;const b=d.x+(D-d.grid.size.x/2+.5)*ue,I=d.z+(P-d.grid.size.z/2+.5)*ue,F=Xc(r,[b,0,I]);Math.abs(F[0])<=o+ue*.5&&Math.abs(F[2])<=a+ue*.5&&y.push([D,E,P])}if(!y.length)continue;const M={g:d.grid,structure:d},R=[],C=[];for(const P of y){const D=Nt(d.grid,P[0],P[1],P[2]);D?.type==="ammo"?t.pendingExplosions.push({pos:ra(M,P),radius:y0,damage:S0,source:"ammo",by:r.id}):(C.push(P),R.push(D?.type??"hull")),os(d.grid,P[0],P[1],P[2],null)}n.set(d.grid,M),Lr(t,M,C,R),r.speed*=.85}for(const d of t.fences){if(!Ni(t,d)||d.owner===r.id||d.passTeam!==void 0&&r.team===d.passTeam)continue;const f=nb(d,r.x,r.z,r.hull.size.z*ue/2);f&&(r.x+=f.x,r.z+=f.z,r.speed*=.5)}}if(t.tick%30===0){for(const o of t.lavaPools)if(!(t.tick>=o.untilTick))for(const a of t.tanks){if(!a.alive||Math.hypot(a.x-o.x,a.z-o.z)>o.radius)continue;const c=[];for(let l=0;l<a.hull.size.z;l++)for(let d=0;d<a.hull.size.y;d++)for(let f=0;f<a.hull.size.x;f++)Nt(a.hull,f,d,l)&&c.push([f,d,l]);if(c.length)for(let l=0;l<W1&&c.length;l++){const d=c.splice(Math.floor(t.rng.next()*c.length),1)[0];oa(t,{g:a.hull,tank:a,part:"hull"},d,V1,n,null,"volcano")}}let r=0;for(const o of t.lavaPools)t.tick<o.untilTick&&(t.lavaPools[r++]=o);t.lavaPools.length=r}oA(t,n),uA(t,n),eA(t,n),nA(t,n),iA(t),w0(t),t.mode==="tdm"&&lA(t);for(const r of t.events)r.kind==="blockDestroyed"&&r.by!==null&&Lc(t,r.by)?cd(t,r.by,zo.block):r.kind==="kill"&&r.by!==null&&Lc(t,r.by)&&cd(t,r.by,r.what==="bomber"?zo.bomber:zo.missile);for(const r of t.tanks)if(!(!r.human||t.rules.lives===0))for(;GT(t,r.id)>=hp(t,r.id);){if(t.mode==="coop"){t.lives++;for(const o of t.players.values())o.lives=t.lives}else{const o=t.players.get(r.id);o&&o.lives++,r.id===0&&t.lives++}qT(t,r.id,hp(t,r.id)+1e4)}for(;t.rubble.length>E0;)t.rubble.shift(),t.rubbleRev++;if(t.phase==="play"&&t.rules.objective==="score"){if(t.mode==="tdm"){const r=t.teamScores[0]>=t.rules.killTarget?0:t.teamScores[1]>=t.rules.killTarget?1:null;r!==null&&(t.matchWinner=r,t.phase="over",t.events.push({kind:"matchEnd"}))}else for(const r of t.players.values())if(!(r.kills<t.rules.killTarget)){t.matchWinner=r.tankId,t.phase="over",t.events.push({kind:"matchEnd"});break}}t.phase==="play"&&t.rules.objective==="standard"&&t.matchTicks>0&&t.tick>=t.matchTicks&&(t.phase="over",t.events.push({kind:"matchEnd"}))}const hA=7;function pA(t){const e=t.toUpperCase();let n=2166136261;for(let i=0;i<e.length;i++)n^=e.charCodeAt(i),n=Math.imul(n,16777619);return n>>>0||42}const CR=[3800939,3531007,16755251,16739286,10320895,16769899,7077808,16743275],mA=["missile","supertank","bomber","artillery"];function qa(t){return typeof t!="number"||!Number.isFinite(t)?0:Math.max(-1,Math.min(1,t))}function xs(t){return t===!0}function wR(t){const e=mA.includes(t.powerup)?t.powerup:void 0,n=t.artilleryAim,i=n&&Number.isFinite(n.x)&&Number.isFinite(n.z)?{x:n.x,z:n.z}:void 0,s=t.aimDir;let r;if(s&&s.every(o=>Number.isFinite(o))){const o=Math.hypot(s[0],s[1],s[2]);o>1e-4&&(r=[s[0]/o,s[1]/o,s[2]/o])}return{throttle:qa(t.throttle),turn:qa(t.turn),turretYaw:qa(t.turretYaw),gunPitch:qa(t.gunPitch),fire:xs(t.fire),firePressed:xs(t.firePressed),deploy:xs(t.deploy),deployPressed:xs(t.deployPressed),selfDestruct:xs(t.selfDestruct),powerup:e,artilleryAim:i,artilleryFire:xs(t.artilleryFire),artilleryCancel:xs(t.artilleryCancel),aiOrder:t.aiOrder==="follow"||t.aiOrder==="capture"||t.aiOrder==="defend"?t.aiOrder:void 0,aimDir:r}}const gA=t=>{const e=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/e,t[1]/e,t[2]/e]};class xA{shells=[];nextVolley;recent=[];explosions=0;constructor(e=Math.random){this.nextVolley=.15+e()*.35}get activeCount(){return this.shells.length}get recentEvents(){return this.recent}get explosionCount(){return this.explosions}clear(){this.shells=[],this.recent=[]}forceVolley(e=Math.random,n=0){this.spawnVolley(e,n)}update(e,n=Math.random,i=0){this.nextVolley-=e;const s=[],r=[];for(const o of this.shells)o.age+=e,o.pos[0]+=o.dir[0]*o.speed*e,o.pos[1]+=o.dir[1]*o.speed*e,o.pos[2]+=o.dir[2]*o.speed*e,s.push({kind:"tracer",pos:[...o.pos],dir:[...o.dir]}),o.age>=o.life?(this.explosions++,s.push({kind:"explosion",pos:[...o.pos]})):r.push(o);return this.shells=r,this.nextVolley<=0&&this.spawnVolley(n,i),this.recent=s,s}spawnVolley(e,n){const i=2+Math.floor(e()*2),s=n+(e()-.5)*1.2;for(let r=0;r<i;r++){const o=s+(e()-.5)*.3,a=700+e()*100,c=[Math.sin(o)*a,.6+e()*.8,Math.cos(o)*a],l=o+(e()-.5)*.35,d=a+(e()-.5)*80,f=[Math.sin(l)*d,160+e()*80,Math.cos(l)*d],u=gA([f[0]-c[0],f[1]-c[1],f[2]-c[2]]),p=85+e()*35;this.shells.push({pos:c,dir:u,speed:p,age:0,life:.9+e()*.3})}this.nextVolley=.7+e()*1.1}}const $t=(t,e,n)=>t<e?e:t>n?n:t,vA=(t,e)=>Math.hypot(t.x-e.x,t.z-e.z);class _A{ctx=null;master=null;sfx=null;noiseBuffer=null;reverbSend=null;masterValue;sfxValue;hidden=!1;listener=null;localEngine=null;localTread=null;localServo=null;localRepair=null;volcano=null;storm=null;bomber=null;gateHum=null;enemyEngines=new Map;droneLoops=new Map;missileLoops=new Map;lastAt=new Map;blockPending={n:0,x:0,y:0,z:0,wood:0,metal:0,stone:0};chunkPending={n:0,x:0,y:0,z:0,wood:0,metal:0,stone:0};shellPrev=new Map;flybyDone=new Set;liveFences=new Map;fencesSeeded=!1;selfDestructBeep=0;hoverAt=0;duckUntil=0;constructor(e,n){this.masterValue=$t(e,0,1),this.sfxValue=$t(n,0,1)}get started(){return this.ctx!==null}unlock(){if(this.ctx){if(this.hidden)return;this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext??window.webkitAudioContext;if(!e)return;let n;try{n=new e({latencyHint:"interactive"})}catch{return}this.ctx=n;const i=n.createGain(),s=n.createGain(),r=n.createDynamicsCompressor();r.threshold.value=-12,r.knee.value=8,r.ratio.value=12,r.attack.value=.003,r.release.value=.25,i.connect(r),r.connect(n.destination),s.connect(i),this.master=i,this.sfx=s;const o=Math.floor(n.sampleRate*2),a=n.createBuffer(1,o,n.sampleRate),c=a.getChannelData(0);for(let l=0;l<o;l++)c[l]=Math.random()*2-1;this.noiseBuffer=a,this.applyVolumes(),this.buildReverb(n),this.buildContinuousLoops(),n.state==="suspended"&&n.resume()}setVolumes(e,n){this.masterValue=$t(e,0,1),this.sfxValue=$t(n,0,1),this.applyVolumes()}setHidden(e){this.hidden=e,this.ctx&&(e?this.ctx.state==="running"&&this.ctx.suspend():this.ctx.state==="suspended"&&this.ctx.resume())}applyVolumes(){if(!this.ctx||!this.master||!this.sfx)return;const e=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.masterValue,e,.04),this.sfx.gain.setTargetAtTime(this.sfxValue,e,.04)}now(){return this.ctx?.currentTime??0}can(e,n){const i=this.now()*1e3,s=this.lastAt.get(e)??-1/0;return i-s<n?!1:(this.lastAt.set(e,i),!0)}buildReverb(e){if(!this.master)return;const i=Math.floor(e.sampleRate*1.5),s=e.createBuffer(2,i,e.sampleRate);for(let c=0;c<2;c++){const l=s.getChannelData(c);let d=0;for(let f=0;f<i;f++){const u=f/i,p=Math.random()*2-1;d=d*.55+p*.45,l[f]=d*Math.pow(1-u,2.6)*(c===0?.92:1)}}const r=e.createConvolver();r.buffer=s;const o=e.createGain();o.gain.value=.5;const a=e.createGain();a.gain.value=1,a.connect(r),r.connect(o),o.connect(this.master),this.reverbSend=a}distanceTo(e){const n=this.listener;return n?Math.hypot(e[0]-n.x,e[1]-n.y,e[2]-n.z):0}panner(e,n=12,i=260,s="HRTF"){const o=this.ctx.createPanner();return o.panningModel=s,o.distanceModel="inverse",o.refDistance=n,o.maxDistance=i,o.rolloffFactor=1.25,typeof o.positionX<"u"?(o.positionX.value=e[0],o.positionY.value=e[1],o.positionZ.value=e[2]):o.setPosition(e[0],e[1],e[2]),o}route(e,n={}){const i=this.ctx,s=this.sfx;if(!i||!s)return[];const r=[];let o=e,a=e;if(n.pos){if(n.air!==!1){const l=this.distanceTo(n.pos);if(l>14){const d=i.createBiquadFilter();d.type="lowpass",d.frequency.value=$t(17e3*Math.exp(-l/85),600,17e3),d.Q.value=.4,o.connect(d),o=d,r.push(d)}}const c=this.panner(n.pos,n.ref??12,n.max??260,n.model??"HRTF");if(n.coneDir){const l=n.coneDir;typeof c.orientationX<"u"?(c.orientationX.value=l[0],c.orientationY.value=l[1],c.orientationZ.value=l[2]):c.setOrientation(l[0],l[1],l[2]),c.coneInnerAngle=70,c.coneOuterAngle=165,c.coneOuterGain=.3}o.connect(c),c.connect(s),a=c,r.push(c)}else o.connect(s);if(n.reverb&&this.reverbSend){const c=i.createGain();c.gain.value=n.reverb,a.connect(c),c.connect(this.reverbSend),r.push(c)}return r}tone(e,n,i,s={}){const r=this.ctx;if(!r||i<=0||this.hidden||s.pos&&this.distanceTo(s.pos)>(s.max??260)*1.1)return;const o=r.currentTime,a=Math.max(.004,s.attack??.008),c=r.createOscillator();c.type=s.type??"sine",c.frequency.setValueAtTime(Math.max(20,e),o),s.endFreq!==void 0&&c.frequency.exponentialRampToValueAtTime(Math.max(20,s.endFreq),o+n);const l=r.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(i,o+a),l.gain.exponentialRampToValueAtTime(1e-4,o+n);let d=l;if(c.connect(l),s.filter){const u=r.createBiquadFilter();u.type=s.filter.type,u.frequency.value=s.filter.freq,u.Q.value=s.filter.q??.7,l.connect(u),d=u}const f=this.route(d,{pos:s.pos,ref:s.ref??12,max:s.max??260,air:s.air,coneDir:s.cone,reverb:s.reverb});c.start(o),c.stop(o+n+.03),c.onended=()=>{try{c.disconnect(),l.disconnect(),d.disconnect();for(const u of f)u.disconnect()}catch{}}}noiseBurst(e,n,i){const s=this.ctx,r=this.noiseBuffer;if(!s||!r||n<=0||this.hidden||i.pos&&this.distanceTo(i.pos)>(i.max??260)*1.1)return;const o=s.currentTime,a=s.createBufferSource();a.buffer=r,a.loop=!0;const c=s.createBiquadFilter();c.type=i.type??"lowpass",c.frequency.setValueAtTime(Math.max(40,i.freq),o),i.endFreq!==void 0&&c.frequency.exponentialRampToValueAtTime(Math.max(40,i.endFreq),o+e),c.Q.value=i.q??.8;const l=s.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(n,o+.006),l.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(c).connect(l);const d=this.route(l,{pos:i.pos,ref:i.ref??12,max:i.max??260,model:i.model??"HRTF",air:i.air,coneDir:i.cone,reverb:i.reverb});a.start(o),a.stop(o+e+.03),a.onended=()=>{try{a.disconnect(),c.disconnect(),l.disconnect();for(const f of d)f.disconnect()}catch{}}}buildContinuousLoops(){!this.ctx||!this.sfx||!this.noiseBuffer||(this.localEngine=this.createEngineLoop(),this.localTread=this.createNoiseLoop("bandpass",700,.8,0),this.localServo=this.createServoLoop(),this.localRepair=this.createServoLoop(160),this.volcano=this.createNoiseLoop("lowpass",95,.7,0),this.storm=this.createNoiseLoop("lowpass",360,.65,0),this.gateHum=this.createNoiseLoop("bandpass",105,12,0,[0,1.2,0]),this.setLoopGain(this.localEngine,0),this.setLoopGain(this.localTread,0),this.setLoopGain(this.localServo,0),this.setLoopGain(this.localRepair,0),this.setLoopGain(this.volcano,0),this.setLoopGain(this.storm,0),this.setLoopGain(this.gateHum,0))}createEngineLoop(e){const n=this.ctx,i=n.createOscillator();i.type="sawtooth",i.frequency.value=52;const s=n.createOscillator();s.type="triangle",s.frequency.value=79,s.detune.value=9;const r=n.createBiquadFilter();r.type="lowpass",r.frequency.value=260,r.Q.value=.9;const o=n.createGain();o.gain.value=0,i.connect(r),s.connect(r),r.connect(o);let a;return e?(a=this.panner(e,9,110,"HRTF"),o.connect(a),a.connect(this.sfx)):o.connect(this.sfx),i.start(),s.start(),{a:i,b:s,filter:r,gain:o,panner:a}}createNoiseLoop(e,n,i,s,r){const o=this.ctx,a=o.createBufferSource();a.buffer=this.noiseBuffer,a.loop=!0;const c=o.createBiquadFilter();c.type=e,c.frequency.value=n,c.Q.value=i;const l=o.createGain();l.gain.value=s,a.connect(c).connect(l);let d;return r?(d=this.panner(r,10,100),l.connect(d),d.connect(this.sfx)):l.connect(this.sfx),a.start(),{source:a,filter:c,gain:l,panner:d}}createServoLoop(e=420){const n=this.ctx,i=n.createOscillator();i.type="triangle",i.frequency.value=e;const s=n.createBiquadFilter();s.type="bandpass",s.frequency.value=e,s.Q.value=3;const r=n.createGain();return r.gain.value=0,i.connect(s).connect(r).connect(this.sfx),i.start(),{osc:i,filter:s,gain:r}}setLoopGain(e,n){!this.ctx||!e||e.gain.gain.setTargetAtTime(n,this.ctx.currentTime,.06)}createRotorLoop(e){const n=this.ctx,i=n.createOscillator();i.type="sawtooth",i.frequency.value=185;const s=n.createBiquadFilter();s.type="bandpass",s.frequency.value=760,s.Q.value=1.7;const r=n.createGain();r.gain.value=.5;const o=n.createOscillator();o.type="square",o.frequency.value=21;const a=n.createGain();a.gain.value=.46,o.connect(a),a.connect(r.gain),i.connect(s),s.connect(r);const c=n.createGain();c.gain.value=0,r.connect(c);const l=this.panner(e,7,150);return c.connect(l),l.connect(this.sfx),i.start(),o.start(),{osc:i,lfo:o,lfoGain:a,filter:s,gain:c,panner:l}}killRotor(e){try{e.osc.stop(),e.lfo.stop(),e.osc.disconnect(),e.lfo.disconnect(),e.lfoGain.disconnect(),e.filter.disconnect(),e.gain.disconnect(),e.panner.disconnect()}catch{}}createMissileLoop(e){const n=this.ctx,i=n.createBufferSource();i.buffer=this.noiseBuffer,i.loop=!0;const s=n.createBiquadFilter();s.type="bandpass",s.frequency.value=1100,s.Q.value=.9;const r=n.createOscillator();r.type="sawtooth",r.frequency.value=120;const o=n.createBiquadFilter();o.type="lowpass",o.frequency.value=520,o.Q.value=1.1;const a=n.createGain();a.gain.value=0,i.connect(s).connect(a),r.connect(o).connect(a);const c=this.panner(e,14,220);return a.connect(c),c.connect(this.sfx),i.start(),r.start(),{noise:i,osc:r,noiseFilter:s,oscFilter:o,gain:a,panner:c,prevDist:0}}killMissile(e){try{e.noise.stop(),e.osc.stop(),e.noise.disconnect(),e.osc.disconnect(),e.noiseFilter.disconnect(),e.oscFilter.disconnect(),e.gain.disconnect(),e.panner.disconnect()}catch{}}setPannerPos(e,n,i=.03){const s=this.now();typeof e.positionX<"u"?(e.positionX.setTargetAtTime(n[0],s,i),e.positionY.setTargetAtTime(n[1],s,i),e.positionZ.setTargetAtTime(n[2],s,i)):e.setPosition(n[0],n[1],n[2])}killEngine(e){try{e.a.stop(),e.b.stop(),e.a.disconnect(),e.b.disconnect(),e.filter.disconnect(),e.gain.disconnect(),e.panner?.disconnect()}catch{}}updateListener(e){this.listener=e;const n=this.ctx;if(!n)return;const i=n.listener;if(typeof i.positionX<"u"){const s=n.currentTime;i.positionX.setTargetAtTime(e.x,s,.01),i.positionY.setTargetAtTime(e.y,s,.01),i.positionZ.setTargetAtTime(e.z,s,.01),i.forwardX.setTargetAtTime(e.fx,s,.01),i.forwardY.setTargetAtTime(e.fy,s,.01),i.forwardZ.setTargetAtTime(e.fz,s,.01),i.upX.setTargetAtTime(e.ux,s,.01),i.upY.setTargetAtTime(e.uy,s,.01),i.upZ.setTargetAtTime(e.uz,s,.01)}else i.setPosition(e.x,e.y,e.z),i.setOrientation(e.fx,e.fy,e.fz,e.ux,e.uy,e.uz)}update(e,n){if(!this.ctx)return;this.updateListener(n.listener);const{active:i,localAttached:s,local:r,command:o,world:a}=n,c=this.ctx.currentTime,l=$t(Math.abs(r.speed)/Math.max(8,r.stats.topSpeed),0,1),d=i&&s&&r.alive&&a.bomber?.playerControlled!==!0;if(this.flushBlocks(),this.flushChunks(),this.updateFences(a),this.updateShellFlybys(e,a,i),s&&i&&r.selfDestructTick!==null&&r.selfDestructTick!==void 0){const u=Math.max(0,Math.ceil((r.selfDestructTick-a.tick)/60));u>0&&u!==this.selfDestructBeep&&(this.selfDestructBeep=u,this.tone(520+(10-Math.min(10,u))*38,.09,.03,{type:"square"}))}else this.selfDestructBeep=0;if(this.localEngine){const u=$t(Math.abs(o.throttle),0,1),p=34+l*52+u*6;this.localEngine.a.frequency.setTargetAtTime(p,c,.08),this.localEngine.b.frequency.setTargetAtTime(p*1.5+2,c,.08),this.localEngine.filter.frequency.setTargetAtTime(180+l*520+u*220,c,.08),this.setLoopGain(this.localEngine,d?.018+l*.03+u*.01:0)}if(this.localTread){const u=$t(Math.abs(r.speed)/Math.max(8,r.stats.topSpeed),0,1),p=$t(Math.abs(o.turn),0,1);this.localTread.filter.frequency.setTargetAtTime(420+u*720,c,.08),this.setLoopGain(this.localTread,d?u*.018+p*.012:0)}if(this.localServo){const u=$t(Math.abs(o.turretYaw),0,1),p=$t(Math.abs(o.gunPitch),0,1);this.localServo.osc.frequency.setTargetAtTime(430+u*280+p*90,c,.04),this.localServo.filter.frequency.setTargetAtTime(500+u*380,c,.04),this.setLoopGain(this.localServo,d?u*.012+p*.007:0)}if(this.localRepair){const u=a.bases.find(g=>g.team===r.team),p=a.mode==="tdm"&&d&&!!u&&Math.hypot(r.x-u.repairX,r.z-u.repairZ)<=u.repairRadius;if(this.setLoopGain(this.localRepair,p?.012:0),p&&(this.localRepair.osc.frequency.setTargetAtTime(155,c,.2),this.can("repair",240))){const g=[u.repairX,.3,u.repairZ];this.noiseBurst(.06,.022,{type:"highpass",freq:2600,endFreq:1200,pos:g,ref:4,max:30,air:!1}),this.tone(980,.05,.012,{type:"sine",endFreq:1320,pos:g,ref:4,max:30,air:!1})}}const f=[];if(i)for(const u of a.tanks){if(!u.alive||u.stationary||s&&u.id===r.id)continue;const p=vA(u,r);if(!(p>110))if(f.length<4)f.push({id:u.id,tank:u,dist:p});else{let g=0;for(let _=1;_<f.length;_++)f[_].dist>f[g].dist&&(g=_);p<f[g].dist&&(f[g]={id:u.id,tank:u,dist:p})}}for(const[u,p]of this.enemyEngines)f.some(g=>g.id===u)||(this.killEngine(p),this.enemyEngines.delete(u));for(const u of f){let p=this.enemyEngines.get(u.id);p||(p=this.createEngineLoop([u.tank.x,.8,u.tank.z]),this.enemyEngines.set(u.id,p)),p.panner&&(typeof p.panner.positionX<"u"?(p.panner.positionX.setTargetAtTime(u.tank.x,c,.03),p.panner.positionY.setTargetAtTime(.8,c,.03),p.panner.positionZ.setTargetAtTime(u.tank.z,c,.03)):p.panner.setPosition(u.tank.x,.8,u.tank.z));const g=$t(Math.abs(u.tank.speed)/Math.max(8,u.tank.stats.topSpeed),0,1);p.a.frequency.setTargetAtTime(36+g*50,c,.1),p.b.frequency.setTargetAtTime(60+g*72,c,.1),p.filter.frequency.setTargetAtTime(220+g*380,c,.1),this.setLoopGain(p,.022+g*.02)}if(this.updateDrones(i,a),this.updateMissiles(i,e,a),this.updateGateHum(i,a),a.bomber?.alive&&i){const u=a.bomber;this.bomber||(this.bomber=this.createMissileLoop([u.pos[0],u.pos[1],u.pos[2]])),this.setPannerPos(this.bomber.panner,u.pos);const p=Math.abs(u.speed);this.bomber.osc.frequency.setTargetAtTime(60+p*.85,c,.1),this.bomber.oscFilter.frequency.setTargetAtTime(380,c,.1),this.bomber.osc.detune.setTargetAtTime(0,c,.1),this.bomber.noiseFilter.frequency.setTargetAtTime(700+p*5,c,.1),this.bomber.noise.playbackRate.setTargetAtTime($t(.55+p/110,.55,1.4),c,.1),this.setLoopGain(this.bomber,u.playerControlled?.02:.038)}else this.bomber&&this.setLoopGain(this.bomber,0);if(this.volcano){const u=a.volcano.state,p=c<this.duckUntil?.45:1,g=u==="erupt"?.055:u==="rumble"?.03:u==="cooldown"?.012:.006;this.setLoopGain(this.volcano,i?g*p:0)}if(this.storm){const u=c<this.duckUntil?.45:1;this.setLoopGain(this.storm,i&&a.stormUntil>a.tick?.012*u:0)}}updateDrones(e,n){const i=this.listener;if(!i)return;const s=this.now(),r=[];if(e)for(const o of n.drones){if(!o.alive||!o.active)continue;const a=Math.hypot(o.x-i.x,o.y-i.y,o.z-i.z);if(!(a>130))if(r.length<3)r.push({id:o.id,x:o.x,y:o.y,z:o.z,dist:a});else{let c=0;for(let l=1;l<r.length;l++)r[l].dist>r[c].dist&&(c=l);a<r[c].dist&&(r[c]={id:o.id,x:o.x,y:o.y,z:o.z,dist:a})}}for(const[o,a]of this.droneLoops)r.some(c=>c.id===o)||(this.killRotor(a),this.droneLoops.delete(o));for(const o of r){let a=this.droneLoops.get(o.id);a||(a=this.createRotorLoop([o.x,o.y,o.z]),this.droneLoops.set(o.id,a)),this.setPannerPos(a.panner,[o.x,o.y,o.z]),a.osc.frequency.setTargetAtTime(168+o.id%6*7,s,.1),a.filter.frequency.setTargetAtTime(700+80/(1+o.dist*.02),s,.1),this.setLoopGain(a,.013)}}updateMissiles(e,n,i){const s=this.listener;if(!s)return;const r=this.now(),o=[];if(e)for(const a of i.missiles){if(!a.alive)continue;const c=Math.hypot(a.pos[0]-s.x,a.pos[1]-s.y,a.pos[2]-s.z);if(!(c>170))if(o.length<3)o.push({id:a.id,x:a.pos[0],y:a.pos[1],z:a.pos[2],speed:a.speed,dist:c});else{let l=0;for(let d=1;d<o.length;d++)o[d].dist>o[l].dist&&(l=d);c<o[l].dist&&(o[l]={id:a.id,x:a.pos[0],y:a.pos[1],z:a.pos[2],speed:a.speed,dist:c})}}for(const[a,c]of this.missileLoops)o.some(l=>l.id===a)||(this.killMissile(c),this.missileLoops.delete(a));for(const a of o){let c=this.missileLoops.get(a.id);c||(c=this.createMissileLoop([a.x,a.y,a.z]),c.prevDist=a.dist,this.missileLoops.set(a.id,c)),this.setPannerPos(c.panner,[a.x,a.y,a.z]);const l=(a.dist-c.prevDist)/Math.max(n,1/240);c.prevDist=a.dist;const d=$t(-l*4.5,-480,620);c.osc.detune.setTargetAtTime(d,r,.05),c.osc.frequency.setTargetAtTime(92+a.speed*1.1,r,.08),c.noise.playbackRate.setTargetAtTime($t(.65+a.speed/80,.65,1.7),r,.08),c.noiseFilter.frequency.setTargetAtTime(900+a.speed*7,r,.08),this.setLoopGain(c,.03)}}updateGateHum(e,n){const i=this.gateHum;if(!i?.panner)return;const s=this.listener;if(!s||!e){this.setLoopGain(i,0);return}let r=null;for(const o of n.fences){if(o.kind==="shield"||!Ni(n,o))continue;const a=(o.ax+o.bx)/2,c=(o.az+o.bz)/2,l=Math.hypot(a-s.x,c-s.z);(!r||l<r.dist)&&(r={x:a,z:c,dist:l})}if(!r||r.dist>90){this.setLoopGain(i,0);return}this.setPannerPos(i.panner,[r.x,1.2,r.z]),i.filter.frequency.setTargetAtTime(96+(1-r.dist/90)*26,this.now(),.12),this.setLoopGain(i,this.now()<this.duckUntil?.009:.02)}updateFences(e){const n=new Set;for(const i of e.fences){n.add(i.id);const s=Ni(e,i),r=this.liveFences.get(i.id);if(this.liveFences.set(i.id,s),!this.fencesSeeded)continue;const o=[(i.ax+i.bx)/2,1.2,(i.az+i.bz)/2];r===!0&&!s?this.fenceBreak(o,i.kind==="shield"):r===void 0&&s&&i.kind==="shield"&&this.shieldDeploy(o)}for(const i of this.liveFences.keys())n.has(i)||this.liveFences.delete(i);this.fencesSeeded=!0}updateShellFlybys(e,n,i){const s=this.listener,r=new Set;for(const o of n.shells){r.add(o.id);const a=this.shellPrev.get(o.id);if(this.shellPrev.set(o.id,[o.pos[0],o.pos[1],o.pos[2]]),!s||!i||!a||this.flybyDone.has(o.id))continue;const c=o.pos[0]-a[0],l=o.pos[1]-a[1],d=o.pos[2]-a[2],f=c*c+l*l+d*d;if(f<.01)continue;const u=$t(((s.x-a[0])*c+(s.y-a[1])*l+(s.z-a[2])*d)/f,0,1),p=a[0]+c*u,g=a[1]+l*u,_=a[2]+d*u,x=Math.hypot(p-s.x,g-s.y,_-s.z);x>3&&x<16&&(this.flybyDone.add(o.id),this.shellWhizz([p,g,_],x))}for(const o of this.shellPrev.keys())r.has(o)||this.shellPrev.delete(o);for(const o of this.flybyDone)r.has(o)||this.flybyDone.delete(o)}flushBlocks(){const e=this.blockPending;if(e.n===0||!this.can("crunch",40))return;const n=e.n,i=[e.x/n,e.y/n,e.z/n],s=Math.min(.15,.022+n*.006),r=e.wood/n,o=e.stone/n,a=e.metal/n;r>.2&&(this.noiseBurst(.11,s*(.65+r*.35),{type:"bandpass",freq:1050,endFreq:260,q:1.1,pos:i}),this.tone(128,.1,s*.35,{type:"triangle",endFreq:82,pos:i})),o>.2&&this.noiseBurst(.1,s*(.75+o*.25),{type:"lowpass",freq:680,endFreq:150,pos:i}),a>.2&&(this.noiseBurst(.08,s*(.55+a*.3),{type:"highpass",freq:2200,endFreq:650,pos:i}),this.tone(760+a*260,.13,s*.42,{type:"sine",endFreq:430,pos:i,reverb:.12})),e.n=0,e.x=0,e.y=0,e.z=0,e.wood=0,e.metal=0,e.stone=0}flushChunks(){const e=this.chunkPending;if(e.n===0||!this.can("chunk",110))return;const n=e.n,i=[e.x/n,e.y/n,e.z/n],s=Math.min(.13,.02+n*.009),r=e.wood/n,o=e.stone/n,a=e.metal/n;r>.2&&(this.noiseBurst(.35,s,{type:"bandpass",freq:620,endFreq:150,q:.8,pos:i,reverb:.2}),this.tone(112,.28,s*.4,{type:"triangle",endFreq:64,pos:i})),o>.2&&this.noiseBurst(.3,s*.9,{type:"lowpass",freq:420,endFreq:90,pos:i,reverb:.28}),a>.2&&(this.noiseBurst(.24,s*.8,{type:"bandpass",freq:1700,endFreq:480,q:1,pos:i,reverb:.2}),this.tone(640,.3,s*.35,{type:"sine",endFreq:260,pos:i})),e.n=0,e.x=0,e.y=0,e.z=0,e.wood=0,e.metal=0,e.stone=0}shellWhizz(e,n){const i=$t(1-n/16,0,1);this.noiseBurst(.12,.025+i*.07,{type:"highpass",freq:2800,endFreq:650,pos:e,ref:2.5,max:50,air:!1}),this.tone(1750,.11,.012+i*.02,{type:"sine",endFreq:880,pos:e,ref:2.5,max:50,air:!1})}fenceBreak(e,n){this.noiseBurst(.32,n?.07:.09,{type:"bandpass",freq:1700,endFreq:220,q:.9,pos:e,reverb:.28}),this.tone(n?280:150,.42,n?.055:.07,{type:"sawtooth",endFreq:42,pos:e,filter:{type:"lowpass",freq:700}}),n||this.noiseBurst(.8,.06,{type:"lowpass",freq:320,endFreq:60,pos:e,reverb:.35})}shieldDeploy(e){this.tone(130,.38,.045,{type:"sawtooth",endFreq:560,pos:e}),this.noiseBurst(.35,.035,{type:"bandpass",freq:500,endFreq:2400,q:.7,pos:e})}event(e,n,i,s,r=!0){if(this.ctx)switch(e.kind){case"fire":this.cannon(e.pos,r&&e.owner===n,e.dir);break;case"defenseFire":this.tone(1150,.045,.035,{type:"square",endFreq:720,pos:e.pos});break;case"defenseVolley":this.beepSequence([880,1040,1280],.035,.025);break;case"shellImpact":this.impact(e.pos,e.surface);break;case"tankHit":this.tankHit(e.pos,r&&e.id===n);break;case"blockDestroyed":{const o=this.blockPending;o.n++,o.x+=e.pos[0],o.y+=e.pos[1],o.z+=e.pos[2],e.material==="wood"?o.wood++:e.material==="stone"?o.stone++:o.metal++;break}case"explosion":this.explosion(e.pos,e.source,e.radius);break;case"tankKilled":this.explosion(e.pos,"tank",5),r&&e.id===n&&this.deathTone();break;case"selfDestructArmed":r&&e.id===n?this.warningBeeps(3):this.tone(620,.12,.03,{type:"square",pos:e.pos});break;case"kill":e.what==="missile"?(this.noiseBurst(.16,.07,{type:"highpass",freq:2600,endFreq:700,reverb:.2}),this.tone(150,.2,.05,{type:"sine",endFreq:48})):(this.noiseBurst(.5,.08,{type:"lowpass",freq:900,endFreq:120,reverb:.4}),this.tone(70,.55,.05,{type:"sine",endFreq:30}));break;case"scanPing":this.ping(e.pos,e.owner===void 0||r&&e.owner===n);break;case"bomberInbound":this.siren(e.pos);break;case"superSpawn":this.superHorn(e.pos);break;case"volcanoRumble":this.noiseBurst(2.2,.05,{freq:70,type:"lowpass",max:800,reverb:.5}),this.tone(33,2.4,.035,{endFreq:24,type:"sine",reverb:.4});break;case"volcanoErupt":this.explosion([0,3,0],"volcano",30),this.noiseBurst(3.5,.08,{freq:55,type:"lowpass",max:1e3,reverb:.7});break;case"waveStart":this.cadence([262,330,392,523],.14,.08);break;case"waveCleared":this.cadence([523,659,784],.12,.07);break;case"ionStorm":this.stormBurst();break;case"radarDown":this.tone(320,.16,.05,{type:"square",endFreq:90,pos:e.pos,max:260,reverb:.2}),this.tone(120,.4,.04,{type:"sawtooth",endFreq:48,pos:e.pos,max:260});break;case"meteorInbound":this.tone(1400,.7,.045,{endFreq:280,type:"sine",pos:e.pos,max:400,reverb:.25});break;case"missileLock":r&&e.targetId===n?this.warningBeeps(2):this.tone(980,.08,.018,{type:"square",pos:e.pos});break;case"matchEnd":s===i?this.cadence([392,523,659,784],.16,.09):s===null?this.cadence([330,294,247],.18,.07):this.cadence([330,277,220],.18,.07);break;case"bombTelegraph":this.tone(900,.6,.03,{endFreq:220,type:"sine",pos:e.pos,max:350,reverb:.15});break;case"powerupEarned":{const o=e.powerup==="artillery"?[440,554,659,880]:e.powerup==="supertank"?[220,330,440]:e.powerup==="bomber"?[330,392,494]:[392,523,659];this.cadence(o,.09,r&&e.owner===n?.07:.03);break}case"powerupUsed":(e.owner===void 0||r&&e.owner===n)&&(e.powerup==="missile"?this.missileLaunch([0,1,0]):e.powerup==="supertank"?this.superHorn([0,1,0]):e.powerup==="bomber"&&this.siren([0,10,0]));break;case"artilleryCalled":this.siren(e.pos);break;case"baseCaptured":this.cadence(e.team===i?[392,523,659,784]:[330,277,220],.18,.08);break;case"baseStageCaptured":this.cadence(e.team===i?[392,523,659]:[330,294,247],.12,.06);break;case"droneLaunched":this.tone(260,.18,.035,{type:"sawtooth",endFreq:520,pos:e.pos}),this.noiseBurst(.25,.025,{type:"bandpass",freq:900,endFreq:1800,pos:e.pos});break;case"droneKilled":this.noiseBurst(.12,.07,{type:"bandpass",freq:1400,endFreq:500,pos:e.pos}),this.tone(180,.22,.025,{type:"sawtooth",endFreq:60,pos:e.pos});break;case"aiOrder":e.team===i&&this.beepSequence(e.order==="defend"?[330,330]:[520,660],.06,.03);break;case"chunkDetached":{if(!e.pos)break;const o=this.chunkPending;o.n++,o.x+=e.pos[0],o.y+=e.pos[1],o.z+=e.pos[2],e.material==="wood"?o.wood++:e.material==="stone"?o.stone++:o.metal++;break}}}ui(e){if(this.ctx)switch(e){case"click":this.tone(760,.045,.025,{type:"square"});break;case"hover":{const n=this.now()*1e3;if(n-this.hoverAt<55)return;this.hoverAt=n,this.tone(1040,.025,.012,{type:"sine"});break}case"select":this.beepSequence([620,880],.04,.025);break;case"error":this.beepSequence([220,196],.09,.04);break;case"ready":this.beepSequence([520,660],.05,.025);break;case"countdown":this.tone(660,.08,.03,{type:"square"});break;case"start":this.cadence([392,523,659],.1,.05);break;case"win":this.cadence([392,523,659,784],.16,.08);break;case"lose":this.cadence([330,277,220],.18,.07);break;case"join":this.beepSequence([440,528,660],.045,.024);break;case"leave":this.beepSequence([440,370,294],.055,.02);break}}cannon(e,n,i){const s=n?void 0:e,r=n?void 0:i;this.noiseBurst(.13,n?.22:.09,{type:"lowpass",freq:2400,endFreq:500,pos:s,ref:18,cone:r,reverb:n?.12:.22}),this.tone(n?92:80,.18,n?.18:.07,{type:"sine",endFreq:42,pos:s,ref:18,cone:r}),this.noiseBurst(.035,n?.06:.025,{type:"highpass",freq:1800,pos:s,ref:18,cone:r})}impact(e,n){if(this.can("impact",22)){if(n==="fence"){this.noiseBurst(.1,.06,{type:"highpass",freq:3200,endFreq:900,pos:e,reverb:.15}),this.tone(1450,.12,.03,{type:"sawtooth",endFreq:420,pos:e});return}if(n==="tank"){this.noiseBurst(.06,.03,{type:"bandpass",freq:900,endFreq:260,pos:e});return}if(n==="structure"){this.noiseBurst(.09,.07,{type:"lowpass",freq:900,endFreq:220,pos:e}),this.tone(220,.08,.03,{endFreq:90,pos:e});return}this.noiseBurst(.08,.05,{type:"lowpass",freq:1100,endFreq:260,pos:e}),this.tone(150,.07,.02,{endFreq:70,pos:e})}}tankHit(e,n){if(!this.can("tankHit",55))return;const i=n?.16:.13;this.noiseBurst(.22,i,{type:"bandpass",freq:1900,endFreq:260,q:.9,pos:e,reverb:.22}),this.tone(n?72:82,.28,i*.9,{type:"sine",endFreq:32,pos:e,reverb:.18}),this.tone(430,.36,i*.42,{type:"triangle",endFreq:130,pos:e,filter:{type:"lowpass",freq:1500},reverb:.15}),this.noiseBurst(.1,i*.65,{type:"highpass",freq:2800,endFreq:900,pos:e}),this.noiseBurst(.35,i*.5,{type:"lowpass",freq:320,endFreq:55,pos:e,reverb:.25}),n&&this.tone(65,.5,.05,{type:"sawtooth",endFreq:30,pos:e,reverb:.2})}explosion(e,n,i){const s=n==="volcano"||n==="meteor"||n==="artillery"||n==="bomb"||n==="selfDestruct"||n==="crush",r=n==="airburst"||n==="drone"||n==="caltrops",o=n==="mine",a=n==="caltrops"||n==="drone";s&&(this.duckUntil=Math.max(this.duckUntil,this.now()+1.2));const c=s?1.1:r?.22:.55,l=$t((s?.16:r?.07:.11)+i*.004,.05,.22);this.noiseBurst(c,l,{type:s?"lowpass":a?"highpass":"lowpass",freq:s?480:o?600:a?2600:1500,endFreq:s?60:o?90:a?700:180,pos:e,ref:s?22:14,max:s?500:280,reverb:s?.5:o?.12:.2}),this.tone(s?46:o?55:72,c*.9,l*.7,{type:"sine",endFreq:22,pos:e,ref:s?22:14,max:s?500:280,reverb:s?.4:0}),(n==="ammo"||n==="volcano")&&this.noiseBurst(c*1.2,l*.45,{type:"lowpass",freq:300,endFreq:80,pos:e,reverb:.35}),a&&this.noiseBurst(.18,l*.25,{type:"bandpass",freq:2200,endFreq:700,pos:e})}missileLaunch(e){this.noiseBurst(.45,.055,{type:"bandpass",freq:900,endFreq:240,pos:e,max:400,reverb:.2}),this.tone(160,.5,.035,{type:"sawtooth",endFreq:70,pos:e,max:400})}siren(e){const n=this.ctx;if(!n)return;const i=n.currentTime;for(let s=0;s<4;s++){const r=i+s*.18,o=n.createOscillator();o.type="square",o.frequency.value=s%2?660:440;const a=n.createGain();a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(.045,r+.01),a.gain.exponentialRampToValueAtTime(1e-4,r+.16),o.connect(a);const c=this.route(a,{pos:e,ref:10,max:300});o.start(r),o.stop(r+.17),o.onended=()=>{try{o.disconnect(),a.disconnect();for(const l of c)l.disconnect()}catch{}}}}superHorn(e){this.tone(70,.7,.07,{type:"sawtooth",endFreq:52,pos:e,filter:{type:"lowpass",freq:300},reverb:.25}),this.tone(105,.7,.045,{type:"triangle",endFreq:78,pos:e})}ping(e,n){this.tone(n?980:760,.12,n?.04:.025,{type:"sine",endFreq:560,pos:n?void 0:e})}warningBeeps(e){const n=Array.from({length:e},(i,s)=>s%2?760:620);this.beepSequence(n,.08,.035)}beepSequence(e,n,i){const s=this.ctx;if(!s)return;const r=s.currentTime;e.forEach((o,a)=>{const c=r+a*n,l=s.createOscillator(),d=s.createGain();l.type="square",l.frequency.value=o,d.gain.setValueAtTime(1e-4,c),d.gain.linearRampToValueAtTime(i,c+.006),d.gain.exponentialRampToValueAtTime(1e-4,c+n*.8),l.connect(d).connect(this.sfx),l.start(c),l.stop(c+n),l.onended=()=>{try{l.disconnect(),d.disconnect()}catch{}}})}cadence(e,n,i){const s=this.ctx;if(!s)return;const r=s.currentTime;e.forEach((o,a)=>{const c=r+a*n,l=s.createOscillator(),d=s.createGain();l.type=a===e.length-1?"sine":"triangle",l.frequency.value=o,d.gain.setValueAtTime(1e-4,c),d.gain.linearRampToValueAtTime(i,c+.008),d.gain.exponentialRampToValueAtTime(1e-4,c+n*1.6),l.connect(d).connect(this.sfx),l.start(c),l.stop(c+n*1.8),l.onended=()=>{try{l.disconnect(),d.disconnect()}catch{}}})}deathTone(){this.cadence([196,147,98],.22,.07),this.noiseBurst(.7,.08,{type:"lowpass",freq:260,endFreq:60})}stormBurst(){this.noiseBurst(1,.022,{type:"lowpass",freq:460,endFreq:140}),this.tone(92,.7,.018,{type:"sawtooth",endFreq:46})}}function MA(t,e){return new _A(t,e)}const yA=[{d:[1,0,0],corners:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{d:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]},{d:[0,1,0],corners:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{d:[0,-1,0],corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{d:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{d:[0,0,-1],corners:[[0,0,0],[0,1,0],[1,1,0],[1,0,0]]}];function uf(t,e,n="cells",i=!1){const s=[],r=new Map,o=ue,a=m=>(m-t.size.x/2)*o,c=m=>m*o,l=m=>(m-t.size.z/2)*o,d=(m,S,y,M)=>[a(S+m[0]),c(y+m[1]),l(M+m[2])],f=128,u=f*f*f,p=(m,S,y)=>(m*f+S)*f+y;for(let m=e.z0;m<=e.z1;m++)for(let S=e.y0;S<=e.y1;S++)for(let y=e.x0;y<=e.x1;y++)if(Nt(t,y,S,m))for(const{d:M,corners:R}of yA){if(Nt(t,y+M[0],S+M[1],m+M[2]))continue;const C=R.map(P=>d(P,y,S,m));if(!i)for(const P of[0,1,2,0,2,3])s.push(...C[P]);for(let P=0;P<4;P++){const D=R[P],E=R[(P+1)%4];if(n==="silhouette"){const ie=D[0]!==E[0]?0:D[1]!==E[1]?1:2,te=M[0]!==0?0:M[1]!==0?1:2,fe=3-ie-te,Se=[0,0,0];if(Se[fe]=D[fe]===1?1:-1,Nt(t,y+Se[0],S+Se[1],m+Se[2])&&!Nt(t,y+Se[0]+M[0],S+Se[1]+M[1],m+Se[2]+M[2]))continue}const b=y+D[0],I=S+D[1],F=m+D[2],w=y+E[0],L=S+E[1],U=m+E[2],G=p(b,I,F),K=p(w,L,U),V=G<K?G*u+K:K*u+G;r.has(V)||r.set(V,[a(b),c(I),l(F),a(w),c(L),l(U)])}}const g=new ht;g.setAttribute("position",new rt(s,3));const _=[];for(const m of r.values())_.push(...m);const x=new ht;return x.setAttribute("position",new rt(_,3)),{faces:g,edges:x}}function df(t,e="cells",n=!1){return uf(t,{x0:0,y0:0,z0:0,x1:t.size.x-1,y1:t.size.y-1,z1:t.size.z-1},e,n)}const No=[200,140,90,50,30],SA=No[0],EA=4e3;function bA(t,e){const n=No.indexOf(t),i=n<0?0:n,s=Math.max(0,Math.min(No.length-1,i+(e?1:-1)));return No[s]}function TA(t,e,n,i=200,s=38){const r=Math.cos(n),o=Math.sin(n);let a=(-t*r+e*o)*(s/i),c=-(t*o+e*r)*(s/i);const l=Math.hypot(a,c),d=l>s;return d&&(a*=s/l,c*=s/l),{x:a,y:c,clamped:d}}function vp(t,e){return{x:Math.sin(t)*e,y:-Math.cos(t)*e}}function ff(t,e){return t+e}function qi(t,e=0){return e-t}function AA(t,e,n=1200){const i=t-e;return i>=0&&i<n?i/n:null}function RA(t,e,n){return n-Math.atan2(t,e)}const Qt=58,hg=12,_p=hg+Qt*2+18,CA=62,Mp=[16729139,16723245,13840175,12986408,12000284];function wA(t,e=255,n=!1){return"#"+(n?16723245:Mp[Math.abs(t)%Mp.length]).toString(16).padStart(6,"0")+Math.max(0,Math.min(255,e)).toString(16).padStart(2,"0")}function PA(t){return t>1?`MISSILE LOCK ×${t}`:"MISSILE LOCK"}function LA(t){return .35+.65*(.5+.5*Math.sin(t/120))}function DA(t,e){return t&&e>0}function IA(){const t=document.createElement("canvas");t.id="hud",document.body.append(t);const e=t.getContext("2d"),n=document.createElement("div");n.id="alerts",document.body.append(n);const i=document.createElement("button");i.id="self-destruct",i.type="button",i.textContent="SELF-DESTRUCT [B]",document.body.append(i);const s=()=>{t.width=window.innerWidth,t.height=window.innerHeight};s(),window.addEventListener("resize",s);function r(c){const l=document.createElement("div");for(l.className="alert",l.textContent=c,n.append(l),setTimeout(()=>l.remove(),4200);n.children.length>3;)n.firstChild?.remove()}function o(c,l,d,f,u){e.fillStyle=u,e.beginPath(),e.moveTo(c+Math.sin(d)*f,l-Math.cos(d)*f),e.lineTo(c+Math.sin(d+2.55)*f*.75,l-Math.cos(d+2.55)*f*.75),e.lineTo(c+Math.sin(d-2.55)*f*.75,l-Math.cos(d-2.55)*f*.75),e.closePath(),e.fill()}function a(c){const l=t.width,d=t.height;e.clearRect(0,0,l,d);const f=c.palette,u=f.hud,p=c.directorFree?0:ff(c.heading,c.turretYaw);c.artilleryAim&&(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.shadowColor="#ffaa33",e.shadowBlur=12,e.fillText("ARTILLERY BOMBARD",l/2,40),e.font="bold 11px monospace",e.fillText("MOVE CURSOR · CLICK TO FIRE 4 SHELLS · ESC TO CANCEL",l/2,60),e.shadowBlur=0,e.textAlign="left");const g=l/2,_=hg+Qt;e.save(),e.beginPath(),e.arc(g,_,Qt+1,0,Math.PI*2),e.fillStyle="#000",e.fill(),e.restore(),e.strokeStyle=u+"aa",e.beginPath(),e.arc(g,_,Qt,0,Math.PI*2),e.stroke(),e.strokeStyle=u+"44",e.beginPath(),e.arc(g,_,Qt*30/c.radarRange,0,Math.PI*2),e.stroke();const x=qi(p,p),m=vp(x,Qt);e.strokeStyle=u+"55",e.beginPath(),e.moveTo(g,_),e.lineTo(g+m.x,_+m.y),e.stroke();const S=(w,L)=>{const U=TA(w-c.x,L-c.z,p,c.radarRange,Qt-3);return{x:g+U.x,y:_+U.y}},y=c.team===0?"#39ff6b":"#ff4433",M=c.team===0?"#ff4433":"#39ff6b";if(c.storm){e.fillStyle=u+"99";for(let w=0;w<130;w++){const L=Math.random()*Math.PI*2,U=Math.random()*Qt;e.fillRect(g+Math.sin(L)*U,_-Math.cos(L)*U,2.2,2.2)}e.strokeStyle=u+"44",e.lineWidth=1.5;for(let w=0;w<5;w++){const L=_-Qt+Math.random()*Qt*2,U=Math.sqrt(Math.max(0,Qt*Qt-(L-_)**2));e.beginPath(),e.moveTo(g-U,L),e.lineTo(g+U,L),e.stroke()}}else{for(const w of c.bases){if(Math.hypot(w.x-c.x,w.z-c.z)>c.radarRange)continue;const L=S(w.x,w.z),U=w.team===c.team?y:M;e.fillStyle=U+"22",e.fillRect(L.x-4,L.y-4,8,8),e.strokeStyle=U+"cc",e.lineWidth=2,e.strokeRect(L.x-4,L.y-4,8,8)}for(const w of c.allies){const L=S(w.x,w.z),U=qi(w.heading,p),G=qi(w.heading+w.turretYaw,p);o(L.x,L.y,U,w.super?8.5:6,y),e.strokeStyle=y+"cc",e.beginPath(),e.moveTo(L.x,L.y),e.lineTo(L.x+Math.sin(G)*11,L.y-Math.cos(G)*11),e.stroke()}if(c.known)for(const[w,L]of c.known){const U=S(L.x,L.z),G=c.tick-L.tick,K=L.source==="gunfire"||L.source==="ping"?Math.max(0,1-G/180):1,V=Math.floor(K*255),ie=c.superIds.has(w),te=c.contactColors.get(w),fe=te!==void 0?`#${te.toString(16).padStart(6,"0")}${V.toString(16).padStart(2,"0")}`:wA(w,V,ie),Se=c.tankHeadings.get(w)??L.heading,Xe=c.tankTurrets.get(w)??L.turretYaw??0;o(U.x,U.y,qi(Se,p),ie?8.5:6,fe);const $=qi(Se+Xe,p);e.strokeStyle=fe,e.beginPath(),e.moveTo(U.x,U.y),e.lineTo(U.x+Math.sin($)*11,U.y-Math.cos($)*11),e.stroke()}e.fillStyle="#35e0ff";for(const w of c.scanners){const L=S(w.x,w.z);e.beginPath(),e.moveTo(L.x,L.y-6),e.lineTo(L.x+6,L.y),e.lineTo(L.x,L.y+6),e.lineTo(L.x-6,L.y),e.closePath(),e.fill()}if(c.scanPulses.length){e.save(),e.beginPath(),e.arc(g,_,Qt,0,Math.PI*2),e.clip(),e.lineWidth=2;for(const w of c.scanPulses){const L=S(w.x,w.z),U=Math.max(0,Math.min(1,w.progress));e.strokeStyle=`rgba(53,224,255,${(1-U).toFixed(3)})`,e.beginPath(),e.arc(L.x,L.y,5+U*26,0,Math.PI*2),e.stroke()}e.restore()}if(!c.directorFree){for(const w of c.mineBlips){const L=S(w.x,w.z);e.fillStyle=w.armed?f.worldCss:f.worldCss+"55",e.fillRect(L.x-2.5,L.y-2.5,5,5)}for(const w of c.caltropBlips){const L=S(w.x,w.z);e.strokeStyle=f.worldCss+"cc",e.strokeRect(L.x-3,L.y-3,6,6)}e.strokeStyle=f.worldCss+"bb",e.lineWidth=1.5;for(const w of c.shieldLines){const L=S(w.ax,w.az),U=S(w.bx,w.bz);e.beginPath(),e.moveTo(L.x,L.y),e.lineTo(U.x,U.y),e.stroke()}}for(const w of c.missiles){const L=S(w.x,w.z),U=(w.targeted?7+Math.sin(c.tick*.4)*2:5)*w.scale,G=w.owned?f.worldCss:"#ff4433";o(L.x,L.y,qi(w.heading,p),U,G)}if(c.bomber&&c.bomberBlip){const w=S(c.bomber.x,c.bomber.z);o(w.x,w.y,qi(c.bomber.heading,p),8,c.bomberRun?f.worldCss:"#ff4433")}}if(c.storm){const w=Math.floor(c.now/280)%2===0;e.font="bold 15px monospace",e.textAlign="center",e.fillStyle=w?"#ff4433":"#ffaa33",e.fillText("ION STORM — ELECTRONICS SCRAMBLED",l/2,192),e.font="10px monospace",e.fillStyle=u+"cc",e.fillText(`RADAR + AIM OFFLINE · ${Math.max(0,Math.ceil(c.stormSeconds))}s`,l/2,208),e.textAlign="left"}if(c.threatBearing){const w=c.threatBearing.angle,L=Qt-5,U=g+Math.sin(w)*L,G=_-Math.cos(w)*L,K=Math.max(0,Math.min(1,c.threatBearing.progress)),V=K<.55?1:Math.max(0,(1-K)/.45),ie=11+Math.sin(c.now/110)*2;o(U,G,w,ie+4,`rgba(0,0,0,${(V*.75).toFixed(3)})`),o(U,G,w,ie,`rgba(255,204,0,${V.toFixed(3)})`)}o(g,_,qi(c.heading,p),8,f.worldCss);const R=vp(0,14);e.strokeStyle=f.worldCss,e.beginPath(),e.moveTo(g,_),e.lineTo(g+R.x,_+R.y),e.stroke(),e.font="13px monospace",e.textAlign="left",c.mode==="tdm"?(e.fillStyle="#39ff6b",e.fillText(`GREEN ${String(c.teamScores[0]).padStart(3,"0")}`,12,32),e.fillStyle="#ff4433",e.fillText(`RED ${String(c.teamScores[1]).padStart(3,"0")}`,12,52)):c.mode==="coop"?(e.fillStyle=u,e.fillText(`SCORE ${String(c.score).padStart(6,"0")}`,12,32),e.fillText(`LIVES ${c.rules.lives===0?"∞":c.lives}`,12,52),e.fillText(`WAVE ${Math.max(1,c.wave)}${c.waveState==="cleared"?" · CLEAR":""}`,12,72)):(e.fillStyle=u,e.fillText(`SCORE ${String(c.score).padStart(6,"0")}`,12,32),e.fillText(`LIVES ${c.rules.lives===0?"∞":c.lives}`,12,52));const C=Math.floor(c.secondsLeft/60),P=Math.floor(c.secondsLeft%60);e.textAlign="right",e.fillStyle=u,e.fillText(`${c.rules.clockMinutes>0?"T-":"T+"}${String(C).padStart(2,"0")}:${String(P).padStart(2,"0")}`,g-Qt-14,32),e.font="10px monospace",e.fillStyle=u+"99",e.fillText(`RADAR ${Math.round(c.radarRange)}M`,g-Qt-14,48),c.hazard!=="calm"&&e.fillText(c.hazard==="storm"?"ION RISK":"VOLCANIC",g-Qt-14,62),c.mode==="tdm"&&c.squadOrder&&(e.textAlign="left",e.fillStyle=y,e.fillText(`SQUAD · ${c.squadOrder==="follow"?"FOLLOW ME":c.squadOrder==="capture"?"CAPTURE POINT":"DEFEND BASE"}`,12,72)),e.textAlign="left";const D=c.mode==="tdm"?c.captures.filter(w=>w.progress>0||w.attackers>0):[];if(D.length){e.font="bold 11px monospace",e.textAlign="center";let w=_p;for(const L of D){const U=L.baseTeam===c.team,G=L.attackers>0&&L.defenders>0,K=G?"#ffaa33":U?M:y,V=U?G?"BASE CONTESTED":"BASE UNDER ATTACK":G?"ENEMY BASE CONTESTED":"ENEMY BASE";e.fillStyle=K,e.fillText(`${V} · STAGE ${Math.min(L.stage+1,3)}/3 · ${Math.round(L.progress*100)}%`,l/2,w),e.fillStyle=K+"33",e.fillRect(l/2-120,w+5,240,5),e.fillStyle=K,e.fillRect(l/2-120,w+5,240*L.progress,5),w+=24}e.textAlign="left"}const E=`${_p+D.length*24+8}px`;if(n.style.top!==E&&(n.style.top=E),c.alive&&!c.bomberRun&&!c.directorFree&&!c.storm){const w=c.aim?Math.max(24,Math.min(l-24,c.aim.x*l)):l/2,L=c.aim?Math.max(24,Math.min(d-54,c.aim.y*d)):d/2;e.strokeStyle=f.worldCss+"cc",e.beginPath(),e.moveTo(w-10,L),e.lineTo(w-4,L),e.moveTo(w+4,L),e.lineTo(w+10,L),e.moveTo(w,L-10),e.lineTo(w,L-4),e.moveTo(w,L+4),e.lineTo(w,L+10),e.stroke(),e.strokeStyle=u+"aa",e.beginPath(),e.arc(w,L,15,-Math.PI/2,-Math.PI/2+Math.PI*2*c.cooldownFrac),e.stroke();const U=L-c.elevation*40;if(e.strokeStyle=f.worldCss+"88",e.beginPath(),e.moveTo(w-6,U),e.lineTo(w+6,U),e.stroke(),c.aim){const G=c.aim.moon?"MOON · 384,400 km":c.aim.hit?`${Math.round(c.aim.distance)}m`:"---";e.font="bold 11px monospace",e.textAlign="left",e.textBaseline="top";const K=e.measureText(G).width;let V=w+20;V+K>l-8&&(V=w-20-K),e.fillStyle="rgba(0,0,0,0.6)",e.fillRect(V-2,L+14,K+4,14),e.fillStyle=c.aim.moon?f.hud:f.worldCss+"dd",e.fillText(G,V,L+15),e.textBaseline="alphabetic",e.textAlign="left"}if(c.threatBearing){const G=Math.max(0,Math.min(1,c.threatBearing.progress)),K=G<.55?1:Math.max(0,(1-G)/.45),V=c.threatBearing.angle,ie=27,te=w+Math.sin(V)*ie,fe=L-Math.cos(V)*ie,Se=w+Math.sin(V)*(ie-8),Xe=L-Math.cos(V)*(ie-8),$=Math.cos(V)*6,Q=Math.sin(V)*6;e.strokeStyle=`rgba(0,0,0,${(K*.8).toFixed(3)})`,e.lineWidth=6,e.beginPath(),e.moveTo(Se+$,Xe+Q),e.lineTo(te,fe),e.lineTo(Se-$,Xe-Q),e.stroke(),e.strokeStyle=`rgba(255,204,0,${K.toFixed(3)})`,e.lineWidth=3,e.beginPath(),e.moveTo(Se+$,Xe+Q),e.lineTo(te,fe),e.lineTo(Se-$,Xe-Q),e.stroke()}}if(c.deathcam){const w=Math.max(120,d*.24);e.font="bold 16px monospace",e.textAlign="center";const L=e.measureText(c.deathcam).width;e.fillStyle=u+"20",e.fillRect(l/2-L/2-16,w-22,L+32,32),e.fillStyle=u,e.fillText(c.deathcam,l/2,w),e.textAlign="left"}if(c.bomberRun){if(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.fillText("BOMBER RUN",l/2,d*.28),c.bomberSecondsLeft!==null){const w=Math.max(0,Math.ceil(c.bomberSecondsLeft));e.font="bold 14px monospace",e.fillStyle=w<=5?"#ff4433":"#ffcc66",e.fillText(`CONTROL ${w}s`,l/2,d*.28+20)}e.font="11px monospace",e.fillStyle=u+"cc",e.fillText("W/S THROTTLE · A/D STEER · C CAMERA · SPACE BOMB",l/2,d*.28+38),e.textAlign="left"}if(c.alive&&c.missileLocks>0){const w=d*.82,L=LA(c.now),U=PA(c.missileLocks);e.font="bold 16px monospace",e.textAlign="center";const G=e.measureText(U).width;e.fillStyle=u+Math.floor(L*32).toString(16).padStart(2,"0"),e.fillRect(l/2-G/2-16,w-22,G+32,32),e.strokeStyle=u+Math.floor(L*220).toString(16).padStart(2,"0"),e.lineWidth=1.5,e.strokeRect(l/2-G/2-16,w-22,G+32,32),e.fillStyle=u+Math.floor(L*255).toString(16).padStart(2,"0"),e.fillText(U,l/2,w),e.textAlign="left"}if(c.alive&&DA(c.pointDefense,c.missileLocks)){const w=.7+.3*(.5+.5*Math.sin(c.now/170));e.font="bold 12px monospace",e.textAlign="center",e.fillStyle="#ffaa33"+Math.floor(w*255).toString(16).padStart(2,"0"),e.fillText("POINT DEFENSE ACTIVE",l/2,d*.82+30),e.textAlign="left"}const b=d*.68,I=w=>{e.font="bold 13px monospace",e.textAlign="center";const L=e.measureText(w).width;e.fillStyle=u+"18",e.fillRect(l/2-L/2-12,b-19,L+24,28),e.fillStyle=u,e.fillText(w,l/2,b),e.textAlign="left"};if(c.spectator?I(c.respawnReady?`SPECTATING ${c.spectator.label} · ←/→ CYCLE · PRESS SPACE TO RESPAWN`:`SPECTATING ${c.spectator.label} · ←/→ CYCLE · RESPAWN ${Math.ceil(c.spectator.secondsLeft)}s`):c.respawnReady&&I("PRESS SPACE TO RESPAWN"),c.alive&&!c.bomberRun&&!c.directorFree&&c.status.drive<=0){const w=c.selfDestructSeconds!==null?`SELF-DESTRUCT ${Math.ceil(c.selfDestructSeconds)}s`:"SELF-DESTRUCT [B]";i.textContent!==w&&(i.textContent=w),i.style.display="block"}else i.style.display="none";if(c.alive&&!c.directorFree&&c.selfDestructSeconds!==null&&c.status.drive>0&&(e.font="bold 16px monospace",e.textAlign="center",e.fillStyle=u,e.fillText(`SELF-DESTRUCT ${Math.ceil(c.selfDestructSeconds)}s`,l/2,d-96),e.textAlign="left"),!c.directorFree){const w=[["HULL",c.status.hull],["CORE",c.status.core],["DRIVE",c.status.drive],["WEAPON",c.status.weapon]],L=50,U=78,G=c.mobile?62:d-78;e.font="10px monospace",w.forEach(([K,V],ie)=>{const te=G+ie*14;e.fillStyle=u+"cc",e.fillText(K,12,te+4),e.fillStyle=u+"22",e.fillRect(L,te-3,U,7),e.fillStyle=V<.35?u:f.worldCss,e.fillRect(L,te-3,U*V,7),e.strokeStyle=u+"77",e.strokeRect(L+.5,te-2.5,U-1,6),e.fillStyle=u+"cc",e.fillText(`${Math.round(V*100)}%`,L+U+7,te+4)})}if(!c.mobile&&!c.directorFree){e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=u+"cc",e.fillText(`STREAK ${c.streak}`,l-12,d-108);const w=[];if(c.powerups.missile&&w.push("1 MISSILE"),c.powerups.supertank&&w.push("2 SUPERTANK"),c.powerups.bomber&&w.push("3 BOMBER"),c.powerups.artillery&&w.push("4 ARTILLERY"),w.length&&(e.fillStyle="#ffaa33",e.fillText(w.join(" · "),l-12,d-94)),e.textAlign="left",c.ability){const L=c.ability.charges!==null,U=c.ability.charges??0,G=c.ability.cooldownFrac>=1&&(!L||U>0);e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=G?u:u+"77";const K=L&&U<=0?" · EMPTY":c.ability.cooldownFrac<1?` · ${c.ability.cooldownSeconds}s`:" · [E]",V=L?` ×${U}`:"";e.fillText(`${c.ability.code}${V}${K}`,l-12,d-80),e.textAlign="left"}}c.repairing&&!c.directorFree&&(e.font="bold 11px monospace",e.textAlign="center",e.fillStyle="#39ff6b",e.fillText("REPAIR AREA",l/2,d-64),e.textAlign="left"),e.font="11px monospace",e.textAlign="right",c.killfeed.slice(-4).forEach((w,L)=>{const U=c.now-w.born,G=Math.max(0,1-U/6e3);e.fillStyle=u+Math.floor(G*220).toString(16).padStart(2,"0"),e.fillText(w.text,l-12,CA+L*14)}),e.textAlign="left"}return{canvas:t,selfDestructButton:i,draw:a,alert:r}}const $c={forward:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",turretLeft:"ArrowLeft",turretRight:"ArrowRight",pitchUp:"ArrowUp",pitchDown:"ArrowDown",fire:"Space",deploy:"KeyE",selfDestruct:"KeyB",orderFollow:"KeyF",orderCapture:"KeyG",orderDefend:"KeyH",missile:`Digit${Xa.missile}`,supertank:`Digit${Xa.supertank}`,bomber:`Digit${Xa.bomber}`,artillery:`Digit${Xa.artillery}`},ld=[{id:"forward",label:"forward"},{id:"back",label:"reverse"},{id:"left",label:"turn left"},{id:"right",label:"turn right"},{id:"turretLeft",label:"turret left"},{id:"turretRight",label:"turret right"},{id:"pitchUp",label:"gun up"},{id:"pitchDown",label:"gun down"},{id:"fire",label:"fire"},{id:"deploy",label:"deploy ability"},{id:"selfDestruct",label:"self-destruct"},{id:"orderFollow",label:"squad: follow"},{id:"orderCapture",label:"squad: capture"},{id:"orderDefend",label:"squad: defend"},...["missile","supertank","bomber","artillery"].map(t=>({id:t,label:eT[t].toLowerCase()}))],kA=new Set(["Escape","Tab","KeyV","KeyU","KeyC","KeyX","BracketLeft","BracketRight","F1","F2","F3","F4","F5","F11","F12"]);function Cn(t){if(!t)return"—";const e={Space:"SPACE",ArrowLeft:"←",ArrowRight:"→",ArrowUp:"↑",ArrowDown:"↓",ShiftLeft:"L-SHIFT",ShiftRight:"R-SHIFT",ControlLeft:"L-CTRL",ControlRight:"R-CTRL",AltLeft:"L-ALT",AltRight:"R-ALT",Enter:"ENTER",Backspace:"BKSP"};return e[t]?e[t]:t.startsWith("Key")?t.slice(3):t.startsWith("Digit")?t.slice(5):t.startsWith("Numpad")?`NUM ${t.slice(6)}`:t.toUpperCase()}const Zi={palette:0,bloom:.9,crt:.6,wireframe:!1,safe:!1,shake:!0,fov:60,res:1,map:"classic",mode:"ffa",ability:"mines",devMode:!1,director:!1,directorFirstPerson:!1,showUi:!0,startChase:!1,mouseAim:!1,mouseSens:1,hardMode:!1,rules:{...sn},bindings:{...$c},volMaster:.8,volSfx:.8},pg="vectorzone-settings";function zA(t){const e={...Zi,...t??{}};OE.includes(e.ability)||(e.ability=Zi.ability),na.includes(e.ability)||(e.ability=Zi.ability),sf.includes(e.map)||(e.map=Zi.map),e.mode==="solo"&&(e.mode="ffa"),e.mode!=="ffa"&&e.mode!=="tdm"&&e.mode!=="coop"&&(e.mode="ffa"),Number.isFinite(e.mouseSens)||(e.mouseSens=Zi.mouseSens),e.mouseSens=Math.max(.4,Math.min(2,e.mouseSens)),typeof e.startChase!="boolean"&&(e.startChase=Zi.startChase),typeof e.hardMode!="boolean"&&(e.hardMode=t?.accurateAi===!0);const n=t?.bindings;if(e.bindings={...$c},n&&typeof n=="object")for(const{id:i}of ld){const s=n[i];typeof s=="string"&&(e.bindings[i]=s)}return e.rules=Qr(t?.rules),e}function UA(){try{const t=localStorage.getItem(pg);return t?zA(JSON.parse(t)):{...Zi}}catch{return{...Zi}}}function es(t){try{localStorage.setItem(pg,JSON.stringify(t))}catch{}}function NA(t,e,n,i=!1){const s=document.createElement("div");s.id="panel";const r=()=>{es(t),n(t)},o=(U,G)=>{const K=document.createElement("label");K.className="row";const V=document.createElement("span");V.textContent=U,K.append(V,G),s.append(K)},a=document.createElement("button"),c=()=>{a.textContent=e[t.palette%e.length]};c(),a.onclick=()=>{t.palette=(t.palette+1)%e.length,c(),r()},o("phosphor",a);const l=document.createElement("input");l.type="checkbox",l.checked=t.wireframe,l.onchange=()=>{t.wireframe=l.checked,r()},o("wireframe",l);const d=document.createElement("input");d.type="checkbox",d.checked=t.safe,d.onchange=()=>{t.safe=d.checked,r()},o("safe mode",d);const f=document.createElement("input");f.type="range",f.min="0",f.max="2",f.step="0.1",f.value=String(t.bloom),f.oninput=()=>{t.bloom=Number(f.value),r()},o("bloom",f);const u=document.createElement("input");u.type="range",u.min="0",u.max="1",u.step="0.1",u.value=String(t.crt),u.oninput=()=>{t.crt=Number(u.value),r()},o("crt",u);const p=document.createElement("input");p.type="checkbox",p.checked=t.shake,p.onchange=()=>{t.shake=p.checked,r()},o("shake",p);const g=document.createElement("input");g.type="range",g.min="50",g.max="90",g.step="5",g.value=String(t.fov),g.oninput=()=>{t.fov=Number(g.value),r()},o("fov",g);const _=document.createElement("input");_.type="range",_.min="0.5",_.max="1",_.step="0.25",_.value=String(t.res),_.oninput=()=>{t.res=Number(_.value),r()},o("res",_);const x=document.createElement("button");x.type="button",x.id="setting-fullscreen";const m=()=>{x.textContent=document.fullscreenElement?"EXIT":"ENTER"};typeof document.documentElement.requestFullscreen!="function"?(x.textContent="N/A",x.disabled=!0):(x.onclick=()=>{if(document.fullscreenElement){document.exitFullscreen?.();return}document.documentElement.requestFullscreen?.({navigationUI:"hide"}).catch(()=>{})},document.addEventListener("fullscreenchange",m),m()),o("fullscreen",x);const S=document.createElement("input");if(S.type="checkbox",S.checked=t.devMode,S.onchange=()=>{t.devMode=S.checked,r()},o("dev mode",S),i){const U=document.createElement("input");U.type="checkbox",U.id="setting-director",U.checked=t.director,U.onchange=()=>{t.director=U.checked,r()},o("director cam",U);const G=document.createElement("input");G.type="checkbox",G.id="setting-director-first",G.checked=t.directorFirstPerson,G.onchange=()=>{t.directorFirstPerson=G.checked,r()},o("director 1P",G)}const y=document.createElement("input");y.type="checkbox",y.id="setting-ui",y.checked=t.showUi,y.onchange=()=>{t.showUi=y.checked,r()},o("ui",y);const M=document.createElement("input");M.type="checkbox",M.id="setting-mouse-aim",M.checked=t.mouseAim;const R=document.createElement("input");R.type="range",R.min="0.4",R.max="2",R.step="0.1",R.value=String(t.mouseSens),R.disabled=!t.mouseAim,R.oninput=()=>{t.mouseSens=Number(R.value),r()},M.onchange=()=>{t.mouseAim=M.checked,R.disabled=!t.mouseAim,r()},o("mouse aim (slower)",M),o("mouse sens",R);const C=document.createElement("input");C.type="checkbox",C.id="setting-start-chase",C.checked=t.startChase,C.onchange=()=>{t.startChase=C.checked,r()},o("start in chase",C);const P=document.createElement("input");P.type="checkbox",P.id="setting-hard-mode",P.checked=t.hardMode,P.onchange=()=>{t.hardMode=P.checked,r()},o("hard mode",P);const D=document.createElement("div");D.className="panel-section",D.textContent="CONTROLS",s.append(D);const E=document.createElement("p");E.className="panel-capture-note",E.hidden=!0,s.append(E);const b=new Map;let I=null;const F=()=>{for(const[U,G]of b)G.textContent=Cn(t.bindings[U])};for(const{id:U,label:G}of ld){const K=document.createElement("button");K.type="button",K.className="bind-key",K.dataset.bind=U,K.textContent=Cn(t.bindings[U]),K.onclick=()=>{I?.(),E.hidden=!1,E.textContent=`PRESS A KEY FOR ${G.toUpperCase()} · ESC CANCELS`,K.textContent="…";const V=te=>{const fe=te.code||(/^[a-z]$/i.test(te.key)?`Key${te.key.toUpperCase()}`:/^[0-9]$/.test(te.key)?`Digit${te.key}`:te.key===" "?"Space":te.key);if(fe==="Escape"){te.preventDefault(),te.stopImmediatePropagation(),ie();return}if(!fe||fe==="Unidentified"){te.preventDefault(),te.stopImmediatePropagation();return}if(kA.has(fe)){te.preventDefault(),te.stopImmediatePropagation(),E.textContent=`${Cn(fe)} IS RESERVED — TRY ANOTHER KEY`;return}te.preventDefault(),te.stopImmediatePropagation();for(const Se of ld)Se.id!==U&&t.bindings[Se.id]===fe&&(t.bindings[Se.id]="");t.bindings[U]=fe,F(),ie(),r()},ie=()=>{window.removeEventListener("keydown",V,!0),E.hidden=!0,I=null,F()};window.addEventListener("keydown",V,!0),I=ie},b.set(U,K),o(G,K)}const w=document.createElement("input");w.type="range",w.min="0",w.max="1",w.step="0.1",w.value=String(t.volMaster),w.oninput=()=>{t.volMaster=Number(w.value),r()},o("vol",w);const L=document.createElement("input");return L.type="range",L.min="0",L.max="1",L.step="0.1",L.value=String(t.volSfx),L.oninput=()=>{t.volSfx=Number(L.value),r()},o("sfx",L),s}function FA(t,e){return(t?1:0)-(e?1:0)}function OA(t,e){return(t?1:0)-(e?1:0)}function yp(t,e,n,i=3.2,s=9){const o=(e===0||t!==0&&Math.sign(e)!==Math.sign(t)?s:i)*Math.max(0,Math.min(n,.1));return t+Math.max(-o,Math.min(o,e-t))}const Zc=new Set;let Sp=!1,Ep=!1,bp=!1,Tp=!1,Dr=!1,Ir=!1,Cs=null,kr=null,jc=!1;const rn={throttle:0,turn:0,turretYaw:0,gunPitch:0};let Dc=!1,Ic=!1,ho=0,po=0,vn={...$c};const ud=new Set(Object.values(vn).filter(Boolean));function HA(t){vn={...$c,...t},ud.clear();for(const e of Object.values(vn))e&&ud.add(e)}function ci(t){const e=vn[t];return!!e&&Zc.has(e)}function BA(t){const e=t.target;e&&(e.tagName==="INPUT"||e.tagName==="SELECT"||e.tagName==="TEXTAREA")||ud.has(t.code)&&(t.preventDefault(),Zc.add(t.code),t.repeat||(t.code===vn.fire?Dr=!0:t.code===vn.deploy?Ir=!0:t.code===vn.missile?Cs="missile":t.code===vn.supertank?Cs="supertank":t.code===vn.bomber?Cs="bomber":t.code===vn.artillery?Cs="artillery":t.code===vn.selfDestruct?jc=!0:t.code===vn.orderFollow?kr="follow":t.code===vn.orderCapture?kr="capture":t.code===vn.orderDefend&&(kr="defend")))}function GA(t){Zc.delete(t.code)}function VA(){Zc.clear(),rn.throttle=0,rn.turn=0,rn.turretYaw=0,rn.gunPitch=0,Dc=!1,Ic=!1}function Ya(t){const e=n=>Math.max(-1,Math.min(1,n));t.throttle!==void 0&&(rn.throttle=e(t.throttle)),t.turn!==void 0&&(rn.turn=e(t.turn)),t.turretYaw!==void 0&&(rn.turretYaw=e(t.turretYaw)),t.gunPitch!==void 0&&(rn.gunPitch=e(t.gunPitch))}function Ka(t,e){t==="fire"?(e&&!Dc&&(Dr=!0),Dc=e):(e&&!Ic&&(Ir=!0),Ic=e)}function WA(){window.addEventListener("keydown",BA),window.addEventListener("keyup",GA),window.addEventListener("blur",VA)}function XA(){jc=!0}function mg(t=1/60){const e=wi();e.throttle=(ci("forward")?1:0)-(ci("back")?1:0),e.turn=OA(ci("left"),ci("right"));const n=FA(ci("turretLeft"),ci("turretRight")),i=(ci("pitchUp")?1:0)-(ci("pitchDown")?1:0);ho=yp(ho,n,t),po=yp(po,i,t),e.turretYaw=ho,e.gunPitch=po,(rn.throttle!==0||rn.turn!==0||rn.turretYaw!==0||rn.gunPitch!==0)&&(e.throttle=rn.throttle,e.turn=rn.turn,e.turretYaw=rn.turretYaw,e.gunPitch=rn.gunPitch,ho=e.turretYaw,po=e.gunPitch);const s=ci("fire")||Dc;s&&!Sp&&(Dr=!0),Sp=s,e.fire=s;const r=ci("deploy")||Ic;r&&!Ep&&(Ir=!0),Ep=r,e.deploy=r;const o=navigator.getGamepads?navigator.getGamepads():[];for(const a of o){if(!a)continue;const c=_=>Math.abs(_)>.15?_:0,l=c(a.axes[0]??0),d=c(a.axes[1]??0),f=c(a.axes[2]??0),u=c(a.axes[3]??0),p=!!a.buttons[0]?.pressed||!!a.buttons[7]?.pressed,g=!!a.buttons[2]?.pressed;if(p&&!bp&&(Dr=!0),g&&!Tp&&(Ir=!0),bp=p,Tp=g,l||d||f||u||p||g){e.throttle=-d,e.turn=-l,e.turretYaw=-f,e.gunPitch=-u,ho=e.turretYaw,po=e.gunPitch,e.fire=p,e.deploy=g;break}}return e.firePressed=Dr,e.deployPressed=Ir,Cs&&(e.powerup=Cs),jc&&(e.selfDestruct=!0),kr&&(e.aiOrder=kr),e}function Hs(t){Dr=!1,Ir=!1,Cs=null,kr=null,jc=!1,t&&(t.firePressed=!1,t.deployPressed=!1,t.powerup=void 0,t.selfDestruct=!1,t.aiOrder=void 0)}const ti=[{id:"green",label:"P1 green",world:3800939,worldCss:"#39ff6b",dim:1931834,grid:668441,gridCenter:1002788,rubble:1931834,moon:10485696,hud:"#ff4433",hazard:[1,.35,.1],skyTop:198405,skyHorizon:726800,ground:593418,mountain:1055251,volcano:1445643},{id:"amber",label:"P3 amber",world:16756736,worldCss:"#ffb000",dim:9064960,grid:3350528,gridCenter:5058560,rubble:9064960,moon:16769184,hud:"#ffcc55",hazard:[1,.25,.1],skyTop:591362,skyHorizon:1642758,ground:1117189,mountain:2037514,volcano:2363657},{id:"cyan",label:"P4 cyan",world:3531007,worldCss:"#35e0ff",dim:1927802,grid:665651,gridCenter:997965,rubble:1927802,moon:10547455,hud:"#77ffff",hazard:[1,.35,.1],skyTop:132874,skyHorizon:596e3,ground:396818,mountain:858656,volcano:1904395},{id:"bw",label:"B&W",world:16777215,worldCss:"#ffffff",dim:10066329,grid:2236962,gridCenter:3355443,rubble:10066329,moon:16777215,hud:"#ffffff",hazard:[1,1,1],skyTop:263172,skyHorizon:1381653,ground:921102,mountain:1907997,volcano:1775381}];class qA{object;max;pos;col;p;cursor=0;constructor(e=1024,n=!0){this.max=e,this.pos=new Float32Array(e*6),this.col=new Float32Array(e*6),this.p=new Float32Array(e*15);const i=new ht;i.setAttribute("position",new zn(this.pos,3).setUsage(Lf)),i.setAttribute("color",new zn(this.col,3).setUsage(Lf));const s=new Nd({vertexColors:!0,blending:Ho,depthWrite:!1,transparent:!0,fog:n});this.object=new qm(i,s),this.object.frustumCulled=!1}spawn(e,n,i,s,r,o,a,c,l,d,f=.5,u=0,p=0,g=0){const _=this.cursor++%this.max*15,x=this.p;x[_]=e,x[_+1]=n,x[_+2]=i,x[_+3]=s,x[_+4]=r,x[_+5]=o,x[_+6]=a,x[_+7]=a,x[_+8]=f,x[_+9]=c,x[_+10]=l,x[_+11]=d,x[_+12]=u,x[_+13]=p,x[_+14]=g}update(e){const n=this.p;for(let i=0;i<this.max;i++){const s=i*15,r=i*6;if(n[s+6]<=0){this.pos[r]=this.pos[r+3]=0,this.pos[r+1]=this.pos[r+4]=-1e3,this.pos[r+2]=this.pos[r+5]=0,this.col[r]=this.col[r+1]=this.col[r+2]=0,this.col[r+3]=this.col[r+4]=this.col[r+5]=0;continue}n[s+6]-=e,n[s]+=n[s+3]*e,n[s+1]+=n[s+4]*e,n[s+2]+=n[s+5]*e;let o=n[s+12],a=n[s+13],c=n[s+14];o===0&&a===0&&c===0&&(o=n[s+3],a=n[s+4],c=n[s+5]);const l=Math.hypot(o,a,c)||1,d=n[s+8]/l;this.pos[r]=n[s],this.pos[r+1]=n[s+1],this.pos[r+2]=n[s+2],this.pos[r+3]=n[s]-o*d,this.pos[r+4]=n[s+1]-a*d,this.pos[r+5]=n[s+2]-c*d;const f=Math.max(n[s+6],0)/n[s+7];this.col[r]=this.col[r+3]=n[s+9]*f,this.col[r+1]=this.col[r+4]=n[s+10]*f,this.col[r+2]=this.col[r+5]=n[s+11]*f}this.object.geometry.attributes.position.needsUpdate=!0,this.object.geometry.attributes.color.needsUpdate=!0}}const xc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class aa{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const YA=new $m(-1,1,1,-1,0,1);class KA extends ht{constructor(){super(),this.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new rt([0,2,0,0,2,0],2))}}const $A=new KA;class gg{constructor(e){this._mesh=new Ut($A,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,YA)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class dd extends aa{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof pn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Gr.clone(e.uniforms),this.material=new pn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new gg(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ap extends aa{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class ZA extends aa{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class jA{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new De);this._width=i.width,this._height=i.height,n=new kn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ki}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new dd(xc),this.copyPass.material.blending=Ii,this.clock=new Kv}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ap!==void 0&&(o instanceof Ap?i=!0:o instanceof ZA&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new De);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class JA extends aa{constructor(e,n,i=null,s=null,r=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Je}render(e,n,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const QA={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Je(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class qr extends aa{constructor(e,n=1,i,s){super(),this.strength=n,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new De(e.x,e.y):new De(256,256),this.clearColor=new Je(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new kn(r,o,{type:ki}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new kn(r,o,{type:ki});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const u=new kn(r,o,{type:ki});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}const a=QA;this.highPassUniforms=Gr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new De(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Gr.clone(xc.uniforms),this.blendMaterial=new pn({uniforms:this.copyUniforms,vertexShader:xc.vertexShader,fragmentShader:xc.fragmentShader,blending:Ho,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Je,this._oldClearAlpha=1,this._basic=new qn,this._fsQuad=new gg(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),s=Math.round(n/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new De(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,n,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=qr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=qr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const n=[];for(let i=0;i<e;i++)n.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new pn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new De(.5,.5)},direction:{value:new De(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new pn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}qr.BlurDirectionX=new De(1,0);qr.BlurDirectionY=new De(0,1);const e2={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new De(1/1024,1/512)}},vertexShader:`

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

		}`},t2={uniforms:{tDiffuse:{value:null},tPrev:{value:null},uTime:{value:0},uRes:{value:new De(1,1)},uScan:{value:.2},uVignette:{value:.4},uBarrel:{value:.04},uPersist:{value:.4},uRoll:{value:.08},uSafe:{value:0}},vertexShader:`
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
  `};function n2(t,e,n){const i=t.getDrawingBufferSize(new De),s=new kn(i.x,i.y,{type:ii,samples:8}),r=new jA(t,s);r.addPass(new JA(e,n));const o=new qr(new De(i.x,i.y),.9,.5,0);r.addPass(o);const a=new dd(e2);a.uniforms.resolution.value.set(1/i.x,1/i.y),r.addPass(a);const c=new dd(t2);c.uniforms.uRes.value.set(i.x,i.y),r.addPass(c);let l=new ih(i.x,i.y);return c.uniforms.tPrev.value=l,{composer:r,bloom:o,crt:c,render(d){c.uniforms.uTime.value=d,r.render(),t.copyFramebufferToTexture(l)},resize(d,f){r.setSize(d,f);const u=t.getDrawingBufferSize(new De);c.uniforms.uRes.value.set(u.x,u.y),a.uniforms.resolution.value.set(1/u.x,1/u.y),l.dispose(),l=new ih(u.x,u.y),c.uniforms.tPrev.value=l}}}const Rp=1931834,vs=Math.PI*2,fd=-350,hd=210,pd=-520,xg=14;function i2(t){const e=($,Q)=>new Qv(400,80,$,Q),n=new Hd(900,32,16);n.setAttribute("color",new rt(new Float32Array(n.attributes.position.count*3),3));const i=new qn({vertexColors:!0,side:mn,depthWrite:!1,depthTest:!1,fog:!1}),s=new Ut(n,i);s.renderOrder=-100,s.frustumCulled=!1,t.add(s);const r=($,Q)=>{const W=n.attributes.position,J=n.attributes.color,re=new Je($),Ae=new Je(Q),ge=new Je;for(let Ie=0;Ie<W.count;Ie++){const at=Math.max(0,Math.min(1,W.getY(Ie)/900));ge.copy(Ae).lerp(re,Math.pow(at,.55)),J.setXYZ(Ie,ge.r,ge.g,ge.b)}J.needsUpdate=!0};r(198405,726800);const o=new qn({color:593418}),a=new Ut(new ta(1600,1600),o);a.rotation.x=-Math.PI/2,a.position.y=-.06,a.renderOrder=-90,t.add(a);const c=[],l=256;for(let $=0;$<l;$++){const Q=$/l*vs,W=14+22*Math.abs(Math.sin(Q*3.1))+12*Math.abs(Math.sin(Q*7.3+1.7))+6*Math.sin(Q*13.7);c.push(Math.sin(Q)*620,W,Math.cos(Q)*620)}new ht().setAttribute("position",new rt(c,3));const f=[];for(let $=0;$<l;$++){const Q=$*3,W=($+1)%l*3;f.push(c[Q],c[Q+1],c[Q+2],c[W],c[W+1],c[W+2])}const u=ot(Rp,1.1,{fog:!1});t.add(Xt(f,u));const p=[];for(let $=0;$<l;$++){const Q=$*3,W=($+1)%l*3;p.push(c[Q],-2,c[Q+2],c[W],-2,c[W+2],c[W],c[W+1],c[W+2],c[Q],-2,c[Q+2],c[W],c[W+1],c[W+2],c[Q],c[Q+1],c[Q+2])}const g=new ht;g.setAttribute("position",new rt(p,3));const _=new qn({color:1055251,side:hn,fog:!1}),x=new Ut(g,_);t.add(x);const m=.9,S=Math.sin(m)*620,y=Math.cos(m)*620,M=[[0,95],[22,64],[44,40],[64,24],[76,15]],R=10,C=[];for(const[$,Q]of M)for(let W=0;W<R;W++){const J=W/R*vs,re=(W+1)/R*vs;C.push(S+Math.sin(J)*Q,$,y+Math.cos(J)*Q,S+Math.sin(re)*Q,$,y+Math.cos(re)*Q)}const P=[];for(let $=0;$<M.length-1;$++){const[Q,W]=M[$],[J,re]=M[$+1];for(let Ae=0;Ae<R;Ae++){const ge=Ae/R*vs,Ie=(Ae+1)/R*vs,at=[S+Math.sin(ge)*W,Q,y+Math.cos(ge)*W],z=[S+Math.sin(Ie)*W,Q,y+Math.cos(Ie)*W],ct=[S+Math.sin(Ie)*re,J,y+Math.cos(Ie)*re],Ve=[S+Math.sin(ge)*re,J,y+Math.cos(ge)*re];P.push(...at,...z,...ct,...at,...ct,...Ve)}}for(let $=0;$<R;$++){const Q=$/R*vs;for(let W=0;W<M.length-1;W++){const[J,re]=M[W],[Ae,ge]=M[W+1];C.push(S+Math.sin(Q)*re,J,y+Math.cos(Q)*re,S+Math.sin(Q)*ge,Ae,y+Math.cos(Q)*ge)}}const D=new ht;D.setAttribute("position",new rt(P,3));const E=new qn({color:1445643,side:hn,fog:!1});t.add(new Ut(D,E));const b=ot(Rp,1.2,{fog:!1});t.add(Xt(C,b));const I=new O(S,78,y),F=[],w=fd,L=hd,U=pd,G=xg;for(let $=0;$<=40;$++){const Q=Math.PI*.25+$/40*Math.PI*1.5;F.push(w+Math.cos(Q)*G,L+Math.sin(Q)*G,U)}for(let $=40;$>=0;$--){const Q=Math.PI*.25+$/40*Math.PI*1.5;F.push(w+6+Math.cos(Q)*G*.92,L+Math.sin(Q)*G*.92,U)}const K=[];for(let $=0;$<F.length/3-1;$++){const Q=$*3,W=Q+3;K.push(F[Q],F[Q+1],F[Q+2],F[W],F[W+1],F[W+2])}const V=ot(10485696,1.2,{fog:!1});t.add(Xt(K,V));const ie=[];let te=1592594996;const fe=()=>(te=te*1664525+1013904223>>>0,te/4294967296);for(let $=0;$<720;$++){const Q=40+fe()*760,W=Math.sqrt(840*840-Q*Q),J=fe()*vs,re=Math.sin(J)*W,Ae=Math.cos(J)*W,ge=1.2+fe()*2.4,Ie=(fe()-.5)*ge,at=(fe()-.5)*ge,z=(fe()-.5)*ge;ie.push(re-Ie,Q-at,Ae-z,re+Ie,Q+at,Ae+z)}const Se=ot(10485696,1.1,{transparent:!0,opacity:.6,fog:!1}),Xe=Xt(ie,Se);return Xe.renderOrder=-99,t.add(Xe),{crater:I,mountainMat:u,mountainFaceMat:_,volcanoMat:b,volcanoFaceMat:E,moonMat:V,starMat:Se,setSky:r,groundMat:o,makeGrid:e}}function s2(t){const e=[],n=[],i=ue;for(const o of t){const a=o.x-i/2,c=o.x+i/2,l=0,d=i,f=o.z-i/2,u=o.z+i/2,p=[[a,l,f],[c,l,f],[c,l,u],[a,l,u],[a,d,f],[c,d,f],[c,d,u],[a,d,u]],g=[[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];for(const _ of g)for(const x of[0,1,2,0,2,3])e.push(...p[_[x]]);for(let _=0;_<4;_++)n.push(...p[4+_],...p[4+(_+1)%4]);for(let _=0;_<4;_++)n.push(...p[_],...p[4+_])}const s=new ht;s.setAttribute("position",new rt(e,3));const r=new ht;return r.setAttribute("position",new rt(n,3)),{faces:s,edges:r}}function r2(t){const e=ue/2;if(t.length>96){let s=1/0,r=1/0,o=1/0,a=-1/0,c=-1/0,l=-1/0;const d=[];for(const{off:p}of t){const g=Math.round(p[0]/ue),_=Math.round(p[1]/ue),x=Math.round(p[2]/ue);d.push([g,_,x]),s=Math.min(s,g),a=Math.max(a,g),r=Math.min(r,_),c=Math.max(c,_),o=Math.min(o,x),l=Math.max(l,x)}const f=Wc({x:a-s+1,y:c-r+1,z:l-o+1});for(let p=0;p<t.length;p++){const[g,_,x]=d[p];os(f,g-s,_-r,x-o,{type:t[p].type??"hull",hp:1})}const u=df(f,"silhouette",!0);return u.faces.dispose(),u.edges.translate((s-.5+f.size.x/2)*ue,(r-.5)*ue,(o-.5+f.size.z/2)*ue),u.edges}const n=[];for(const{off:s}of t){const[r,o,a]=s,c=[[r-e,o-e,a-e],[r+e,o-e,a-e],[r+e,o-e,a+e],[r-e,o-e,a+e],[r-e,o+e,a-e],[r+e,o+e,a-e],[r+e,o+e,a+e],[r-e,o+e,a+e]],l=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];for(const[d,f]of l)n.push(...c[d],...c[f])}const i=new ht;return i.setAttribute("position",new rt(n,3)),i}const o2={ffa:"FFA",tdm:"TDM",coop:"CO-OP SURVIVAL"},Kl={standard:"STANDARD",capture:"CAPTURE ONLY",score:"KILL RACE"};function vg(t,e){const n=document.createElement("div");n.className="setup-panel";const i=document.createElement("div");i.className="setup-head";const s=document.createElement("h2");s.textContent=e.title??"MATCH SETUP";const r=document.createElement("p");r.className="setup-chips",i.append(s,r),n.append(i);const o=$=>{const Q=document.createElement("div");Q.className="setup-row";const W=document.createElement("span");W.className="setup-label",W.textContent=$;const J=document.createElement("div");return J.className="setup-options",Q.append(W,J),n.append(Q),J},a=($,Q,W,J)=>{const re=new Map;for(const[ge,Ie]of Q){const at=document.createElement("button");at.type="button",at.className="setup-chip",at.textContent=Ie,at.onclick=()=>{J(ge),e.onChange(),Xe()},re.set(ge,at),$.append(at)}return()=>{for(const[ge,Ie]of re)Ie.classList.toggle("active",ge===W())}},c=o("MODE"),l=a(c,[["ffa","FFA"],["tdm","TDM"],["coop","CO-OP SURVIVAL"]],()=>t.mode,$=>{t.mode=$,Se()}),d=o("MAP"),f=a(d,sf.map($=>[$,$o[$].label]),()=>t.map,$=>{t.map=$}),u=document.createElement("div");u.className="setup-section",u.textContent="LOADOUT",n.append(u);const p=document.createElement("div");p.className="ability-grid";const g=new Map;for(const $ of Xd){const Q=na.includes($.id),W=document.createElement("button");W.type="button",W.className="ability-card",W.disabled=!Q;const J=document.createElement("strong");J.textContent=Q?$.code:`${$.code}·LOCK`;const re=document.createElement("span");re.textContent=$.label;const Ae=document.createElement("small");Ae.textContent=Q?$.description:`${$.description} Coming soon.`,W.append(J,re,Ae),W.onclick=()=>{Q&&(t.ability=$.id,e.onChange(),Xe())},g.set($.id,W),p.append(W)}const _=document.createElement("p");_.className="setup-disabled",_.textContent="ABILITIES DISABLED FOR THIS MATCH",n.append(p,_);const x=document.createElement("div");x.className="setup-section",x.textContent="PRESET",n.append(x);const m=document.createElement("div");m.className="preset-grid";const S=new Map;for(const $ of xT){const Q=document.createElement("button");Q.type="button",Q.className="preset-card",Q.title=$.description,Q.textContent=$.label,Q.onclick=()=>{t.rules=Qr({...sn,...$.rules}),Se(),e.onChange(),Xe()},S.set($.id,Q),m.append(Q)}n.append(m);const y=a(o("CLOCK"),[[5,"5 MIN"],[10,"10 MIN"],[20,"20 MIN"],[0,"ENDLESS"]],()=>t.rules.clockMinutes,$=>{t.rules.clockMinutes=$}),M=o("LIVES"),R=a(M,[[1,"1"],[3,"3"],[5,"5"],[0,"UNLIMITED"]],()=>t.rules.lives,$=>{t.rules.lives=$}),C=o("OBJECTIVE"),P=[["standard",Kl.standard],["capture",Kl.capture],["score",Kl.score]],D=new Map;for(const[$,Q]of P){const W=document.createElement("button");W.type="button",W.className="setup-chip",W.textContent=Q,W.onclick=()=>{t.rules.objective=$,$!=="standard"&&(t.rules.clockMinutes=0),e.onChange(),Xe()},D.set($,W),C.append(W)}const E=o("KILL TARGET"),b=a(E,[[10,"10"],[25,"25"],[50,"50"]],()=>t.rules.killTarget,$=>{t.rules.killTarget=$}),I=a(o("HAZARD"),[["random","RANDOM"],["storm","ION STORM"],["volcano","VOLCANO"],["calm","CALM"]],()=>t.rules.hazard,$=>{t.rules.hazard=$}),F=a(o("METEORS"),[["on","ON"],["off","OFF"],["frequent","FREQUENT"]],()=>t.rules.meteors,$=>{t.rules.meteors=$}),w=a(o("AIR SUPPORT"),[["full","FULL"],["ground","GROUND WAR"]],()=>t.rules.air,$=>{t.rules.air=$}),L=o("ABILITIES"),U=a(L,[[1,"ENABLED"],[0,"DISABLED"]],()=>t.rules.abilities?1:0,$=>{t.rules.abilities=$===1}),G=a(o("REWARDS"),[[1,"ENABLED"],[0,"DISABLED"]],()=>t.rules.rewards?1:0,$=>{t.rules.rewards=$===1}),K=a(o("AI PRESSURE"),[["low","LOW"],["normal","NORMAL"],["high","HIGH"]],()=>t.rules.ai,$=>{t.rules.ai=$});if(e.host){const $=o("PLAYER CAPACITY"),Q=Math.max(2,e.minCapacity??2);t.capacity=Math.max(Q,t.capacity);const W=document.createElement("select");for(let J=Q;J<=8;J++){const re=document.createElement("option");re.value=String(J),re.textContent=String(J),W.append(re)}if(W.value=String(t.capacity),W.onchange=()=>{t.capacity=Number(W.value),e.onChange()},$.append(W),e.showName!==!1){const J=o("NAME"),re=document.createElement("input");re.type="text",re.maxLength=24,re.value=t.name,re.placeholder="PILOT",re.oninput=()=>{t.name=re.value,e.onChange()},J.append(re)}}const V=document.createElement("div");V.className="setup-footer";const ie=document.createElement("button");ie.type="button",ie.textContent="BACK",ie.onclick=e.onBack;const te=document.createElement("button");te.type="button",te.className="primary",te.textContent=e.launchLabel,te.onclick=e.onLaunch;const fe=document.createElement("div");if(fe.className="setup-actions",e.onOptions){const $=document.createElement("button");$.type="button",$.textContent="OPTIONS",$.onclick=e.onOptions,fe.append($)}fe.append(ie,te),V.append(fe),n.append(V),e.extra&&n.insertBefore(e.extra,V);function Se(){t.mode!=="tdm"&&t.rules.objective==="capture"&&(t.rules.objective="standard"),t.mode==="coop"&&t.rules.objective!=="standard"&&(t.rules.objective="standard"),t.mode==="coop"&&t.rules.lives===3&&(t.rules.lives=5)}function Xe(){l(),f(),y(),R(),b(),I(),F(),w(),U(),G(),K();for(const[Q,W]of g)W.classList.toggle("selected",Q===t.ability);p.hidden=!t.rules.abilities,u.hidden=!t.rules.abilities,_.hidden=t.rules.abilities;const $=t.rules.objective;for(const[Q,W]of D){const J=Q==="standard"||Q==="capture"&&t.mode==="tdm"||Q==="score"&&t.mode!=="coop";W.hidden=!J,W.classList.toggle("active",Q===$)}E.parentElement.hidden=t.rules.objective!=="score",M.parentElement.hidden=t.mode==="tdm";for(const[Q,W]of S)W.hidden=Q==="team-control"&&t.mode!=="tdm"||Q==="score-race"&&t.mode==="coop";r.textContent=[o2[t.mode],$o[t.map].label,...Y0(t.rules)].join(" · ")}return Se(),Xe(),n}function a2(t){const e=document.createElement("label"),n=document.createElement("span");n.textContent="NAME";const i=document.createElement("input");return i.type="text",i.maxLength=24,i.value=t,i.placeholder="PILOT",i.spellcheck=!1,e.append(n,i),{label:e,input:i}}function Cp(){let t="",e="",n="";try{t=localStorage.getItem("vectorzone-turn")||"",e=localStorage.getItem("vectorzone-turn-user")||"",n=localStorage.getItem("vectorzone-turn-pass")||""}catch{}const i=document.createElement("details");i.className="mp-turn";const s=document.createElement("summary");s.textContent="TURN / RELAY (OPTIONAL)";const r=document.createElement("div");r.className="mp-row",r.style.gridTemplateColumns="1.4fr 0.8fr 0.8fr";const o=(f,u,p,g)=>{const _=document.createElement("label"),x=document.createElement("span");x.textContent=f;const m=document.createElement("input");return m.type=f==="PASS"?"password":"text",m.value=u,m.placeholder=p,m.spellcheck=!1,_.append(x,m),g.append(_),m},a=o("TURN URL",t,"turns:turn.example.com:5349?transport=tcp",r),c=o("USER",e,"vz",r),l=o("PASS",n,"secret",r),d=document.createElement("p");return d.className="mp-note",d.textContent="Self-hosted TURN is shared in the join link/QR. Leave blank to use the public dev relay.",i.append(s,r,d),{box:i,params:f=>{const u=a.value.trim(),p=c.value.trim(),g=l.value;if(!(!u||!p||!g)){f.searchParams.set("turn",u),f.searchParams.set("turnUser",p),f.searchParams.set("turnPass",g);try{localStorage.setItem("vectorzone-turn",u),localStorage.setItem("vectorzone-turn-user",p),localStorage.setItem("vectorzone-turn-pass",g)}catch{}}}}}function wp(t){const e=t.trim().slice(0,24)||"PILOT";try{localStorage.setItem("vectorzone-mp-name",e)}catch{}return e}function c2(t,e,n,i){const s=document.createElement("div");s.id="start-menu";const r=document.createElement("div");r.className="menu-panel",s.append(r);let o="solo",a=2,c="lobby",l="PILOT";try{l=localStorage.getItem("vectorzone-mp-name")||l}catch{}let d=l;const f=()=>e(t),u=()=>{const x=document.createElement("div"),m=document.createElement("h1");m.textContent="VECTORZONE";const S=document.createElement("p");S.className="menu-sub",S.textContent="V1.0 · SOLO, HOST, OR JOIN",x.append(m,S);const y=document.createElement("div");y.className="mode-row intent-row";const M=new Map;for(const[E,b]of[["solo","SOLO"],["host","HOST"],["join","JOIN"]]){const I=document.createElement("button");I.type="button",I.className="mode-card",I.textContent=b,I.onclick=()=>{o=E,c="lobby",g()},M.set(E,I),y.append(I)}if(x.append(y),o==="join"){const E=document.createElement("div");E.className="join-block";const b=document.createElement("label"),I=document.createElement("span");I.textContent="JOIN CODE";const F=document.createElement("input");F.type="text",F.maxLength=8,F.placeholder="ABCDE",F.spellcheck=!1,b.append(I,F);const w=a2(d);E.append(b,w.label);const L=Cp(),U=document.createElement("button");U.type="button",U.className="primary wide",U.textContent="JOIN ONLINE",U.onclick=()=>{const G=F.value.trim().toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8);if(G.length<4){F.focus();return}d=wp(w.input.value);const K=new URL(window.location.href);K.search="",K.searchParams.set("webrtc","join"),K.searchParams.set("code",G),K.searchParams.set("name",d),K.searchParams.set("players",String(a)),K.searchParams.set("mode",t.mode),K.searchParams.set("map",t.map),K.searchParams.set("ability",t.ability),K.searchParams.set("rules",vi(t.rules)),L.params(K),window.location.assign(K.toString())},E.append(U,L.box),x.append(E)}else{const E=document.createElement("div");E.className="mode-row";const b=new Map;for(const[w,L]of[["ffa","FFA"],["tdm","TDM"],["coop","CO-OP SURVIVAL"]]){const U=document.createElement("button");U.type="button",U.className="mode-card",U.textContent=L,U.onclick=()=>{t.mode=w,w==="coop"&&t.rules.lives===3&&(t.rules.lives=5),w==="coop"&&t.rules.objective!=="standard"&&(t.rules.objective="standard"),w!=="tdm"&&t.rules.objective==="capture"&&(t.rules.objective="standard"),f(),g()},b.set(w,U),E.append(U)}for(const[w,L]of b)L.classList.toggle("active",t.mode===w);x.append(E);const I=document.createElement("div");I.className="mode-row map-row";for(const w of sf){const L=document.createElement("button");L.type="button",L.className="mode-card",L.textContent=$o[w].label,L.classList.toggle("active",t.map===w),L.onclick=()=>{t.map=w,f(),g()},I.append(L)}x.append(I);const F=document.createElement("button");F.type="button",F.className="primary wide",F.textContent="NEXT: MATCH SETUP",F.onclick=()=>{c="setup",g()},x.append(F)}const R=document.createElement("p");R.className="menu-hint",R.textContent=`${Cn(t.bindings.forward)}${Cn(t.bindings.left)}${Cn(t.bindings.back)}${Cn(t.bindings.right)} DRIVE · ${Cn(t.bindings.pitchUp)}${Cn(t.bindings.pitchDown)}${Cn(t.bindings.turretLeft)}${Cn(t.bindings.turretRight)} AIM · ${Cn(t.bindings.fire)} FIRE · ${Cn(t.bindings.deploy)} DEPLOY`,x.append(R);const C=document.createElement("div");C.className="menu-footer";const P=document.createElement("span");P.textContent=o==="join"?"ONLINE MULTIPLAYER · WEBRTC":`MODE: ${t.mode==="coop"?"CO-OP SURVIVAL":t.mode.toUpperCase()} · MAP: ${$o[t.map].label}`;const D=document.createElement("button");return D.type="button",D.textContent="OPTIONS",D.onclick=i,C.append(P,D),x.append(C),x},p=()=>{const x={mode:t.mode,map:t.map,ability:t.ability,rules:{...t.rules},capacity:a,name:d},m=o==="host"?Cp():null;return vg(x,{host:o==="host",launchLabel:o==="host"?"CREATE LOBBY":"START MATCH",onBack:()=>{c="lobby",g()},onOptions:i,extra:m?.box,onChange:()=>{t.mode=x.mode,t.map=x.map,t.ability=x.ability,t.rules=x.rules,a=x.capacity,d=x.name,f()},onLaunch:()=>{if(t.mode=x.mode,t.map=x.map,t.ability=x.ability,t.rules=x.rules,a=x.capacity,d=x.name,f(),o==="solo"){n();return}const S=wp(x.name),y=new URL(window.location.href);y.search="",y.searchParams.set("webrtc","host");const M="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let R="";for(let C=0;C<5;C++)R+=M[Math.floor(Math.random()*M.length)];y.searchParams.set("code",R),y.searchParams.set("name",S),y.searchParams.set("players",String(x.capacity)),y.searchParams.set("mode",x.mode),y.searchParams.set("map",x.map),y.searchParams.set("ability",x.ability),y.searchParams.set("rules",vi(x.rules)),m?.params(y),window.location.assign(y.toString())}})};function g(){r.replaceChildren(),c==="setup"&&o!=="join"?r.append(p()):r.append(u())}return new MutationObserver(()=>{const x=r.querySelectorAll(".intent-row .mode-card"),m=["solo","host","join"];x.forEach((S,y)=>S.classList.toggle("active",m[y]===o))}).observe(r,{childList:!0,subtree:!0}),g(),s}function On(t,e,n){return t+(e-t)*n}function Pp(t,e,n){const i=Math.atan2(Math.sin(e-t),Math.cos(e-t));return t+i*n}function l2(t){let e;return t.kind==="turret"?(e=v0(t.id,t.team,t.x,t.z,t.heading),e.dormant=!1):t.kind==="player"?e=Mr(t.id,t.x,t.z,t.heading,t.team,!0):e=jd(t.id,t.kind,t.x,t.z,t.heading,t.team,t.human),e.spawnTick=-1e3,e}function $l(t,e){e.reset&&(t.size.x=e.reset.size[0],t.size.y=e.reset.size[1],t.size.z=e.reset.size[2],t.cells=e.reset.cells.map(n=>n?{type:n.type,hp:n.hp}:null),t.rev++)}function u2(t,e){if(e.kind==="tank"){const i=t.tanks.find(r=>r.id===e.id);if(!i)return;const s=e.part==="turret"?i.turret:i.hull;if(e.reset){$l(s,e);return}for(const r of e.changes??[])s.cells[r.index]=r.remove?null:r.type?{type:r.type,hp:r.hp??1}:s.cells[r.index];s.rev++;return}let n=t.structures.find(i=>i.id===e.id);if(!n&&e.structure&&e.reset){const i={size:{x:1,y:1,z:1},cells:[],rev:0};$l(i,e),n={id:e.id,kind:e.structure.kind,x:e.structure.x,z:e.structure.z,grid:i},t.structures.push(n);return}if(n){if(e.reset){$l(n.grid,e);return}for(const i of e.changes??[])n.grid.cells[i.index]=i.remove?null:i.type?{type:i.type,hp:i.hp??1}:n.grid.cells[i.index];n.grid.rev++}}function d2(t,e,n={}){const i=n.previous??null,s=n.alpha??1,r=n.localTankId,o=i?new Map(i.tanks.map(u=>[u.id,u])):null;t.tick=e.tick,t.phase=e.phase,t.teamScores=[e.teamScores[0],e.teamScores[1]],t.matchWinner=e.matchWinner,t.stormUntil=e.stormUntil,t.volcano.state=e.volcanoState,t.wave=e.wave,t.waveState=e.waveState,t.captures=e.captures.map(u=>({...u}));const a=new Map,c=new Set;for(const u of e.tanks){c.add(u.id),a.set(u.id,u.kind);let p=t.tanks.find(S=>S.id===u.id);const g=p?p.mpKind:void 0,_=p!==void 0&&!p.alive&&u.alive;if(!p||g!==u.kind||_){p=l2(u),p.mpKind=u.kind,!u.human&&u.kind!=="player"&&t.brains.set(u.id,qc(u.kind));const S=t.tanks.findIndex(y=>y.id===u.id);S>=0?t.tanks[S]=p:t.tanks.push(p)}const x=o?.get(u.id),m=x&&x.alive&&u.alive&&u.id!==r?s:1;p.x=x?On(x.x,u.x,m):u.x,p.z=x?On(x.z,u.z,m):u.z,p.heading=x?Pp(x.heading,u.heading,m):u.heading,p.speed=u.speed,p.turretYaw=x?Pp(x.turretYaw,u.turretYaw,m):u.turretYaw,p.gunPitch=x?On(x.gunPitch,u.gunPitch,m):u.gunPitch,p.alive=u.alive}t.tanks=t.tanks.filter(u=>c.has(u.id));const l=i?new Map(i.missiles.map(u=>[u.id,u])):null;t.missiles=e.missiles.map(u=>{const p=l?.get(u.id),g=p?On(p.x,u.x,s):u.x,_=p?On(p.y,u.y,s):u.y,x=p?On(p.z,u.z,s):u.z;return{id:u.id,pos:[g,_,x],dir:[u.dirX,u.dirY,u.dirZ],speed:0,age:0,maxAge:1e9,alive:!0,targetKind:u.targetKind,targetId:u.targetId,owner:u.owner,mode:u.mode,acquireRange:0,scale:u.scale,tracking:!1,turnRate:0,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:0}});const d=i?new Map(i.shells.map(u=>[u.id,u])):null;t.shells=e.shells.map(u=>{const p=d?.get(u.id);return{id:u.id,owner:u.owner,pos:p?[On(p.x,u.x,s),On(p.y,u.y,s),On(p.z,u.z,s)]:[u.x,u.y,u.z],dir:[u.dirX,u.dirY,u.dirZ],budget:1,alive:!0}}),e.mines&&(t.mines=e.mines.map(u=>({id:u.id,owner:u.owner,x:u.x,z:u.z,armedTick:0,untilTick:u.untilTick,armed:u.armed}))),e.caltrops&&(t.caltrops=e.caltrops.map(u=>({id:u.id,owner:u.owner,x:u.x,z:u.z,radius:u.radius,untilTick:u.untilTick}))),t.fences=e.fences.map(u=>({id:u.id,owner:u.owner,ax:u.ax,az:u.az,bx:u.bx,bz:u.bz,pylonA:0,pylonB:0,height:u.height,kind:u.kind,charges:u.charges,untilTick:u.untilTick,passTeam:u.passTeam})),t.drones=e.drones.map(u=>({id:u.id,team:u.team,baseTeam:u.team,stage:0,x:u.x,y:u.y,z:u.z,dirX:u.dirX,dirZ:u.dirZ,hp:1,alive:u.alive,active:u.active,cooldown:0,angle:0,orbitDir:1,targetId:null})),t.telegraphs=e.telegraphs.map(u=>({x:u.x,z:u.z,impactTick:u.impactTick,radius:u.radius,kind:u.kind,ownerId:u.ownerId,sx:u.sx,sy:u.sy,sz:u.sz,startTick:u.startTick})),t.lavaPools=e.lavaPools.map(u=>({x:u.x,z:u.z,radius:u.radius,markerRadius:u.markerRadius,untilTick:u.untilTick}));const f=i?.bomber??null;t.bomber=e.bomber?{id:e.bomber.id,pos:f?.id===e.bomber.id?[On(f.x,e.bomber.x,s),On(f.y,e.bomber.y,s),On(f.z,e.bomber.z,s)]:[e.bomber.x,e.bomber.y,e.bomber.z],dir:[e.bomber.dirX,0,e.bomber.dirZ],speed:0,hp:1,alive:e.bomber.alive,nextBomb:1e9,targetId:0,owner:e.bomber.owner??void 0,playerControlled:e.bomber.playerControlled,runUntilTick:e.bomber.runUntilTick}:null,t.bomberAim=e.bomber&&e.bomber.aimX!==null&&e.bomber.aimZ!==null?{x:e.bomber.aimX,z:e.bomber.aimZ}:null;for(const u of e.players)u.ability?t.abilities.set(u.id,{...u.ability}):t.abilities.delete(u.id);for(const u of e.gridDeltas)u2(t,u);t.events=e.events,w0(t);for(const u of e.players)u.threat?t.threats.set(u.id,{tick:u.threat.tick,from:u.threat.from}):t.threats.delete(u.id),u.lastHitSource?t.lastHitSource.set(u.id,u.lastHitSource):t.lastHitSource.delete(u.id);return new Map(e.tanks.map(u=>[u.id,u.status]))}class PR{connected=!1;playerId=0;started=!1;lobby=null;latest=null;previous=null;latestAt=0;intervalMs=1e3/60;events=[];seq=0;lastSentAt=0;pendingCommand=null;onWelcome=null;onLobby=null;onStarted=null;onRematch=null;onRehost=null;onClose=null;onError=null;connectionInfo(){return Promise.resolve(null)}rematch(){}setReady(e){}selectAbility(e){}rehost(e){}resetSession(){this.connected=!1,this.started=!1,this.lobby=null,this.latest=null,this.previous=null,this.events=[],this.pendingCommand=null,this.lastSentAt=0}receiveSnapshot(e){const n=performance.now();if(this.latest){const i=e.tick-this.latest.tick;i>0&&(this.intervalMs=Math.max(8,Math.min(200,i*1e3/60))),this.previous=this.latest}this.latest=e,this.latestAt=n,this.events.push(...e.events)}handleMessage(e){if(e.type==="welcome"){if(e.protocol!==hA){this.onError?.("PROTOCOL MISMATCH"),this.closeRaw();return}this.connected=!0,this.playerId=e.playerId,this.onWelcome?.(e.playerId)}else e.type==="lobby"?(this.lobby=e.lobby,this.onLobby?.(e.lobby)):e.type==="started"?(this.started=!0,this.onStarted?.()):e.type==="rematch"?this.onRematch?.():e.type==="rehost"?this.onRehost?.({mode:e.mode,map:e.map,ability:e.ability,players:e.players,rules:e.rules}):e.type==="snapshot"?this.receiveSnapshot(e.snapshot):e.type==="error"&&this.onError?.(e.message)}consume(){if(!this.latest)return null;const e=this.latest,n=this.events,i=this.previous?Math.max(0,Math.min(1,(performance.now()-this.latestAt)/this.intervalMs)):1;return this.events=[],{snapshot:e,previous:this.previous,alpha:i,events:n}}sendCommand(e){if(!this.connected)return;const n=this.pendingCommand,i={...e,firePressed:e.firePressed||n?.firePressed===!0,deployPressed:e.deployPressed||n?.deployPressed===!0,selfDestruct:e.selfDestruct||n?.selfDestruct===!0,artilleryFire:e.artilleryFire||n?.artilleryFire===!0,artilleryCancel:e.artilleryCancel||n?.artilleryCancel===!0,powerup:e.powerup??n?.powerup,aiOrder:e.aiOrder??n?.aiOrder};this.pendingCommand=i;const s=performance.now();s-this.lastSentAt<1e3/60||(this.lastSentAt=s,this.pendingCommand=null,this.seq++,this.sendRaw(JSON.stringify({type:"input",seq:this.seq,command:i})))}}function Lp(t,e){return e<=0?0:Math.max(0,Math.min(1,t/e))}function f2(t){const e=Pc(t);return{hull:Lp(Vn(t.hull,"hull")+Vn(t.turret,"hull"),t.maxHp.hull),core:Lp(Vn(t.hull,"core"),t.maxHp.core),drive:e.drive,weapon:e.weapon}}function _g(t,e=0){return t.filter(n=>n.id!==e&&n.alive).sort((n,i)=>n.id-i.id)}function h2(t,e,n){if(t.length===0)return null;const i=t.findIndex(r=>r.id===e),s=i<0?0:(i+n+t.length)%t.length;return t[s].id}function p2(t,e){return e==="super"?"SUPERTANK":`LIGHT TANK ${t.id}`}function m2(t,e,n){if(n==="airburst")return 0;const i=Math.max(14,e*3.5);if(t>=i)return 0;const s=1-t/i;return Math.min(.85,s*(.25+e*.07))}function g2(t){return t<5?(1-t/5)*.18:0}const x2=900,v2=1400,_2=2200;function M2(t){return t.cause==="selfDestruct"||t.source==="selfDestruct"?t.by!==null?t.killerKind==="super"?`SUPERTANK AI-${t.by}`:`AI-${t.by}`:"SELF-DESTRUCT":t.source==="missile"?"MISSILE":t.source==="bomb"?"BOMBER":t.source==="volcano"?"VOLCANO":t.source==="meteor"?"METEOR":t.source==="artillery"?"ARTILLERY":t.source==="crush"?"CRUSHED":t.source==="ammo"?"AMMO EXPLOSION":t.source==="mine"?"MINE":t.source==="caltrops"?"CALTROPS":t.source==="drone"?"BASE DRONE":t.by!==null?t.killerKind==="super"?`SUPERTANK AI-${t.by}`:`AI-${t.by}`:"THE ZONE"}function y2(t,e,n,i){return{stage:"explosion",startedAt:t,pos:[...e],killerId:n,bomberId:i}}function S2(t,e,n){const i=e-t.startedAt;if(t.stage==="explosion"){const s=t.killerId!==null&&n;if(i>=(s?x2:_2))return{...t,stage:s?"killer":"spectator",startedAt:e}}else if(t.stage==="killer"&&(!n||i>=v2))return{...t,stage:"spectator",startedAt:e};return t}const hf=3800939,nt=new UE({antialias:!0});nt.setPixelRatio(Math.min(window.devicePixelRatio,2));nt.setSize(window.innerWidth,window.innerHeight);nt.info.autoReset=!1;document.body.appendChild(nt.domElement);const Ze=new Uv;Ze.background=new Je(0);Ze.fog=new Ud(0,60,260);const To=Ze.fog,Fe=new Gn(60,window.innerWidth/window.innerHeight,.1,2e3),$a=new O,Za=new O,mo=new O,dt={x:.5,y:.5,distance:0,hit:!1,moon:!1,active:!1,missFrames:0,moonFrames:0};function E2(t,e){const n=fd-t[0],i=hd-t[1],s=pd-t[2],r=n*e[0]+i*e[1]+s*e[2];if(r<=0)return!1;const o=t[0]+e[0]*r-fd,a=t[1]+e[1]*r-hd,c=t[2]+e[2]*r-pd,l=xg+5;return o*o+a*a+c*c<=l*l}const Fo=document.getElementById("stats"),pf=new qn({color:0,side:hn}),Zo=ot(hf,2.7),vc=ot(3800939,2.7),go=ot(16729139,2.7),b2=ot(1534772,2.4),T2=ot(8002070,2.4),Mg=ot(hf,1.6),yg=ot(hf,2),A2=ot(16755251,2.8,{fog:!1}),R2=new qn({color:16739115,fog:!1,depthWrite:!1}),C2=ot(16729139,2),Sg=ot(3531007,2),w2=ot(1923690,1.4,{transparent:!0,opacity:.55}),ve=UA(),Zt=MA(ve.volMaster,ve.volSfx),pt=new URLSearchParams(window.location.search);let Jc=pt.get("perf")==="1";const bt=pt.get("demo")==="1"||pt.get("ai")==="1",P2=Math.max(1,Math.min(10,Number(pt.get("minutes")??5)||5)),L2=Math.round(P2*60*rf),D2=pt.get("seed")?Math.abs(Math.floor(Number(pt.get("seed"))||0))>>>0:11827170,Eg=t=>t==="maze"?"maze":t==="battleground"?"battleground":"classic",I2=Eg(pt.get("map")),Dp=pt.get("rules");Dp&&(ve.rules=q0(Dp));const k2=pt.get("mode")==="tdm"?"tdm":pt.get("mode")==="coop"?"coop":"ffa";bt&&(ve.map=I2,ve.mode=k2,ve.ability="mines",ve.director=!0,ve.directorFirstPerson=!1);const _i=pt.get("webrtc"),Xn=(pt.get("code")||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8),bg=!bt&&(_i==="host"||_i==="join")&&Xn.length>=4,jo=Xn||"LOBBY",ws=pt.get("mode")==="tdm"?"tdm":pt.get("mode")==="coop"?"coop":"ffa",Ps=Math.max(2,Math.min(8,Number(pt.get("players")??2)||2)),Ls=Eg(pt.get("map")),ja=pt.get("ability"),zr=ja==="scanner"||ja==="shield"||ja==="caltrops"?ja:"mines",Ds=q0(pt.get("rules")),Ip=(pt.get("turn")??"").split(",").map(t=>t.trim()).filter(Boolean),kp=pt.get("turnUser")??"",zp=pt.get("turnPass")??"",z2=Ip.length&&kp&&zp?{urls:Ip,username:kp,credential:zp}:void 0,Tg=pt.get("seed")?Math.abs(Math.floor(Number(pt.get("seed"))||0))>>>0:pA(Xn||jo),U2=pt.get("seed")?Math.abs(Math.floor(Number(pt.get("seed"))||0))>>>0:Math.floor(Math.random()*4294967295)>>>0,Up=(pt.get("name")||`PILOT ${Math.floor(Math.random()*900+100)}`).slice(0,24),N2=(()=>{try{const t="vectorzone-peer-token";let e=sessionStorage.getItem(t);return e||(e=crypto.randomUUID?.()??`${Date.now()}-${Math.random().toString(36).slice(2)}`,sessionStorage.setItem(t,e)),e}catch{return`${Date.now()}-${Math.random().toString(36).slice(2)}`}})(),k=bg?Yl(Tg,Ls,zr,ws,{humanCount:Ps,ffaEdgeSpawns:ws!=="tdm",rules:Ds}):bt?Yl(D2,ve.map,ve.ability,ve.mode,{humanCount:1,ffaEdgeSpawns:!0,matchTicks:L2,rules:ve.rules}):Yl(U2,ve.map,ve.ability,ve.mode,{denseForest:ve.map==="classic",ffaEdgeSpawns:!0,rules:ve.rules});if(bt&&ve.mode==="ffa"){k.lives=999;const t=k.players.get(0);t&&(t.lives=999)}const Np=bt?qc("slow"):null;let de=k.tanks[0],Ge=0,He=null,Hn=null,Ss=null,di=null,Ja=null,Fp=new Set,xo=-1,dn=null,_c=!1,Bn=new Map,Bt=null,Ao=0,Op=-1,kc=null,md=!1;const gr=new Map;function gd(t){return Jr(t,[0,ue,t.turret.size.z/2*ue+.15])}function F2(){if(!kc)return null;const t=gd(de),e={...de,...kc},n=gd(e);return[t[0]-n[0],t[1]-n[1],t[2]-n[2]]}let Hp="",Ur=null,ts="",vo="",ln=null,Dn=null,Ro=null,_o=null,Bp=0,Zl=!1;function xd(t){Bt={x:t.x,z:t.z,heading:t.heading,speed:t.speed,turretYaw:t.turretYaw,gunPitch:t.gunPitch},Ao=0}function zc(t,e){return Math.atan2(Math.sin(t-e),Math.cos(t-e))}let ns=1;const Rt={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},Gt={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},Gp={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},qe={x:0,y:0,z:0},Zn=t=>t,yn=(t,e)=>t+(e-t)*ns,Vp=(t,e)=>t+zc(e,t)*ns;function O2(t){for(const e of t.tanks){if(!e.alive)continue;const n=Zn(e);n._px=e.x,n._pz=e.z,n._ph=e.heading,n._pt=e.turretYaw,n._pg=e.gunPitch}for(const e of t.shells){const n=Zn(e);n._px=e.pos[0],n._py=e.pos[1],n._pz=e.pos[2]}for(const e of t.defenseShots){const n=Zn(e);n._px=e.pos[0],n._py=e.pos[1],n._pz=e.pos[2]}for(const e of t.missiles){const n=Zn(e);n._px=e.pos[0],n._py=e.pos[1],n._pz=e.pos[2]}if(t.bomber){const e=Zn(t.bomber);e._px=t.bomber.pos[0],e._py=t.bomber.pos[1],e._pz=t.bomber.pos[2]}for(const e of t.drones){const n=Zn(e);n._px=e.x,n._py=e.y,n._pz=e.z}for(const e of t.chunks){const n=Zn(e);n._px=e.pos[0],n._py=e.pos[1],n._pz=e.pos[2],n._pa=e.angle}}function dr(t,e){const n=Zn(t);if(He||n._px===void 0||ns>=1){e.x=t.x,e.z=t.z,e.heading=t.heading,e.turretYaw=t.turretYaw,e.gunPitch=t.gunPitch;return}e.x=yn(n._px,t.x),e.z=yn(n._pz,t.z),e.heading=Vp(n._ph,t.heading),e.turretYaw=Vp(n._pt,t.turretYaw),e.gunPitch=yn(n._pg,t.gunPitch)}function Mo(t,e){const n=Zn(t);if(He||n._px===void 0||ns>=1){e.x=t.pos[0],e.y=t.pos[1],e.z=t.pos[2];return}e.x=yn(n._px,t.pos[0]),e.y=yn(n._py,t.pos[1]),e.z=yn(n._pz,t.pos[2])}function H2(t,e){if(!e.alive){xd(e);return}const n=e.x-t.x,i=e.z-t.z,s=Math.hypot(n,i),r=zc(e.heading,t.heading),o=zc(e.turretYaw,t.turretYaw),a=e.gunPitch-t.gunPitch;if(s>5||Math.abs(r)>1.2){xd(e);return}(s>.6||Math.abs(r)>.3)&&(t.x+=n*.35,t.z+=i*.35,t.heading+=r*.35,t.speed+=(e.speed-t.speed)*.35),Math.abs(o)>.25&&(t.turretYaw+=o*.35),Math.abs(a)>.15&&(t.gunPitch+=a*.35)}function Ag(){if(!di)return;if(md){di.textContent="RECONNECTING…",xo=-1;return}if(!Ss){di.textContent="CONNECTING…",xo=-1;return}if(Ss.countdownEndsAt){const n=Math.max(0,Ss.countdownEndsAt-Date.now()),i=Math.ceil(n/1e3);i>0&&i<=3&&i!==xo&&(xo=i,Zt.ui("countdown")),di.textContent=n>0?`STARTING IN ${(n/1e3).toFixed(1)}S`:"STARTING…";return}xo=-1;const t=Ss.players.length;if(t<2){di.textContent="WAITING FOR PLAYERS";return}const e=Ss.ready.length;di.textContent=e<t?`${e} / ${t} READY`:"READY"}async function B2(){const t=`webrtc|${Xn}|${Ps}|${Ls}|${zr}|${vi(Ds)}`;if(Hp===t&&Ur){ln&&(ln.src=Ur,ln.alt=`JOIN ${Xn}`,ln.classList.remove("mp-qr-loading")),Ro&&(Ro.value=ts);return}if(vo!==t){vo=t,ln&&(ln.classList.add("mp-qr-loading"),ln.alt="BUILDING QR…");try{const e=new URL(window.location.href);e.search="",e.searchParams.set("webrtc","join"),e.searchParams.set("code",Xn),e.searchParams.set("players",String(Ps)),e.searchParams.set("mode",ws),e.searchParams.set("map",Ls),e.searchParams.set("ability",zr),e.searchParams.set("rules",vi(Ds));for(const s of["turn","turnUser","turnPass","relay"]){const r=pt.get(s);r&&e.searchParams.set(s,r)}ts=e.toString(),Ro&&(Ro.value=ts);const{renderJoinQr:n}=await ym(async()=>{const{renderJoinQr:s}=await import("./qr-BPPBriOl.js");return{renderJoinQr:s}},[],import.meta.url),i=n(ts);if(vo!==t)return;Hp=t,Ur=i,ln&&(ln.src=i,ln.alt=`JOIN ${Xn}`,ln.classList.remove("mp-qr-loading")),Dn&&(Dn.textContent=`SCAN TO JOIN · ${Xn}`)}catch{Dn&&(Dn.textContent="QR UNAVAILABLE"),ln&&(ln.classList.remove("mp-qr-loading"),ln.alt="QR UNAVAILABLE")}finally{vo===t&&(vo="")}}}async function G2(){if(!Ur)return;try{if(navigator.clipboard?.write&&typeof ClipboardItem<"u"){const e=await(await fetch(Ur)).blob();await navigator.clipboard.write([new ClipboardItem({"image/png":e})]),Dn&&(Dn.textContent="QR IMAGE COPIED");return}}catch{}const t=document.createElement("a");t.href=Ur,t.download=`vectorzone-${jo}.png`,t.click(),Dn&&(Dn.textContent="QR IMAGE DOWNLOADED")}async function V2(){if(ts)try{await navigator.clipboard.writeText(ts),Dn&&(Dn.textContent="JOIN LINK COPIED")}catch{Dn&&(Dn.textContent=ts)}}function W2(){if(!dn)return;const t=[...Bn.values()].sort((s,r)=>r.score-s.score||r.kills-s.kills||s.id-r.id);dn.replaceChildren();const e=document.createElement("h2");e.textContent=`FFA ROOM ${jo}`;const n=document.createElement("div");n.className="mp-score-head",n.textContent="PLAYER · SCORE · K / D · STREAK · PWR";const i=document.createElement("ol");i.className="mp-score-list";for(const s of t){const r=document.createElement("li"),o=document.createElement("i");o.style.background=`#${s.color.toString(16).padStart(6,"0")}`;const a=document.createElement("span");a.className="mp-score-name",a.textContent=s.id===Ge?`${s.name} (YOU)`:s.name;const c=document.createElement("span");c.textContent=String(s.score).padStart(6,"0");const l=document.createElement("span");l.textContent=`${s.kills} / ${s.deaths}`;const d=document.createElement("span");d.textContent=s.streak>0?`x${s.streak}`:"—";const f=document.createElement("span");f.className="mp-score-tokens";const u=[s.powerups.missile&&"M",s.powerups.supertank&&"S",s.powerups.bomber&&"B",s.powerups.artillery&&"A"].filter(Boolean).join("");f.textContent=u||"—",r.append(o,a,c,l,d,f),i.append(r)}dn.append(e,n,i)}let Wp=new Map,ui=null,Xp=null,ut=null,Mc=null;function yr(t,e=Zo,n="silhouette"){const i=df(t,n),s=new Ut(i.faces,pf),r=Lo(i.edges,e),o=new Ts;return o.add(s,r),{group:o,mesh:s,lines:r,rev:t.rev,grid:t,edgeStyle:n}}const Us=[];let Yr=1/0;function Qa(t,e,n=""){if(t.rev===e.rev&&t.grid===e||Yr<=0)return;const i=performance.now(),s=df(e,t.edgeStyle);t.mesh.geometry.dispose(),t.lines.geometry.dispose(),t.mesh.geometry=s.faces,Vd(t.lines,s.edges),t.rev=e.rev,t.grid=e,Qc++,Yr-=performance.now()-i,Jc&&(Us.push({label:n,size:[e.size.x,e.size.y,e.size.z],ms:performance.now()-i,t:i}),Us.length>300&&Us.shift())}function X2(t){const e={x0:0,y0:0,z0:0,x1:t.x-1,y1:t.y-1,z1:t.z-1},n=Math.max(t.x,t.y,t.z);if(n<24)return[e];const i=Math.floor(n/2),s={...e},r={...e};return t.x===n?(s.x1=i-1,r.x0=i):t.y===n?(s.y1=i-1,r.y0=i):(s.z1=i-1,r.z0=i),[s,r]}function Rg(t,e){let n=2166136261,i=!1;const s=t.size.x,r=t.size.y;for(let o=e.z0;o<=e.z1;o++)for(let a=e.y0;a<=e.y1;a++){const c=a*s+o*s*r;for(let l=e.x0;l<=e.x1;l++){const d=c+l;t.cells[d]&&(i=!0,n=Math.imul(n^d+1,16777619))}}return{sig:n|0,hasCells:i}}function q2(t,e,n,i){const s=uf(t,e,i),r=new Ut(s.faces,pf),o=Lo(s.edges,n),a=new Ts;a.add(r,o);const c=Rg(t,e);return a.visible=c.hasCells,{group:a,mesh:r,lines:o,bounds:e,sig:c.sig,edgeStyle:i}}function Cg(t,e,n=!1,i="cells"){const s=new Ts,r={x0:0,y0:0,z0:0,x1:t.size.x-1,y1:t.size.y-1,z1:t.size.z-1},o=(n?[r]:X2(t.size)).map(a=>{const c=q2(t,a,e,i);return s.add(c.group),c});return{group:s,chunks:o,rev:t.rev,grid:t}}function Y2(t,e,n){Qc++,Jc&&(Us.push({label:t,size:[e.x1-e.x0+1,e.y1-e.y0+1,e.z1-e.z0+1],ms:performance.now()-n,t:n}),Us.length>300&&Us.shift())}function K2(t,e,n){if(Yr<=0)return;const i=performance.now(),s=uf(e,t.bounds,t.edgeStyle);t.mesh.geometry.dispose(),t.lines.geometry.dispose(),t.mesh.geometry=s.faces,Vd(t.lines,s.edges),Yr-=performance.now()-i,Y2(n,t.bounds,i)}function $2(t,e,n){if(!(t.rev===e.rev&&t.grid===e)){for(const i of t.chunks){if(Yr<=0)return;const s=Rg(e,i.bounds);i.group.visible=s.hasCells,s.sig!==i.sig&&(K2(i,e,n),i.sig=s.sig)}t.rev=e.rev,t.grid=e}}const Uc=k.mode!=="ffa"?vc:Zo,Sr=yr(de.hull,Uc),_n=yr(de.turret,Uc),qp=new Map;function Yp(t){let e=qp.get(t);return e||(e=ot(t,2.4),qp.set(t,e)),e}_n.group.position.set(de.turretPivot.x,de.turretPivot.y,de.turretPivot.z);_n.group.rotation.order="YXZ";Sr.group.add(_n.group);Ze.add(Sr.group);let Qc=0;const vd=new Map,wg=t=>t==="depot"?C2:t==="scan"||t==="beacon"?Sg:Mg,Pg=t=>t==="rocks"?"cells":"silhouette";for(const t of k.structures){const e=Cg(t.grid,wg(t.kind),t.indestructible===!0,Pg(t.kind));e.group.position.set(t.x,0,t.z),Ze.add(e.group),vd.set(t.id,e)}const Lg=new qn({color:0,side:hn}),mf=ot(1931834,1.2);let Nc=new Ut(new ht,Lg),Fc=Xt(new Float32Array(6),mf);Nc.frustumCulled=!1;Fc.frustumCulled=!1;Ze.add(Nc,Fc);let Kp=-1,$p=0;const ec=new Map,Zp=ot(3800939,1.4,{transparent:!0,opacity:.4}),jp=ot(16755251,2),Z2=(()=>{const t=[],e=[0,.8,0],n=[[.62,.1,0],[0,.1,.62],[-.62,.1,0],[0,.1,-.62]];for(const i of n)t.push(e[0],e[1],e[2],i[0],i[1],i[2]);for(let i=0;i<n.length;i++){const s=n[i],r=n[(i+1)%n.length];t.push(s[0],s[1],s[2],r[0],r[1],r[2])}return new Float32Array(t)})(),tc=new Map,jl=new Map,Jp=ot(3800939,1.2,{transparent:!0,opacity:.6}),Qp=ot(3531007,1.5,{transparent:!0,opacity:.55}),Dg=ot(16726831,3.6,{transparent:!0,opacity:.8}),Ig=new qn({color:16726831,transparent:!0,opacity:.12,side:hn,depthWrite:!1,fog:!1}),_d=Xt(new Float32Array(6),Dg),Er=new Ut(new ht,Ig);Er.frustumCulled=!1;Ze.add(_d,Er);let em="",Jl=0;const kg=ot(16758861,2,{transparent:!0,opacity:.85,fog:!1}),zg=new qn({color:16758861,transparent:!0,opacity:.02,side:hn,depthWrite:!1,fog:!1}),Md=Xt(new Float32Array(6),kg),br=new Ut(new ht,zg);br.frustumCulled=!1;Ze.add(Md,br);let tm="";const nm=t=>{const e=Math.sin(t*12.9898)*43758.5453;return e-Math.floor(e)},j2=ot(3800939,2.2,{transparent:!0,opacity:.5,fog:!1}),J2=ot(16729139,2.2,{transparent:!0,opacity:.5,fog:!1}),Q2=ot(3800939,1.6,{transparent:!0,opacity:.3,fog:!1}),eR=ot(16729139,1.6,{transparent:!0,opacity:.3,fog:!1});for(const t of k.bases){const e=[];for(const r of t.stages){const o=r.radius;for(let a=0;a<48;a++){const c=a/48*Math.PI*2,l=(a+1)/48*Math.PI*2;e.push(r.x+Math.sin(c)*o,.08,r.z+Math.cos(c)*o,r.x+Math.sin(l)*o,.08,r.z+Math.cos(l)*o)}}const n=t.stages[t.stages.length-1];e.push(n.x,.08,n.z,n.x,12,n.z),e.push(n.x-1,12,n.z,n.x+1,12,n.z),e.push(n.x,12,n.z-1,n.x,12,n.z+1),Ze.add(Xt(new Float32Array(e),t.team===0?j2:J2));const i=[],s=t.repairRadius;for(let r=0;r<32;r++){const o=r/32*Math.PI*2,a=(r+1)/32*Math.PI*2;i.push(t.repairX+Math.sin(o)*s,.07,t.repairZ+Math.cos(o)*s,t.repairX+Math.sin(a)*s,.07,t.repairZ+Math.cos(a)*s)}i.push(t.repairX-1.4,.09,t.repairZ,t.repairX+1.4,.09,t.repairZ,t.repairX,.09,t.repairZ-1.4,t.repairX,.09,t.repairZ+1.4),Ze.add(Xt(new Float32Array(i),t.team===0?Q2:eR))}let Rn=0;const Yi=new Float32Array(432),Ug=ot(3531007,1.1,{transparent:!0,opacity:.5,fog:!1}),Oc=Xt(Yi,Ug);Oc.visible=!1;Ze.add(Oc);let Ql=0;const Co=new Map,nc=new Map,ic=new Map,tR=new Float32Array([-1.4,0,0,1.4,0,0,0,0,-1.4,0,0,1.4,-1.4,0,.8,0,.5,1.4,1.4,0,.8,0,.5,1.4,0,0,0,0,1,0]);let Ai=null;const nR=(()=>{const t=[];for(let n=0;n<24;n++){const i=n/24*Math.PI*2,s=(n+1)/24*Math.PI*2;t.push(Math.sin(i)*2,0,Math.cos(i)*2,Math.sin(s)*2,0,Math.cos(s)*2)}return t.push(-2.8,0,0,2.8,0,0,0,0,-2.8,0,0,2.8),new Float32Array(t)})(),iR=ot(16729139,2.4,{transparent:!0,opacity:.9,fog:!1}),Tr=Xt(nR,iR);Tr.visible=!1;Ze.add(Tr);const sR=new Float32Array([-.35,.15,0,.35,.15,0,0,.15,-.35,0,.15,.35,0,.55,0,0,-.85,0]),rR=ot(16755251,2.2,{fog:!1}),sc=new Map,oR=new Float32Array([0,0,0,0,0,-1]),aR=ot(16757575,3.2,{fog:!1}),rc=new Map,cR=zs+Ko,lR=340,uR=(()=>{const t=[],e=(n,i,s,r)=>{for(let o=0;o<r;o++){const a=o/r*Math.PI*2,c=(o+1)/r*Math.PI*2;t.push(n+Math.sin(a)*s,0,i+Math.cos(a)*s,n+Math.sin(c)*s,0,i+Math.cos(c)*s)}};e(0,0,cR,48);for(let n=0;n<4;n++){const i=n/4*Math.PI*2;e(Math.sin(i)*zs,Math.cos(i)*zs,Ko,20)}return t.push(-3,0,0,3,0,0,0,0,-3,0,0,3),new Float32Array(t)})(),Ng=ot(16755251,2.2,{transparent:!0,opacity:.9,fog:!1}),Ar=Xt(uR,Ng);Ar.visible=!1;Ze.add(Ar);const Pn={x:0,y:0,has:!1,click:!1,cancel:!1};nt.domElement.addEventListener("pointermove",t=>{Pn.x=t.clientX/window.innerWidth*2-1,Pn.y=-(t.clientY/window.innerHeight)*2+1,Pn.has=!0});nt.domElement.addEventListener("pointerdown",t=>{t.button===0&&(Pn.click=!0)});window.addEventListener("keydown",t=>{t.code==="Escape"&&(Pn.cancel=!0)});let eu=!1;const im=new $v,sm=new De,dR=new $i(new O(0,1,0),0),tu=new O;let Jo=!1;window.addEventListener("keydown",t=>{t.code==="KeyX"&&(Jo=!Jo)});const rm=new Float32Array(4096),Hc=Xt(new Float32Array(6),ot(16729139,1,{transparent:!0,opacity:.7}));Hc.visible=!1;Ze.add(Hc);const Fg=ot(1931834,.9,{transparent:!0,opacity:.5}),Ht=new Float32Array(18),yc=Xt(Ht,Fg);Ze.add(yc);const gt=IA();gt.selfDestructButton.addEventListener("click",XA);let om=-1e9;const fr=[];let am=!1;const Ki=[],cm=Math.ceil(EA/1e3*60);function Og(){if(!de.alive)return null;const t=k.threats.get(Ge);if(!t||t.from===Ge)return null;const e=k.tick-t.tick;if(e<0||e>cm)return null;const n=k.lastHitSource.get(Ge);if(n!=="shell"&&n!=="missile"&&n!=="bomb")return null;const i=k.tanks.find(a=>a.id===t.from),s=k.awareness.get(Ge)?.get(t.from),r=i?.x??s?.x,o=i?.z??s?.z;return r===void 0||o===void 0?null:{angle:RA(r-de.x,o-de.z,ff(de.heading,de.turretYaw)),progress:e/cm}}const Hg="vectorzone-scores";function fR(){try{return JSON.parse(localStorage.getItem(Hg)??"[]")}catch{return[]}}function hR(){const t=ti[ve.palette%ti.length],e=document.createElement("div");if(e.id="gameover",He&&k.mode==="tdm"){const o=k.teamScores[0],a=k.teamScores[1],c=k.matchWinner!==null,l=c?k.matchWinner:o>a?0:a>o?1:-1;e.style.color=l===1?"#ff4433":"#39ff6b";const d=document.createElement("h1");d.textContent=c?`${l===0?"GREEN":"RED"} CAPTURED ${l===0?"RED":"GREEN"} BASE`:l===0?"GREEN TEAM WINS":l===1?"RED TEAM WINS":"DRAW";const f=document.createElement("p");if(f.className="final",f.textContent=`GREEN ${o} · RED ${a}`,e.append(d,f),_i==="host"){const u=document.createElement("button");u.type="button",u.textContent="REMATCH",u.onclick=()=>He?.rematch(),e.append(u)}else{const u=document.createElement("p");u.className="hint",u.textContent="WAITING FOR HOST TO REMATCH",e.append(u)}document.body.append(e);return}if(He){const o=[...Bn.values()].sort((d,f)=>f.score-d.score||f.kills-d.kills||d.id-f.id),a=document.createElement("h1");a.textContent="MATCH COMPLETE",e.append(a);const c=document.createElement("table"),l=document.createElement("tr");for(const d of["PLAYER","SCORE","K / D","STREAK"]){const f=document.createElement("th");f.textContent=d,l.append(f)}c.append(l);for(const d of o){const f=document.createElement("tr");d.id===Ge&&(f.className="me");const u=document.createElement("td");u.textContent=d.id===Ge?`${d.name} (YOU)`:d.name;const p=document.createElement("td");p.textContent=String(d.score).padStart(6,"0");const g=document.createElement("td");g.textContent=`${d.kills} / ${d.deaths}`;const _=document.createElement("td");_.textContent=d.streak>0?`x${d.streak}`:"—",f.append(u,p,g,_),c.append(f)}if(e.append(c),_i==="host"){const d=document.createElement("button");d.type="button",d.textContent="REMATCH",d.onclick=()=>He?.rematch(),e.append(d)}else{const d=document.createElement("p");d.className="hint",d.textContent="WAITING FOR HOST TO REMATCH",e.append(d)}document.body.append(e);return}if(k.mode==="tdm"){const o=k.teamScores[0],a=k.teamScores[1],c=k.matchWinner!==null&&k.rules.objective==="capture",l=k.matchWinner!==null?k.matchWinner:o>a?0:a>o?1:-1;e.style.color=l===1?"#ff4433":"#39ff6b";const d=c?`${l===0?"GREEN":"RED"} CAPTURED ${l===0?"RED":"GREEN"} BASE`:k.rules.objective==="score"?`${l===0?"GREEN":l===1?"RED":"NOBODY"} WINS THE KILL RACE`:l===0?"GREEN TEAM WINS":l===1?"RED TEAM WINS":"DRAW";e.innerHTML=`<h1>${d}</h1><p class="final"><span style="color:#39ff6b">GREEN ${o}</span> · <span style="color:#ff4433">RED ${a}</span></p><p class="hint">PRESS R TO RESTART</p>`,document.body.append(e);return}const n=fR();n.push({score:k.score,date:new Date().toISOString().slice(0,10)}),n.sort((o,a)=>a.score-o.score);const i=n.slice(0,5);try{localStorage.setItem(Hg,JSON.stringify(i))}catch{}e.style.color=t.hud;const s=k.rules.lives>0&&k.lives<=0,r=k.mode==="coop"?s?`OVERRUN AT WAVE ${k.wave}`:`SURVIVED TO WAVE ${k.wave}`:s?"GAME OVER":"MATCH COMPLETE";e.innerHTML=`<h1>${r}</h1><p class="final">SCORE ${String(k.score).padStart(6,"0")}</p><table><tr><th>#</th><th>SCORE</th><th>DATE</th></tr>`+i.map((o,a)=>`<tr${o.score===k.score&&o.date===new Date().toISOString().slice(0,10)?' class="me"':""}><td>${a+1}</td><td>${String(o.score).padStart(6,"0")}</td><td>${o.date}</td></tr>`).join("")+'</table><p class="hint">PRESS R TO RESTART</p>',document.body.append(e)}window.addEventListener("keydown",t=>{t.code!=="KeyR"||k.phase!=="over"||(He?_i==="host"&&He.rematch():location.reload())});function pR(){const t=[0,0,2.2,0,0,-1.6,0,0,2.2,-.45,0,1.2,0,0,2.2,.45,0,1.2,0,0,2.2,0,.45,1.2,0,0,2.2,0,-.45,1.2,-.45,0,1.2,-.9,0,.2,.45,0,1.2,.9,0,.2,0,.45,1.2,0,.9,.2,0,-.45,1.2,0,-.9,.2,-.9,0,.2,-.9,0,-.7,.9,0,.2,.9,0,-.7,0,.9,.2,0,.9,-.7,0,-.9,.2,0,-.9,-.7,0,0,-1.6,0,0,-2.6],e=new ht;return e.setAttribute("position",new rt(t,3)),e}const Bg=new Od(.28,1.4,4);Bg.rotateX(Math.PI/2);function mR(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d");e.clearRect(0,0,64,64),e.strokeStyle="#ffaa33",e.lineWidth=5,e.beginPath(),e.moveTo(32,5),e.lineTo(59,32),e.lineTo(32,59),e.lineTo(5,32),e.closePath(),e.stroke(),e.fillStyle="#fff3c4",e.fillRect(27,27,10,10);const n=new Gv(t);return n.colorSpace=wn,n}const gR=new Vm({map:mR(),transparent:!0,fog:!1,depthWrite:!1,blending:Ho});function xR(){const t=[0,0,-2.4,0,0,2.4,0,.25,1.5,0,.25,2.1,-3.2,0,.2,3.2,0,.2,-3.2,0,.2,-3.2,.3,0,3.2,0,.2,3.2,.3,0,-1.2,0,-2.1,1.2,0,-2.1,0,0,-2.2,0,.9,-2.3,0,.9,-2.3,0,.5,-1.7],e=new ht;return e.setAttribute("position",new rt(t,3)),e}const oc=new O(0,de.turret.size.y*ue+.25,-.9),lm=new Gs().setFromAxisAngle(new O(0,1,0),Math.PI);WA();window.addEventListener("pointerdown",()=>Zt.unlock(),{passive:!0});window.addEventListener("keydown",()=>Zt.unlock());document.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("button")&&Zt.ui("click")});document.addEventListener("pointerover",t=>{const e=t.target instanceof Element?t.target.closest("button"):null;e&&!e.disabled&&Zt.ui("hover")},{passive:!0});document.addEventListener("change",t=>{t.target instanceof HTMLSelectElement&&Zt.ui("select")});document.addEventListener("visibilitychange",()=>Zt.setHidden(document.hidden));const as=document.createElement("div");as.id="touch-controls";as.hidden=!0;const yd=pt.get("touch")==="1"||window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0,Gg=[];let xr=null;const um=t=>{const e=document.createElement("div");e.className=`touch-stick touch-${t}`;const n=document.createElement("div");n.className="touch-knob",e.append(n);let i=!1,s=-1;const r=c=>{const l=e.getBoundingClientRect(),d=Math.max(1,l.width/2);let f=(c.clientX-(l.left+d))/d,u=(c.clientY-(l.top+d))/d;const p=Math.hypot(f,u);p>1&&(f/=p,u/=p);const g=.12;f=Math.abs(f)<g?0:f,u=Math.abs(u)<g?0:u,n.style.transform=`translate(${f*d*.55}px, ${u*d*.55}px)`,Ya(t==="drive"?{throttle:-u,turn:-f}:{turretYaw:-f,gunPitch:-u})},o=()=>{i=!1,s=-1,n.style.transform="translate(0, 0)",Ya(t==="drive"?{throttle:0,turn:0}:{turretYaw:0,gunPitch:0})};e.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),i=!0,s=c.pointerId;try{e.setPointerCapture(c.pointerId)}catch{}r(c)}),e.addEventListener("pointermove",c=>{!i||c.pointerId!==s||(c.preventDefault(),r(c))});const a=c=>{c.pointerId===s&&(c.preventDefault(),o())};return e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("lostpointercapture",a),e},Sd=(t,e,n,i)=>{const s=document.createElement("button");s.type="button",s.textContent=t,s.className=e,s.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation();try{s.setPointerCapture(o.pointerId)}catch{}n()});const r=o=>{o.preventDefault(),o.stopPropagation(),i()};return s.addEventListener("pointerup",r),s.addEventListener("pointercancel",r),s.addEventListener("lostpointercapture",r),s},yo=(t,e,n="")=>Sd(t,n,()=>window.dispatchEvent(new KeyboardEvent("keydown",{code:e,bubbles:!0})),()=>window.dispatchEvent(new KeyboardEvent("keyup",{code:e,bubbles:!0})));if(yd){document.body.classList.add("touch");const t=um("drive"),e=um("aim"),n=document.createElement("div");n.className="touch-powerups";const i=["MISSILE","SUPER","BOMBER","ARTY"];for(let _=1;_<=4;_++){const x=yo(i[_-1],`Digit${_}`,"touch-power");x.title=`${_}: ${i[_-1]}`,Gg.push(x),n.append(x)}const s=document.createElement("div");s.className="touch-cluster",s.append(n,t);const r=Sd("FIRE","touch-fire",()=>Ka("fire",!0),()=>Ka("fire",!1)),o=Sd("DEPLOY","touch-deploy",()=>Ka("deploy",!0),()=>Ka("deploy",!1));xr=o;const a=yo("VIEW","KeyC","touch-view"),c=document.createElement("div");c.className="touch-action-row",c.append(o,a);const l=document.createElement("button");l.type="button",l.className="touch-menu",l.textContent="MENU",l.title="Pause / options",l.onclick=()=>el("pause");const d=document.createElement("button");d.type="button",d.className="touch-fullscreen",d.textContent="⛶",d.title="Fullscreen",typeof document.documentElement.requestFullscreen!="function"?(d.textContent="HOME",d.title="Add to Home Screen for fullscreen",d.onclick=()=>gt.alert("ADD TO HOME SCREEN FOR FULLSCREEN")):d.onclick=()=>{if(document.fullscreenElement){document.exitFullscreen?.();return}document.documentElement.requestFullscreen?.({navigationUI:"hide"}).then(()=>{screen.orientation?.lock?.("landscape").catch(()=>{})}).catch(()=>{})};const f=document.createElement("div");f.className="touch-top-row",f.append(l,d);const u=document.createElement("div");u.className="touch-orders",u.hidden=k.mode!=="tdm",u.append(yo("FOLLOW","KeyF","touch-order"),yo("CAPTURE","KeyG","touch-order"),yo("DEFEND","KeyH","touch-order"));const p=document.createElement("div");p.className="touch-cluster",p.append(f,c,r,e),as.append(s,u,p),document.body.append(as);const g=document.createElement("div");g.id="rotate-hint",g.textContent="ROTATE TO LANDSCAPE",document.body.append(g)}const Mn=i2(Ze);let vr=Mn.makeGrid(ti[0].gridCenter,ti[0].grid);Ze.add(vr);const zt=new qA(1024,!1);Ze.add(zt.object);let nu=0;const pi=n2(nt,Ze,Fe),Te={tracer:[.6,1,.7],spark:[.2,.9,.4],hazard:[1,.35,.1],scorch:[.45,.22,.08],smoke:[.1,.35,.16]},Sc=new xA;let dm=ve.map,fm=ve.mode,hm=ve.ability,Pi=ve.startChase,pm=ve.startChase,vt=!1,mm=null;function gf(t){if(HA(t.bindings),t.map!==dm){es(t),vt&&(dm=t.map,location.reload());return}if(t.mode!==fm){es(t),vt&&(fm=t.mode,location.reload());return}if(t.ability!==hm){hm=t.ability,!vt&&t.rules.abilities&&na.includes(t.ability)&&k.abilities.set(0,Vr(t.ability)),es(t);return}const e=ti[t.palette%ti.length];t.startChase!==pm&&(pm=t.startChase,Pi=t.startChase),k.hardMode=t.hardMode||bt&&t.director,Zt.setVolumes(t.volMaster,t.volSfx),Fe.fov=t.fov,Fe.updateProjectionMatrix(),nt.setPixelRatio(Math.min(window.devicePixelRatio,2)*t.res),nt.setSize(window.innerWidth,window.innerHeight),pi.resize(window.innerWidth,window.innerHeight);const n=nt.getDrawingBufferSize(new De);r0(n.x,n.y,nt.getPixelRatio()),Zo.color.setHex(e.world),Mg.color.setHex(e.world),yg.color.setHex(e.world),mf.color.setHex(e.rubble),Fg.color.setHex(e.dim),Mn.mountainMat.color.setHex(e.dim),Mn.volcanoMat.color.setHex(e.dim),Mn.moonMat.color.setHex(e.moon),Mn.starMat.color.setHex(e.moon),Mn.setSky(e.skyTop,e.skyHorizon),Mn.groundMat.color.setHex(e.ground),Mn.mountainFaceMat.color.setHex(e.mountain),Mn.volcanoFaceMat.color.setHex(e.volcano),To.color.setHex(e.skyHorizon),Ze.background.setHex(e.skyTop),Ze.remove(vr),vr.geometry.dispose(),vr.material.dispose(),vr=Mn.makeGrid(e.gridCenter,e.grid),Ze.add(vr);const i=new Je(e.world);Te.tracer=[i.r*.7+.2,i.g*.7+.2,i.b*.7+.2],Te.spark=[i.r*.4,i.g*.9,i.b*.5],Te.hazard=e.hazard,Te.scorch=[e.hazard[0]*.45,e.hazard[1]*.45,e.hazard[2]*.45];const s=new Je(e.dim);Te.smoke=[s.r*.6,s.g*.6,s.b*.6],Fo.style.color=e.hud,Fo.style.textShadow=`0 0 6px ${e.hud}99`,document.getElementById("alerts").style.color=e.hud,pi.bloom.strength=t.bloom;const r=pi.crt.uniforms;r.uScan.value=.22*t.crt,r.uVignette.value=.6*t.crt,r.uBarrel.value=.06*t.crt,r.uPersist.value=t.safe?0:.3*t.crt,r.uRoll.value=t.safe?0:.08*t.crt,r.uSafe.value=t.safe?1:0,pf.visible=!t.wireframe,Lg.visible=!t.wireframe,!t.mouseAim&&!(bt&&t.director&&!t.directorFirstPerson)&&document.pointerLockElement&&document.exitPointerLock(),Fo.style.display=t.showUi&&t.devMode?"":"none",Jo=t.devMode,Jc=t.devMode||pt.get("perf")==="1",qg(),es(t)}const eo=document.createElement("div");eo.id="pause-menu";eo.hidden=!0;const xf=document.createElement("div");xf.className="pause-panel";const Vg=document.createElement("h2"),vf=document.createElement("p");vf.className="pause-sub";const vR=NA(ve,ti.map(t=>t.label),gf,bt),_f=document.createElement("div");_f.className="pause-actions";const ca=document.createElement("button");ca.type="button";ca.textContent="RESUME";const la=document.createElement("button");la.type="button";la.textContent="MAIN MENU";const ua=document.createElement("button");ua.type="button";ua.textContent="BACK";_f.append(ca,la,ua);xf.append(Vg,vf,vR,_f);eo.append(xf);document.body.append(eo);let ni=!1,Wg="pause",Xg=0;function _R(){const t=vt&&k.phase==="play",e=Wg==="options";Vg.textContent=e?"OPTIONS":He?"MENU":"PAUSED",vf.textContent=e?"SETTINGS":He?"MULTIPLAYER · GAME CONTINUES":"SIMULATION PAUSED",ca.hidden=e||!t,la.hidden=e||!t,ua.hidden=!e}function el(t="pause"){t==="pause"&&(!vt||k.phase!=="play")||(Wg=t,ni=!0,Xg=performance.now(),eo.hidden=!1,_R(),window.dispatchEvent(new Event("blur")),Hs(),Pn.cancel=!0,document.pointerLockElement&&document.exitPointerLock(),He||(Jn=0,Bs=performance.now()))}function ss(){ni&&(ni=!1,eo.hidden=!0,Hs(),window.dispatchEvent(new Event("blur")),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),Jn=0,Bs=performance.now())}ca.onclick=ss;ua.onclick=ss;la.onclick=()=>{const t=new URL(window.location.href);t.search="",window.location.assign(t.toString())};let iu=!1;document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===nt.domElement){iu=!0;return}iu&&(iu=!1,vt&&k.phase==="play"&&!ni&&el("pause"))});window.addEventListener("keydown",t=>{if(t.code==="Escape"){if(document.pointerLockElement===nt.domElement){document.exitPointerLock();return}if(k.artilleryAim!==null){Pn.cancel=!0;return}if(!vt){ni&&ss();return}if(k.phase==="play"){if(ni){performance.now()-Xg>250&&ss();return}t.preventDefault(),el("pause")}}});gf(ve);let Ed=!1;const it={active:!1,pos:new O,yaw:0,pitch:0,keys:new Set,dragging:!1},MR=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight"]);let Bc=0,Qo=0,Ec=!1;const gm=.0022,ac=.6;function yR(){it.active=!0,it.pos.copy(Fe.position);const t=new si().setFromQuaternion(Fe.quaternion,"YXZ");it.yaw=t.y,it.pitch=t.x}function SR(t){if(ni)return;it.active||yR();const e=(it.keys.has("ShiftLeft")||it.keys.has("ShiftRight")?70:22)*t,n=new Gs().setFromEuler(new si(it.pitch,it.yaw,0,"YXZ")),i=new O(0,0,-1).applyQuaternion(n).normalize(),s=new O(1,0,0).applyAxisAngle(new O(0,1,0),it.yaw);it.keys.has("KeyW")&&it.pos.addScaledVector(i,e),it.keys.has("KeyS")&&it.pos.addScaledVector(i,-e),it.keys.has("KeyD")&&it.pos.addScaledVector(s,e),it.keys.has("KeyA")&&it.pos.addScaledVector(s,-e),it.keys.has("KeyE")&&(it.pos.y+=e),it.keys.has("KeyQ")&&(it.pos.y-=e),Fe.position.copy(it.pos),Fe.quaternion.copy(n)}function xm(t){const e=t.heading+t.turretYaw,n=Math.cos(t.gunPitch);Fe.position.set(t.x-Math.sin(e)*12.5,3.8,t.z-Math.cos(e)*12.5),Fe.lookAt(Fe.position.x+Math.sin(e)*n,Fe.position.y+Math.sin(t.gunPitch),Fe.position.z+Math.cos(e)*n)}function qg(){const t=bt&&ve.director&&(!ve.directorFirstPerson||!de.alive),e=ve.showUi;gt.canvas&&(gt.canvas.style.display=e?"":"none");const n=document.getElementById("alerts");n&&(n.style.display=e?"":"none"),gt.selfDestructButton&&(gt.selfDestructButton.style.display=e?"":"none"),typeof as<"u"&&(as.hidden=!e||!vt||k.phase==="over"||t||ni),Fo.style.display=e&&ve.devMode?"":"none"}function Yg(){const t=document.getElementById("setting-director"),e=document.getElementById("setting-director-first"),n=document.getElementById("setting-ui");t&&(t.checked=ve.director),e&&(e.checked=ve.directorFirstPerson),n&&(n.checked=ve.showUi)}function ER(){ve.showUi=!ve.showUi,es(ve),Yg(),qg()}function bR(){!bt||!ve.director||(ve.directorFirstPerson=!ve.directorFirstPerson,es(ve),Yg(),ve.directorFirstPerson&&document.pointerLockElement&&document.exitPointerLock())}function TR(t){const n=t.target?.tagName;return n==="INPUT"||n==="SELECT"||n==="TEXTAREA"}window.addEventListener("keydown",t=>{if(!TR(t)){if(t.code==="KeyU"){ER();return}if(t.code==="KeyV"){bR();return}bt&&ve.director&&!ve.directorFirstPerson&&MR.has(t.code)&&(it.keys.add(t.code),t.preventDefault())}});window.addEventListener("keyup",t=>{it.keys.delete(t.code)});window.addEventListener("blur",()=>it.keys.clear());nt.domElement.addEventListener("click",()=>{if(bt){if(!ve.director||ve.directorFirstPerson)return;nt.domElement.requestPointerLock?.();return}!ve.mouseAim||!vt||k.artilleryAim!==null||k.bomber?.playerControlled||nt.domElement.requestPointerLock?.()});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===nt.domElement&&(Bc=de.heading+de.turretYaw,Qo=de.gunPitch,Ec=!0)});document.addEventListener("mousemove",t=>{!ve.mouseAim||bt||document.pointerLockElement===nt.domElement&&(Bc-=t.movementX*gm*ve.mouseSens,Qo=Math.max(f0,Math.min(h0,Qo-t.movementY*gm*ve.mouseSens)))});nt.domElement.addEventListener("pointerdown",t=>{if(!(!bt||!ve.director||ve.directorFirstPerson)){it.dragging=!0;try{nt.domElement.setPointerCapture(t.pointerId)}catch{}}});window.addEventListener("pointerup",()=>{it.dragging=!1});nt.domElement.addEventListener("pointermove",t=>{if(!bt||!ve.director||ve.directorFirstPerson||!it.dragging||document.pointerLockElement===nt.domElement)return;const e=.0025;it.yaw-=t.movementX*e,it.pitch=Math.max(-1.5,Math.min(1.5,it.pitch-t.movementY*e))});document.addEventListener("mousemove",t=>{if(!bt||!ve.director||ve.directorFirstPerson||document.pointerLockElement!==nt.domElement)return;const e=.0022;it.yaw-=t.movementX*e,it.pitch=Math.max(-1.5,Math.min(1.5,it.pitch-t.movementY*e))});const Kg="vectorzone-radar-range";let Is=SA;try{const t=Number(localStorage.getItem(Kg));No.some(e=>e===t)&&(Is=t)}catch{}function bd(t){const e=bA(Is,t);if(e!==Is){Is=e;try{localStorage.setItem(Kg,String(Is))}catch{}}}window.addEventListener("wheel",t=>{!vt||t.ctrlKey||t.metaKey||t.deltaY===0||(t.preventDefault(),bd(t.deltaY<0))},{passive:!1});window.addEventListener("keydown",t=>{vt&&(t.code==="BracketLeft"?bd(!1):t.code==="BracketRight"&&bd(!0))});window.addEventListener("keydown",t=>{t.code==="KeyC"&&(k.bomber?.playerControlled?Ed=!Ed:Pi=!Pi),!de.alive&&(t.code==="ArrowLeft"||t.code==="ArrowRight")&&(ui=h2(_g(k.tanks,Ge),ui,t.code==="ArrowRight"?1:-1))});function su(t,e,n){for(let i=0;i<16;i++){const s=i/16*Math.PI*2;zt.spawn(t+Math.sin(s)*n,.02,e+Math.cos(s)*n,0,0,0,20,Te.scorch[0],Te.scorch[1],Te.scorch[2],.5,Math.cos(s),0,-Math.sin(s))}}const bc={cam:null},$g=4e3,Oo=[];function AR(t){Oo.push(t),Oo.length>$g&&Oo.shift()}const RR={samples:Oo,limit:$g,reset:()=>{Oo.length=0}};window.__vz={world:k,renderer:nt,debug:bc,perf:RR,hud:gt,audio:Zt,get radarRange(){return Is},get threatBearing(){return Og()},get killfeed(){return Ki},get mpShellOffsets(){return gr},get mpPrediction(){return Bt},get mpAuthTank(){return kc},get chase(){return Pi},get aimReticle(){return dt.active?{...dt}:null},get mpSession(){return He},get mpPlayers(){return Bn},get enemyBodies(){return Co},get rebuildLog(){return Us},aa:Sc,camera:Fe,turretObj:_n.group,step:(t,e)=>{for(let n=0;n<e;n++)fg(k,t)},get rebuilds(){return Qc},get spectatorId(){return ui},get deathStage(){return ut?.stage??null},get deathLabel(){return Mc},post:pi,scene:Ze,command:mg,sample:t=>{const n=nt.getDrawingBufferSize(new De),i=Math.floor(n.x/2-96/2),s=Math.floor(n.y/2-96/2);if(t){pi.composer.renderToScreen=!1,pi.composer.render();const a=new Uint8Array(9216*4);return nt.readRenderTargetPixels(pi.composer.readBuffer,i,s,96,96,a),pi.composer.renderToScreen=!0,vm(a,96)}const r=new kn(n.x,n.y,{type:ii});nt.setRenderTarget(r),nt.render(Ze,Fe);const o=new Uint8Array(9216*4);return nt.readRenderTargetPixels(r,i,s,96,96,o),nt.setRenderTarget(null),r.dispose(),vm(o,96)}};function vm(t,e){let n=0;const i=[0,0,0],s=new Array(e).fill(0);for(let a=0;a<e;a++)for(let c=0;c<e;c++){const l=(a*e+c)*4,d=t[l]+t[l+1]+t[l+2];s[a]+=d,d>60&&(n++,i[0]+=t[l],i[1]+=t[l+1],i[2]+=t[l+2])}n&&(i[0]/=n,i[1]/=n,i[2]/=n);const r=s.reduce((a,c)=>a+c,0)/e,o=s.reduce((a,c)=>a+(c-r)*(c-r),0)/e;return{lit:n,mean:i.map(a=>Math.round(a)),rowVar:Math.round(o)}}let Jn=0,Bs=performance.now(),ru=0,cc=0,_m=0;const Zg=()=>{const t=vi(k.rules)!==vi(ve.rules);if(k.mapId!==ve.map||k.mode!==ve.mode||t){es(ve);const e=new URL(window.location.href);e.searchParams.set("autostart","1"),window.location.assign(e.toString());return}Zt.unlock(),Zt.ui("start"),ss(),vt=!0,Hs(),Jn=0,Bs=performance.now(),document.getElementById("start-menu")?.remove()},Mm=c2(ve,gf,Zg,()=>el("options"));if(bt)vt=!0,Hs(),Jn=0,Bs=performance.now(),Mm.remove();else if(!bg)pt.get("autostart")==="1"?Zg():document.body.append(Mm);else{const t=document.createElement("div");t.id="mp-connect",t.style.cssText=["position:fixed","inset:0","z-index:20","display:flex","align-items:center","justify-content:center","background:rgba(0,0,0,0.82)","color:#39ff6b","font:bold 15px monospace","letter-spacing:2px","text-align:center","padding:24px","text-shadow:0 0 10px rgba(57,255,107,0.55)"].join(";"),document.body.append(t),dn=document.createElement("div"),dn.id="mp-scoreboard",dn.hidden=!0,document.body.append(dn),window.addEventListener("keydown",i=>{i.code==="Tab"&&(i.preventDefault(),_c=!0,dn&&(dn.hidden=!vt))}),window.addEventListener("keyup",i=>{i.code==="Tab"&&(i.preventDefault(),_c=!1,dn&&(dn.hidden=!0))}),window.addEventListener("blur",()=>{_c=!1,dn&&(dn.hidden=!0)});const e=(i,s="")=>{Ss=i,t.replaceChildren();const r=document.createElement("div");r.className="mp-lobby";const o=document.createElement("h2");o.textContent=`ROOM ${jo}`;const a=document.createElement("p");a.className="mp-lobby-sub";const c=i?.mode??ws,l=i?.map??Ls,d=i?.rules??Ds,f=i?.capacity??Ps;a.textContent=`${f} PLAYER ${c==="coop"?"CO-OP SURVIVAL":c.toUpperCase()} · ${l.toUpperCase()}`;const u=document.createElement("p");u.className="mp-lobby-rules",u.textContent=Y0(d).join(" · "),r.append(o,a,u);const p=document.createElement("ul");if(p.className="mp-lobby-list",i?.players.length)for(const m of i.players){const S=document.createElement("li"),y=document.createElement("i");y.style.background=`#${m.color.toString(16).padStart(6,"0")}`;const M=document.createElement("span");if(M.textContent=m.id===Ge?`${m.name} (YOU)`:m.name,S.append(y,M),d.abilities){const C=document.createElement("select");C.className="mp-lobby-ability";const P=document.createElement("option");P.value="",P.textContent="CHOOSE LOADOUT",C.append(P);for(const D of Xd){if(!na.includes(D.id))continue;const E=document.createElement("option");E.value=D.id,E.textContent=D.label.toUpperCase(),C.append(E)}C.value=m.ability??"",C.disabled=m.id!==Ge,C.onchange=()=>{He?.selectAbility(C.value?C.value:null)},S.append(C)}else{const C=document.createElement("span");C.className="mp-no-ability",C.textContent="NO ABILITY",S.append(C)}const R=document.createElement("span");R.className="mp-ready-mark",R.textContent=i.ready.includes(m.id)?"READY":"—",S.append(R),p.append(S)}else{const m=document.createElement("li");m.textContent=s||"WAITING FOR PLAYERS",p.append(m)}const g=document.createElement("p");g.className="mp-lobby-status",g.textContent="CONNECTING…",di=g;const _=document.createElement("div");if(_.className="mp-lobby-ready",i&&i.players.some(m=>m.id===Ge)){const m=i.ready.includes(Ge),S=i.players.find(R=>R.id===Ge),y=d.abilities&&!S?.ability,M=document.createElement("button");M.type="button",M.textContent=y?"CHOOSE LOADOUT":m?"CANCEL READY":"READY",M.disabled=y,M.onclick=()=>He?.setReady(!m),_.append(M)}const x=()=>{const m=document.createElement("div");m.className="mp-lobby-qr";const S=document.createElement("img");S.width=190,S.height=190,S.alt="BUILDING QR…",S.className="mp-qr-loading",ln=S;const y=document.createElement("p");y.className="mp-qr-note",y.textContent="SCAN TO JOIN",Dn=y;const M=document.createElement("input");M.type="text",M.readOnly=!0,M.className="mp-qr-link",M.placeholder="BUILDING JOIN LINK…",M.value=ts,Ro=M;const R=document.createElement("div");R.className="mp-qr-actions";const C=document.createElement("button");C.type="button",C.textContent="COPY QR",C.onclick=()=>{G2()};const P=document.createElement("button");return P.type="button",P.textContent="COPY LINK",P.onclick=()=>{V2()},R.append(C,P),m.append(S,y,M,R),m};if(_i==="host"){const m=document.createElement("div");m.className="mp-host-settings";const S=document.createElement("p");S.className="mp-qr-note",S.textContent="HOST RULES";const y=document.createElement("button");y.type="button",y.textContent="CHANGE RULES",y.onclick=()=>{const E=He?.lobby??i,b=E?.players.find(w=>w.id===0),I={mode:E?.mode??ws,map:E?.map??Ls,ability:b?.ability??zr,rules:{...E?.rules??Ds},capacity:E?.capacity??Ps,name:Up},F=document.createElement("div");F.className="mp-rules-overlay",F.append(vg(I,{host:!0,showName:!1,title:"HOST RULES",launchLabel:"APPLY & RESTART LOBBY",minCapacity:Math.max(2,E?.players.length??2),onBack:()=>F.remove(),onLaunch:()=>{F.remove(),He?.rehost({mode:I.mode,map:I.map,ability:I.ability,players:I.capacity,rules:I.rules})},onChange:()=>{}})),document.body.append(F)};const M=document.createElement("p");M.className="mp-qr-note",M.textContent="Changing rules restarts the lobby and clears ready state.",m.append(S,y,M);const R=document.createElement("div");R.className="mp-lobby-code";const C=document.createElement("p");C.className="mp-qr-note",C.textContent="SHARE THIS CODE · KEEP THIS TAB ACTIVE";const P=document.createElement("input");P.type="text",P.readOnly=!0,P.className="mp-online-code",P.value=Xn;const D=document.createElement("button");D.type="button",D.textContent="COPY CODE",D.onclick=()=>{navigator.clipboard.writeText(Xn).then(()=>{C.textContent="JOIN CODE COPIED"}).catch(()=>{P.select()})},R.append(C,P,D),r.append(p,m,_,R,x(),g),B2()}else r.append(p,_,g);t.append(r),Ag()};e(null,`CONNECTING TO ${jo}…`);const n=i=>{He=i,i.onWelcome=s=>{md=!1,Ge=s,de=k.tanks.find(r=>r.id===s)??k.tanks[0],e(He?.lobby??null,"CONNECTED")},i.onLobby=s=>{if(_i==="join"&&(s.mode!==ws||s.map!==Ls||s.capacity!==Ps||vi(s.rules)!==vi(Ds))){const a=new URL(window.location.href);a.searchParams.set("players",String(s.capacity)),a.searchParams.set("mode",s.mode),a.searchParams.set("map",s.map),a.searchParams.set("ability",zr),a.searchParams.set("rules",vi(s.rules)),setTimeout(()=>window.location.assign(a.toString()),120);return}const r=new Set(s.players.map(a=>a.id));if(Ja){for(const a of r)Ja.has(a)||Zt.ui("join");for(const a of Ja)r.has(a)||Zt.ui("leave")}Ja=r;const o=new Set(s.ready);for(const a of o)Fp.has(a)||Zt.ui("ready");Fp=o,e(s)},i.onStarted=()=>{Ss=null,di=null,ss(),Zt.unlock(),Zt.ui("start"),vt=!0,Hs(),Jn=0,Bs=performance.now(),t.remove()},i.onRematch=()=>{setTimeout(()=>window.location.reload(),300)},i.onRehost=s=>{const r=new URL(window.location.href);r.searchParams.set("players",String(s.players)),r.searchParams.set("mode",s.mode),r.searchParams.set("map",s.map),r.searchParams.set("ability",s.ability),r.searchParams.set("rules",vi(s.rules)),window.location.assign(r.toString())},i.onError=s=>{ss(),t.isConnected||document.body.append(t),t.replaceChildren();const r=document.createElement("div");r.className="mp-lobby",r.textContent=`MULTIPLAYER ERROR: ${s}`,t.append(r)},i.onClose=s=>{ss(),s&&(md=!0,Bt=null,vt=!1,t.isConnected||document.body.append(t),e(null,"CONNECTION LOST"),di&&(di.textContent="RECONNECTING…"))}};{t.replaceChildren();const i=document.createElement("div");i.className="mp-lobby",i.textContent=_i==="host"?"STARTING ONLINE ROOM…":`CONNECTING TO ${Xn}…`,t.append(i),ym(async()=>{const{HostSession:s,PeerClient:r}=await import("./webrtc-Cy54iwG6.js");return{HostSession:s,PeerClient:r}},[],import.meta.url).then(({HostSession:s,PeerClient:r})=>{const o={code:Xn,name:Up,players:Ps,map:Ls,ability:zr,mode:ws,rules:Ds,seed:Tg,relayOnly:pt.get("relay")==="1",turn:z2,token:N2};n(_i==="host"?new s(o):new r(o))}).catch(()=>{t.replaceChildren();const s=document.createElement("div");s.className="mp-lobby",s.textContent="ONLINE MULTIPLAYER UNAVAILABLE",t.append(s)})}}function jg(t){requestAnimationFrame(jg);const e=performance.now(),n=Math.min((t-Bs)/1e3,.25);Bs=t,Jn+=n;const i=bt&&ve.director&&(!ve.directorFirstPerson||!de.alive),s=!i,r=ni&&!He&&vt&&k.phase==="play";(!bt||!ve.director)&&it.active&&(it.active=!1,it.keys.clear());let o=mg(n);if(bt){const h=o.aiOrder,v=k.tanks.find(A=>A.id===Ge);v?.alive&&Np?o=N0(k,Np,v):o={...wi(),firePressed:!0},h&&(o.aiOrder=h)}if(ni&&(o=wi()),de.alive||(Ec=!1),ve.mouseAim&&!bt&&vt&&de.alive&&!k.artilleryAim&&!k.bomber?.playerControlled&&document.pointerLockElement===nt.domElement){Ec||(Bc=de.heading+de.turretYaw,Qo=de.gunPitch,Ec=!0);const h=zc(Bc,de.heading+de.turretYaw),v=Qo-de.gunPitch;o.turretYaw=Math.max(-ac,Math.min(ac,h*2.6)),o.gunPitch=Math.max(-ac,Math.min(ac,v*2.6))}if(document.pointerLockElement===nt.domElement&&(k.artilleryAim!==null||k.bomber?.playerControlled||k.phase==="over")&&document.exitPointerLock(),_i==="host"&&vt&&(document.hidden?Zl=!0:Zl&&(Zl=!1,gt.alert("HOST TAB WAS BACKGROUNDED — GUESTS MAY HAVE LAGGED"))),as&&(as.hidden=!ve.showUi||!vt||k.phase==="over"||i||ni),yd){const h=He?Hn?.powerups:k.powerups;if(h){const A=[h.missile,h.supertank,h.bomber,h.artillery];Gg.forEach((N,X)=>{N.disabled=!A[X],N.classList.toggle("ready",A[X])})}const v=k.abilities.get(Ge);xr&&(v?v.cooldownUntil>k.tick?xr.textContent=`DEPLOY ${Math.ceil((v.cooldownUntil-k.tick)/60)}s`:ju(v.id)?xr.textContent=`DEPLOY ${v.charges}`:xr.textContent="DEPLOY":xr.textContent="DEPLOY")}He&&!vt&&Ag(),He&&dn&&_c&&vt&&(dn.hidden=!1,W2()),vt&&k.artilleryAim&&eu&&(sm.set(Pn.x,Pn.y),im.setFromCamera(sm,Fe),im.ray.intersectPlane(dR,tu)&&(o.artilleryAim={x:tu.x,z:tu.z}),Pn.click&&(o.artilleryFire=!0),Pn.cancel&&(o.artilleryCancel=!0));const a=[];let c=0,l=0;if(He){if(vt){const h=He.consume();if(h){Wp=d2(k,h.snapshot,{previous:h.previous,alpha:h.alpha,localTankId:Ge}),Bn=new Map(h.snapshot.players.map(H=>[H.id,H])),Hn=Bn.get(Ge)??null;const v=Hn?.color;k.mode!=="ffa"?Uc.color.setHex(de.team===0?3800939:16729139):v!==void 0&&Uc.color.setHex(v),k.artilleryAim=Hn?.artilleryAim??null,k.artilleryWatchUntil=Hn?.artilleryWatchUntil??0;const A=h.snapshot.tanks.find(H=>H.id===Ge);kc=A??null;const N=k.artilleryAim!==null||k.tick<k.artilleryWatchUntil;if(!A||!A.alive||N||k.bomber?.playerControlled===!0)Bt=null;else if(Bt?h.snapshot.tick!==Op&&H2(Bt,A):xd(A),Op=h.snapshot.tick,Bt){for(Ao=Math.min(Ao+n,fn*4);Ao>=fn;){const H={...de,...Bt};x0(H,o,fn,k.arenaHalf),Bt.x=H.x,Bt.z=H.z,Bt.heading=H.heading,Bt.speed=H.speed,Bt.turretYaw=H.turretYaw,Bt.gunPitch=H.gunPitch,Ao-=fn}de.x=Bt.x,de.z=Bt.z,de.heading=Bt.heading,de.speed=Bt.speed,de.turretYaw=Bt.turretYaw,de.gunPitch=Bt.gunPitch}const X=new Set(k.shells.map(H=>H.id));for(const H of gr.keys())X.has(H)||gr.delete(H);for(const H of k.shells)if(H.owner===Ge&&!gr.has(H.id)){const se=F2();se&&gr.set(H.id,se)}a.push(...h.events),l=1}}vt&&He.connected&&(o.aimDir=ed(de),He.sendCommand(o),Hs(o)),vt&&performance.now()-Bp>2e3&&(Bp=performance.now(),He.connectionInfo().then(h=>{_o=h})),Jn=0}else if(vt&&k.phase!=="over"&&!r){if(!bt&&k.tick>0){const h=Rt.heading+Rt.turretYaw,v=Math.cos(Rt.gunPitch);o.aimDir=[v*Math.sin(h),Math.sin(Rt.gunPitch),v*Math.cos(h)]}for(;Jn>=fn;){const h=performance.now();He||O2(k),fg(k,[o]),Hs(o),c+=performance.now()-h,a.push(...k.events),Jn-=fn,l++}He||(ns=Math.max(0,Math.min(1,Jn/fn)))}else Jn=0,ns=1;(l>0||k.artilleryAim===null)&&(Pn.click=!1,Pn.cancel=!1);const d=performance.now();Yr=4,de=k.tanks.find(h=>h.id===Ge)??k.tanks[0],dr(de,Rt),de.alive&&(ut=null,Mc=null),Qa(Sr,de.hull,"player-hull"),Qa(_n,de.turret,"player-turret");const f=k.volcano.state,u=f==="erupt"?50:f==="rumble"?18:f==="cooldown"?10:3;for(nu+=n;nu>=1/u;){nu-=1/u;const h=f==="erupt",v=h?45:f==="rumble"?28:12,A=h&&Math.random()<.4;zt.spawn(Mn.crater.x+(Math.random()-.5)*v,Mn.crater.y+(Math.random()-.5)*8,Mn.crater.z+(Math.random()-.5)*v,(Math.random()-.5)*(h?12:4)+(h?6:0),(h?16:6)+Math.random()*(h?14:5),(Math.random()-.5)*(h?12:4),(h?10:5)+Math.random()*(h?8:4),A?Te.hazard[0]:Te.smoke[0]*1.4,A?Te.hazard[1]:Te.smoke[1]*1.4,A?Te.hazard[2]:Te.smoke[2]*1.4,(h?12:f==="rumble"?6:2.5)+Math.random()*(h?18:5))}if(Mn.volcanoMat.color.setHex(f==="erupt"?16739115:f==="rumble"?9062944:ti[ve.palette%ti.length].dim),vt&&k.phase==="play")for(const h of Sc.update(n,Math.random,ff(de.heading,de.turretYaw)))if(h.kind==="tracer")zt.spawn(h.pos[0],h.pos[1],h.pos[2],h.dir[0]*80,h.dir[1]*80,h.dir[2]*80,.18,Te.tracer[0],Te.tracer[1],Te.tracer[2],7);else{for(let v=0;v<10;v++){const A=Math.random()*Math.PI*2,N=(Math.random()-.5)*2,X=Math.hypot(Math.sin(A),N,Math.cos(A))||1;zt.spawn(h.pos[0],h.pos[1],h.pos[2],0,0,0,.28,1,.9,.55,3+Math.random()*2,Math.sin(A)/X,N/X,Math.cos(A)/X)}for(let v=0;v<24;v++){const A=Math.random()*Math.PI*2,N=(Math.random()-.5)*2,X=12+Math.random()*10;zt.spawn(h.pos[0],h.pos[1],h.pos[2],Math.sin(A)*X,N*X,Math.cos(A)*X,1+Math.random()*.6,Te.hazard[0],Te.hazard[1],Te.hazard[2],1.5+Math.random()*1.5)}}else Sc.clear();zt.update(n);const p=k.bomber?.playerControlled?k.bomber:null,g=p?p.pos[0]:Rt.x,_=p?p.pos[2]:Rt.z,x=bt&&ve.director||k.artilleryAim!==null||k.tick<k.artilleryWatchUntil,m=x?1/0:260,S=p?300:m,y=p?320:m,M=S+(x?0:28),R=y+(x?0:32);Sr.group.visible=de.alive&&!k.bomber?.playerControlled;let C=0;for(const h of k.structures){let v=vd.get(h.id);if(v||(v=Cg(h.grid,wg(h.kind),h.indestructible===!0,Pg(h.kind)),v.group.position.set(h.x,0,h.z),Ze.add(v.group),vd.set(h.id,v)),$2(v,h.grid,`${h.kind}#${h.id}`),h.kind==="scan"||h.kind==="beacon"){const X=Wr(h)?Sg:w2;for(const H of v.chunks)H.lines.material!==X&&(H.lines.material=X)}const A=Math.hypot(h.x-g,h.z-_),N=v.shown??!1;v.shown=N?A<M:A<S,v.group.visible=v.shown,v.group.visible&&C++}if(k.rubbleRev!==Kp&&t>=$p){Kp=k.rubbleRev,$p=t+120;const h=s2(k.rubble);Nc.geometry.dispose(),Fc.geometry.dispose(),Nc.geometry=h.faces,Vd(Fc,h.edges),Qc++}for(const h of k.chunks){let v=ec.get(h.id);v||(v=Lo(r2(h.cells),mf),ec.set(h.id,v),Ze.add(v));const A=Zn(h);!He&&A._px!==void 0&&ns<1?(qe.x=yn(A._px,h.pos[0]),qe.y=yn(A._py,h.pos[1]),qe.z=yn(A._pz,h.pos[2]),v.position.set(qe.x,qe.y,qe.z),v.rotation.set(yn(A._pa,h.angle)*.7,yn(A._pa,h.angle),0)):(v.position.set(h.pos[0],h.pos[1],h.pos[2]),v.rotation.set(h.angle*.7,h.angle,0))}for(const[h,v]of ec)k.chunks.some(A=>A.id===h)||(Ze.remove(v),v.geometry.dispose(),ec.delete(h));for(const h of k.mines){let v=tc.get(h.id);if(!v){const A=Xt(Z2,h.armed?jp:Zp);Ze.add(A),v={lines:A,armed:h.armed},tc.set(h.id,v)}v.armed!==h.armed&&(v.armed=h.armed,v.lines.material=h.armed?jp:Zp),v.lines.position.set(h.x,0,h.z),v.lines.visible=h.armed||Math.floor(k.tick/8)%2===0}for(const[h,v]of tc)k.mines.some(A=>A.id===h)||(Ze.remove(v.lines),v.lines.geometry.dispose(),tc.delete(h));for(const h of k.shells){const v=gr.get(h.id),A=v?.[0]??0,N=v?.[1]??0,X=v?.[2]??0;Mo(h,qe),zt.spawn(qe.x+A,qe.y+N,qe.z+X,h.dir[0]*60,h.dir[1]*60,h.dir[2]*60,.06,Te.tracer[0],Te.tracer[1],Te.tracer[2],2.5)}for(const h of k.droneShots)zt.spawn(h.pos[0],h.pos[1],h.pos[2],h.dir[0]*45,h.dir[1]*45,h.dir[2]*45,.06,Te.hazard[0],Te.hazard[1],Te.hazard[2],2);for(const h of k.tanks){if(h.id===Ge)continue;let v=Co.get(h.id);if(!v){if(h.stationary){const X=ot(h.team===0?3800939:16729139,2.4),H=h.team===0?b2:T2,se=h.dormant?H:X;v={hull:yr(h.hull,se),turret:yr(h.turret,se),turretMats:{active:X,dim:H}}}else{const X=He&&h.human?Bn.get(h.id)?.color:void 0,H=He?X!==void 0?Yp(X):go:k.mode!=="ffa"?h.team===0?vc:go:Zo;v={hull:yr(h.hull,H),turret:yr(h.turret,H)}}v.turret.group.position.set(h.turretPivot.x,h.turretPivot.y,h.turretPivot.z),v.turret.group.rotation.order="YXZ",v.hull.group.add(v.turret.group),Ze.add(v.hull.group),Co.set(h.id,v)}if(Qa(v.hull,h.hull,`tank${h.id}-hull`),Qa(v.turret,h.turret,`tank${h.id}-turret`),!v.turretMats){const X=He&&h.human?Bn.get(h.id)?.color:void 0,H=k.mode!=="ffa"&&!He?h.team===de.team?vc:go:He?X!==void 0?Yp(X):go:Zo;v.hull.lines.material!==H&&(v.hull.lines.material=H,v.turret.lines.material=H)}if(v.turretMats){const X=!h.dormant&&h.warmupUntil!==void 0&&k.tick<h.warmupUntil,H=Math.floor(k.tick/5)%2===0,se=h.dormant||X&&!H?v.turretMats.dim:v.turretMats.active;v.hull.lines.material!==se&&(v.hull.lines.material=se,v.turret.lines.material=se)}dr(h,Gt);const A=Math.hypot(Gt.x-g,Gt.z-_),N=v.shown??!1;v.shown=h.alive&&(N?A<R:A<y),v.hull.group.visible=v.shown,v.hull.group.position.set(Gt.x,0,Gt.z),v.hull.group.rotation.y=Gt.heading,v.turret.group.rotation.y=Gt.turretYaw,v.turret.group.rotation.x=-Gt.gunPitch}for(const[h,v]of Co)k.tanks.some(A=>A.id===h)||(Ze.remove(v.hull.group),Co.delete(h));for(const h of k.missiles){let v=nc.get(h.id);if(!v){v=Lo(pR(),A2);const N=new Ut(Bg,R2);N.position.z=.25,v.add(N);const X=new Nv(gR);X.scale.set(1.6,1.6,1.6),v.add(X),nc.set(h.id,v),Ze.add(v)}Mo(h,qe),v.position.set(qe.x,qe.y,qe.z),v.scale.setScalar(h.scale);const A=new O(h.dir[0],h.dir[1],h.dir[2]).normalize();v.quaternion.setFromUnitVectors(new O(0,0,1),A);for(let N=0;N<2;N++){const X=(2.2+N*.8)*h.scale;zt.spawn(qe.x-A.x*X,qe.y-A.y*X,qe.z-A.z*X,-A.x*2+(Math.random()-.5),Math.random()-.5,-A.z*2+(Math.random()-.5),.45+N*.15,Te.hazard[0],Te.hazard[1],Te.hazard[2],1.3*h.scale,A.x,A.y,A.z)}}for(const[h,v]of nc)k.missiles.some(A=>A.id===h)||(Ze.remove(v),v.geometry.dispose(),nc.delete(h));for(const h of k.defenseShots)Mo(h,qe),zt.spawn(qe.x,qe.y,qe.z,h.dir[0]*60,h.dir[1]*60,h.dir[2]*60,.06,Te.tracer[0],Te.tracer[1],Te.tracer[2],1.3);k.bomber?(Ai||(Ai=Lo(xR(),yg),Ze.add(Ai)),Mo(k.bomber,qe),Ai.position.set(qe.x,qe.y,qe.z),Ai.rotation.y=Math.atan2(k.bomber.dir[0],k.bomber.dir[2])):Ai&&(Ze.remove(Ai),Ai.geometry.dispose(),Ai=null),k.bomber?.playerControlled&&k.bomberAim?(Tr.visible=!0,Tr.position.set(k.bomberAim.x,.1,k.bomberAim.z),Tr.rotation.y=Math.atan2(k.bomber.dir[0],k.bomber.dir[2])):Tr.visible=!1,k.artilleryAim?(Ar.visible=!0,Ar.position.set(k.artilleryAim.x,.15,k.artilleryAim.z),Ar.rotation.y=t/4e3,Ng.opacity=.55+.45*(.5+.5*Math.sin(t/160))):Ar.visible=!1;for(const h of k.drones){if(!h.active||!h.alive)continue;let v=ic.get(h.id);v||(v=Xt(tR,h.team===0?vc:go),Ze.add(v),ic.set(h.id,v));const A=Zn(h);!He&&A._px!==void 0&&ns<1?(qe.x=yn(A._px,h.x),qe.y=yn(A._py,h.y),qe.z=yn(A._pz,h.z)):(qe.x=h.x,qe.y=h.y,qe.z=h.z),v.position.set(qe.x,qe.y+Math.sin(t/180+h.id)*.25,qe.z),v.rotation.y=Math.atan2(h.dirX,h.dirZ)}for(const[h,v]of ic){const A=k.drones.find(N=>N.id===h);A&&A.active&&A.alive||(Ze.remove(v),v.geometry.dispose(),ic.delete(h))}const P=new Set,D=new Set,E=new O,b=new O(0,0,1);for(const h of k.telegraphs){const v=.5+.5*Math.sin(t/90),A=h.kind==="volcano"?32:h.kind==="artillery"?24:16;for(let N=0;N<A;N++){const X=N/A*Math.PI*2;zt.spawn(h.x+Math.sin(X)*h.radius,.05,h.z+Math.cos(X)*h.radius,0,0,0,.12,Te.hazard[0]*v,Te.hazard[1]*v,Te.hazard[2]*v,h.kind==="volcano"?1.2:h.kind==="artillery"?.9:.5,Math.cos(X),0,-Math.sin(X))}if(h.kind==="meteor"&&h.sx!==void 0&&h.sz!==void 0){const N=h.startTick??h.impactTick-90,X=Math.max(1,h.impactTick-N),H=Math.max(0,Math.min(1,(k.tick-N)/X)),se=h.sy??65,ee=h.x-h.sx,he=1-se,ye=h.z-h.sz,oe=h.sx+ee*H,_e=se+he*H*H,ke=h.sz+ye*H,Re=`${h.impactTick}:${h.x.toFixed(2)}:${h.z.toFixed(2)}`;D.add(Re);let pe=rc.get(Re);pe||(pe=Xt(oR,aR),Ze.add(pe),rc.set(Re,pe)),pe.position.set(oe,_e,ke),pe.quaternion.setFromUnitVectors(b,E.set(ee,he,ye).normalize()),pe.scale.set(1,1,9);for(let We=0;We<14;We++){const B=Math.max(0,H-We*.032),ce=h.sx+ee*B,me=se+he*B*B,Ee=h.sz+ye*B;zt.spawn(ce,me,Ee,ee*.05,he*.05,ye*.05,.46,Te.hazard[0],Te.hazard[1],Te.hazard[2],We===0?3.4:2.2)}}else if(h.kind==="volcano"||h.kind==="artillery"){const X=1-Math.max(0,h.impactTick-k.tick)/90,H=85*(1-X)*(1-X)+1;for(let se=0;se<7;se++)zt.spawn(h.x+Math.sin(se*.7+t/200)*.5,H+se*1.4,h.z+Math.cos(se*.7+t/200)*.5,-1.5,-22,-1.5,.25,Te.hazard[0],Te.hazard[1],Te.hazard[2],2.2)}if(h.kind==="bomb"){const N=`${h.impactTick}:${h.x.toFixed(2)}:${h.z.toFixed(2)}`;P.add(N);let X=sc.get(N);X||(X=Xt(sR,rR),Ze.add(X),sc.set(N,X));const H=h.startTick??h.impactTick-90,se=Math.max(1,h.impactTick-H),ee=Math.max(0,Math.min(1,(k.tick-H)/se)),he=h.sx??h.x,ye=h.sy??22,oe=h.sz??h.z,_e=he+(h.x-he)*ee,ke=oe+(h.z-oe)*ee,Re=ye*(1-ee*ee)+.25;X.position.set(_e,Re,ke),X.rotation.set(t/90+h.x,t/140+h.z,t/110),zt.spawn(_e,Re+.15,ke,0,-3,0,.12,Te.hazard[0],Te.hazard[1],Te.hazard[2],.7)}}for(const[h,v]of sc)P.has(h)||(Ze.remove(v),v.geometry.dispose(),sc.delete(h));for(const[h,v]of rc)D.has(h)||(Ze.remove(v),v.geometry.dispose(),rc.delete(h));for(const h of k.fences){const v=Ni(k,h);let A=jl.get(h.id);if(v&&!A){const N=[],X=Math.hypot(h.bx-h.ax,h.bz-h.az),H=Math.max(2,Math.floor(X/.6));for(let se=0;se<=H;se++){const ee=se/H,he=h.ax+(h.bx-h.ax)*ee,ye=h.az+(h.bz-h.az)*ee;N.push(he,0,ye,he,h.height,ye)}N.push(h.ax,h.height,h.az,h.bx,h.height,h.bz),N.push(h.ax,.05,h.az,h.bx,.05,h.bz),A=Xt(N,h.kind==="gate"?Qp:Jp),jl.set(h.id,A),Ze.add(A)}else!v&&A&&(Ze.remove(A),A.geometry.dispose(),jl.delete(h.id))}const I=.45+.25*Math.sin(t/180);Jp.opacity=I,Qp.opacity=I;const F=k.stormUntil>k.tick;if(Oc.visible=F,F){let h=0;for(let v=0;v<3;v++)for(let A=0;A<24;A++){const N=A/24*Math.PI*2,X=(A+1)/24*Math.PI*2,H=130+v*18+Math.sin(N*3+t/400+v)*10,se=130+v*18+Math.sin(X*3+t/400+v)*10;Yi[h++]=Math.sin(N)*520,Yi[h++]=H,Yi[h++]=Math.cos(N)*520,Yi[h++]=Math.sin(X)*520,Yi[h++]=se,Yi[h++]=Math.cos(X)*520}uo(Oc,Yi),Ug.opacity=.3+.25*Math.sin(t/300)}if(k.sky.meteors)for(Ql+=n;Ql>.35;){Ql-=.35;const h=Math.random()*Math.PI*2;zt.spawn(Math.sin(h)*400,150+Math.random()*60,Math.cos(h)*400,-Math.sin(h)*60-20,-35,-Math.cos(h)*60,1.2,Te.tracer[0],Te.tracer[1],Te.tracer[2],6)}Rn*=Math.exp(-n*6);const w=k.lavaPools.map(h=>`${h.x.toFixed(1)},${h.z.toFixed(1)},${h.markerRadius.toFixed(1)},${h.untilTick}`).join("|");if(w!==em){em=w;const h=[],v=[];for(const A of k.lavaPools){const N=A.markerRadius;for(let X=0;X<32;X++){const H=X/32*Math.PI*2,se=(X+1)/32*Math.PI*2;h.push(A.x+Math.sin(H)*N,.07,A.z+Math.cos(H)*N,A.x+Math.sin(se)*N,.07,A.z+Math.cos(se)*N),v.push(A.x,.03,A.z,A.x+Math.sin(H)*N,.03,A.z+Math.cos(H)*N,A.x+Math.sin(se)*N,.03,A.z+Math.cos(se)*N)}}uo(_d,h.length?h:new Float32Array(6)),_d.visible=k.lavaPools.length>0,Er.geometry.dispose(),Er.geometry=new ht,Er.geometry.setAttribute("position",new rt(v,3)),Er.visible=v.length>0}for(Dg.opacity=.65+.35*(.5+.5*Math.sin(t/180)),Ig.opacity=.1+.06*(.5+.5*Math.sin(t/180)),Jl+=n;Jl>.12&&k.lavaPools.length;){Jl-=.12;const h=k.lavaPools[Math.floor(Math.random()*k.lavaPools.length)];zt.spawn(h.x+(Math.random()-.5)*h.radius,.1,h.z+(Math.random()-.5)*h.radius,(Math.random()-.5)*1.5,3+Math.random()*4,(Math.random()-.5)*1.5,.8,Te.hazard[0],Te.hazard[1],Te.hazard[2],.7)}const L=k.caltrops.map(h=>`${h.id}:${h.x.toFixed(1)}:${h.z.toFixed(1)}`).join("|");if(L!==tm){tm=L;const h=[],v=[];for(const A of k.caltrops){const N=A.radius;for(let X=0;X<16;X+=2){const H=X/16*Math.PI*2,se=(X+1)/16*Math.PI*2;h.push(A.x+Math.sin(H)*N,.09,A.z+Math.cos(H)*N,A.x+Math.sin(se)*N,.09,A.z+Math.cos(se)*N)}for(let X=0;X<16;X++){const H=X/16*Math.PI*2,se=(X+1)/16*Math.PI*2;v.push(A.x,.03,A.z,A.x+Math.sin(H)*N,.03,A.z+Math.cos(H)*N,A.x+Math.sin(se)*N,.03,A.z+Math.cos(se)*N)}for(let X=0;X<24;X++){const H=nm(A.id*31+X)*Math.PI*2,se=Math.sqrt(nm(A.id*57+X+7))*N*.82,ee=A.x+Math.sin(H)*se,he=A.z+Math.cos(H)*se;h.push(ee-.26,.16,he,ee+.26,.16,he,ee,.16,he-.26,ee,.16,he+.26,ee,.02,he,ee,.46,he,ee-.2,.04,he,ee+.2,.34,he,ee+.2,.04,he,ee-.2,.34,he,ee,.04,he-.2,ee,.34,he+.2,ee,.04,he+.2,ee,.34,he-.2)}}uo(Md,h.length?h:new Float32Array(6)),Md.visible=k.caltrops.length>0,br.geometry.dispose(),br.geometry=new ht,br.geometry.setAttribute("position",new rt(v,3)),br.visible=v.length>0}if(kg.opacity=.8+.2*(.5+.5*Math.sin(t/220)),zg.opacity=.04+.03*(.5+.5*Math.sin(t/220)),Hc.visible=Jo,Jo){let h=0;const v=(...A)=>{for(const N of A)rm[h++]=N};for(const A of k.tanks){const N=k.brains.get(A.id);if(!(!N||!A.alive)&&(N.debug.intent&&v(A.x,1.4,A.z,N.debug.intent[0],1.4,N.debug.intent[2]),N.aim)){const X=A.heading+A.turretYaw,H=N.debug.err||.05;for(const se of[-1,1])v(A.x,1.4,A.z,A.x+Math.sin(X+H*se)*20,1.4,A.z+Math.cos(X+H*se)*20)}}uo(Hc,rm.subarray(0,h))}for(const h of a){if(Zt.event(h,Ge,de.team,k.matchWinner,s),h.kind==="superSpawn")gt.alert("SUPERTANK INBOUND");else if(h.kind==="bomberInbound")gt.alert("BOMBER RUN");else if(h.kind==="waveStart")gt.alert(`WAVE ${h.wave} — ${h.enemies} HOSTILES`);else if(h.kind==="waveCleared")gt.alert(`WAVE ${h.wave} CLEARED`);else if(h.kind==="volcanoRumble")gt.alert("VOLCANO RUMBLING — ERUPTION IMMINENT");else if(h.kind==="volcanoErupt")gt.alert("ERUPTION");else if(h.kind==="matchEnd")gt.alert("MATCH COMPLETE");else if(h.kind==="kill"&&h.what==="bomber")gt.alert("BOMBER DOWN");else if(h.kind==="scanPing")h.owner===void 0?(gt.alert("SCAN PING"),h.pos&&fr.push({x:h.pos[0],z:h.pos[2],born:t})):h.owner===Ge&&h.pos&&fr.push({x:h.pos[0],z:h.pos[2],born:t});else if(h.kind==="powerupEarned"&&h.owner===Ge){const v=h.powerup==="missile"?"MISSILE STRIKE [1]":h.powerup==="supertank"?"SUPERTANK [2]":h.powerup==="bomber"?"BOMBER RUN [3]":"ARTILLERY BOMBARD [4]";gt.alert(`${v} READY`)}else if(h.kind==="powerupUsed"&&h.powerup!=="artillery"&&h.owner===Ge){const v=h.powerup==="missile"?"MISSILE AWAY":h.powerup==="supertank"?"SUPERTANK ONLINE":"BOMBER RUN STARTED";gt.alert(v)}else h.kind==="baseCaptured"?gt.alert(`${h.team===0?"GREEN":"RED"} CAPTURED THE ${h.baseTeam===0?"GREEN":"RED"} BASE`):h.kind==="baseStageCaptured"?gt.alert(`${h.team===0?"GREEN":"RED"} TOOK ${h.baseTeam===0?"GREEN":"RED"} BASE STAGE ${h.stage}/${h.stages}`):h.kind==="droneLaunched"?gt.alert(h.team===1?"ENEMY BASE DRONES DEPLOYED":"DEFENSE DRONES DEPLOYED"):h.kind==="aiOrder"&&h.team===de.team?(mm=h.order,gt.alert(h.order==="follow"?"SQUAD: FOLLOW ME":h.order==="capture"?"SQUAD: CAPTURE THE POINT":"SQUAD: DEFEND THE BASE")):h.kind==="ionStorm"?gt.alert("ION STORM — RADAR DOWN"):h.kind==="radarDown"?gt.alert("RADAR DISH DESTROYED — ENEMY AIM DEGRADED"):h.kind==="coopWingman"?gt.alert("WINGMAN DEPLOYED"):h.kind==="meteorInbound"?gt.alert("METEOR SHOWER INBOUND"):h.kind==="missileLock"||(h.kind==="selfDestructArmed"&&h.id===Ge?gt.alert("SELF-DESTRUCT ARMED — 10s"):h.kind==="bombTelegraph"?om=t:h.kind==="artilleryCalled"&&gt.alert("ARTILLERY INBOUND — 4 SHELLS"));if(h.kind==="fire"&&h.owner===Ge&&(Rn=Math.min(.35,Rn+.035)),h.kind==="explosion"){const v=Math.hypot(h.pos[0]-de.x,h.pos[2]-de.z);Rn=Math.min(1,Rn+m2(v,h.radius,h.source))}if(h.kind==="tankKilled"&&h.id===Ge&&(Rn=Math.min(.8,Rn+.3)),h.kind==="tankKilled"){if(h.id===Ge){Xp=h.by,ut=y2(t,h.pos,h.by,k.bomber?.id??null),Mc=`KILLED BY: ${M2({by:h.by,cause:h.cause,source:h.source,killerKind:h.by===null?void 0:k.brains.get(h.by)?.kind})}`,ui=null;const v=h.by!==null?Bn.get(h.by)?.name:null;Ki.push({text:h.cause==="selfDestruct"?"YOU SELF-DESTRUCTED":h.by===null?"THE ZONE KILLED YOU":v?`${v} KILLED YOU`:"ENEMY KILLED YOU",born:t})}else if(h.by===Ge){const v=Bn.get(h.id)?.name;Ki.push({text:v?`YOU KILLED ${v}`:`YOU KILLED ${k.brains.get(h.id)?.kind==="super"?"SUPERTANK":"TANK"}`,born:t})}else if(h.cause==="selfDestruct")Ki.push({text:"ENEMY SELF-DESTRUCTED",born:t});else if(He){const v=h.by!==null?Bn.get(h.by)?.name:null,A=Bn.get(h.id)?.name;v?Ki.push({text:`${v} KILLED ${A??"TANK"}`,born:t}):A&&Ki.push({text:`${A} DESTROYED`,born:t})}}else h.kind==="kill"&&h.by===Ge&&Ki.push({text:h.what==="bomber"?"YOU DOWNED BOMBER":"YOU DOWNED MISSILE",born:t});if(h.kind==="blockDestroyed"&&h.by!==Ge&&Math.hypot(h.pos[0]-de.x,h.pos[2]-de.z)<4&&(Rn=Math.min(.5,Rn+g2(Math.hypot(h.pos[0]-de.x,h.pos[2]-de.z)))),h.kind==="fire"){const v=h.owner===Ge?gd(de):null,A=v?.[0]??h.pos[0],N=v?.[1]??h.pos[1],X=v?.[2]??h.pos[2];for(let H=0;H<8;H++)zt.spawn(A,N,X,h.dir[0]*12+(Math.random()-.5)*6,h.dir[1]*12+(Math.random()-.5)*6,h.dir[2]*12+(Math.random()-.5)*6,.15,Te.tracer[0],Te.tracer[1],Te.tracer[2],.6)}else if(h.kind==="blockDestroyed")for(let v=0;v<6;v++)zt.spawn(h.pos[0],h.pos[1],h.pos[2],(Math.random()-.5)*8,Math.random()*6,(Math.random()-.5)*8,.4,Te.spark[0],Te.spark[1],Te.spark[2],.4);else if(h.kind==="shellImpact"){su(h.pos[0],h.pos[2],1.2);for(let v=0;v<10;v++)zt.spawn(h.pos[0],h.pos[1]+.1,h.pos[2],(Math.random()-.5)*7,Math.random()*5,(Math.random()-.5)*7,.35,Te.spark[0],Te.spark[1],Te.spark[2],.4)}else if(h.kind==="explosion"){h.pos[1]<5&&su(h.pos[0],h.pos[2],h.radius);for(let v=0;v<40;v++){const A=Math.random()*Math.PI*2,N=4+Math.random()*8;zt.spawn(h.pos[0],h.pos[1]+.2,h.pos[2],Math.sin(A)*N,Math.random()*9,Math.cos(A)*N,.7,Te.hazard[0],Te.hazard[1],Te.hazard[2],.8)}}else if(h.kind==="tankKilled"){su(h.pos[0],h.pos[2],2.5);for(let v=0;v<60;v++){const A=Math.random()*Math.PI*2,N=3+Math.random()*10;zt.spawn(h.pos[0],h.pos[1],h.pos[2],Math.sin(A)*N,Math.random()*12,Math.cos(A)*N,1,Te.hazard[0],Te.hazard[1],Te.hazard[2],.9)}}}const U=de.alive||He?[]:_g(k.tanks,Ge);if(!de.alive&&ut){const h=ut.stage,v=ut.killerId,A=v!==null&&(k.bomber?.alive===!0&&k.bomber.id===v||U.some(N=>N.id===v));ut=S2(ut,t,A),h==="explosion"&&ut.stage==="killer"&&!ut.focusPos&&(ut={...ut,focusPos:[Fe.position.x,Fe.position.y,Fe.position.z]})}const G=!ut||ut.stage==="spectator";de.alive?ui=null:G&&U.length&&(ui===null?ui=U.find(h=>h.id===Xp)?.id??U[0].id:U.some(h=>h.id===ui)||(ui=U[0].id));const K=G?U.find(h=>h.id===ui)??null:null;k.phase==="over"&&!am&&G&&(am=!0,hR()),Sr.group.position.set(Rt.x,0,Rt.z),Sr.group.rotation.y=Rt.heading,_n.group.position.set(de.turretPivot.x,de.turretPivot.y,de.turretPivot.z),_n.group.rotation.y=Rt.turretYaw,_n.group.rotation.x=-Rt.gunPitch;const V=k.artilleryAim!==null||k.tick<k.artilleryWatchUntil;if(To.near=V?300:60,To.far=V?900:260,eu=!1,bt&&ve.director&&(!ve.directorFirstPerson||!de.alive))SR(n),To.near=300,To.far=1200;else if(bt&&ve.director&&ve.directorFirstPerson)oc.set(0,de.turret.size.y*ue+.25,-.9),_n.group.updateWorldMatrix(!0,!1),Fe.position.copy(oc).applyMatrix4(_n.group.matrixWorld),Fe.quaternion.setFromRotationMatrix(_n.group.matrixWorld).multiply(lm);else if(bc.cam)Fe.position.set(...bc.cam.p),Fe.lookAt(...bc.cam.l);else if(V)eu=!0,Fe.position.set(0,lR,.01),Fe.lookAt(0,0,0);else if(!He&&ut?.stage==="explosion"){const v=(t-ut.startedAt)/1e3*.25;Fe.position.set(ut.pos[0]+Math.sin(v)*7,ut.pos[1]+3.5,ut.pos[2]+Math.cos(v)*7),Fe.lookAt(ut.pos[0],ut.pos[1],ut.pos[2])}else if(!He&&ut?.stage==="killer"){ut.focusPos&&Fe.position.set(...ut.focusPos);const h=ut.killerId,v=k.bomber?.alive&&k.bomber.id===h?k.bomber:null,A=k.tanks.find(N=>N.alive&&N.id===h);v?Fe.lookAt(v.pos[0],v.pos[1],v.pos[2]):A?(dr(A,Gt),Fe.lookAt(Gt.x,1.2,Gt.z)):Fe.lookAt(ut.pos[0],ut.pos[1],ut.pos[2])}else if(!de.alive&&K)dr(K,Gp),xm(Gp);else if(!de.alive)Fe.position.set(Rt.x+6,4,Rt.z+6),Fe.lookAt(Rt.x,1,Rt.z);else if(k.bomber?.playerControlled){const h=k.bomber;Mo(h,qe),Ed&&k.bomberAim?(Fe.position.set(qe.x-h.dir[0]*1.5,qe.y-4,qe.z-h.dir[2]*1.5),Fe.lookAt(k.bomberAim.x,.3,k.bomberAim.z)):(Fe.position.set(qe.x-h.dir[0]*18,qe.y+6,qe.z-h.dir[2]*18),Fe.lookAt(qe.x+h.dir[0]*20,qe.y-2,qe.z+h.dir[2]*20))}else Pi?xm(Rt):(oc.set(0,de.turret.size.y*ue+.25,-.9),_n.group.updateWorldMatrix(!0,!1),Fe.position.copy(oc).applyMatrix4(_n.group.matrixWorld),Fe.quaternion.setFromRotationMatrix(_n.group.matrixWorld).multiply(lm));ve.shake&&!r&&!(bt&&ve.director&&!ve.directorFirstPerson)&&Rn>.001&&ut?.stage!=="killer"&&(Fe.position.x+=(Math.random()-.5)*Rn,Fe.position.y+=(Math.random()-.5)*Rn,Fe.position.z+=(Math.random()-.5)*Rn),Fe.getWorldDirection($a),Za.set(0,1,0).applyQuaternion(Fe.quaternion),Zt.update(n,{active:vt&&k.phase==="play"&&!r,localAttached:s,local:de,command:o,world:k,listener:{x:Fe.position.x,y:Fe.position.y,z:Fe.position.z,fx:$a.x,fy:$a.y,fz:$a.z,ux:Za.x,uy:Za.y,uz:Za.z}});const ie=performance.now()-d;nt.info.reset();const te=performance.now();pi.render(t/1e3);const fe=performance.now()-te,Se=nt.info.render.calls,Xe=nt.info.render.triangles;let $=null;const Q=performance.now();if(de.alive&&!i){const h=ed(de),v=Jr(de,[0,ue,de.turret.size.z/2*ue+.15]),A=Q1(k,v,h,400,0);Ht[0]=v[0],Ht[1]=v[1],Ht[2]=v[2],Ht[3]=A.pos[0],Ht[4]=A.pos[1],Ht[5]=A.pos[2];const N=.5;Ht[6]=A.pos[0]-N,Ht[7]=A.pos[1],Ht[8]=A.pos[2],Ht[9]=A.pos[0]+N,Ht[10]=A.pos[1],Ht[11]=A.pos[2],Ht[12]=A.pos[0],Ht[13]=A.pos[1],Ht[14]=A.pos[2]-N,Ht[15]=A.pos[0],Ht[16]=A.pos[1],Ht[17]=A.pos[2]+N,uo(yc,Ht),yc.visible=!0,!V&&!k.bomber?.playerControlled&&(Fe.updateMatrixWorld(),mo.set(A.pos[0],A.pos[1],A.pos[2]).project(Fe),mo.z>-1&&mo.z<1&&($={x:mo.x*.5+.5,y:.5-mo.y*.5,distance:Math.hypot(A.pos[0]-v[0],A.pos[1]-v[1],A.pos[2]-v[2]),hit:A.hit!=="max",moon:A.hit==="max"&&E2(v,h)}))}else yc.visible=!1;if($){if(!dt.active)dt.x=$.x,dt.y=$.y,dt.distance=$.distance,dt.hit=$.hit,dt.moon=$.moon,dt.missFrames=0,dt.moonFrames=0,dt.active=!0;else{const h=1-Math.exp(-n/(Pi?.11:.04)),v=1-Math.exp(-n/(Pi?.3:.12));dt.x+=($.x-dt.x)*h,dt.y+=($.y-dt.y)*h,dt.distance+=($.distance-dt.distance)*v,$.hit?(dt.hit=!0,dt.missFrames=0):++dt.missFrames>(Pi?6:2)&&(dt.hit=!1),$.moon?(dt.moon=!0,dt.moonFrames=6):dt.moonFrames>0?dt.moonFrames--:dt.moon=!1}$={x:dt.x,y:dt.y,distance:dt.distance,hit:dt.hit,moon:dt.moon}}else dt.active=!1;const W=performance.now()-Q,J=performance.now(),re=new Set,Ae=new Map,ge=new Map;for(const h of k.tanks)dr(h,Gt),Ae.set(h.id,Gt.heading),ge.set(h.id,Gt.turretYaw),(k.brains.get(h.id)?.kind==="super"||h.variant==="super")&&re.add(h.id);const Ie=k.structures.filter(h=>(h.kind==="scan"||h.kind==="beacon"&&h.owner===Ge)&&Wr(h)).map(h=>({x:h.x,z:h.z}));for(;fr.length&&t-fr[0].born>=1200;)fr.shift();const at=fr.map(h=>({x:h.x,z:h.z,progress:AA(t,h.born)})).filter(h=>h.progress!==null),z=k.abilities.get(Ge),ct=k.bases.find(h=>h.team===de.team),Ve=k.mode==="tdm"&&de.alive&&ct!==void 0&&Math.hypot(de.x-ct.repairX,de.z-ct.repairZ)<=ct.repairRadius,Ue=z?Math.max(0,z.cooldownUntil-k.tick):0,Ce=z?Math.max(1,i1(z.id)):1,St=z?ju(z.id):!1,we=k.mode!=="ffa"?k.tanks.filter(h=>h.id!==Ge&&h.alive&&h.team===de.team).map(h=>(dr(h,Gt),{id:h.id,x:Gt.x,z:Gt.z,heading:Gt.heading,turretYaw:Gt.turretYaw,super:k.brains.get(h.id)?.kind==="super"})):[],Ke=z?Xd.find(h=>h.id===z.id):void 0,Ft=z&&Ke&&na.includes(z.id)?{code:Ke.code,charges:St?z.charges:null,cooldownFrac:Ue<=0?1:1-Ue/Ce,cooldownSeconds:Math.ceil(Ue/60)}:null;gt.draw({tick:k.tick,heading:Rt.heading,turretYaw:Rt.turretYaw,x:Rt.x,z:Rt.z,radarRange:Is,known:k.awareness.get(Ge),contactColors:He?new Map([...Bn.values()].filter(h=>h.id!==Ge).map(h=>[h.id,k.mode!=="ffa"?h.team===de.team?3800939:16729139:h.color])):new Map,tankHeadings:Ae,tankTurrets:ge,missiles:k.missiles.map(h=>({id:h.id,x:h.pos[0],z:h.pos[2],heading:Math.atan2(h.dir[0],h.dir[2]),targeted:h.targetId===Ge,scale:h.scale,mode:h.mode,owner:h.owner,owned:h.owner===Ge})),missileLocks:k.missiles.filter(h=>h.alive&&h.targetId===Ge).length,pointDefense:de.pointDefense===!0,scanners:Ie,scanPulses:at,bomber:k.bomber?{x:k.bomber.pos[0],z:k.bomber.pos[2],heading:Math.atan2(k.bomber.dir[0],k.bomber.dir[2])}:null,bomberBlip:k.bomber?.playerControlled===!0||t-om<3e3,superIds:re,storm:k.stormUntil>k.tick,stormSeconds:Math.max(0,(k.stormUntil-k.tick)/60),hazard:k.hazard,score:He?Hn?.score??0:k.score,lives:He?Hn?.lives??0:k.lives,mode:k.mode,rules:k.rules,wave:k.wave,waveState:k.waveState,team:de.team,teamScores:k.teamScores,allies:we,bases:k.bases.flatMap(h=>h.stages.map(v=>({team:h.team,x:v.x,z:v.z,radius:v.radius}))),captures:k.captures,squadOrder:mm,repairing:Ve,cooldownFrac:1-Math.min(1,de.cooldown/(M0*de.stats.fireRateMul)),secondsLeft:k.matchTicks>0?Math.max(0,(k.matchTicks-k.tick)/60):Math.max(0,k.tick/60),palette:ti[ve.palette%ti.length],alive:de.alive,status:Wp.get(Ge)??f2(de),killfeed:Ki,threatBearing:Og(),elevation:Rt.gunPitch,aim:$,directorFree:i,selfDestructSeconds:He||de.selfDestructTick===null?null:Math.max(0,(de.selfDestructTick-k.tick)/60),spectator:!He&&K?{label:p2(K,k.brains.get(K.id)?.kind),secondsLeft:Math.max(0,(k.respawnTick-k.tick)/60)}:null,deathcam:!He&&ut&&ut.stage!=="spectator"?Mc:null,respawnReady:He?!de.alive&&Hn!==null&&Hn.respawnTick>0&&k.tick>=Hn.respawnTick:G&&!de.alive&&k.respawnTick>0&&k.tick>=k.respawnTick,ability:Ft,mineBlips:k.mines.filter(h=>h.owner===Ge).map(h=>({x:h.x,z:h.z,armed:h.armed})),caltropBlips:k.caltrops.filter(h=>h.owner===Ge).map(h=>({x:h.x,z:h.z})),shieldLines:k.fences.filter(h=>h.owner===Ge&&Ni(k,h)).map(h=>({ax:h.ax,az:h.az,bx:h.bx,bz:h.bz})),streak:He?Hn?.streak??0:k.playerStreak,powerups:He?Hn?.powerups??{missile:!1,supertank:!1,bomber:!1,artillery:!1}:k.powerups,artilleryAim:k.artilleryAim!==null,bomberRun:k.bomber?.playerControlled===!0,bomberSecondsLeft:k.bomber?.playerControlled===!0?Math.max(0,((k.bomber.runUntilTick??k.tick)-k.tick)/60):null,now:t,mobile:yd});const Pt=performance.now()-J;if(Jc&&AR({t,total:performance.now()-e,sim:c,sync:ie,render:fe,trace:W,hud:Pt,calls:Se,tris:Xe,structs:k.structures.length,visibleStructs:C,tanks:k.tanks.length,shells:k.shells.length,drones:k.drones.filter(h=>h.alive&&h.active).length,x:Rt.x,z:Rt.z,tick:k.tick}),ru++,cc+=n,cc>=.5&&(_m=Math.round(ru/cc),ru=0,cc=0),ve.devMode){const h=_o?` · ${_o.relay?"RELAY":"DIRECT"}${_o.rttMs!==null?` ${_o.rttMs}ms`:""}`:"";Fo.textContent=`FPS ${_m} · calls ${nt.info.render.calls} · tick ${k.tick} · v ${de.speed.toFixed(1)} m/s · aa ${Sc.activeCount} · ${ve.mode}/${ve.ability} · ${Pi?"chase":"scope"} [C]${h}`}}requestAnimationFrame(jg);window.addEventListener("resize",()=>{Fe.aspect=window.innerWidth/window.innerHeight,Fe.updateProjectionMatrix(),nt.setSize(window.innerWidth,window.innerHeight),pi.resize(window.innerWidth,window.innerHeight);const t=nt.getDrawingBufferSize(new De);r0(t.x,t.y,nt.getPixelRatio())});export{OE as A,PR as M,CR as P,Vr as a,fg as b,Yl as c,Vn as d,wi as e,Ni as f,hA as g,vi as h,Qr as n,wR as s,Pc as t};
