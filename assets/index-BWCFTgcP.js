(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const o0="modulepreload",a0=function(n,e){return new URL(n,e).href},od={},Fh=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let c=function(d){return Promise.all(d.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");s=c(t.map(d=>{if(d=a0(d,i),d in od)return;od[d]=!0;const f=d.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(i)for(let x=o.length-1;x>=0;x--){const _=o[x];if(_.href===d&&(!f||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${u}`))return;const p=document.createElement("link");if(p.rel=f?"stylesheet":o0,f||(p.as="script"),p.crossOrigin="",p.href=d,l&&p.setAttribute("nonce",l),document.head.appendChild(p),f)return new Promise((x,_)=>{p.addEventListener("load",x),p.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};const gu="180",l0=0,ad=1,c0=2,Oh=1,u0=2,oi=3,Li=0,cn=1,ln=2,ui=0,$s=1,Kr=2,ld=3,cd=4,d0=5,Wi=100,f0=101,h0=102,p0=103,m0=104,g0=200,x0=201,_0=202,v0=203,nc=204,ic=205,M0=206,S0=207,y0=208,E0=209,T0=210,b0=211,A0=212,R0=213,C0=214,sc=0,rc=1,oc=2,ir=3,ac=4,lc=5,cc=6,uc=7,Bh=0,w0=1,P0=2,Pi=0,L0=1,D0=2,I0=3,U0=4,z0=5,k0=6,N0=7,Gh=300,sr=301,rr=302,dc=303,fc=304,Ya=306,hc=1e3,qi=1001,pc=1002,vn=1003,H0=1004,go=1005,$n=1006,rl=1007,Ki=1008,On=1009,Vh=1010,Wh=1011,$r=1012,xu=1013,ls=1014,li=1015,di=1016,_u=1017,vu=1018,Zr=1020,Xh=35902,Yh=35899,qh=1021,Kh=1022,Nn=1023,jr=1026,Jr=1027,$h=1028,Mu=1029,Zh=1030,Su=1031,yu=1033,ua=33776,da=33777,fa=33778,ha=33779,mc=35840,gc=35841,xc=35842,_c=35843,vc=36196,Mc=37492,Sc=37496,yc=37808,Ec=37809,Tc=37810,bc=37811,Ac=37812,Rc=37813,Cc=37814,wc=37815,Pc=37816,Lc=37817,Dc=37818,Ic=37819,Uc=37820,zc=37821,kc=36492,Nc=36494,Hc=36495,Fc=36283,Oc=36284,Bc=36285,Gc=36286,F0=3200,O0=3201,B0=0,G0=1,Ai="",xn="srgb",or="srgb-linear",Ra="linear",xt="srgb",ms=7680,ud=519,V0=512,W0=513,X0=514,jh=515,Y0=516,q0=517,K0=518,$0=519,Vc=35044,dd=35048,fd="300 es",Zn=2e3,Ca=2001;class gr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hd=1234567;const Or=Math.PI/180,Qr=180/Math.PI;function fi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function Eu(n,e){return(n%e+e)%e}function Z0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function j0(n,e,t){return n!==e?(t-n)/(e-n):0}function Br(n,e,t){return(1-t)*n+t*e}function J0(n,e,t,i){return Br(n,e,1-Math.exp(-t*i))}function Q0(n,e=1){return e-Math.abs(Eu(n,e*2)-e)}function eg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function tg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ng(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ig(n,e){return n+Math.random()*(e-n)}function sg(n){return n*(.5-Math.random())}function rg(n){n!==void 0&&(hd=n);let e=hd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function og(n){return n*Or}function ag(n){return n*Qr}function lg(n){return(n&n-1)===0&&n!==0}function cg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ug(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function dg(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),d=o((e+i)/2),f=r((e-i)/2),u=o((e-i)/2),p=r((i-e)/2),x=o((i-e)/2);switch(s){case"XYX":n.set(a*d,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*d,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*d,a*c);break;case"XZX":n.set(a*d,l*x,l*p,a*c);break;case"YXY":n.set(l*p,a*d,l*x,a*c);break;case"ZYZ":n.set(l*x,l*p,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ht(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const fg={DEG2RAD:Or,RAD2DEG:Qr,generateUUID:fi,clamp:Ke,euclideanModulo:Eu,mapLinear:Z0,inverseLerp:j0,lerp:Br,damp:J0,pingpong:Q0,smoothstep:eg,smootherstep:tg,randInt:ng,randFloat:ig,randFloatSpread:sg,seededRandom:rg,degToRad:og,radToDeg:ag,isPowerOfTwo:lg,ceilPowerOfTwo:cg,floorPowerOfTwo:ug,setQuaternionFromProperEuler:dg,normalize:ht,denormalize:kn};class He{constructor(e=0,t=0){He.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class hs{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],d=i[s+2],f=i[s+3];const u=r[o+0],p=r[o+1],x=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=x,e[t+3]=_;return}if(f!==_||l!==u||c!==p||d!==x){let g=1-a;const h=l*u+c*p+d*x+f*_,T=h>=0?1:-1,b=1-h*h;if(b>Number.EPSILON){const R=Math.sqrt(b),C=Math.atan2(R,h*T);g=Math.sin(g*C)/R,a=Math.sin(a*C)/R}const S=a*T;if(l=l*g+u*S,c=c*g+p*S,d=d*g+x*S,f=f*g+_*S,g===1-a){const R=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=R,c*=R,d*=R,f*=R}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],d=i[s+3],f=r[o],u=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+d*f+l*p-c*u,e[t+1]=l*x+d*u+c*f-a*p,e[t+2]=c*x+d*p+a*u-l*f,e[t+3]=d*x-a*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(s/2),f=a(r/2),u=l(i/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=u*d*f+c*p*x,this._y=c*p*f-u*d*x,this._z=c*d*x+u*p*f,this._w=c*d*f-u*p*x;break;case"YXZ":this._x=u*d*f+c*p*x,this._y=c*p*f-u*d*x,this._z=c*d*x-u*p*f,this._w=c*d*f+u*p*x;break;case"ZXY":this._x=u*d*f-c*p*x,this._y=c*p*f+u*d*x,this._z=c*d*x+u*p*f,this._w=c*d*f-u*p*x;break;case"ZYX":this._x=u*d*f-c*p*x,this._y=c*p*f+u*d*x,this._z=c*d*x-u*p*f,this._w=c*d*f+u*p*x;break;case"YZX":this._x=u*d*f+c*p*x,this._y=c*p*f+u*d*x,this._z=c*d*x-u*p*f,this._w=c*d*f-u*p*x;break;case"XZY":this._x=u*d*f-c*p*x,this._y=c*p*f-u*d*x,this._z=c*d*x+u*p*f,this._w=c*d*f+u*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],f=t[10],u=i+a+f;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(d-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-i*c,this._z=r*d+o*c+i*l-s*a,this._w=o*d-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),f=Math.sin((1-t)*d)/c,u=Math.sin(t*d)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(e=0,t=0,i=0){H.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),d=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*d,this.y=i+l*d+a*c-r*f,this.z=s+l*f+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ol.copy(this).projectOnVector(e),this.sub(ol)}reflect(e){return this.sub(ol.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ol=new H,pd=new hs;class Ze{constructor(e,t,i,s,r,o,a,l,c){Ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],d=i[4],f=i[7],u=i[2],p=i[5],x=i[8],_=s[0],g=s[3],h=s[6],T=s[1],b=s[4],S=s[7],R=s[2],C=s[5],P=s[8];return r[0]=o*_+a*T+l*R,r[3]=o*g+a*b+l*C,r[6]=o*h+a*S+l*P,r[1]=c*_+d*T+f*R,r[4]=c*g+d*b+f*C,r[7]=c*h+d*S+f*P,r[2]=u*_+p*T+x*R,r[5]=u*g+p*b+x*C,r[8]=u*h+p*S+x*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-i*r*d+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],f=d*o-a*c,u=a*l-d*r,p=c*r-o*l,x=t*f+i*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/x;return e[0]=f*_,e[1]=(s*c-d*i)*_,e[2]=(a*i-s*o)*_,e[3]=u*_,e[4]=(d*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(al.makeScale(e,t)),this}rotate(e){return this.premultiply(al.makeRotation(-e)),this}translate(e,t){return this.premultiply(al.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const al=new Ze;function Jh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function wa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hg(){const n=wa("canvas");return n.style.display="block",n}const md={};function eo(n){n in md||(md[n]=!0,console.warn(n))}function pg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const gd=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mg(){const n={enabled:!0,workingColorSpace:or,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return eo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return eo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[or]:{primaries:e,whitePoint:i,transfer:Ra,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),n}const lt=mg();function hi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let gs;class gg{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{gs===void 0&&(gs=wa("canvas")),gs.width=e.width,gs.height=e.height;const s=gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=gs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=wa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hi(t[i]/255)*255):t[i]=hi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let xg=0;class Tu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ll(s[o].image)):r.push(ll(s[o]))}else r=ll(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function ll(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _g=0;const cl=new H;class Zt extends gr{constructor(e=Zt.DEFAULT_IMAGE,t=Zt.DEFAULT_MAPPING,i=qi,s=qi,r=$n,o=Ki,a=Nn,l=On,c=Zt.DEFAULT_ANISOTROPY,d=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=fi(),this.name="",this.source=new Tu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hc:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case pc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hc:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case pc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Gh;Zt.DEFAULT_ANISOTROPY=1;class St{constructor(e=0,t=0,i=0,s=1){St.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],d=l[4],f=l[8],u=l[1],p=l[5],x=l[9],_=l[2],g=l[6],h=l[10];if(Math.abs(d-u)<.01&&Math.abs(f-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+_)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,S=(p+1)/2,R=(h+1)/2,C=(d+u)/4,P=(f+_)/4,D=(x+g)/4;return b>S&&b>R?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=C/i,r=P/i):S>R?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=C/s,r=D/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=P/r,s=D/r),this.set(i,s,r,t),this}let T=Math.sqrt((g-x)*(g-x)+(f-_)*(f-_)+(u-d)*(u-d));return Math.abs(T)<.001&&(T=1),this.x=(g-x)/T,this.y=(f-_)/T,this.z=(u-d)/T,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vg extends gr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new Zt(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Tu(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mn extends vg{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Qh extends Zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mg extends Zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ii{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xo.copy(i.boundingBox)),xo.applyMatrix4(e.matrixWorld),this.union(xo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sr),_o.subVectors(this.max,Sr),xs.subVectors(e.a,Sr),_s.subVectors(e.b,Sr),vs.subVectors(e.c,Sr),gi.subVectors(_s,xs),xi.subVectors(vs,_s),ki.subVectors(xs,vs);let t=[0,-gi.z,gi.y,0,-xi.z,xi.y,0,-ki.z,ki.y,gi.z,0,-gi.x,xi.z,0,-xi.x,ki.z,0,-ki.x,-gi.y,gi.x,0,-xi.y,xi.x,0,-ki.y,ki.x,0];return!ul(t,xs,_s,vs,_o)||(t=[1,0,0,0,1,0,0,0,1],!ul(t,xs,_s,vs,_o))?!1:(vo.crossVectors(gi,xi),t=[vo.x,vo.y,vo.z],ul(t,xs,_s,vs,_o))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ei=[new H,new H,new H,new H,new H,new H,new H,new H],Ln=new H,xo=new Ii,xs=new H,_s=new H,vs=new H,gi=new H,xi=new H,ki=new H,Sr=new H,_o=new H,vo=new H,Ni=new H;function ul(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ni.fromArray(n,r);const a=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=e.dot(Ni),c=t.dot(Ni),d=i.dot(Ni);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const Sg=new Ii,yr=new H,dl=new H;class xr{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Sg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);const t=yr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(yr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(dl)),this.expandByPoint(yr.copy(e.center).sub(dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ti=new H,fl=new H,Mo=new H,_i=new H,hl=new H,So=new H,pl=new H;class bu{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){fl.copy(e).add(t).multiplyScalar(.5),Mo.copy(t).sub(e).normalize(),_i.copy(this.origin).sub(fl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Mo),a=_i.dot(this.direction),l=-_i.dot(Mo),c=_i.lengthSq(),d=Math.abs(1-o*o);let f,u,p,x;if(d>0)if(f=o*l-a,u=o*a-l,x=r*d,f>=0)if(u>=-x)if(u<=x){const _=1/d;f*=_,u*=_,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(fl).addScaledVector(Mo,u),p}intersectSphere(e,t){ti.subVectors(e.center,this.origin);const i=ti.dot(this.direction),s=ti.dot(ti)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,i,s,r){hl.subVectors(t,e),So.subVectors(i,e),pl.crossVectors(hl,So);let o=this.direction.dot(pl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,e);const l=a*this.direction.dot(So.crossVectors(_i,So));if(l<0)return null;const c=a*this.direction.dot(hl.cross(_i));if(c<0||l+c>o)return null;const d=-a*_i.dot(pl);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wt{constructor(e,t,i,s,r,o,a,l,c,d,f,u,p,x,_,g){wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,d,f,u,p,x,_,g)}set(e,t,i,s,r,o,a,l,c,d,f,u,p,x,_,g){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=d,h[10]=f,h[14]=u,h[3]=p,h[7]=x,h[11]=_,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Ms.setFromMatrixColumn(e,0).length(),r=1/Ms.setFromMatrixColumn(e,1).length(),o=1/Ms.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const u=o*d,p=o*f,x=a*d,_=a*f;t[0]=l*d,t[4]=-l*f,t[8]=c,t[1]=p+x*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=x+p*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*d,p=l*f,x=c*d,_=c*f;t[0]=u+_*a,t[4]=x*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*d,t[9]=-a,t[2]=p*a-x,t[6]=_+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*d,p=l*f,x=c*d,_=c*f;t[0]=u-_*a,t[4]=-o*f,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*d,t[9]=_-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*d,p=o*f,x=a*d,_=a*f;t[0]=l*d,t[4]=x*c-p,t[8]=u*c+_,t[1]=l*f,t[5]=_*c+u,t[9]=p*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,p=o*c,x=a*l,_=a*c;t[0]=l*d,t[4]=_-u*f,t[8]=x*f+p,t[1]=f,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=p*f+x,t[10]=u-_*f}else if(e.order==="XZY"){const u=o*l,p=o*c,x=a*l,_=a*c;t[0]=l*d,t[4]=-f,t[8]=c*d,t[1]=u*f+_,t[5]=o*d,t[9]=p*f-x,t[2]=x*f-p,t[6]=a*d,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yg,e,Eg)}lookAt(e,t,i){const s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),vi.crossVectors(i,fn),vi.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),vi.crossVectors(i,fn)),vi.normalize(),yo.crossVectors(fn,vi),s[0]=vi.x,s[4]=yo.x,s[8]=fn.x,s[1]=vi.y,s[5]=yo.y,s[9]=fn.y,s[2]=vi.z,s[6]=yo.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],d=i[1],f=i[5],u=i[9],p=i[13],x=i[2],_=i[6],g=i[10],h=i[14],T=i[3],b=i[7],S=i[11],R=i[15],C=s[0],P=s[4],D=s[8],y=s[12],v=s[1],L=s[5],k=s[9],W=s[13],X=s[2],$=s[6],Y=s[10],z=s[14],I=s[3],Z=s[7],ne=s[11],ve=s[15];return r[0]=o*C+a*v+l*X+c*I,r[4]=o*P+a*L+l*$+c*Z,r[8]=o*D+a*k+l*Y+c*ne,r[12]=o*y+a*W+l*z+c*ve,r[1]=d*C+f*v+u*X+p*I,r[5]=d*P+f*L+u*$+p*Z,r[9]=d*D+f*k+u*Y+p*ne,r[13]=d*y+f*W+u*z+p*ve,r[2]=x*C+_*v+g*X+h*I,r[6]=x*P+_*L+g*$+h*Z,r[10]=x*D+_*k+g*Y+h*ne,r[14]=x*y+_*W+g*z+h*ve,r[3]=T*C+b*v+S*X+R*I,r[7]=T*P+b*L+S*$+R*Z,r[11]=T*D+b*k+S*Y+R*ne,r[15]=T*y+b*W+S*z+R*ve,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],f=e[6],u=e[10],p=e[14],x=e[3],_=e[7],g=e[11],h=e[15];return x*(+r*l*f-s*c*f-r*a*u+i*c*u+s*a*p-i*l*p)+_*(+t*l*p-t*c*u+r*o*u-s*o*p+s*c*d-r*l*d)+g*(+t*c*f-t*a*p-r*o*f+i*o*p+r*a*d-i*c*d)+h*(-s*a*d-t*l*f+t*a*u+s*o*f-i*o*u+i*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],f=e[9],u=e[10],p=e[11],x=e[12],_=e[13],g=e[14],h=e[15],T=f*g*c-_*u*c+_*l*p-a*g*p-f*l*h+a*u*h,b=x*u*c-d*g*c-x*l*p+o*g*p+d*l*h-o*u*h,S=d*_*c-x*f*c+x*a*p-o*_*p-d*a*h+o*f*h,R=x*f*l-d*_*l-x*a*u+o*_*u+d*a*g-o*f*g,C=t*T+i*b+s*S+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/C;return e[0]=T*P,e[1]=(_*u*r-f*g*r-_*s*p+i*g*p+f*s*h-i*u*h)*P,e[2]=(a*g*r-_*l*r+_*s*c-i*g*c-a*s*h+i*l*h)*P,e[3]=(f*l*r-a*u*r-f*s*c+i*u*c+a*s*p-i*l*p)*P,e[4]=b*P,e[5]=(d*g*r-x*u*r+x*s*p-t*g*p-d*s*h+t*u*h)*P,e[6]=(x*l*r-o*g*r-x*s*c+t*g*c+o*s*h-t*l*h)*P,e[7]=(o*u*r-d*l*r+d*s*c-t*u*c-o*s*p+t*l*p)*P,e[8]=S*P,e[9]=(x*f*r-d*_*r-x*i*p+t*_*p+d*i*h-t*f*h)*P,e[10]=(o*_*r-x*a*r+x*i*c-t*_*c-o*i*h+t*a*h)*P,e[11]=(d*a*r-o*f*r-d*i*c+t*f*c+o*i*p-t*a*p)*P,e[12]=R*P,e[13]=(d*_*s-x*f*s+x*i*u-t*_*u-d*i*g+t*f*g)*P,e[14]=(x*a*s-o*_*s-x*i*l+t*_*l+o*i*g-t*a*g)*P,e[15]=(o*f*s-d*a*s+d*i*l-t*f*l-o*i*u+t*a*u)*P,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+i,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,d=o+o,f=a+a,u=r*c,p=r*d,x=r*f,_=o*d,g=o*f,h=a*f,T=l*c,b=l*d,S=l*f,R=i.x,C=i.y,P=i.z;return s[0]=(1-(_+h))*R,s[1]=(p+S)*R,s[2]=(x-b)*R,s[3]=0,s[4]=(p-S)*C,s[5]=(1-(u+h))*C,s[6]=(g+T)*C,s[7]=0,s[8]=(x+b)*P,s[9]=(g-T)*P,s[10]=(1-(u+_))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Ms.set(s[0],s[1],s[2]).length();const o=Ms.set(s[4],s[5],s[6]).length(),a=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Dn.copy(this);const c=1/r,d=1/o,f=1/a;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=d,Dn.elements[5]*=d,Dn.elements[6]*=d,Dn.elements[8]*=f,Dn.elements[9]*=f,Dn.elements[10]*=f,t.setFromRotationMatrix(Dn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Zn,l=!1){const c=this.elements,d=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s);let x,_;if(l)x=r/(o-r),_=o*r/(o-r);else if(a===Zn)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ca)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Zn,l=!1){const c=this.elements,d=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s);let x,_;if(l)x=1/(o-r),_=o/(o-r);else if(a===Zn)x=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ca)x=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ms=new H,Dn=new wt,yg=new H(0,0,0),Eg=new H(1,1,1),vi=new H,yo=new H,fn=new H,_d=new wt,vd=new hs;class Bn{constructor(e=0,t=0,i=0,s=Bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _d.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_d,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vd.setFromEuler(this),this.setFromQuaternion(vd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bn.DEFAULT_ORDER="XYZ";class Au{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Tg=0;const Md=new H,Ss=new hs,ni=new wt,Eo=new H,Er=new H,bg=new H,Ag=new hs,Sd=new H(1,0,0),yd=new H(0,1,0),Ed=new H(0,0,1),Td={type:"added"},Rg={type:"removed"},ys={type:"childadded",child:null},ml={type:"childremoved",child:null};class nn extends gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=nn.DEFAULT_UP.clone();const e=new H,t=new Bn,i=new hs,s=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new Ze}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Au,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(Sd,e)}rotateY(e){return this.rotateOnAxis(yd,e)}rotateZ(e){return this.rotateOnAxis(Ed,e)}translateOnAxis(e,t){return Md.copy(e).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sd,e)}translateY(e){return this.translateOnAxis(yd,e)}translateZ(e){return this.translateOnAxis(Ed,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Eo.copy(e):Eo.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Er,Eo,this.up):ni.lookAt(Eo,Er,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(ni),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Td),ys.child=e,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rg),ml.child=e,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Td),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,bg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Ag,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),f=o(e.shapes),u=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}nn.DEFAULT_UP=new H(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const In=new H,ii=new H,gl=new H,si=new H,Es=new H,Ts=new H,bd=new H,xl=new H,_l=new H,vl=new H,Ml=new St,Sl=new St,yl=new St;class Pn{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),In.subVectors(e,t),s.cross(In);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){In.subVectors(s,t),ii.subVectors(i,t),gl.subVectors(e,t);const o=In.dot(In),a=In.dot(ii),l=In.dot(gl),c=ii.dot(ii),d=ii.dot(gl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,p=(c*l-a*d)*u,x=(o*d-a*l)*u;return r.set(1-p-x,x,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(o,si.y),l.addScaledVector(a,si.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ml.setScalar(0),Sl.setScalar(0),yl.setScalar(0),Ml.fromBufferAttribute(e,t),Sl.fromBufferAttribute(e,i),yl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ml,r.x),o.addScaledVector(Sl,r.y),o.addScaledVector(yl,r.z),o}static isFrontFacing(e,t,i,s){return In.subVectors(i,t),ii.subVectors(e,t),In.cross(ii).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),In.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Pn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Es.subVectors(s,i),Ts.subVectors(r,i),xl.subVectors(e,i);const l=Es.dot(xl),c=Ts.dot(xl);if(l<=0&&c<=0)return t.copy(i);_l.subVectors(e,s);const d=Es.dot(_l),f=Ts.dot(_l);if(d>=0&&f<=d)return t.copy(s);const u=l*f-d*c;if(u<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(i).addScaledVector(Es,o);vl.subVectors(e,r);const p=Es.dot(vl),x=Ts.dot(vl);if(x>=0&&p<=x)return t.copy(r);const _=p*c-l*x;if(_<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(Ts,a);const g=d*x-p*f;if(g<=0&&f-d>=0&&p-x>=0)return bd.subVectors(r,s),a=(f-d)/(f-d+(p-x)),t.copy(s).addScaledVector(bd,a);const h=1/(g+_+u);return o=_*h,a=u*h,t.copy(i).addScaledVector(Es,o).addScaledVector(Ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},To={h:0,s:0,l:0};function El(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=Eu(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=El(o,r,e+1/3),this.g=El(o,r,e),this.b=El(o,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=xn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){const i=ep[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}copyLinearToSRGB(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return lt.workingToColorSpace(Kt.copy(this),e),Math.round(Ke(Kt.r*255,0,255))*65536+Math.round(Ke(Kt.g*255,0,255))*256+Math.round(Ke(Kt.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Kt.copy(this),t);const i=Kt.r,s=Kt.g,r=Kt.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=d<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=xn){lt.workingToColorSpace(Kt.copy(this),e);const t=Kt.r,i=Kt.g,s=Kt.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(To);const i=Br(Mi.h,To.h,t),s=Br(Mi.s,To.s,t),r=Br(Mi.l,To.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kt=new Qe;Qe.NAMES=ep;let Cg=0;class _r extends gr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=$s,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(i.blending=this.blending),this.side!==Li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nc&&(i.blendSrc=this.blendSrc),this.blendDst!==ic&&(i.blendDst=this.blendDst),this.blendEquation!==Wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ud&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class mi extends _r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Dt=new H,bo=new He;let wg=0;class Sn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Vc,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXY(t,bo.x,bo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=kn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ht(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vc&&(e.usage=this.usage),e}}class tp extends Sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class np extends Sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class dt extends Sn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Pg=0;const Tn=new wt,Tl=new nn,bs=new H,hn=new Ii,Tr=new Ii,Ft=new H;class pt extends gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jh(e)?np:tp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,i){return Tn.makeTranslation(e,t,i),this.applyMatrix4(Tn),this}scale(e,t,i){return Tn.makeScale(e,t,i),this.applyMatrix4(Tn),this}lookAt(e){return Tl.lookAt(e),Tl.updateMatrix(),this.applyMatrix4(Tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const i=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Tr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(hn.min,Tr.min),hn.expandByPoint(Ft),Ft.addVectors(hn.max,Tr.max),hn.expandByPoint(Ft)):(hn.expandByPoint(Tr.min),hn.expandByPoint(Tr.max))}hn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ft.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ft));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Ft.fromBufferAttribute(a,c),l&&(bs.fromBufferAttribute(e,c),Ft.add(bs)),s=Math.max(s,i.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Sn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new H,l[D]=new H;const c=new H,d=new H,f=new H,u=new He,p=new He,x=new He,_=new H,g=new H;function h(D,y,v){c.fromBufferAttribute(i,D),d.fromBufferAttribute(i,y),f.fromBufferAttribute(i,v),u.fromBufferAttribute(r,D),p.fromBufferAttribute(r,y),x.fromBufferAttribute(r,v),d.sub(c),f.sub(c),p.sub(u),x.sub(u);const L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(_.copy(d).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(L),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(L),a[D].add(_),a[y].add(_),a[v].add(_),l[D].add(g),l[y].add(g),l[v].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,y=T.length;D<y;++D){const v=T[D],L=v.start,k=v.count;for(let W=L,X=L+k;W<X;W+=3)h(e.getX(W+0),e.getX(W+1),e.getX(W+2))}const b=new H,S=new H,R=new H,C=new H;function P(D){R.fromBufferAttribute(s,D),C.copy(R);const y=a[D];b.copy(y),b.sub(R.multiplyScalar(R.dot(y))).normalize(),S.crossVectors(C,y);const L=S.dot(l[D])<0?-1:1;o.setXYZW(D,b.x,b.y,b.z,L)}for(let D=0,y=T.length;D<y;++D){const v=T[D],L=v.start,k=v.count;for(let W=L,X=L+k;W<X;W+=3)P(e.getX(W+0)),P(e.getX(W+1)),P(e.getX(W+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,d=new H,f=new H;if(e)for(let u=0,p=e.count;u<p;u+=3){const x=e.getX(u+0),_=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(d),l.add(d),c.add(d),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(a,l){const c=a.array,d=a.itemSize,f=a.normalized,u=new c.constructor(l.length*d);let p=0,x=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*d;for(let h=0;h<d;h++)u[x++]=c[p++]}return new Sn(u,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pt,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,f=c.length;d<f;d++){const u=c[d],p=e(u,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let f=0,u=c.length;f<u;f++){const p=c[f];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],f=r[c];for(let u=0,p=f.length;u<p;u++)d.push(f[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,d=o.length;c<d;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ad=new wt,Hi=new bu,Ao=new xr,Rd=new H,Ro=new H,Co=new H,wo=new H,bl=new H,Po=new H,Cd=new H,Lo=new H;class Ot extends nn{constructor(e=new pt,t=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],f=r[l];d!==0&&(bl.fromBufferAttribute(f,e),o?Po.addScaledVector(bl,d):Po.addScaledVector(bl.sub(t),d))}t.add(Po)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ao.copy(i.boundingSphere),Ao.applyMatrix4(r),Hi.copy(e.ray).recast(e.near),!(Ao.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Ao,Rd)===null||Hi.origin.distanceToSquared(Rd)>(e.far-e.near)**2))&&(Ad.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(Ad),!(i.boundingBox!==null&&Hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=u.length;x<_;x++){const g=u[x],h=o[g.materialIndex],T=Math.max(g.start,p.start),b=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let S=T,R=b;S<R;S+=3){const C=a.getX(S),P=a.getX(S+1),D=a.getX(S+2);s=Do(this,h,e,i,c,d,f,C,P,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const x=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let g=x,h=_;g<h;g+=3){const T=a.getX(g),b=a.getX(g+1),S=a.getX(g+2);s=Do(this,o,e,i,c,d,f,T,b,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,_=u.length;x<_;x++){const g=u[x],h=o[g.materialIndex],T=Math.max(g.start,p.start),b=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let S=T,R=b;S<R;S+=3){const C=S,P=S+1,D=S+2;s=Do(this,h,e,i,c,d,f,C,P,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const x=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=x,h=_;g<h;g+=3){const T=g,b=g+1,S=g+2;s=Do(this,o,e,i,c,d,f,T,b,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Lg(n,e,t,i,s,r,o,a){let l;if(e.side===cn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Li,a),l===null)return null;Lo.copy(a),Lo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Lo);return c<t.near||c>t.far?null:{distance:c,point:Lo.clone(),object:n}}function Do(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Ro),n.getVertexPosition(l,Co),n.getVertexPosition(c,wo);const d=Lg(n,e,t,i,Ro,Co,wo,Cd);if(d){const f=new H;Pn.getBarycoord(Cd,Ro,Co,wo,f),s&&(d.uv=Pn.getInterpolatedAttribute(s,a,l,c,f,new He)),r&&(d.uv1=Pn.getInterpolatedAttribute(r,a,l,c,f,new He)),o&&(d.normal=Pn.getInterpolatedAttribute(o,a,l,c,f,new H),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new H,materialIndex:0};Pn.getNormal(Ro,Co,wo,u.normal),d.face=u,d.barycoord=f}return d}class lo extends pt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],f=[];let u=0,p=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(f,2));function x(_,g,h,T,b,S,R,C,P,D,y){const v=S/P,L=R/D,k=S/2,W=R/2,X=C/2,$=P+1,Y=D+1;let z=0,I=0;const Z=new H;for(let ne=0;ne<Y;ne++){const ve=ne*L-W;for(let Te=0;Te<$;Te++){const Be=Te*v-k;Z[_]=Be*T,Z[g]=ve*b,Z[h]=X,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[g]=0,Z[h]=C>0?1:-1,d.push(Z.x,Z.y,Z.z),f.push(Te/P),f.push(1-ne/D),z+=1}}for(let ne=0;ne<D;ne++)for(let ve=0;ve<P;ve++){const Te=u+ve+$*ne,Be=u+ve+$*(ne+1),tt=u+(ve+1)+$*(ne+1),Xe=u+(ve+1)+$*ne;l.push(Te,Be,Xe),l.push(Be,tt,Xe),I+=6}a.addGroup(p,I,y),p+=I,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ar(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Qt(n){const e={};for(let t=0;t<n.length;t++){const i=ar(n[t]);for(const s in i)e[s]=i[s]}return e}function Dg(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ip(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const lr={clone:ar,merge:Qt};var Ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends _r{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ig,this.fragmentShader=Ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=Dg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class sp extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Si=new H,wd=new He,Pd=new He;class Cn extends sp{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Qr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qr*2*Math.atan(Math.tan(Or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,wd,Pd),t.subVectors(Pd,wd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Or*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const As=-90,Rs=1;class zg extends nn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Cn(As,Rs,e,t);s.layers=this.layers,this.add(s);const r=new Cn(As,Rs,e,t);r.layers=this.layers,this.add(r);const o=new Cn(As,Rs,e,t);o.layers=this.layers,this.add(o);const a=new Cn(As,Rs,e,t);a.layers=this.layers,this.add(a);const l=new Cn(As,Rs,e,t);l.layers=this.layers,this.add(l);const c=new Cn(As,Rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ca)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,d),e.setRenderTarget(f,u,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class rp extends Zt{constructor(e=[],t=sr,i,s,r,o,a,l,c,d){super(e,t,i,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class kg extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new rp(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new lo(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:ui});r.uniforms.tEquirect.value=t;const o=new Ot(s,r),a=t.minFilter;return t.minFilter===Ki&&(t.minFilter=$n),new zg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}class $i extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ng={type:"move"};class Al{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,i),h=this._getHandJoint(c,_);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}const d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=d.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&u>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new $i;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Ru{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Qe(e),this.near=t,this.far=i}clone(){return new Ru(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Hg extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class op{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vc,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Jt=new H;class jn{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=kn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ht(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=kn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Sn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new jn(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ap extends _r{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Cs;const br=new H,ws=new H,Ps=new H,Ls=new He,Ar=new He,lp=new wt,Io=new H,Rr=new H,Uo=new H,Ld=new He,Rl=new He,Dd=new He;class Fg extends nn{constructor(e=new ap){if(super(),this.isSprite=!0,this.type="Sprite",Cs===void 0){Cs=new pt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new op(t,5);Cs.setIndex([0,1,2,0,2,3]),Cs.setAttribute("position",new jn(i,3,0,!1)),Cs.setAttribute("uv",new jn(i,2,3,!1))}this.geometry=Cs,this.material=e,this.center=new He(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ws.setFromMatrixScale(this.matrixWorld),lp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ws.multiplyScalar(-Ps.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;zo(Io.set(-.5,-.5,0),Ps,o,ws,s,r),zo(Rr.set(.5,-.5,0),Ps,o,ws,s,r),zo(Uo.set(.5,.5,0),Ps,o,ws,s,r),Ld.set(0,0),Rl.set(1,0),Dd.set(1,1);let a=e.ray.intersectTriangle(Io,Rr,Uo,!1,br);if(a===null&&(zo(Rr.set(-.5,.5,0),Ps,o,ws,s,r),Rl.set(0,1),a=e.ray.intersectTriangle(Io,Uo,Rr,!1,br),a===null))return;const l=e.ray.origin.distanceTo(br);l<e.near||l>e.far||t.push({distance:l,point:br.clone(),uv:Pn.getInterpolation(br,Io,Rr,Uo,Ld,Rl,Dd,new He),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function zo(n,e,t,i,s,r){Ls.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ar.x=r*Ls.x-s*Ls.y,Ar.y=s*Ls.x+r*Ls.y):Ar.copy(Ls),n.copy(e),n.x+=Ar.x,n.y+=Ar.y,n.applyMatrix4(lp)}const Cl=new H,Og=new H,Bg=new Ze;class bi{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Cl.subVectors(i,t).cross(Og.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Cl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Bg.getNormalMatrix(e),s=this.coplanarPoint(Cl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fi=new xr,Gg=new He(.5,.5),ko=new H;class cp{constructor(e=new bi,t=new bi,i=new bi,s=new bi,r=new bi,o=new bi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Zn,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],d=r[4],f=r[5],u=r[6],p=r[7],x=r[8],_=r[9],g=r[10],h=r[11],T=r[12],b=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-o,p-d,h-x,R-T).normalize(),s[1].setComponents(c+o,p+d,h+x,R+T).normalize(),s[2].setComponents(c+a,p+f,h+_,R+b).normalize(),s[3].setComponents(c-a,p-f,h-_,R-b).normalize(),i)s[4].setComponents(l,u,g,S).normalize(),s[5].setComponents(c-l,p-u,h-g,R-S).normalize();else if(s[4].setComponents(c-l,p-u,h-g,R-S).normalize(),t===Zn)s[5].setComponents(c+l,p+u,h+g,R+S).normalize();else if(t===Ca)s[5].setComponents(l,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){Fi.center.set(0,0,0);const t=Gg.distanceTo(e.center);return Fi.radius=.7071067811865476+t,Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(ko.x=s.normal.x>0?e.max.x:e.min.x,ko.y=s.normal.y>0?e.max.y:e.min.y,ko.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ko)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Cu extends _r{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Pa=new H,La=new H,Id=new wt,Cr=new bu,No=new xr,wl=new H,Ud=new H;class Vg extends nn{constructor(e=new pt,t=new Cu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Pa.fromBufferAttribute(t,s-1),La.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Pa.distanceTo(La);e.setAttribute("lineDistance",new dt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(s),No.radius+=r,e.ray.intersectsSphere(No)===!1)return;Id.copy(s).invert(),Cr.copy(e.ray).applyMatrix4(Id);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const p=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let _=p,g=x-1;_<g;_+=c){const h=d.getX(_),T=d.getX(_+1),b=Ho(this,e,Cr,l,h,T,_);b&&t.push(b)}if(this.isLineLoop){const _=d.getX(x-1),g=d.getX(p),h=Ho(this,e,Cr,l,_,g,x-1);h&&t.push(h)}}else{const p=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let _=p,g=x-1;_<g;_+=c){const h=Ho(this,e,Cr,l,_,_+1,_);h&&t.push(h)}if(this.isLineLoop){const _=Ho(this,e,Cr,l,x-1,p,x-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ho(n,e,t,i,s,r,o){const a=n.geometry.attributes.position;if(Pa.fromBufferAttribute(a,s),La.fromBufferAttribute(a,r),t.distanceSqToSegment(Pa,La,wl,Ud)>i)return;wl.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(wl);if(!(c<e.near||c>e.far))return{distance:c,point:Ud.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const zd=new H,kd=new H;class up extends Vg{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)zd.fromBufferAttribute(t,s),kd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+zd.distanceTo(kd);e.setAttribute("lineDistance",new dt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Nd extends Zt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=vn,this.minFilter=vn,this.generateMipmaps=!1,this.needsUpdate=!0}}class Wg extends Zt{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class dp extends Zt{constructor(e,t,i=ls,s,r,o,a=vn,l=vn,c,d=jr,f=1){if(d!==jr&&d!==Jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,s,r,o,a,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class fp extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class wu extends pt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],f=[],u=[],p=[];let x=0;const _=[],g=i/2;let h=0;T(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new dt(f,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(p,2));function T(){const S=new H,R=new H;let C=0;const P=(t-e)/i;for(let D=0;D<=r;D++){const y=[],v=D/r,L=v*(t-e)+e;for(let k=0;k<=s;k++){const W=k/s,X=W*l+a,$=Math.sin(X),Y=Math.cos(X);R.x=L*$,R.y=-v*i+g,R.z=L*Y,f.push(R.x,R.y,R.z),S.set($,P,Y).normalize(),u.push(S.x,S.y,S.z),p.push(W,1-v),y.push(x++)}_.push(y)}for(let D=0;D<s;D++)for(let y=0;y<r;y++){const v=_[y][D],L=_[y+1][D],k=_[y+1][D+1],W=_[y][D+1];(e>0||y!==0)&&(d.push(v,L,W),C+=3),(t>0||y!==r-1)&&(d.push(L,k,W),C+=3)}c.addGroup(h,C,0),h+=C}function b(S){const R=x,C=new He,P=new H;let D=0;const y=S===!0?e:t,v=S===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,g*v,0),u.push(0,v,0),p.push(.5,.5),x++;const L=x;for(let k=0;k<=s;k++){const X=k/s*l+a,$=Math.cos(X),Y=Math.sin(X);P.x=y*Y,P.y=g*v,P.z=y*$,f.push(P.x,P.y,P.z),u.push(0,v,0),C.x=$*.5+.5,C.y=Y*.5*v+.5,p.push(C.x,C.y),x++}for(let k=0;k<s;k++){const W=R+k,X=L+k;S===!0?d.push(X,X+1,W):d.push(X+1,X,W),D+=3}c.addGroup(h,D,S===!0?1:2),h+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wu(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Pu extends wu{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Pu(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qa extends pt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,d=l+1,f=e/a,u=t/l,p=[],x=[],_=[],g=[];for(let h=0;h<d;h++){const T=h*u-o;for(let b=0;b<c;b++){const S=b*f-r;x.push(S,-T,0),_.push(0,0,1),g.push(b/a),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let T=0;T<a;T++){const b=T+c*h,S=T+c*(h+1),R=T+1+c*(h+1),C=T+1+c*h;p.push(b,S,C),p.push(S,R,C)}this.setIndex(p),this.setAttribute("position",new dt(x,3)),this.setAttribute("normal",new dt(_,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qa(e.width,e.height,e.widthSegments,e.heightSegments)}}class Xg extends pt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],i=new Set,s=new H,r=new H;if(e.index!==null){const o=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,d=l.length;c<d;++c){const f=l[c],u=f.start,p=f.count;for(let x=u,_=u+p;x<_;x+=3)for(let g=0;g<3;g++){const h=a.getX(x+g),T=a.getX(x+(g+1)%3);s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,T),Hd(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){const d=3*a+c,f=3*a+(c+1)%3;s.fromBufferAttribute(o,d),r.fromBufferAttribute(o,f),Hd(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new dt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function Hd(n,e,t){const i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}class Yg extends _r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=F0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class qg extends _r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class hp extends sp{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Kg extends pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class $g extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Zg{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class Wc extends op{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const Fd=new wt;class jg{constructor(e,t,i=0,s=1/0){this.ray=new bu(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Au,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fd),this}intersectObject(e,t=!0,i=[]){return Xc(e,this,i,t),i.sort(Od),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Xc(e[s],this,i,t);return i.sort(Od),i}}function Od(n,e){return n.distance-e.distance}function Xc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Xc(r[o],e,t,!0)}}const Bd=new H,Fo=new H,Ds=new H,Is=new H,Pl=new H,Jg=new H,Qg=new H;class ex{constructor(e=new H,t=new H){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Bd.subVectors(e,this.start),Fo.subVectors(this.end,this.start);const i=Fo.dot(Fo);let r=Fo.dot(Bd)/i;return t&&(r=Ke(r,0,1)),r}closestPointToPoint(e,t,i){const s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=Jg,i=Qg){const s=10000000000000001e-32;let r,o;const a=this.start,l=e.start,c=this.end,d=e.end;Ds.subVectors(c,a),Is.subVectors(d,l),Pl.subVectors(a,l);const f=Ds.dot(Ds),u=Is.dot(Is),p=Is.dot(Pl);if(f<=s&&u<=s)return t.copy(a),i.copy(l),t.sub(i),t.dot(t);if(f<=s)r=0,o=p/u,o=Ke(o,0,1);else{const x=Ds.dot(Pl);if(u<=s)o=0,r=Ke(-x/f,0,1);else{const _=Ds.dot(Is),g=f*u-_*_;g!==0?r=Ke((_*p-x*u)/g,0,1):r=0,o=(_*r+p)/u,o<0?(o=0,r=Ke(-x/f,0,1)):o>1&&(o=1,r=Ke((_-x)/f,0,1))}}return t.copy(a).add(Ds.multiplyScalar(r)),i.copy(l).add(Is.multiplyScalar(o)),t.sub(i),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class tx extends up{constructor(e=10,t=10,i=4473924,s=8947848){i=new Qe(i),s=new Qe(s);const r=t/2,o=e/t,a=e/2,l=[],c=[];for(let u=0,p=0,x=-a;u<=t;u++,x+=o){l.push(-a,0,x,a,0,x),l.push(x,0,-a,x,0,a);const _=u===r?i:s;_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3}const d=new pt;d.setAttribute("position",new dt(l,3)),d.setAttribute("color",new dt(c,3));const f=new Cu({vertexColors:!0,toneMapped:!1});super(d,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function Gd(n,e,t,i){const s=nx(i);switch(t){case qh:return n*e;case $h:return n*e/s.components*s.byteLength;case Mu:return n*e/s.components*s.byteLength;case Zh:return n*e*2/s.components*s.byteLength;case Su:return n*e*2/s.components*s.byteLength;case Kh:return n*e*3/s.components*s.byteLength;case Nn:return n*e*4/s.components*s.byteLength;case yu:return n*e*4/s.components*s.byteLength;case ua:case da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fa:case ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gc:case _c:return Math.max(n,16)*Math.max(e,8)/4;case mc:case xc:return Math.max(n,8)*Math.max(e,8)/2;case vc:case Mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case bc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case wc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Uc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case kc:case Nc:case Hc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Fc:case Oc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Bc:case Gc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nx(n){switch(n){case On:case Vh:return{byteLength:1,components:1};case $r:case Wh:case di:return{byteLength:2,components:1};case _u:case vu:return{byteLength:2,components:4};case ls:case xu:case li:return{byteLength:4,components:1};case Xh:case Yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gu);function pp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ix(n){const e=new WeakMap;function t(a,l){const c=a.array,d=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const d=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,d);else{f.sort((p,x)=>p.start-x.start);let u=0;for(let p=1;p<f.length;p++){const x=f[u],_=f[p];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++u,f[u]=_)}f.length=u+1;for(let p=0,x=f.length;p<x;p++){const _=f[p];n.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var sx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rx=`#ifdef USE_ALPHAHASH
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
#endif`,ox=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ax=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ux=`#ifdef USE_AOMAP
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
#endif`,dx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fx=`#ifdef USE_BATCHING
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
#endif`,hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,px=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xx=`#ifdef USE_IRIDESCENCE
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
#endif`,_x=`#ifdef USE_BUMPMAP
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ex=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ax=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rx=`#define PI 3.141592653589793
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
} // validated`,Cx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wx=`vec3 transformedNormal = objectNormal;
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
#endif`,Px=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ix=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",zx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xx=`#ifdef USE_GRADIENTMAP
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
}`,Yx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$x=`uniform bool receiveShadow;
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
#endif`,Zx=`#ifdef USE_ENVMAP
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
#endif`,jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qx=`BlinnPhongMaterial material;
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
#endif`,x_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,__=`#ifdef USE_MORPHNORMALS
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
#endif`,L_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,k_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N_=`float roughnessFactor = roughness;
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const iv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sv=`uniform sampler2D t2D;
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ov=`#ifdef ENVMAP_TYPE_CUBE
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
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`#include <common>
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
}`,uv=`#if DEPTH_PACKING == 3200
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
}`,dv=`#define DISTANCE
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
}`,fv=`#define DISTANCE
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mv=`uniform float scale;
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
}`,gv=`uniform vec3 diffuse;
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
}`,xv=`#include <common>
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
}`,_v=`uniform vec3 diffuse;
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
}`,vv=`#define LAMBERT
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
}`,Mv=`#define LAMBERT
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
}`,Sv=`#define MATCAP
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
}`,yv=`#define MATCAP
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
}`,Ev=`#define NORMAL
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
}`,Tv=`#define NORMAL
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
}`,bv=`#define PHONG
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
}`,Av=`#define PHONG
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
}`,Rv=`#define STANDARD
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
}`,Cv=`#define STANDARD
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
}`,wv=`#define TOON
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
}`,Pv=`#define TOON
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
}`,Lv=`uniform float size;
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
}`,Dv=`uniform vec3 diffuse;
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
}`,Iv=`#include <common>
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
}`,Uv=`uniform vec3 color;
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
}`,zv=`uniform float rotation;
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
}`,kv=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:sx,alphahash_pars_fragment:rx,alphamap_fragment:ox,alphamap_pars_fragment:ax,alphatest_fragment:lx,alphatest_pars_fragment:cx,aomap_fragment:ux,aomap_pars_fragment:dx,batching_pars_vertex:fx,batching_vertex:hx,begin_vertex:px,beginnormal_vertex:mx,bsdfs:gx,iridescence_fragment:xx,bumpmap_pars_fragment:_x,clipping_planes_fragment:vx,clipping_planes_pars_fragment:Mx,clipping_planes_pars_vertex:Sx,clipping_planes_vertex:yx,color_fragment:Ex,color_pars_fragment:Tx,color_pars_vertex:bx,color_vertex:Ax,common:Rx,cube_uv_reflection_fragment:Cx,defaultnormal_vertex:wx,displacementmap_pars_vertex:Px,displacementmap_vertex:Lx,emissivemap_fragment:Dx,emissivemap_pars_fragment:Ix,colorspace_fragment:Ux,colorspace_pars_fragment:zx,envmap_fragment:kx,envmap_common_pars_fragment:Nx,envmap_pars_fragment:Hx,envmap_pars_vertex:Fx,envmap_physical_pars_fragment:Zx,envmap_vertex:Ox,fog_vertex:Bx,fog_pars_vertex:Gx,fog_fragment:Vx,fog_pars_fragment:Wx,gradientmap_pars_fragment:Xx,lightmap_pars_fragment:Yx,lights_lambert_fragment:qx,lights_lambert_pars_fragment:Kx,lights_pars_begin:$x,lights_toon_fragment:jx,lights_toon_pars_fragment:Jx,lights_phong_fragment:Qx,lights_phong_pars_fragment:e_,lights_physical_fragment:t_,lights_physical_pars_fragment:n_,lights_fragment_begin:i_,lights_fragment_maps:s_,lights_fragment_end:r_,logdepthbuf_fragment:o_,logdepthbuf_pars_fragment:a_,logdepthbuf_pars_vertex:l_,logdepthbuf_vertex:c_,map_fragment:u_,map_pars_fragment:d_,map_particle_fragment:f_,map_particle_pars_fragment:h_,metalnessmap_fragment:p_,metalnessmap_pars_fragment:m_,morphinstance_vertex:g_,morphcolor_vertex:x_,morphnormal_vertex:__,morphtarget_pars_vertex:v_,morphtarget_vertex:M_,normal_fragment_begin:S_,normal_fragment_maps:y_,normal_pars_fragment:E_,normal_pars_vertex:T_,normal_vertex:b_,normalmap_pars_fragment:A_,clearcoat_normal_fragment_begin:R_,clearcoat_normal_fragment_maps:C_,clearcoat_pars_fragment:w_,iridescence_pars_fragment:P_,opaque_fragment:L_,packing:D_,premultiplied_alpha_fragment:I_,project_vertex:U_,dithering_fragment:z_,dithering_pars_fragment:k_,roughnessmap_fragment:N_,roughnessmap_pars_fragment:H_,shadowmap_pars_fragment:F_,shadowmap_pars_vertex:O_,shadowmap_vertex:B_,shadowmask_pars_fragment:G_,skinbase_vertex:V_,skinning_pars_vertex:W_,skinning_vertex:X_,skinnormal_vertex:Y_,specularmap_fragment:q_,specularmap_pars_fragment:K_,tonemapping_fragment:$_,tonemapping_pars_fragment:Z_,transmission_fragment:j_,transmission_pars_fragment:J_,uv_pars_fragment:Q_,uv_pars_vertex:ev,uv_vertex:tv,worldpos_vertex:nv,background_vert:iv,background_frag:sv,backgroundCube_vert:rv,backgroundCube_frag:ov,cube_vert:av,cube_frag:lv,depth_vert:cv,depth_frag:uv,distanceRGBA_vert:dv,distanceRGBA_frag:fv,equirect_vert:hv,equirect_frag:pv,linedashed_vert:mv,linedashed_frag:gv,meshbasic_vert:xv,meshbasic_frag:_v,meshlambert_vert:vv,meshlambert_frag:Mv,meshmatcap_vert:Sv,meshmatcap_frag:yv,meshnormal_vert:Ev,meshnormal_frag:Tv,meshphong_vert:bv,meshphong_frag:Av,meshphysical_vert:Rv,meshphysical_frag:Cv,meshtoon_vert:wv,meshtoon_frag:Pv,points_vert:Lv,points_frag:Dv,shadow_vert:Iv,shadow_frag:Uv,sprite_vert:zv,sprite_frag:kv},me={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},on={basic:{uniforms:Qt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Qt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Qe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Qt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Qt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Qt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Qe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Qt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Qt([me.points,me.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Qt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Qt([me.common,me.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Qt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Qt([me.sprite,me.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Qt([me.common,me.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Qt([me.lights,me.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};on.physical={uniforms:Qt([on.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const Oo={r:0,b:0,g:0},Oi=new Bn,Nv=new wt;function Hv(n,e,t,i,s,r,o){const a=new Qe(0);let l=r===!0?0:1,c,d,f=null,u=0,p=null;function x(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?t:e).get(S)),S}function _(b){let S=!1;const R=x(b);R===null?h(a,l):R&&R.isColor&&(h(R,1),S=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,S){const R=x(S);R&&(R.isCubeTexture||R.mapping===Ya)?(d===void 0&&(d=new Ot(new lo(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:ar(on.backgroundCube.uniforms),vertexShader:on.backgroundCube.vertexShader,fragmentShader:on.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Oi.copy(S.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),d.material.uniforms.envMap.value=R,d.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Nv.makeRotationFromEuler(Oi)),d.material.toneMapped=lt.getTransfer(R.colorSpace)!==xt,(f!==R||u!==R.version||p!==n.toneMapping)&&(d.material.needsUpdate=!0,f=R,u=R.version,p=n.toneMapping),d.layers.enableAll(),b.unshift(d,d.geometry,d.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Ot(new qa(2,2),new tn({name:"BackgroundMaterial",uniforms:ar(on.background.uniforms),vertexShader:on.background.vertexShader,fragmentShader:on.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=lt.getTransfer(R.colorSpace)!==xt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||u!==R.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=R,u=R.version,p=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function h(b,S){b.getRGB(Oo,ip(n)),i.buffers.color.setClear(Oo.r,Oo.g,Oo.b,S,o)}function T(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),l=S,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,h(a,l)},render:_,addToRenderList:g,dispose:T}}function Fv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(v,L,k,W,X){let $=!1;const Y=f(W,k,L);r!==Y&&(r=Y,c(r.object)),$=p(v,W,k,X),$&&x(v,W,k,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,S(v,L,k,W),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function d(v){return n.deleteVertexArray(v)}function f(v,L,k){const W=k.wireframe===!0;let X=i[v.id];X===void 0&&(X={},i[v.id]=X);let $=X[L.id];$===void 0&&($={},X[L.id]=$);let Y=$[W];return Y===void 0&&(Y=u(l()),$[W]=Y),Y}function u(v){const L=[],k=[],W=[];for(let X=0;X<t;X++)L[X]=0,k[X]=0,W[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:W,object:v,attributes:{},index:null}}function p(v,L,k,W){const X=r.attributes,$=L.attributes;let Y=0;const z=k.getAttributes();for(const I in z)if(z[I].location>=0){const ne=X[I];let ve=$[I];if(ve===void 0&&(I==="instanceMatrix"&&v.instanceMatrix&&(ve=v.instanceMatrix),I==="instanceColor"&&v.instanceColor&&(ve=v.instanceColor)),ne===void 0||ne.attribute!==ve||ve&&ne.data!==ve.data)return!0;Y++}return r.attributesNum!==Y||r.index!==W}function x(v,L,k,W){const X={},$=L.attributes;let Y=0;const z=k.getAttributes();for(const I in z)if(z[I].location>=0){let ne=$[I];ne===void 0&&(I==="instanceMatrix"&&v.instanceMatrix&&(ne=v.instanceMatrix),I==="instanceColor"&&v.instanceColor&&(ne=v.instanceColor));const ve={};ve.attribute=ne,ne&&ne.data&&(ve.data=ne.data),X[I]=ve,Y++}r.attributes=X,r.attributesNum=Y,r.index=W}function _(){const v=r.newAttributes;for(let L=0,k=v.length;L<k;L++)v[L]=0}function g(v){h(v,0)}function h(v,L){const k=r.newAttributes,W=r.enabledAttributes,X=r.attributeDivisors;k[v]=1,W[v]===0&&(n.enableVertexAttribArray(v),W[v]=1),X[v]!==L&&(n.vertexAttribDivisor(v,L),X[v]=L)}function T(){const v=r.newAttributes,L=r.enabledAttributes;for(let k=0,W=L.length;k<W;k++)L[k]!==v[k]&&(n.disableVertexAttribArray(k),L[k]=0)}function b(v,L,k,W,X,$,Y){Y===!0?n.vertexAttribIPointer(v,L,k,X,$):n.vertexAttribPointer(v,L,k,W,X,$)}function S(v,L,k,W){_();const X=W.attributes,$=k.getAttributes(),Y=L.defaultAttributeValues;for(const z in $){const I=$[z];if(I.location>=0){let Z=X[z];if(Z===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(Z=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(Z=v.instanceColor)),Z!==void 0){const ne=Z.normalized,ve=Z.itemSize,Te=e.get(Z);if(Te===void 0)continue;const Be=Te.buffer,tt=Te.type,Xe=Te.bytesPerElement,J=tt===n.INT||tt===n.UNSIGNED_INT||Z.gpuType===xu;if(Z.isInterleavedBufferAttribute){const te=Z.data,xe=te.stride,ke=Z.offset;if(te.isInstancedInterleavedBuffer){for(let m=0;m<I.locationSize;m++)h(I.location+m,te.meshPerAttribute);v.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let m=0;m<I.locationSize;m++)g(I.location+m);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let m=0;m<I.locationSize;m++)b(I.location+m,ve/I.locationSize,tt,ne,xe*Xe,(ke+ve/I.locationSize*m)*Xe,J)}else{if(Z.isInstancedBufferAttribute){for(let te=0;te<I.locationSize;te++)h(I.location+te,Z.meshPerAttribute);v.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let te=0;te<I.locationSize;te++)g(I.location+te);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let te=0;te<I.locationSize;te++)b(I.location+te,ve/I.locationSize,tt,ne,ve*Xe,ve/I.locationSize*te*Xe,J)}}else if(Y!==void 0){const ne=Y[z];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(I.location,ne);break;case 3:n.vertexAttrib3fv(I.location,ne);break;case 4:n.vertexAttrib4fv(I.location,ne);break;default:n.vertexAttrib1fv(I.location,ne)}}}}T()}function R(){D();for(const v in i){const L=i[v];for(const k in L){const W=L[k];for(const X in W)d(W[X].object),delete W[X];delete L[k]}delete i[v]}}function C(v){if(i[v.id]===void 0)return;const L=i[v.id];for(const k in L){const W=L[k];for(const X in W)d(W[X].object),delete W[X];delete L[k]}delete i[v.id]}function P(v){for(const L in i){const k=i[L];if(k[v.id]===void 0)continue;const W=k[v.id];for(const X in W)d(W[X].object),delete W[X];delete k[v.id]}}function D(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:g,disableUnusedAttributes:T}}function Ov(n,e,t){let i;function s(c){i=c}function r(c,d){n.drawArrays(i,c,d),t.update(d,i,1)}function o(c,d,f){f!==0&&(n.drawArraysInstanced(i,c,d,f),t.update(d,i,f))}function a(c,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,f);let p=0;for(let x=0;x<f;x++)p+=d[x];t.update(p,i,1)}function l(c,d,f,u){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)o(c[x],d[x],u[x]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,d,0,u,0,f);let x=0;for(let _=0;_<f;_++)x+=d[_]*u[_];t.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Bv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Nn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const D=P===di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==On&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==li&&!D)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:R,maxSamples:C}}function Gv(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new bi,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=d(f,u,0)},this.setState=function(f,u,p){const x=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,h=n.get(f);if(!s||x===null||x.length===0||r&&!g)r?d(null):c();else{const T=r?0:i,b=T*4;let S=h.clippingState||null;l.value=S,S=d(x,u,b,p);for(let R=0;R!==b;++R)S[R]=t[R];h.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,u,p,x){const _=f!==null?f.length:0;let g=null;if(_!==0){if(g=l.value,x!==!0||g===null){const h=p+_*4,T=u.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<h)&&(g=new Float32Array(h));for(let b=0,S=p;b!==_;++b,S+=4)o.copy(f[b]).applyMatrix4(T,a),o.normal.toArray(g,S),g[S+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Vv(n){let e=new WeakMap;function t(o,a){return a===dc?o.mapping=sr:a===fc&&(o.mapping=rr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===dc||a===fc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new kg(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Fs=4,Vd=[.125,.215,.35,.446,.526,.582],Xi=20,Ll=new hp,Wd=new Qe;let Dl=null,Il=0,Ul=0,zl=!1;const Vi=(1+Math.sqrt(5))/2,Us=1/Vi,Xd=[new H(-Vi,Us,0),new H(Vi,Us,0),new H(-Us,0,Vi),new H(Us,0,Vi),new H(0,Vi,-Us),new H(0,Vi,Us),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Wv=new H;class Yd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=Wv}=r;Dl=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dl,Il,Ul),this._renderer.xr.enabled=zl,e.scissorTest=!1,Bo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===sr||e.mapping===rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dl=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:di,format:Nn,colorSpace:or,depthBuffer:!1},s=qd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qd(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xv(r)),this._blurMaterial=Yv(r,e,t)}return s}_compileMaterial(e){const t=new Ot(this._lodPlanes[0],e);this._renderer.compile(t,Ll)}_sceneToCubeUV(e,t,i,s,r){const l=new Cn(90,1,t,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(Wd),f.toneMapping=Pi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const _=new mi({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new Ot(new lo,_);let h=!1;const T=e.background;T?T.isColor&&(_.color.copy(T),e.background=null,h=!0):(_.color.copy(Wd),h=!0);for(let b=0;b<6;b++){const S=b%3;S===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[b],r.y,r.z)):S===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[b]));const R=this._cubeSize;Bo(s,S*R,b>2?R:0,R,R),f.setRenderTarget(s),h&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=p,f.autoClear=u,e.background=T}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===sr||e.mapping===rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$d()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kd());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ot(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Bo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Ll)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xd[(s-r-1)%Xd.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new Ot(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Xi-1),_=r/x,g=isFinite(r)?1+Math.floor(d*_):Xi;g>Xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Xi}`);const h=[];let T=0;for(let P=0;P<Xi;++P){const D=P/_,y=Math.exp(-D*D/2);h.push(y),P===0?T+=y:P<g&&(T+=2*y)}for(let P=0;P<h.length;P++)h[P]=h[P]/T;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=h,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:b}=this;u.dTheta.value=x,u.mipInt.value=b-i;const S=this._sizeLods[s],R=3*S*(s>b-Fs?s-b+Fs:0),C=4*(this._cubeSize-S);Bo(t,R,C,3*S,2*S),l.setRenderTarget(t),l.render(f,Ll)}}function Xv(n){const e=[],t=[],i=[];let s=n;const r=n-Fs+1+Vd.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Fs?l=Vd[o-n+Fs-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),d=-c,f=1+c,u=[d,d,f,d,f,f,d,d,f,f,d,f],p=6,x=6,_=3,g=2,h=1,T=new Float32Array(_*x*p),b=new Float32Array(g*x*p),S=new Float32Array(h*x*p);for(let C=0;C<p;C++){const P=C%3*2/3-1,D=C>2?0:-1,y=[P,D,0,P+2/3,D,0,P+2/3,D+1,0,P,D,0,P+2/3,D+1,0,P,D+1,0];T.set(y,_*x*C),b.set(u,g*x*C);const v=[C,C,C,C,C,C];S.set(v,h*x*C)}const R=new pt;R.setAttribute("position",new Sn(T,_)),R.setAttribute("uv",new Sn(b,g)),R.setAttribute("faceIndex",new Sn(S,h)),e.push(R),s>Fs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function qd(n,e,t){const i=new Mn(n,e,t);return i.texture.mapping=Ya,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Bo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Yv(n,e,t){const i=new Float32Array(Xi),s=new H(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Kd(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function $d(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Lu(){return`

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
	`}function qv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===dc||l===fc,d=l===sr||l===rr;if(c||d){let f=e.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Yd(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return c&&p&&p.height>0||d&&p&&s(p)?(t===null&&(t=new Yd(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Kv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&eo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function $v(n,e,t,i){const s={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const x in u.attributes)e.remove(u.attributes[x]);u.removeEventListener("dispose",o),delete s[u.id];const p=r.get(u);p&&(e.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(f){const u=f.attributes;for(const p in u)e.update(u[p],n.ARRAY_BUFFER)}function c(f){const u=[],p=f.index,x=f.attributes.position;let _=0;if(p!==null){const T=p.array;_=p.version;for(let b=0,S=T.length;b<S;b+=3){const R=T[b+0],C=T[b+1],P=T[b+2];u.push(R,C,C,P,P,R)}}else if(x!==void 0){const T=x.array;_=x.version;for(let b=0,S=T.length/3-1;b<S;b+=3){const R=b+0,C=b+1,P=b+2;u.push(R,C,C,P,P,R)}}else return;const g=new(Jh(u)?np:tp)(u,1);g.version=_;const h=r.get(f);h&&e.remove(h),r.set(f,g)}function d(f){const u=r.get(f);if(u){const p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:d}}function Zv(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){n.drawElements(i,p,r,u*o),t.update(p,i,1)}function c(u,p,x){x!==0&&(n.drawElementsInstanced(i,p,r,u*o,x),t.update(p,i,x))}function d(u,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,x);let g=0;for(let h=0;h<x;h++)g+=p[h];t.update(g,i,1)}function f(u,p,x,_){if(x===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let h=0;h<u.length;h++)c(u[h]/o,p[h],_[h]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,_,0,x);let h=0;for(let T=0;T<x;T++)h+=p[T]*_[T];t.update(h,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function jv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Jv(n,e,t){const i=new WeakMap,s=new St;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0;let u=i.get(a);if(u===void 0||u.count!==f){let y=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],T=a.morphAttributes.color||[];let b=0;p===!0&&(b=1),x===!0&&(b=2),_===!0&&(b=3);let S=a.attributes.position.count*b,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const C=new Float32Array(S*R*4*f),P=new Qh(C,S,R,f);P.type=li,P.needsUpdate=!0;const D=b*4;for(let v=0;v<f;v++){const L=g[v],k=h[v],W=T[v],X=S*R*4*v;for(let $=0;$<L.count;$++){const Y=$*D;p===!0&&(s.fromBufferAttribute(L,$),C[X+Y+0]=s.x,C[X+Y+1]=s.y,C[X+Y+2]=s.z,C[X+Y+3]=0),x===!0&&(s.fromBufferAttribute(k,$),C[X+Y+4]=s.x,C[X+Y+5]=s.y,C[X+Y+6]=s.z,C[X+Y+7]=0),_===!0&&(s.fromBufferAttribute(W,$),C[X+Y+8]=s.x,C[X+Y+9]=s.y,C[X+Y+10]=s.z,C[X+Y+11]=W.itemSize===4?s.w:1)}}u={count:f,texture:P,size:new He(S,R)},i.set(a,u),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Qv(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,d=l.geometry,f=e.get(l,d);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const mp=new Zt,Zd=new dp(1,1),gp=new Qh,xp=new Mg,_p=new rp,jd=[],Jd=[],Qd=new Float32Array(16),ef=new Float32Array(9),tf=new Float32Array(4);function vr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=jd[s];if(r===void 0&&(r=new Float32Array(s),jd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Nt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ht(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ka(n,e){let t=Jd[e];t===void 0&&(t=new Int32Array(e),Jd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function eM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function tM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2fv(this.addr,e),Ht(t,e)}}function nM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;n.uniform3fv(this.addr,e),Ht(t,e)}}function iM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4fv(this.addr,e),Ht(t,e)}}function sM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Nt(t,i))return;tf.set(i),n.uniformMatrix2fv(this.addr,!1,tf),Ht(t,i)}}function rM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Nt(t,i))return;ef.set(i),n.uniformMatrix3fv(this.addr,!1,ef),Ht(t,i)}}function oM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Nt(t,i))return;Qd.set(i),n.uniformMatrix4fv(this.addr,!1,Qd),Ht(t,i)}}function aM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function lM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2iv(this.addr,e),Ht(t,e)}}function cM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3iv(this.addr,e),Ht(t,e)}}function uM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4iv(this.addr,e),Ht(t,e)}}function dM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function fM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2uiv(this.addr,e),Ht(t,e)}}function hM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3uiv(this.addr,e),Ht(t,e)}}function pM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4uiv(this.addr,e),Ht(t,e)}}function mM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Zd.compareFunction=jh,r=Zd):r=mp,t.setTexture2D(e||r,s)}function gM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||xp,s)}function xM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||_p,s)}function _M(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||gp,s)}function vM(n){switch(n){case 5126:return eM;case 35664:return tM;case 35665:return nM;case 35666:return iM;case 35674:return sM;case 35675:return rM;case 35676:return oM;case 5124:case 35670:return aM;case 35667:case 35671:return lM;case 35668:case 35672:return cM;case 35669:case 35673:return uM;case 5125:return dM;case 36294:return fM;case 36295:return hM;case 36296:return pM;case 35678:case 36198:case 36298:case 36306:case 35682:return mM;case 35679:case 36299:case 36307:return gM;case 35680:case 36300:case 36308:case 36293:return xM;case 36289:case 36303:case 36311:case 36292:return _M}}function MM(n,e){n.uniform1fv(this.addr,e)}function SM(n,e){const t=vr(e,this.size,2);n.uniform2fv(this.addr,t)}function yM(n,e){const t=vr(e,this.size,3);n.uniform3fv(this.addr,t)}function EM(n,e){const t=vr(e,this.size,4);n.uniform4fv(this.addr,t)}function TM(n,e){const t=vr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function bM(n,e){const t=vr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function AM(n,e){const t=vr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function RM(n,e){n.uniform1iv(this.addr,e)}function CM(n,e){n.uniform2iv(this.addr,e)}function wM(n,e){n.uniform3iv(this.addr,e)}function PM(n,e){n.uniform4iv(this.addr,e)}function LM(n,e){n.uniform1uiv(this.addr,e)}function DM(n,e){n.uniform2uiv(this.addr,e)}function IM(n,e){n.uniform3uiv(this.addr,e)}function UM(n,e){n.uniform4uiv(this.addr,e)}function zM(n,e,t){const i=this.cache,s=e.length,r=Ka(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||mp,r[o])}function kM(n,e,t){const i=this.cache,s=e.length,r=Ka(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xp,r[o])}function NM(n,e,t){const i=this.cache,s=e.length,r=Ka(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||_p,r[o])}function HM(n,e,t){const i=this.cache,s=e.length,r=Ka(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ht(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||gp,r[o])}function FM(n){switch(n){case 5126:return MM;case 35664:return SM;case 35665:return yM;case 35666:return EM;case 35674:return TM;case 35675:return bM;case 35676:return AM;case 5124:case 35670:return RM;case 35667:case 35671:return CM;case 35668:case 35672:return wM;case 35669:case 35673:return PM;case 5125:return LM;case 36294:return DM;case 36295:return IM;case 36296:return UM;case 35678:case 36198:case 36298:case 36306:case 35682:return zM;case 35679:case 36299:case 36307:return kM;case 35680:case 36300:case 36308:case 36293:return NM;case 36289:case 36303:case 36311:case 36292:return HM}}class OM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vM(t.type)}}class BM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=FM(t.type)}}class GM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const kl=/(\w+)(\])?(\[|\.)?/g;function nf(n,e){n.seq.push(e),n.map[e.id]=e}function VM(n,e,t){const i=n.name,s=i.length;for(kl.lastIndex=0;;){const r=kl.exec(i),o=kl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){nf(t,c===void 0?new OM(a,n,e):new BM(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new GM(a),nf(t,f)),t=f}}}class pa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);VM(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function sf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const WM=37297;let XM=0;function YM(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const rf=new Ze;function qM(n){lt._getMatrix(rf,lt.workingColorSpace,n);const e=`mat3( ${rf.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case Ra:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function of(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+YM(n.getShaderSource(e),a)}else return r}function KM(n,e){const t=qM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $M(n,e){let t;switch(e){case L0:t="Linear";break;case D0:t="Reinhard";break;case I0:t="Cineon";break;case U0:t="ACESFilmic";break;case k0:t="AgX";break;case N0:t="Neutral";break;case z0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Go=new H;function ZM(){lt.getLuminanceCoefficients(Go);const n=Go.x.toFixed(4),e=Go.y.toFixed(4),t=Go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function JM(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function QM(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function zr(n){return n!==""}function af(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const eS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(n){return n.replace(eS,nS)}const tS=new Map;function nS(n,e){let t=je[e];if(t===void 0){const i=tS.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Yc(t)}const iS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cf(n){return n.replace(iS,sS)}function sS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function rS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Oh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===u0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===oi&&(e="SHADOWMAP_TYPE_VSM"),e}function oS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case sr:case rr:e="ENVMAP_TYPE_CUBE";break;case Ya:e="ENVMAP_TYPE_CUBE_UV";break}return e}function aS(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===rr&&(e="ENVMAP_MODE_REFRACTION"),e}function lS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bh:e="ENVMAP_BLENDING_MULTIPLY";break;case w0:e="ENVMAP_BLENDING_MIX";break;case P0:e="ENVMAP_BLENDING_ADD";break}return e}function cS(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function uS(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=rS(t),c=oS(t),d=aS(t),f=lS(t),u=cS(t),p=jM(t),x=JM(r),_=s.createProgram();let g,h,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(zr).join(`
`),g.length>0&&(g+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(zr).join(`
`),h.length>0&&(h+=`
`)):(g=[uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),h=[uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?je.tonemapping_pars_fragment:"",t.toneMapping!==Pi?$M("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,KM("linearToOutputTexel",t.outputColorSpace),ZM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zr).join(`
`)),o=Yc(o),o=af(o,t),o=lf(o,t),a=Yc(a),a=af(a,t),a=lf(a,t),o=cf(o),a=cf(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,h=["#define varying in",t.glslVersion===fd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const b=T+g+o,S=T+h+a,R=sf(s,s.VERTEX_SHADER,b),C=sf(s,s.FRAGMENT_SHADER,S);s.attachShader(_,R),s.attachShader(_,C),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(L){if(n.debug.checkShaderErrors){const k=s.getProgramInfoLog(_)||"",W=s.getShaderInfoLog(R)||"",X=s.getShaderInfoLog(C)||"",$=k.trim(),Y=W.trim(),z=X.trim();let I=!0,Z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,R,C);else{const ne=of(s,R,"vertex"),ve=of(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+$+`
`+ne+`
`+ve)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(Y===""||z==="")&&(Z=!1);Z&&(L.diagnostics={runnable:I,programLog:$,vertexShader:{log:Y,prefix:g},fragmentShader:{log:z,prefix:h}})}s.deleteShader(R),s.deleteShader(C),D=new pa(s,_),y=QM(s,_)}let D;this.getUniforms=function(){return D===void 0&&P(this),D};let y;this.getAttributes=function(){return y===void 0&&P(this),y};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,WM)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=XM++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=C,this}let dS=0;class fS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new hS(e),t.set(e,i)),i}}class hS{constructor(e){this.id=dS++,this.code=e,this.usedTimes=0}}function pS(n,e,t,i,s,r,o){const a=new Au,l=new fS,c=new Set,d=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,v,L,k,W){const X=k.fog,$=W.geometry,Y=y.isMeshStandardMaterial?k.environment:null,z=(y.isMeshStandardMaterial?t:e).get(y.envMap||Y),I=z&&z.mapping===Ya?z.image.height:null,Z=x[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const ne=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ve=ne!==void 0?ne.length:0;let Te=0;$.morphAttributes.position!==void 0&&(Te=1),$.morphAttributes.normal!==void 0&&(Te=2),$.morphAttributes.color!==void 0&&(Te=3);let Be,tt,Xe,J;if(Z){const ut=on[Z];Be=ut.vertexShader,tt=ut.fragmentShader}else Be=y.vertexShader,tt=y.fragmentShader,l.update(y),Xe=l.getVertexShaderID(y),J=l.getFragmentShaderID(y);const te=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),ke=W.isInstancedMesh===!0,m=W.isBatchedMesh===!0,U=!!y.map,B=!!y.matcap,A=!!z,re=!!y.aoMap,j=!!y.lightMap,ie=!!y.bumpMap,oe=!!y.normalMap,Ee=!!y.displacementMap,ge=!!y.emissiveMap,Pe=!!y.metalnessMap,nt=!!y.roughnessMap,mt=y.anisotropy>0,w=y.clearcoat>0,M=y.dispersion>0,V=y.iridescence>0,ee=y.sheen>0,ae=y.transmission>0,Q=mt&&!!y.anisotropyMap,Ue=w&&!!y.clearcoatMap,he=w&&!!y.clearcoatNormalMap,Le=w&&!!y.clearcoatRoughnessMap,De=V&&!!y.iridescenceMap,de=V&&!!y.iridescenceThicknessMap,Se=ee&&!!y.sheenColorMap,Ge=ee&&!!y.sheenRoughnessMap,Ie=!!y.specularMap,_e=!!y.specularColorMap,$e=!!y.specularIntensityMap,F=ae&&!!y.transmissionMap,fe=ae&&!!y.thicknessMap,pe=!!y.gradientMap,Ae=!!y.alphaMap,ce=y.alphaTest>0,se=!!y.alphaHash,we=!!y.extensions;let We=Pi;y.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(We=n.toneMapping);const Mt={shaderID:Z,shaderType:y.type,shaderName:y.name,vertexShader:Be,fragmentShader:tt,defines:y.defines,customVertexShaderID:Xe,customFragmentShaderID:J,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:m,batchingColor:m&&W._colorsTexture!==null,instancing:ke,instancingColor:ke&&W.instanceColor!==null,instancingMorph:ke&&W.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:or,alphaToCoverage:!!y.alphaToCoverage,map:U,matcap:B,envMap:A,envMapMode:A&&z.mapping,envMapCubeUVHeight:I,aoMap:re,lightMap:j,bumpMap:ie,normalMap:oe,displacementMap:u&&Ee,emissiveMap:ge,normalMapObjectSpace:oe&&y.normalMapType===G0,normalMapTangentSpace:oe&&y.normalMapType===B0,metalnessMap:Pe,roughnessMap:nt,anisotropy:mt,anisotropyMap:Q,clearcoat:w,clearcoatMap:Ue,clearcoatNormalMap:he,clearcoatRoughnessMap:Le,dispersion:M,iridescence:V,iridescenceMap:De,iridescenceThicknessMap:de,sheen:ee,sheenColorMap:Se,sheenRoughnessMap:Ge,specularMap:Ie,specularColorMap:_e,specularIntensityMap:$e,transmission:ae,transmissionMap:F,thicknessMap:fe,gradientMap:pe,opaque:y.transparent===!1&&y.blending===$s&&y.alphaToCoverage===!1,alphaMap:Ae,alphaTest:ce,alphaHash:se,combine:y.combine,mapUv:U&&_(y.map.channel),aoMapUv:re&&_(y.aoMap.channel),lightMapUv:j&&_(y.lightMap.channel),bumpMapUv:ie&&_(y.bumpMap.channel),normalMapUv:oe&&_(y.normalMap.channel),displacementMapUv:Ee&&_(y.displacementMap.channel),emissiveMapUv:ge&&_(y.emissiveMap.channel),metalnessMapUv:Pe&&_(y.metalnessMap.channel),roughnessMapUv:nt&&_(y.roughnessMap.channel),anisotropyMapUv:Q&&_(y.anisotropyMap.channel),clearcoatMapUv:Ue&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:he&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:de&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&_(y.sheenRoughnessMap.channel),specularMapUv:Ie&&_(y.specularMap.channel),specularColorMapUv:_e&&_(y.specularColorMap.channel),specularIntensityMapUv:$e&&_(y.specularIntensityMap.channel),transmissionMapUv:F&&_(y.transmissionMap.channel),thicknessMapUv:fe&&_(y.thicknessMap.channel),alphaMapUv:Ae&&_(y.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(oe||mt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!$.attributes.uv&&(U||Ae),fog:!!X,useFog:y.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xe,skinning:W.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Te,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:U&&y.map.isVideoTexture===!0&&lt.getTransfer(y.map.colorSpace)===xt,decodeVideoTextureEmissive:ge&&y.emissiveMap.isVideoTexture===!0&&lt.getTransfer(y.emissiveMap.colorSpace)===xt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ln,flipSided:y.side===cn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:we&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&y.extensions.multiDraw===!0||m)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Mt.vertexUv1s=c.has(1),Mt.vertexUv2s=c.has(2),Mt.vertexUv3s=c.has(3),c.clear(),Mt}function h(y){const v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(const L in y.defines)v.push(L),v.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(T(v,y),b(v,y),v.push(n.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function T(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function b(y,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),y.push(a.mask)}function S(y){const v=x[y.type];let L;if(v){const k=on[v];L=lr.clone(k.uniforms)}else L=y.uniforms;return L}function R(y,v){let L;for(let k=0,W=d.length;k<W;k++){const X=d[k];if(X.cacheKey===v){L=X,++L.usedTimes;break}}return L===void 0&&(L=new uS(n,v,y,r),d.push(L)),L}function C(y){if(--y.usedTimes===0){const v=d.indexOf(y);d[v]=d[d.length-1],d.pop(),y.destroy()}}function P(y){l.remove(y)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:h,getUniforms:S,acquireProgram:R,releaseProgram:C,releaseShaderCache:P,programs:d,dispose:D}}function mS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function gS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function df(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ff(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f,u,p,x,_,g){let h=n[e];return h===void 0?(h={id:f.id,object:f,geometry:u,material:p,groupOrder:x,renderOrder:f.renderOrder,z:_,group:g},n[e]=h):(h.id=f.id,h.object=f,h.geometry=u,h.material=p,h.groupOrder=x,h.renderOrder=f.renderOrder,h.z=_,h.group=g),e++,h}function a(f,u,p,x,_,g){const h=o(f,u,p,x,_,g);p.transmission>0?i.push(h):p.transparent===!0?s.push(h):t.push(h)}function l(f,u,p,x,_,g){const h=o(f,u,p,x,_,g);p.transmission>0?i.unshift(h):p.transparent===!0?s.unshift(h):t.unshift(h)}function c(f,u){t.length>1&&t.sort(f||gS),i.length>1&&i.sort(u||df),s.length>1&&s.sort(u||df)}function d(){for(let f=e,u=n.length;f<u;f++){const p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:d,sort:c}}function xS(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new ff,n.set(i,[o])):s>=r.length?(o=new ff,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function _S(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Qe};break;case"SpotLight":t={position:new H,direction:new H,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function vS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let MS=0;function SS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yS(n){const e=new _S,t=vS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);const s=new H,r=new wt,o=new wt;function a(c){let d=0,f=0,u=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let p=0,x=0,_=0,g=0,h=0,T=0,b=0,S=0,R=0,C=0,P=0;c.sort(SS);for(let y=0,v=c.length;y<v;y++){const L=c[y],k=L.color,W=L.intensity,X=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=k.r*W,f+=k.g*W,u+=k.b*W;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(L.sh.coefficients[Y],W);P++}else if(L.isDirectionalLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const z=L.shadow,I=t.get(L);I.shadowIntensity=z.intensity,I.shadowBias=z.bias,I.shadowNormalBias=z.normalBias,I.shadowRadius=z.radius,I.shadowMapSize=z.mapSize,i.directionalShadow[p]=I,i.directionalShadowMap[p]=$,i.directionalShadowMatrix[p]=L.shadow.matrix,T++}i.directional[p]=Y,p++}else if(L.isSpotLight){const Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(k).multiplyScalar(W),Y.distance=X,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,i.spot[_]=Y;const z=L.shadow;if(L.map&&(i.spotLightMap[R]=L.map,R++,z.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[_]=z.matrix,L.castShadow){const I=t.get(L);I.shadowIntensity=z.intensity,I.shadowBias=z.bias,I.shadowNormalBias=z.normalBias,I.shadowRadius=z.radius,I.shadowMapSize=z.mapSize,i.spotShadow[_]=I,i.spotShadowMap[_]=$,S++}_++}else if(L.isRectAreaLight){const Y=e.get(L);Y.color.copy(k).multiplyScalar(W),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=Y,g++}else if(L.isPointLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){const z=L.shadow,I=t.get(L);I.shadowIntensity=z.intensity,I.shadowBias=z.bias,I.shadowNormalBias=z.normalBias,I.shadowRadius=z.radius,I.shadowMapSize=z.mapSize,I.shadowCameraNear=z.camera.near,I.shadowCameraFar=z.camera.far,i.pointShadow[x]=I,i.pointShadowMap[x]=$,i.pointShadowMatrix[x]=L.shadow.matrix,b++}i.point[x]=Y,x++}else if(L.isHemisphereLight){const Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(W),Y.groundColor.copy(L.groundColor).multiplyScalar(W),i.hemi[h]=Y,h++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=u;const D=i.hash;(D.directionalLength!==p||D.pointLength!==x||D.spotLength!==_||D.rectAreaLength!==g||D.hemiLength!==h||D.numDirectionalShadows!==T||D.numPointShadows!==b||D.numSpotShadows!==S||D.numSpotMaps!==R||D.numLightProbes!==P)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=g,i.point.length=x,i.hemi.length=h,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=S+R-C,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=P,D.directionalLength=p,D.pointLength=x,D.spotLength=_,D.rectAreaLength=g,D.hemiLength=h,D.numDirectionalShadows=T,D.numPointShadows=b,D.numSpotShadows=S,D.numSpotMaps=R,D.numLightProbes=P,i.version=MS++)}function l(c,d){let f=0,u=0,p=0,x=0,_=0;const g=d.matrixWorldInverse;for(let h=0,T=c.length;h<T;h++){const b=c[h];if(b.isDirectionalLight){const S=i.directional[f];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(b.isSpotLight){const S=i.spot[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(b.isRectAreaLight){const S=i.rectArea[x];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){const S=i.point[u];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){const S=i.hemi[_];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function hf(n){const e=new yS(n),t=[],i=[];function s(d){c.camera=d,t.length=0,i.length=0}function r(d){t.push(d)}function o(d){i.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ES(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new hf(n),e.set(s,[a])):r>=o.length?(a=new hf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const TS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bS=`uniform sampler2D shadow_pass;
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
}`;function AS(n,e,t){let i=new cp;const s=new He,r=new He,o=new St,a=new Yg({depthPacking:O0}),l=new qg,c={},d=t.maxTextureSize,f={[Li]:cn,[cn]:Li,[ln]:ln},u=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:TS,fragmentShader:bS}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const x=new pt;x.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ot(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oh;let h=this.type;this.render=function(C,P,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;const y=n.getRenderTarget(),v=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),k=n.state;k.setBlending(ui),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const W=h!==oi&&this.type===oi,X=h===oi&&this.type!==oi;for(let $=0,Y=C.length;$<Y;$++){const z=C[$],I=z.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);const Z=I.getFrameExtents();if(s.multiply(Z),r.copy(I.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Z.x),s.x=r.x*Z.x,I.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Z.y),s.y=r.y*Z.y,I.mapSize.y=r.y)),I.map===null||W===!0||X===!0){const ve=this.type!==oi?{minFilter:vn,magFilter:vn}:{};I.map!==null&&I.map.dispose(),I.map=new Mn(s.x,s.y,ve),I.map.texture.name=z.name+".shadowMap",I.camera.updateProjectionMatrix()}n.setRenderTarget(I.map),n.clear();const ne=I.getViewportCount();for(let ve=0;ve<ne;ve++){const Te=I.getViewport(ve);o.set(r.x*Te.x,r.y*Te.y,r.x*Te.z,r.y*Te.w),k.viewport(o),I.updateMatrices(z,ve),i=I.getFrustum(),S(P,D,I.camera,z,this.type)}I.isPointLightShadow!==!0&&this.type===oi&&T(I,D),I.needsUpdate=!1}h=this.type,g.needsUpdate=!1,n.setRenderTarget(y,v,L)};function T(C,P){const D=e.update(_);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Mn(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(P,null,D,u,_,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(P,null,D,p,_,null)}function b(C,P,D,y){let v=null;const L=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(L!==void 0)v=L;else if(v=D.isPointLight===!0?l:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const k=v.uuid,W=P.uuid;let X=c[k];X===void 0&&(X={},c[k]=X);let $=X[W];$===void 0&&($=v.clone(),X[W]=$,P.addEventListener("dispose",R)),v=$}if(v.visible=P.visible,v.wireframe=P.wireframe,y===oi?v.side=P.shadowSide!==null?P.shadowSide:P.side:v.side=P.shadowSide!==null?P.shadowSide:f[P.side],v.alphaMap=P.alphaMap,v.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,v.map=P.map,v.clipShadows=P.clipShadows,v.clippingPlanes=P.clippingPlanes,v.clipIntersection=P.clipIntersection,v.displacementMap=P.displacementMap,v.displacementScale=P.displacementScale,v.displacementBias=P.displacementBias,v.wireframeLinewidth=P.wireframeLinewidth,v.linewidth=P.linewidth,D.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const k=n.properties.get(v);k.light=D}return v}function S(C,P,D,y,v){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===oi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);const W=e.update(C),X=C.material;if(Array.isArray(X)){const $=W.groups;for(let Y=0,z=$.length;Y<z;Y++){const I=$[Y],Z=X[I.materialIndex];if(Z&&Z.visible){const ne=b(C,Z,y,v);C.onBeforeShadow(n,C,P,D,W,ne,I),n.renderBufferDirect(D,null,W,ne,C,I),C.onAfterShadow(n,C,P,D,W,ne,I)}}}else if(X.visible){const $=b(C,X,y,v);C.onBeforeShadow(n,C,P,D,W,$,null),n.renderBufferDirect(D,null,W,$,C,null),C.onAfterShadow(n,C,P,D,W,$,null)}}const k=C.children;for(let W=0,X=k.length;W<X;W++)S(k[W],P,D,y,v)}function R(C){C.target.removeEventListener("dispose",R);for(const D in c){const y=c[D],v=C.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}const RS={[sc]:rc,[oc]:cc,[ac]:uc,[ir]:lc,[rc]:sc,[cc]:oc,[uc]:ac,[lc]:ir};function CS(n,e){function t(){let F=!1;const fe=new St;let pe=null;const Ae=new St(0,0,0,0);return{setMask:function(ce){pe!==ce&&!F&&(n.colorMask(ce,ce,ce,ce),pe=ce)},setLocked:function(ce){F=ce},setClear:function(ce,se,we,We,Mt){Mt===!0&&(ce*=We,se*=We,we*=We),fe.set(ce,se,we,We),Ae.equals(fe)===!1&&(n.clearColor(ce,se,we,We),Ae.copy(fe))},reset:function(){F=!1,pe=null,Ae.set(-1,0,0,0)}}}function i(){let F=!1,fe=!1,pe=null,Ae=null,ce=null;return{setReversed:function(se){if(fe!==se){const we=e.get("EXT_clip_control");se?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),fe=se;const We=ce;ce=null,this.setClear(We)}},getReversed:function(){return fe},setTest:function(se){se?te(n.DEPTH_TEST):xe(n.DEPTH_TEST)},setMask:function(se){pe!==se&&!F&&(n.depthMask(se),pe=se)},setFunc:function(se){if(fe&&(se=RS[se]),Ae!==se){switch(se){case sc:n.depthFunc(n.NEVER);break;case rc:n.depthFunc(n.ALWAYS);break;case oc:n.depthFunc(n.LESS);break;case ir:n.depthFunc(n.LEQUAL);break;case ac:n.depthFunc(n.EQUAL);break;case lc:n.depthFunc(n.GEQUAL);break;case cc:n.depthFunc(n.GREATER);break;case uc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=se}},setLocked:function(se){F=se},setClear:function(se){ce!==se&&(fe&&(se=1-se),n.clearDepth(se),ce=se)},reset:function(){F=!1,pe=null,Ae=null,ce=null,fe=!1}}}function s(){let F=!1,fe=null,pe=null,Ae=null,ce=null,se=null,we=null,We=null,Mt=null;return{setTest:function(ut){F||(ut?te(n.STENCIL_TEST):xe(n.STENCIL_TEST))},setMask:function(ut){fe!==ut&&!F&&(n.stencilMask(ut),fe=ut)},setFunc:function(ut,Qn,Gn){(pe!==ut||Ae!==Qn||ce!==Gn)&&(n.stencilFunc(ut,Qn,Gn),pe=ut,Ae=Qn,ce=Gn)},setOp:function(ut,Qn,Gn){(se!==ut||we!==Qn||We!==Gn)&&(n.stencilOp(ut,Qn,Gn),se=ut,we=Qn,We=Gn)},setLocked:function(ut){F=ut},setClear:function(ut){Mt!==ut&&(n.clearStencil(ut),Mt=ut)},reset:function(){F=!1,fe=null,pe=null,Ae=null,ce=null,se=null,we=null,We=null,Mt=null}}}const r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let d={},f={},u=new WeakMap,p=[],x=null,_=!1,g=null,h=null,T=null,b=null,S=null,R=null,C=null,P=new Qe(0,0,0),D=0,y=!1,v=null,L=null,k=null,W=null,X=null;const $=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,z=0;const I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(I)[1]),Y=z>=1):I.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),Y=z>=2);let Z=null,ne={};const ve=n.getParameter(n.SCISSOR_BOX),Te=n.getParameter(n.VIEWPORT),Be=new St().fromArray(ve),tt=new St().fromArray(Te);function Xe(F,fe,pe,Ae){const ce=new Uint8Array(4),se=n.createTexture();n.bindTexture(F,se),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let we=0;we<pe;we++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(fe+we,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return se}const J={};J[n.TEXTURE_2D]=Xe(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=Xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=Xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=Xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(n.DEPTH_TEST),o.setFunc(ir),ie(!1),oe(ad),te(n.CULL_FACE),re(ui);function te(F){d[F]!==!0&&(n.enable(F),d[F]=!0)}function xe(F){d[F]!==!1&&(n.disable(F),d[F]=!1)}function ke(F,fe){return f[F]!==fe?(n.bindFramebuffer(F,fe),f[F]=fe,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=fe),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function m(F,fe){let pe=p,Ae=!1;if(F){pe=u.get(fe),pe===void 0&&(pe=[],u.set(fe,pe));const ce=F.textures;if(pe.length!==ce.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let se=0,we=ce.length;se<we;se++)pe[se]=n.COLOR_ATTACHMENT0+se;pe.length=ce.length,Ae=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(pe)}function U(F){return x!==F?(n.useProgram(F),x=F,!0):!1}const B={[Wi]:n.FUNC_ADD,[f0]:n.FUNC_SUBTRACT,[h0]:n.FUNC_REVERSE_SUBTRACT};B[p0]=n.MIN,B[m0]=n.MAX;const A={[g0]:n.ZERO,[x0]:n.ONE,[_0]:n.SRC_COLOR,[nc]:n.SRC_ALPHA,[T0]:n.SRC_ALPHA_SATURATE,[y0]:n.DST_COLOR,[M0]:n.DST_ALPHA,[v0]:n.ONE_MINUS_SRC_COLOR,[ic]:n.ONE_MINUS_SRC_ALPHA,[E0]:n.ONE_MINUS_DST_COLOR,[S0]:n.ONE_MINUS_DST_ALPHA,[b0]:n.CONSTANT_COLOR,[A0]:n.ONE_MINUS_CONSTANT_COLOR,[R0]:n.CONSTANT_ALPHA,[C0]:n.ONE_MINUS_CONSTANT_ALPHA};function re(F,fe,pe,Ae,ce,se,we,We,Mt,ut){if(F===ui){_===!0&&(xe(n.BLEND),_=!1);return}if(_===!1&&(te(n.BLEND),_=!0),F!==d0){if(F!==g||ut!==y){if((h!==Wi||S!==Wi)&&(n.blendEquation(n.FUNC_ADD),h=Wi,S=Wi),ut)switch(F){case $s:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kr:n.blendFunc(n.ONE,n.ONE);break;case ld:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case cd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case $s:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ld:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}T=null,b=null,R=null,C=null,P.set(0,0,0),D=0,g=F,y=ut}return}ce=ce||fe,se=se||pe,we=we||Ae,(fe!==h||ce!==S)&&(n.blendEquationSeparate(B[fe],B[ce]),h=fe,S=ce),(pe!==T||Ae!==b||se!==R||we!==C)&&(n.blendFuncSeparate(A[pe],A[Ae],A[se],A[we]),T=pe,b=Ae,R=se,C=we),(We.equals(P)===!1||Mt!==D)&&(n.blendColor(We.r,We.g,We.b,Mt),P.copy(We),D=Mt),g=F,y=!1}function j(F,fe){F.side===ln?xe(n.CULL_FACE):te(n.CULL_FACE);let pe=F.side===cn;fe&&(pe=!pe),ie(pe),F.blending===$s&&F.transparent===!1?re(ui):re(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const Ae=F.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ge(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ie(F){v!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),v=F)}function oe(F){F!==l0?(te(n.CULL_FACE),F!==L&&(F===ad?n.cullFace(n.BACK):F===c0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xe(n.CULL_FACE),L=F}function Ee(F){F!==k&&(Y&&n.lineWidth(F),k=F)}function ge(F,fe,pe){F?(te(n.POLYGON_OFFSET_FILL),(W!==fe||X!==pe)&&(n.polygonOffset(fe,pe),W=fe,X=pe)):xe(n.POLYGON_OFFSET_FILL)}function Pe(F){F?te(n.SCISSOR_TEST):xe(n.SCISSOR_TEST)}function nt(F){F===void 0&&(F=n.TEXTURE0+$-1),Z!==F&&(n.activeTexture(F),Z=F)}function mt(F,fe,pe){pe===void 0&&(Z===null?pe=n.TEXTURE0+$-1:pe=Z);let Ae=ne[pe];Ae===void 0&&(Ae={type:void 0,texture:void 0},ne[pe]=Ae),(Ae.type!==F||Ae.texture!==fe)&&(Z!==pe&&(n.activeTexture(pe),Z=pe),n.bindTexture(F,fe||J[F]),Ae.type=F,Ae.texture=fe)}function w(){const F=ne[Z];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function he(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Le(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Se(F){Be.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Be.copy(F))}function Ge(F){tt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),tt.copy(F))}function Ie(F,fe){let pe=c.get(fe);pe===void 0&&(pe=new WeakMap,c.set(fe,pe));let Ae=pe.get(F);Ae===void 0&&(Ae=n.getUniformBlockIndex(fe,F.name),pe.set(F,Ae))}function _e(F,fe){const Ae=c.get(fe).get(F);l.get(fe)!==Ae&&(n.uniformBlockBinding(fe,Ae,F.__bindingPointIndex),l.set(fe,Ae))}function $e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},Z=null,ne={},f={},u=new WeakMap,p=[],x=null,_=!1,g=null,h=null,T=null,b=null,S=null,R=null,C=null,P=new Qe(0,0,0),D=0,y=!1,v=null,L=null,k=null,W=null,X=null,Be.set(0,0,n.canvas.width,n.canvas.height),tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:xe,bindFramebuffer:ke,drawBuffers:m,useProgram:U,setBlending:re,setMaterial:j,setFlipSided:ie,setCullFace:oe,setLineWidth:Ee,setPolygonOffset:ge,setScissorTest:Pe,activeTexture:nt,bindTexture:mt,unbindTexture:w,compressedTexImage2D:M,compressedTexImage3D:V,texImage2D:De,texImage3D:de,updateUBOMapping:Ie,uniformBlockBinding:_e,texStorage2D:he,texStorage3D:Le,texSubImage2D:ee,texSubImage3D:ae,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ue,scissor:Se,viewport:Ge,reset:$e}}function wS(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,d=new WeakMap;let f;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(w,M){return p?new OffscreenCanvas(w,M):wa("canvas")}function _(w,M,V){let ee=1;const ae=mt(w);if((ae.width>V||ae.height>V)&&(ee=V/Math.max(ae.width,ae.height)),ee<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const Q=Math.floor(ee*ae.width),Ue=Math.floor(ee*ae.height);f===void 0&&(f=x(Q,Ue));const he=M?x(Q,Ue):f;return he.width=Q,he.height=Ue,he.getContext("2d").drawImage(w,0,0,Q,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Q+"x"+Ue+")."),he}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),w;return w}function g(w){return w.generateMipmaps}function h(w){n.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(w,M,V,ee,ae=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Q=M;if(M===n.RED&&(V===n.FLOAT&&(Q=n.R32F),V===n.HALF_FLOAT&&(Q=n.R16F),V===n.UNSIGNED_BYTE&&(Q=n.R8)),M===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.R8UI),V===n.UNSIGNED_SHORT&&(Q=n.R16UI),V===n.UNSIGNED_INT&&(Q=n.R32UI),V===n.BYTE&&(Q=n.R8I),V===n.SHORT&&(Q=n.R16I),V===n.INT&&(Q=n.R32I)),M===n.RG&&(V===n.FLOAT&&(Q=n.RG32F),V===n.HALF_FLOAT&&(Q=n.RG16F),V===n.UNSIGNED_BYTE&&(Q=n.RG8)),M===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RG8UI),V===n.UNSIGNED_SHORT&&(Q=n.RG16UI),V===n.UNSIGNED_INT&&(Q=n.RG32UI),V===n.BYTE&&(Q=n.RG8I),V===n.SHORT&&(Q=n.RG16I),V===n.INT&&(Q=n.RG32I)),M===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),V===n.UNSIGNED_INT&&(Q=n.RGB32UI),V===n.BYTE&&(Q=n.RGB8I),V===n.SHORT&&(Q=n.RGB16I),V===n.INT&&(Q=n.RGB32I)),M===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),V===n.UNSIGNED_INT&&(Q=n.RGBA32UI),V===n.BYTE&&(Q=n.RGBA8I),V===n.SHORT&&(Q=n.RGBA16I),V===n.INT&&(Q=n.RGBA32I)),M===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),M===n.RGBA){const Ue=ae?Ra:lt.getTransfer(ee);V===n.FLOAT&&(Q=n.RGBA32F),V===n.HALF_FLOAT&&(Q=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Q=Ue===xt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function S(w,M){let V;return w?M===null||M===ls||M===Zr?V=n.DEPTH24_STENCIL8:M===li?V=n.DEPTH32F_STENCIL8:M===$r&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ls||M===Zr?V=n.DEPTH_COMPONENT24:M===li?V=n.DEPTH_COMPONENT32F:M===$r&&(V=n.DEPTH_COMPONENT16),V}function R(w,M){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==vn&&w.minFilter!==$n?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function C(w){const M=w.target;M.removeEventListener("dispose",C),D(M),M.isVideoTexture&&d.delete(M)}function P(w){const M=w.target;M.removeEventListener("dispose",P),v(M)}function D(w){const M=i.get(w);if(M.__webglInit===void 0)return;const V=w.source,ee=u.get(V);if(ee){const ae=ee[M.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&y(w),Object.keys(ee).length===0&&u.delete(V)}i.remove(w)}function y(w){const M=i.get(w);n.deleteTexture(M.__webglTexture);const V=w.source,ee=u.get(V);delete ee[M.__cacheKey],o.memory.textures--}function v(w){const M=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let ae=0;ae<M.__webglFramebuffer[ee].length;ae++)n.deleteFramebuffer(M.__webglFramebuffer[ee][ae]);else n.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)n.deleteFramebuffer(M.__webglFramebuffer[ee]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const V=w.textures;for(let ee=0,ae=V.length;ee<ae;ee++){const Q=i.get(V[ee]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(V[ee])}i.remove(w)}let L=0;function k(){L=0}function W(){const w=L;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),L+=1,w}function X(w){const M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function $(w,M){const V=i.get(w);if(w.isVideoTexture&&Pe(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&V.__version!==w.version){const ee=w.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(V,w,M);return}}else w.isExternalTexture&&(V.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+M)}function Y(w,M){const V=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){J(V,w,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+M)}function z(w,M){const V=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){J(V,w,M);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+M)}function I(w,M){const V=i.get(w);if(w.version>0&&V.__version!==w.version){te(V,w,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+M)}const Z={[hc]:n.REPEAT,[qi]:n.CLAMP_TO_EDGE,[pc]:n.MIRRORED_REPEAT},ne={[vn]:n.NEAREST,[H0]:n.NEAREST_MIPMAP_NEAREST,[go]:n.NEAREST_MIPMAP_LINEAR,[$n]:n.LINEAR,[rl]:n.LINEAR_MIPMAP_NEAREST,[Ki]:n.LINEAR_MIPMAP_LINEAR},ve={[V0]:n.NEVER,[$0]:n.ALWAYS,[W0]:n.LESS,[jh]:n.LEQUAL,[X0]:n.EQUAL,[K0]:n.GEQUAL,[Y0]:n.GREATER,[q0]:n.NOTEQUAL};function Te(w,M){if(M.type===li&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===$n||M.magFilter===rl||M.magFilter===go||M.magFilter===Ki||M.minFilter===$n||M.minFilter===rl||M.minFilter===go||M.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,Z[M.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,Z[M.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,Z[M.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,ne[M.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,ne[M.minFilter]),M.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,ve[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===vn||M.minFilter!==go&&M.minFilter!==Ki||M.type===li&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Be(w,M){let V=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",C));const ee=M.source;let ae=u.get(ee);ae===void 0&&(ae={},u.set(ee,ae));const Q=X(M);if(Q!==w.__cacheKey){ae[Q]===void 0&&(ae[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ae[Q].usedTimes++;const Ue=ae[w.__cacheKey];Ue!==void 0&&(ae[w.__cacheKey].usedTimes--,Ue.usedTimes===0&&y(M)),w.__cacheKey=Q,w.__webglTexture=ae[Q].texture}return V}function tt(w,M,V){return Math.floor(Math.floor(w/V)/M)}function Xe(w,M,V,ee){const Q=w.updateRanges;if(Q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,V,ee,M.data);else{Q.sort((de,Se)=>de.start-Se.start);let Ue=0;for(let de=1;de<Q.length;de++){const Se=Q[Ue],Ge=Q[de],Ie=Se.start+Se.count,_e=tt(Ge.start,M.width,4),$e=tt(Se.start,M.width,4);Ge.start<=Ie+1&&_e===$e&&tt(Ge.start+Ge.count-1,M.width,4)===_e?Se.count=Math.max(Se.count,Ge.start+Ge.count-Se.start):(++Ue,Q[Ue]=Ge)}Q.length=Ue+1;const he=n.getParameter(n.UNPACK_ROW_LENGTH),Le=n.getParameter(n.UNPACK_SKIP_PIXELS),De=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let de=0,Se=Q.length;de<Se;de++){const Ge=Q[de],Ie=Math.floor(Ge.start/4),_e=Math.ceil(Ge.count/4),$e=Ie%M.width,F=Math.floor(Ie/M.width),fe=_e,pe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$e),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,$e,F,fe,pe,V,ee,M.data)}w.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,he),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),n.pixelStorei(n.UNPACK_SKIP_ROWS,De)}}function J(w,M,V){let ee=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ee=n.TEXTURE_3D);const ae=Be(w,M),Q=M.source;t.bindTexture(ee,w.__webglTexture,n.TEXTURE0+V);const Ue=i.get(Q);if(Q.version!==Ue.__version||ae===!0){t.activeTexture(n.TEXTURE0+V);const he=lt.getPrimaries(lt.workingColorSpace),Le=M.colorSpace===Ai?null:lt.getPrimaries(M.colorSpace),De=M.colorSpace===Ai||he===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let de=_(M.image,!1,s.maxTextureSize);de=nt(M,de);const Se=r.convert(M.format,M.colorSpace),Ge=r.convert(M.type);let Ie=b(M.internalFormat,Se,Ge,M.colorSpace,M.isVideoTexture);Te(ee,M);let _e;const $e=M.mipmaps,F=M.isVideoTexture!==!0,fe=Ue.__version===void 0||ae===!0,pe=Q.dataReady,Ae=R(M,de);if(M.isDepthTexture)Ie=S(M.format===Jr,M.type),fe&&(F?t.texStorage2D(n.TEXTURE_2D,1,Ie,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Ie,de.width,de.height,0,Se,Ge,null));else if(M.isDataTexture)if($e.length>0){F&&fe&&t.texStorage2D(n.TEXTURE_2D,Ae,Ie,$e[0].width,$e[0].height);for(let ce=0,se=$e.length;ce<se;ce++)_e=$e[ce],F?pe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,_e.width,_e.height,Se,Ge,_e.data):t.texImage2D(n.TEXTURE_2D,ce,Ie,_e.width,_e.height,0,Se,Ge,_e.data);M.generateMipmaps=!1}else F?(fe&&t.texStorage2D(n.TEXTURE_2D,Ae,Ie,de.width,de.height),pe&&Xe(M,de,Se,Ge)):t.texImage2D(n.TEXTURE_2D,0,Ie,de.width,de.height,0,Se,Ge,de.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){F&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Ie,$e[0].width,$e[0].height,de.depth);for(let ce=0,se=$e.length;ce<se;ce++)if(_e=$e[ce],M.format!==Nn)if(Se!==null)if(F){if(pe)if(M.layerUpdates.size>0){const we=Gd(_e.width,_e.height,M.format,M.type);for(const We of M.layerUpdates){const Mt=_e.data.subarray(We*we/_e.data.BYTES_PER_ELEMENT,(We+1)*we/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,We,_e.width,_e.height,1,Se,Mt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,_e.width,_e.height,de.depth,Se,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,Ie,_e.width,_e.height,de.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,_e.width,_e.height,de.depth,Se,Ge,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,Ie,_e.width,_e.height,de.depth,0,Se,Ge,_e.data)}else{F&&fe&&t.texStorage2D(n.TEXTURE_2D,Ae,Ie,$e[0].width,$e[0].height);for(let ce=0,se=$e.length;ce<se;ce++)_e=$e[ce],M.format!==Nn?Se!==null?F?pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,_e.width,_e.height,Se,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,Ie,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?pe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,_e.width,_e.height,Se,Ge,_e.data):t.texImage2D(n.TEXTURE_2D,ce,Ie,_e.width,_e.height,0,Se,Ge,_e.data)}else if(M.isDataArrayTexture)if(F){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Ie,de.width,de.height,de.depth),pe)if(M.layerUpdates.size>0){const ce=Gd(de.width,de.height,M.format,M.type);for(const se of M.layerUpdates){const we=de.data.subarray(se*ce/de.data.BYTES_PER_ELEMENT,(se+1)*ce/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,de.width,de.height,1,Se,Ge,we)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Se,Ge,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,de.width,de.height,de.depth,0,Se,Ge,de.data);else if(M.isData3DTexture)F?(fe&&t.texStorage3D(n.TEXTURE_3D,Ae,Ie,de.width,de.height,de.depth),pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Se,Ge,de.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,de.width,de.height,de.depth,0,Se,Ge,de.data);else if(M.isFramebufferTexture){if(fe)if(F)t.texStorage2D(n.TEXTURE_2D,Ae,Ie,de.width,de.height);else{let ce=de.width,se=de.height;for(let we=0;we<Ae;we++)t.texImage2D(n.TEXTURE_2D,we,Ie,ce,se,0,Se,Ge,null),ce>>=1,se>>=1}}else if($e.length>0){if(F&&fe){const ce=mt($e[0]);t.texStorage2D(n.TEXTURE_2D,Ae,Ie,ce.width,ce.height)}for(let ce=0,se=$e.length;ce<se;ce++)_e=$e[ce],F?pe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Se,Ge,_e):t.texImage2D(n.TEXTURE_2D,ce,Ie,Se,Ge,_e);M.generateMipmaps=!1}else if(F){if(fe){const ce=mt(de);t.texStorage2D(n.TEXTURE_2D,Ae,Ie,ce.width,ce.height)}pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,Ge,de)}else t.texImage2D(n.TEXTURE_2D,0,Ie,Se,Ge,de);g(M)&&h(ee),Ue.__version=Q.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function te(w,M,V){if(M.image.length!==6)return;const ee=Be(w,M),ae=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+V);const Q=i.get(ae);if(ae.version!==Q.__version||ee===!0){t.activeTexture(n.TEXTURE0+V);const Ue=lt.getPrimaries(lt.workingColorSpace),he=M.colorSpace===Ai?null:lt.getPrimaries(M.colorSpace),Le=M.colorSpace===Ai||Ue===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);const De=M.isCompressedTexture||M.image[0].isCompressedTexture,de=M.image[0]&&M.image[0].isDataTexture,Se=[];for(let se=0;se<6;se++)!De&&!de?Se[se]=_(M.image[se],!0,s.maxCubemapSize):Se[se]=de?M.image[se].image:M.image[se],Se[se]=nt(M,Se[se]);const Ge=Se[0],Ie=r.convert(M.format,M.colorSpace),_e=r.convert(M.type),$e=b(M.internalFormat,Ie,_e,M.colorSpace),F=M.isVideoTexture!==!0,fe=Q.__version===void 0||ee===!0,pe=ae.dataReady;let Ae=R(M,Ge);Te(n.TEXTURE_CUBE_MAP,M);let ce;if(De){F&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,$e,Ge.width,Ge.height);for(let se=0;se<6;se++){ce=Se[se].mipmaps;for(let we=0;we<ce.length;we++){const We=ce[we];M.format!==Nn?Ie!==null?F?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we,0,0,We.width,We.height,Ie,We.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we,$e,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we,0,0,We.width,We.height,Ie,_e,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we,$e,We.width,We.height,0,Ie,_e,We.data)}}}else{if(ce=M.mipmaps,F&&fe){ce.length>0&&Ae++;const se=mt(Se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,$e,se.width,se.height)}for(let se=0;se<6;se++)if(de){F?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Se[se].width,Se[se].height,Ie,_e,Se[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,$e,Se[se].width,Se[se].height,0,Ie,_e,Se[se].data);for(let we=0;we<ce.length;we++){const Mt=ce[we].image[se].image;F?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we+1,0,0,Mt.width,Mt.height,Ie,_e,Mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we+1,$e,Mt.width,Mt.height,0,Ie,_e,Mt.data)}}else{F?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ie,_e,Se[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,$e,Ie,_e,Se[se]);for(let we=0;we<ce.length;we++){const We=ce[we];F?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we+1,0,0,Ie,_e,We.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,we+1,$e,Ie,_e,We.image[se])}}}g(M)&&h(n.TEXTURE_CUBE_MAP),Q.__version=ae.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function xe(w,M,V,ee,ae,Q){const Ue=r.convert(V.format,V.colorSpace),he=r.convert(V.type),Le=b(V.internalFormat,Ue,he,V.colorSpace),De=i.get(M),de=i.get(V);if(de.__renderTarget=M,!De.__hasExternalTextures){const Se=Math.max(1,M.width>>Q),Ge=Math.max(1,M.height>>Q);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,Q,Le,Se,Ge,M.depth,0,Ue,he,null):t.texImage2D(ae,Q,Le,Se,Ge,0,Ue,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,ae,de.__webglTexture,0,Ee(M)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,ae,de.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(w,M,V){if(n.bindRenderbuffer(n.RENDERBUFFER,w),M.depthBuffer){const ee=M.depthTexture,ae=ee&&ee.isDepthTexture?ee.type:null,Q=S(M.stencilBuffer,ae),Ue=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=Ee(M);ge(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,Q,M.width,M.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,Q,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Q,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,w)}else{const ee=M.textures;for(let ae=0;ae<ee.length;ae++){const Q=ee[ae],Ue=r.convert(Q.format,Q.colorSpace),he=r.convert(Q.type),Le=b(Q.internalFormat,Ue,he,Q.colorSpace),De=Ee(M);V&&ge(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,De,Le,M.width,M.height):ge(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De,Le,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Le,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function m(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=i.get(M.depthTexture);ee.__renderTarget=M,(!ee.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),$(M.depthTexture,0);const ae=ee.__webglTexture,Q=Ee(M);if(M.depthTexture.format===jr)ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0);else if(M.depthTexture.format===Jr)ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function U(w){const M=i.get(w),V=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){const ee=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ee){const ae=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ee.removeEventListener("dispose",ae)};ee.addEventListener("dispose",ae),M.__depthDisposeCallback=ae}M.__boundDepthTexture=ee}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const ee=w.texture.mipmaps;ee&&ee.length>0?m(M.__webglFramebuffer[0],w):m(M.__webglFramebuffer,w)}else if(V){M.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[ee]),M.__webglDepthbuffer[ee]===void 0)M.__webglDepthbuffer[ee]=n.createRenderbuffer(),ke(M.__webglDepthbuffer[ee],w,!1);else{const ae=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,Q)}}else{const ee=w.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),ke(M.__webglDepthbuffer,w,!1);else{const ae=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,Q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function B(w,M,V){const ee=i.get(w);M!==void 0&&xe(ee.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&U(w)}function A(w){const M=w.texture,V=i.get(w),ee=i.get(M);w.addEventListener("dispose",P);const ae=w.textures,Q=w.isWebGLCubeRenderTarget===!0,Ue=ae.length>1;if(Ue||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=M.version,o.memory.textures++),Q){V.__webglFramebuffer=[];for(let he=0;he<6;he++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[he]=[];for(let Le=0;Le<M.mipmaps.length;Le++)V.__webglFramebuffer[he][Le]=n.createFramebuffer()}else V.__webglFramebuffer[he]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let he=0;he<M.mipmaps.length;he++)V.__webglFramebuffer[he]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let he=0,Le=ae.length;he<Le;he++){const De=i.get(ae[he]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&ge(w)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let he=0;he<ae.length;he++){const Le=ae[he];V.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[he]);const De=r.convert(Le.format,Le.colorSpace),de=r.convert(Le.type),Se=b(Le.internalFormat,De,de,Le.colorSpace,w.isXRRenderTarget===!0),Ge=Ee(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,Se,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,V.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(V.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),Te(n.TEXTURE_CUBE_MAP,M);for(let he=0;he<6;he++)if(M.mipmaps&&M.mipmaps.length>0)for(let Le=0;Le<M.mipmaps.length;Le++)xe(V.__webglFramebuffer[he][Le],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le);else xe(V.__webglFramebuffer[he],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);g(M)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let he=0,Le=ae.length;he<Le;he++){const De=ae[he],de=i.get(De);let Se=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Se=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,de.__webglTexture),Te(Se,De),xe(V.__webglFramebuffer,w,De,n.COLOR_ATTACHMENT0+he,Se,0),g(De)&&h(Se)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(he=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,ee.__webglTexture),Te(he,M),M.mipmaps&&M.mipmaps.length>0)for(let Le=0;Le<M.mipmaps.length;Le++)xe(V.__webglFramebuffer[Le],w,M,n.COLOR_ATTACHMENT0,he,Le);else xe(V.__webglFramebuffer,w,M,n.COLOR_ATTACHMENT0,he,0);g(M)&&h(he),t.unbindTexture()}w.depthBuffer&&U(w)}function re(w){const M=w.textures;for(let V=0,ee=M.length;V<ee;V++){const ae=M[V];if(g(ae)){const Q=T(w),Ue=i.get(ae).__webglTexture;t.bindTexture(Q,Ue),h(Q),t.unbindTexture()}}}const j=[],ie=[];function oe(w){if(w.samples>0){if(ge(w)===!1){const M=w.textures,V=w.width,ee=w.height;let ae=n.COLOR_BUFFER_BIT;const Q=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(w),he=M.length>1;if(he)for(let De=0;De<M.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);const Le=w.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let De=0;De<M.length;De++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[De]);const de=i.get(M[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,V,ee,0,0,V,ee,ae,n.NEAREST),l===!0&&(j.length=0,ie.length=0,j.push(n.COLOR_ATTACHMENT0+De),w.depthBuffer&&w.resolveDepthBuffer===!1&&(j.push(Q),ie.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,j))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let De=0;De<M.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[De]);const de=i.get(M[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const M=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Ee(w){return Math.min(s.maxSamples,w.samples)}function ge(w){const M=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Pe(w){const M=o.render.frame;d.get(w)!==M&&(d.set(w,M),w.update())}function nt(w,M){const V=w.colorSpace,ee=w.format,ae=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||V!==or&&V!==Ai&&(lt.getTransfer(V)===xt?(ee!==Nn||ae!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function mt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=k,this.setTexture2D=$,this.setTexture2DArray=Y,this.setTexture3D=z,this.setTextureCube=I,this.rebindTextures=B,this.setupRenderTarget=A,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=U,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ge}function PS(n,e){function t(i,s=Ai){let r;const o=lt.getTransfer(s);if(i===On)return n.UNSIGNED_BYTE;if(i===_u)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Yh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vh)return n.BYTE;if(i===Wh)return n.SHORT;if(i===$r)return n.UNSIGNED_SHORT;if(i===xu)return n.INT;if(i===ls)return n.UNSIGNED_INT;if(i===li)return n.FLOAT;if(i===di)return n.HALF_FLOAT;if(i===qh)return n.ALPHA;if(i===Kh)return n.RGB;if(i===Nn)return n.RGBA;if(i===jr)return n.DEPTH_COMPONENT;if(i===Jr)return n.DEPTH_STENCIL;if(i===$h)return n.RED;if(i===Mu)return n.RED_INTEGER;if(i===Zh)return n.RG;if(i===Su)return n.RG_INTEGER;if(i===yu)return n.RGBA_INTEGER;if(i===ua||i===da||i===fa||i===ha)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mc||i===gc||i===xc||i===_c)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vc||i===Mc||i===Sc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vc||i===Mc)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===yc||i===Ec||i===Tc||i===bc||i===Ac||i===Rc||i===Cc||i===wc||i===Pc||i===Lc||i===Dc||i===Ic||i===Uc||i===zc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ec)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ac)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Lc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ic)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kc||i===Nc||i===Hc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===kc)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fc||i===Oc||i===Bc||i===Gc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const LS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DS=`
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

}`;class IS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new fp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new tn({vertexShader:LS,fragmentShader:DS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new qa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class US extends gr{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,f=null,u=null,p=null,x=null;const _=typeof XRWebGLBinding<"u",g=new IS,h={},T=t.getContextAttributes();let b=null,S=null;const R=[],C=[],P=new He;let D=null;const y=new Cn;y.viewport=new St;const v=new Cn;v.viewport=new St;const L=[y,v],k=new $g;let W=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let te=R[J];return te===void 0&&(te=new Al,R[J]=te),te.getTargetRaySpace()},this.getControllerGrip=function(J){let te=R[J];return te===void 0&&(te=new Al,R[J]=te),te.getGripSpace()},this.getHand=function(J){let te=R[J];return te===void 0&&(te=new Al,R[J]=te),te.getHandSpace()};function $(J){const te=C.indexOf(J.inputSource);if(te===-1)return;const xe=R[te];xe!==void 0&&(xe.update(J.inputSource,J.frame,c||o),xe.dispatchEvent({type:J.type,data:J.inputSource}))}function Y(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",z);for(let J=0;J<R.length;J++){const te=C[J];te!==null&&(C[J]=null,R[J].disconnect(te))}W=null,X=null,g.reset();for(const J in h)delete h[J];e.setRenderTarget(b),p=null,u=null,f=null,s=null,S=null,Xe.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",z),T.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,ke=null,m=null;T.depth&&(m=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=T.stencil?Jr:jr,ke=T.stencil?Zr:ls);const U={colorFormat:t.RGBA8,depthFormat:m,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(U),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new Mn(u.textureWidth,u.textureHeight,{format:Nn,type:On,depthTexture:new dp(u.textureWidth,u.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const xe={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Mn(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Xe.setContext(s),Xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(J){for(let te=0;te<J.removed.length;te++){const xe=J.removed[te],ke=C.indexOf(xe);ke>=0&&(C[ke]=null,R[ke].disconnect(xe))}for(let te=0;te<J.added.length;te++){const xe=J.added[te];let ke=C.indexOf(xe);if(ke===-1){for(let U=0;U<R.length;U++)if(U>=C.length){C.push(xe),ke=U;break}else if(C[U]===null){C[U]=xe,ke=U;break}if(ke===-1)break}const m=R[ke];m&&m.connect(xe)}}const I=new H,Z=new H;function ne(J,te,xe){I.setFromMatrixPosition(te.matrixWorld),Z.setFromMatrixPosition(xe.matrixWorld);const ke=I.distanceTo(Z),m=te.projectionMatrix.elements,U=xe.projectionMatrix.elements,B=m[14]/(m[10]-1),A=m[14]/(m[10]+1),re=(m[9]+1)/m[5],j=(m[9]-1)/m[5],ie=(m[8]-1)/m[0],oe=(U[8]+1)/U[0],Ee=B*ie,ge=B*oe,Pe=ke/(-ie+oe),nt=Pe*-ie;if(te.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(nt),J.translateZ(Pe),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),m[10]===-1)J.projectionMatrix.copy(te.projectionMatrix),J.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const mt=B+Pe,w=A+Pe,M=Ee-nt,V=ge+(ke-nt),ee=re*A/w*mt,ae=j*A/w*mt;J.projectionMatrix.makePerspective(M,V,ee,ae,mt,w),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ve(J,te){te===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(te.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let te=J.near,xe=J.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(xe=g.depthFar)),k.near=v.near=y.near=te,k.far=v.far=y.far=xe,(W!==k.near||X!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),W=k.near,X=k.far),k.layers.mask=J.layers.mask|6,y.layers.mask=k.layers.mask&3,v.layers.mask=k.layers.mask&5;const ke=J.parent,m=k.cameras;ve(k,ke);for(let U=0;U<m.length;U++)ve(m[U],ke);m.length===2?ne(k,y,v):k.projectionMatrix.copy(y.projectionMatrix),Te(J,k,ke)};function Te(J,te,xe){xe===null?J.matrix.copy(te.matrixWorld):(J.matrix.copy(xe.matrixWorld),J.matrix.invert(),J.matrix.multiply(te.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(te.projectionMatrix),J.projectionMatrixInverse.copy(te.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Qr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(J){return h[J]};let Be=null;function tt(J,te){if(d=te.getViewerPose(c||o),x=te,d!==null){const xe=d.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ke=!1;xe.length!==k.cameras.length&&(k.cameras.length=0,ke=!0);for(let A=0;A<xe.length;A++){const re=xe[A];let j=null;if(p!==null)j=p.getViewport(re);else{const oe=f.getViewSubImage(u,re);j=oe.viewport,A===0&&(e.setRenderTargetTextures(S,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(S))}let ie=L[A];ie===void 0&&(ie=new Cn,ie.layers.enable(A),ie.viewport=new St,L[A]=ie),ie.matrix.fromArray(re.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(re.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(j.x,j.y,j.width,j.height),A===0&&(k.matrix.copy(ie.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ke===!0&&k.cameras.push(ie)}const m=s.enabledFeatures;if(m&&m.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();const A=f.getDepthInformation(xe[0]);A&&A.isValid&&A.texture&&g.init(A,s.renderState)}if(m&&m.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let A=0;A<xe.length;A++){const re=xe[A].camera;if(re){let j=h[re];j||(j=new fp,h[re]=j);const ie=f.getCameraImage(re);j.sourceTexture=ie}}}}for(let xe=0;xe<R.length;xe++){const ke=C[xe],m=R[xe];ke!==null&&m!==void 0&&m.update(ke,te,c||o)}Be&&Be(J,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),x=null}const Xe=new pp;Xe.setAnimationLoop(tt),this.setAnimationLoop=function(J){Be=J},this.dispose=function(){}}}const Bi=new Bn,zS=new wt;function kS(n,e){function t(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,ip(n)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function s(g,h,T,b,S){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(g,h):h.isMeshToonMaterial?(r(g,h),f(g,h)):h.isMeshPhongMaterial?(r(g,h),d(g,h)):h.isMeshStandardMaterial?(r(g,h),u(g,h),h.isMeshPhysicalMaterial&&p(g,h,S)):h.isMeshMatcapMaterial?(r(g,h),x(g,h)):h.isMeshDepthMaterial?r(g,h):h.isMeshDistanceMaterial?(r(g,h),_(g,h)):h.isMeshNormalMaterial?r(g,h):h.isLineBasicMaterial?(o(g,h),h.isLineDashedMaterial&&a(g,h)):h.isPointsMaterial?l(g,h,T,b):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,t(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===cn&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,t(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===cn&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,t(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,t(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);const T=e.get(h),b=T.envMap,S=T.envMapRotation;b&&(g.envMap.value=b,Bi.copy(S),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),g.envMapRotation.value.setFromMatrix4(zS.makeRotationFromEuler(Bi)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,g.aoMapTransform))}function o(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform))}function a(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,T,b){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*T,g.scale.value=b*.5,h.map&&(g.map.value=h.map,t(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function d(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function f(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function u(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function p(g,h,T){g.ior.value=h.ior,h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===cn&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,h){h.matcap&&(g.matcap.value=h.matcap)}function _(g,h){const T=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function NS(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,b){const S=b.program;i.uniformBlockBinding(T,S)}function c(T,b){let S=s[T.id];S===void 0&&(x(T),S=d(T),s[T.id]=S,T.addEventListener("dispose",g));const R=b.program;i.updateUBOMapping(T,R);const C=e.render.frame;r[T.id]!==C&&(u(T),r[T.id]=C)}function d(T){const b=f();T.__bindingPointIndex=b;const S=n.createBuffer(),R=T.__size,C=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,R,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,S),S}function f(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(T){const b=s[T.id],S=T.uniforms,R=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let C=0,P=S.length;C<P;C++){const D=Array.isArray(S[C])?S[C]:[S[C]];for(let y=0,v=D.length;y<v;y++){const L=D[y];if(p(L,C,y,R)===!0){const k=L.__offset,W=Array.isArray(L.value)?L.value:[L.value];let X=0;for(let $=0;$<W.length;$++){const Y=W[$],z=_(Y);typeof Y=="number"||typeof Y=="boolean"?(L.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,k+X,L.__data)):Y.isMatrix3?(L.__data[0]=Y.elements[0],L.__data[1]=Y.elements[1],L.__data[2]=Y.elements[2],L.__data[3]=0,L.__data[4]=Y.elements[3],L.__data[5]=Y.elements[4],L.__data[6]=Y.elements[5],L.__data[7]=0,L.__data[8]=Y.elements[6],L.__data[9]=Y.elements[7],L.__data[10]=Y.elements[8],L.__data[11]=0):(Y.toArray(L.__data,X),X+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(T,b,S,R){const C=T.value,P=b+"_"+S;if(R[P]===void 0)return typeof C=="number"||typeof C=="boolean"?R[P]=C:R[P]=C.clone(),!0;{const D=R[P];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return R[P]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function x(T){const b=T.uniforms;let S=0;const R=16;for(let P=0,D=b.length;P<D;P++){const y=Array.isArray(b[P])?b[P]:[b[P]];for(let v=0,L=y.length;v<L;v++){const k=y[v],W=Array.isArray(k.value)?k.value:[k.value];for(let X=0,$=W.length;X<$;X++){const Y=W[X],z=_(Y),I=S%R,Z=I%z.boundary,ne=I+Z;S+=Z,ne!==0&&R-ne<z.storage&&(S+=R-ne),k.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=S,S+=z.storage}}}const C=S%R;return C>0&&(S+=R-C),T.__size=S,T.__cache={},this}function _(T){const b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function g(T){const b=T.target;b.removeEventListener("dispose",g);const S=o.indexOf(b.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function h(){for(const T in s)n.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:l,update:c,dispose:h}}class HS{constructor(e={}){const{canvas:t=hg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const x=new Uint32Array(4),_=new Int32Array(4);let g=null,h=null;const T=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let R=!1;this._outputColorSpace=xn;let C=0,P=0,D=null,y=-1,v=null;const L=new St,k=new St;let W=null;const X=new Qe(0);let $=0,Y=t.width,z=t.height,I=1,Z=null,ne=null;const ve=new St(0,0,Y,z),Te=new St(0,0,Y,z);let Be=!1;const tt=new cp;let Xe=!1,J=!1;const te=new wt,xe=new H,ke=new St,m={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let U=!1;function B(){return D===null?I:1}let A=i;function re(E,O){return t.getContext(E,O)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${gu}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",ce,!1),A===null){const O="webgl2";if(A=re(O,E),A===null)throw re(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let j,ie,oe,Ee,ge,Pe,nt,mt,w,M,V,ee,ae,Q,Ue,he,Le,De,de,Se,Ge,Ie,_e,$e;function F(){j=new Kv(A),j.init(),Ie=new PS(A,j),ie=new Bv(A,j,e,Ie),oe=new CS(A,j),ie.reversedDepthBuffer&&u&&oe.buffers.depth.setReversed(!0),Ee=new jv(A),ge=new mS,Pe=new wS(A,j,oe,ge,ie,Ie,Ee),nt=new Vv(S),mt=new qv(S),w=new ix(A),_e=new Fv(A,w),M=new $v(A,w,Ee,_e),V=new Qv(A,M,w,Ee),de=new Jv(A,ie,Pe),he=new Gv(ge),ee=new pS(S,nt,mt,j,ie,_e,he),ae=new kS(S,ge),Q=new xS,Ue=new ES(j),De=new Hv(S,nt,mt,oe,V,p,l),Le=new AS(S,V,ie),$e=new NS(A,Ee,ie,oe),Se=new Ov(A,j,Ee),Ge=new Zv(A,j,Ee),Ee.programs=ee.programs,S.capabilities=ie,S.extensions=j,S.properties=ge,S.renderLists=Q,S.shadowMap=Le,S.state=oe,S.info=Ee}F();const fe=new US(S,A);this.xr=fe,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const E=j.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=j.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(E){E!==void 0&&(I=E,this.setSize(Y,z,!1))},this.getSize=function(E){return E.set(Y,z)},this.setSize=function(E,O,q=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=E,z=O,t.width=Math.floor(E*I),t.height=Math.floor(O*I),q===!0&&(t.style.width=E+"px",t.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(Y*I,z*I).floor()},this.setDrawingBufferSize=function(E,O,q){Y=E,z=O,I=q,t.width=Math.floor(E*q),t.height=Math.floor(O*q),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(ve)},this.setViewport=function(E,O,q,K){E.isVector4?ve.set(E.x,E.y,E.z,E.w):ve.set(E,O,q,K),oe.viewport(L.copy(ve).multiplyScalar(I).round())},this.getScissor=function(E){return E.copy(Te)},this.setScissor=function(E,O,q,K){E.isVector4?Te.set(E.x,E.y,E.z,E.w):Te.set(E,O,q,K),oe.scissor(k.copy(Te).multiplyScalar(I).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(E){oe.setScissorTest(Be=E)},this.setOpaqueSort=function(E){Z=E},this.setTransparentSort=function(E){ne=E},this.getClearColor=function(E){return E.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,q=!0){let K=0;if(E){let G=!1;if(D!==null){const ue=D.texture.format;G=ue===yu||ue===Su||ue===Mu}if(G){const ue=D.texture.type,Me=ue===On||ue===ls||ue===$r||ue===Zr||ue===_u||ue===vu,Ce=De.getClearColor(),be=De.getClearAlpha(),Oe=Ce.r,Ve=Ce.g,Ne=Ce.b;Me?(x[0]=Oe,x[1]=Ve,x[2]=Ne,x[3]=be,A.clearBufferuiv(A.COLOR,0,x)):(_[0]=Oe,_[1]=Ve,_[2]=Ne,_[3]=be,A.clearBufferiv(A.COLOR,0,_))}else K|=A.COLOR_BUFFER_BIT}O&&(K|=A.DEPTH_BUFFER_BIT),q&&(K|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),De.dispose(),Q.dispose(),Ue.dispose(),ge.dispose(),nt.dispose(),mt.dispose(),V.dispose(),_e.dispose(),$e.dispose(),ee.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Gn),fe.removeEventListener("sessionend",ed),Ui.stop()};function pe(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=Ee.autoReset,O=Le.enabled,q=Le.autoUpdate,K=Le.needsUpdate,G=Le.type;F(),Ee.autoReset=E,Le.enabled=O,Le.autoUpdate=q,Le.needsUpdate=K,Le.type=G}function ce(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function se(E){const O=E.target;O.removeEventListener("dispose",se),we(O)}function we(E){We(E),ge.remove(E)}function We(E){const O=ge.get(E).programs;O!==void 0&&(O.forEach(function(q){ee.releaseProgram(q)}),E.isShaderMaterial&&ee.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,q,K,G,ue){O===null&&(O=m);const Me=G.isMesh&&G.matrixWorld.determinant()<0,Ce=e0(E,O,q,K,G);oe.setMaterial(K,Me);let be=q.index,Oe=1;if(K.wireframe===!0){if(be=M.getWireframeAttribute(q),be===void 0)return;Oe=2}const Ve=q.drawRange,Ne=q.attributes.position;let it=Ve.start*Oe,gt=(Ve.start+Ve.count)*Oe;ue!==null&&(it=Math.max(it,ue.start*Oe),gt=Math.min(gt,(ue.start+ue.count)*Oe)),be!==null?(it=Math.max(it,0),gt=Math.min(gt,be.count)):Ne!=null&&(it=Math.max(it,0),gt=Math.min(gt,Ne.count));const Pt=gt-it;if(Pt<0||Pt===1/0)return;_e.setup(G,K,Ce,q,be);let yt,vt=Se;if(be!==null&&(yt=w.get(be),vt=Ge,vt.setIndex(yt)),G.isMesh)K.wireframe===!0?(oe.setLineWidth(K.wireframeLinewidth*B()),vt.setMode(A.LINES)):vt.setMode(A.TRIANGLES);else if(G.isLine){let Fe=K.linewidth;Fe===void 0&&(Fe=1),oe.setLineWidth(Fe*B()),G.isLineSegments?vt.setMode(A.LINES):G.isLineLoop?vt.setMode(A.LINE_LOOP):vt.setMode(A.LINE_STRIP)}else G.isPoints?vt.setMode(A.POINTS):G.isSprite&&vt.setMode(A.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)eo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))vt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Fe=G._multiDrawStarts,At=G._multiDrawCounts,ot=G._multiDrawCount,un=be?w.get(be).bytesPerElement:1,ps=ge.get(K).currentProgram.getUniforms();for(let dn=0;dn<ot;dn++)ps.setValue(A,"_gl_DrawID",dn),vt.render(Fe[dn]/un,At[dn])}else if(G.isInstancedMesh)vt.renderInstances(it,Pt,G.count);else if(q.isInstancedBufferGeometry){const Fe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,At=Math.min(q.instanceCount,Fe);vt.renderInstances(it,Pt,At)}else vt.render(it,Pt)};function Mt(E,O,q){E.transparent===!0&&E.side===ln&&E.forceSinglePass===!1?(E.side=cn,E.needsUpdate=!0,mo(E,O,q),E.side=Li,E.needsUpdate=!0,mo(E,O,q),E.side=ln):mo(E,O,q)}this.compile=function(E,O,q=null){q===null&&(q=E),h=Ue.get(q),h.init(O),b.push(h),q.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(h.pushLight(G),G.castShadow&&h.pushShadow(G))}),E!==q&&E.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(h.pushLight(G),G.castShadow&&h.pushShadow(G))}),h.setupLights();const K=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ue=G.material;if(ue)if(Array.isArray(ue))for(let Me=0;Me<ue.length;Me++){const Ce=ue[Me];Mt(Ce,q,G),K.add(Ce)}else Mt(ue,q,G),K.add(ue)}),h=b.pop(),K},this.compileAsync=function(E,O,q=null){const K=this.compile(E,O,q);return new Promise(G=>{function ue(){if(K.forEach(function(Me){ge.get(Me).currentProgram.isReady()&&K.delete(Me)}),K.size===0){G(E);return}setTimeout(ue,10)}j.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let ut=null;function Qn(E){ut&&ut(E)}function Gn(){Ui.stop()}function ed(){Ui.start()}const Ui=new pp;Ui.setAnimationLoop(Qn),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(E){ut=E,fe.setAnimationLoop(E),E===null?Ui.stop():Ui.start()},fe.addEventListener("sessionstart",Gn),fe.addEventListener("sessionend",ed),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(O),O=fe.getCamera()),E.isScene===!0&&E.onBeforeRender(S,E,O,D),h=Ue.get(E,b.length),h.init(O),b.push(h),te.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),tt.setFromProjectionMatrix(te,Zn,O.reversedDepth),J=this.localClippingEnabled,Xe=he.init(this.clippingPlanes,J),g=Q.get(E,T.length),g.init(),T.push(g),fe.enabled===!0&&fe.isPresenting===!0){const ue=S.xr.getDepthSensingMesh();ue!==null&&il(ue,O,-1/0,S.sortObjects)}il(E,O,0,S.sortObjects),g.finish(),S.sortObjects===!0&&g.sort(Z,ne),U=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,U&&De.addToRenderList(g,E),this.info.render.frame++,Xe===!0&&he.beginShadows();const q=h.state.shadowsArray;Le.render(q,E,O),Xe===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=g.opaque,G=g.transmissive;if(h.setupLights(),O.isArrayCamera){const ue=O.cameras;if(G.length>0)for(let Me=0,Ce=ue.length;Me<Ce;Me++){const be=ue[Me];nd(K,G,E,be)}U&&De.render(E);for(let Me=0,Ce=ue.length;Me<Ce;Me++){const be=ue[Me];td(g,E,be,be.viewport)}}else G.length>0&&nd(K,G,E,O),U&&De.render(E),td(g,E,O);D!==null&&P===0&&(Pe.updateMultisampleRenderTarget(D),Pe.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(S,E,O),_e.resetDefaultState(),y=-1,v=null,b.pop(),b.length>0?(h=b[b.length-1],Xe===!0&&he.setGlobalState(S.clippingPlanes,h.state.camera)):h=null,T.pop(),T.length>0?g=T[T.length-1]:g=null};function il(E,O,q,K){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)h.pushLight(E),E.castShadow&&h.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||tt.intersectsSprite(E)){K&&ke.setFromMatrixPosition(E.matrixWorld).applyMatrix4(te);const Me=V.update(E),Ce=E.material;Ce.visible&&g.push(E,Me,Ce,q,ke.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||tt.intersectsObject(E))){const Me=V.update(E),Ce=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ke.copy(E.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ke.copy(Me.boundingSphere.center)),ke.applyMatrix4(E.matrixWorld).applyMatrix4(te)),Array.isArray(Ce)){const be=Me.groups;for(let Oe=0,Ve=be.length;Oe<Ve;Oe++){const Ne=be[Oe],it=Ce[Ne.materialIndex];it&&it.visible&&g.push(E,Me,it,q,ke.z,Ne)}}else Ce.visible&&g.push(E,Me,Ce,q,ke.z,null)}}const ue=E.children;for(let Me=0,Ce=ue.length;Me<Ce;Me++)il(ue[Me],O,q,K)}function td(E,O,q,K){const G=E.opaque,ue=E.transmissive,Me=E.transparent;h.setupLightsView(q),Xe===!0&&he.setGlobalState(S.clippingPlanes,q),K&&oe.viewport(L.copy(K)),G.length>0&&po(G,O,q),ue.length>0&&po(ue,O,q),Me.length>0&&po(Me,O,q),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function nd(E,O,q,K){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[K.id]===void 0&&(h.state.transmissionRenderTarget[K.id]=new Mn(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?di:On,minFilter:Ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));const ue=h.state.transmissionRenderTarget[K.id],Me=K.viewport||L;ue.setSize(Me.z*S.transmissionResolutionScale,Me.w*S.transmissionResolutionScale);const Ce=S.getRenderTarget(),be=S.getActiveCubeFace(),Oe=S.getActiveMipmapLevel();S.setRenderTarget(ue),S.getClearColor(X),$=S.getClearAlpha(),$<1&&S.setClearColor(16777215,.5),S.clear(),U&&De.render(q);const Ve=S.toneMapping;S.toneMapping=Pi;const Ne=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),h.setupLightsView(K),Xe===!0&&he.setGlobalState(S.clippingPlanes,K),po(E,q,K),Pe.updateMultisampleRenderTarget(ue),Pe.updateRenderTargetMipmap(ue),j.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let gt=0,Pt=O.length;gt<Pt;gt++){const yt=O[gt],vt=yt.object,Fe=yt.geometry,At=yt.material,ot=yt.group;if(At.side===ln&&vt.layers.test(K.layers)){const un=At.side;At.side=cn,At.needsUpdate=!0,id(vt,q,K,Fe,At,ot),At.side=un,At.needsUpdate=!0,it=!0}}it===!0&&(Pe.updateMultisampleRenderTarget(ue),Pe.updateRenderTargetMipmap(ue))}S.setRenderTarget(Ce,be,Oe),S.setClearColor(X,$),Ne!==void 0&&(K.viewport=Ne),S.toneMapping=Ve}function po(E,O,q){const K=O.isScene===!0?O.overrideMaterial:null;for(let G=0,ue=E.length;G<ue;G++){const Me=E[G],Ce=Me.object,be=Me.geometry,Oe=Me.group;let Ve=Me.material;Ve.allowOverride===!0&&K!==null&&(Ve=K),Ce.layers.test(q.layers)&&id(Ce,O,q,be,Ve,Oe)}}function id(E,O,q,K,G,ue){E.onBeforeRender(S,O,q,K,G,ue),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(S,O,q,K,E,ue),G.transparent===!0&&G.side===ln&&G.forceSinglePass===!1?(G.side=cn,G.needsUpdate=!0,S.renderBufferDirect(q,O,K,G,E,ue),G.side=Li,G.needsUpdate=!0,S.renderBufferDirect(q,O,K,G,E,ue),G.side=ln):S.renderBufferDirect(q,O,K,G,E,ue),E.onAfterRender(S,O,q,K,G,ue)}function mo(E,O,q){O.isScene!==!0&&(O=m);const K=ge.get(E),G=h.state.lights,ue=h.state.shadowsArray,Me=G.state.version,Ce=ee.getParameters(E,G.state,ue,O,q),be=ee.getProgramCacheKey(Ce);let Oe=K.programs;K.environment=E.isMeshStandardMaterial?O.environment:null,K.fog=O.fog,K.envMap=(E.isMeshStandardMaterial?mt:nt).get(E.envMap||K.environment),K.envMapRotation=K.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Oe===void 0&&(E.addEventListener("dispose",se),Oe=new Map,K.programs=Oe);let Ve=Oe.get(be);if(Ve!==void 0){if(K.currentProgram===Ve&&K.lightsStateVersion===Me)return rd(E,Ce),Ve}else Ce.uniforms=ee.getUniforms(E),E.onBeforeCompile(Ce,S),Ve=ee.acquireProgram(Ce,be),Oe.set(be,Ve),K.uniforms=Ce.uniforms;const Ne=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ne.clippingPlanes=he.uniform),rd(E,Ce),K.needsLights=n0(E),K.lightsStateVersion=Me,K.needsLights&&(Ne.ambientLightColor.value=G.state.ambient,Ne.lightProbe.value=G.state.probe,Ne.directionalLights.value=G.state.directional,Ne.directionalLightShadows.value=G.state.directionalShadow,Ne.spotLights.value=G.state.spot,Ne.spotLightShadows.value=G.state.spotShadow,Ne.rectAreaLights.value=G.state.rectArea,Ne.ltc_1.value=G.state.rectAreaLTC1,Ne.ltc_2.value=G.state.rectAreaLTC2,Ne.pointLights.value=G.state.point,Ne.pointLightShadows.value=G.state.pointShadow,Ne.hemisphereLights.value=G.state.hemi,Ne.directionalShadowMap.value=G.state.directionalShadowMap,Ne.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ne.spotShadowMap.value=G.state.spotShadowMap,Ne.spotLightMatrix.value=G.state.spotLightMatrix,Ne.spotLightMap.value=G.state.spotLightMap,Ne.pointShadowMap.value=G.state.pointShadowMap,Ne.pointShadowMatrix.value=G.state.pointShadowMatrix),K.currentProgram=Ve,K.uniformsList=null,Ve}function sd(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=pa.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function rd(E,O){const q=ge.get(E);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function e0(E,O,q,K,G){O.isScene!==!0&&(O=m),Pe.resetTextureUnits();const ue=O.fog,Me=K.isMeshStandardMaterial?O.environment:null,Ce=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:or,be=(K.isMeshStandardMaterial?mt:nt).get(K.envMap||Me),Oe=K.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ve=!!q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ne=!!q.morphAttributes.position,it=!!q.morphAttributes.normal,gt=!!q.morphAttributes.color;let Pt=Pi;K.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Pt=S.toneMapping);const yt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,vt=yt!==void 0?yt.length:0,Fe=ge.get(K),At=h.state.lights;if(Xe===!0&&(J===!0||E!==v)){const jt=E===v&&K.id===y;he.setState(K,E,jt)}let ot=!1;K.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==At.state.version||Fe.outputColorSpace!==Ce||G.isBatchedMesh&&Fe.batching===!1||!G.isBatchedMesh&&Fe.batching===!0||G.isBatchedMesh&&Fe.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Fe.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Fe.instancing===!1||!G.isInstancedMesh&&Fe.instancing===!0||G.isSkinnedMesh&&Fe.skinning===!1||!G.isSkinnedMesh&&Fe.skinning===!0||G.isInstancedMesh&&Fe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Fe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Fe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Fe.instancingMorph===!1&&G.morphTexture!==null||Fe.envMap!==be||K.fog===!0&&Fe.fog!==ue||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==he.numPlanes||Fe.numIntersection!==he.numIntersection)||Fe.vertexAlphas!==Oe||Fe.vertexTangents!==Ve||Fe.morphTargets!==Ne||Fe.morphNormals!==it||Fe.morphColors!==gt||Fe.toneMapping!==Pt||Fe.morphTargetsCount!==vt)&&(ot=!0):(ot=!0,Fe.__version=K.version);let un=Fe.currentProgram;ot===!0&&(un=mo(K,O,G));let ps=!1,dn=!1,Mr=!1;const Rt=un.getUniforms(),yn=Fe.uniforms;if(oe.useProgram(un.program)&&(ps=!0,dn=!0,Mr=!0),K.id!==y&&(y=K.id,dn=!0),ps||v!==E){oe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Rt.setValue(A,"projectionMatrix",E.projectionMatrix),Rt.setValue(A,"viewMatrix",E.matrixWorldInverse);const sn=Rt.map.cameraPosition;sn!==void 0&&sn.setValue(A,xe.setFromMatrixPosition(E.matrixWorld)),ie.logarithmicDepthBuffer&&Rt.setValue(A,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Rt.setValue(A,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,dn=!0,Mr=!0)}if(G.isSkinnedMesh){Rt.setOptional(A,G,"bindMatrix"),Rt.setOptional(A,G,"bindMatrixInverse");const jt=G.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Rt.setValue(A,"boneTexture",jt.boneTexture,Pe))}G.isBatchedMesh&&(Rt.setOptional(A,G,"batchingTexture"),Rt.setValue(A,"batchingTexture",G._matricesTexture,Pe),Rt.setOptional(A,G,"batchingIdTexture"),Rt.setValue(A,"batchingIdTexture",G._indirectTexture,Pe),Rt.setOptional(A,G,"batchingColorTexture"),G._colorsTexture!==null&&Rt.setValue(A,"batchingColorTexture",G._colorsTexture,Pe));const En=q.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&de.update(G,q,un),(dn||Fe.receiveShadow!==G.receiveShadow)&&(Fe.receiveShadow=G.receiveShadow,Rt.setValue(A,"receiveShadow",G.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(yn.envMap.value=be,yn.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&O.environment!==null&&(yn.envMapIntensity.value=O.environmentIntensity),dn&&(Rt.setValue(A,"toneMappingExposure",S.toneMappingExposure),Fe.needsLights&&t0(yn,Mr),ue&&K.fog===!0&&ae.refreshFogUniforms(yn,ue),ae.refreshMaterialUniforms(yn,K,I,z,h.state.transmissionRenderTarget[E.id]),pa.upload(A,sd(Fe),yn,Pe)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(pa.upload(A,sd(Fe),yn,Pe),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Rt.setValue(A,"center",G.center),Rt.setValue(A,"modelViewMatrix",G.modelViewMatrix),Rt.setValue(A,"normalMatrix",G.normalMatrix),Rt.setValue(A,"modelMatrix",G.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const jt=K.uniformsGroups;for(let sn=0,sl=jt.length;sn<sl;sn++){const zi=jt[sn];$e.update(zi,un),$e.bind(zi,un)}}return un}function t0(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function n0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,O,q){const K=ge.get(E);K.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ge.get(E.texture).__webglTexture=O,ge.get(E.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){const q=ge.get(E);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0};const i0=A.createFramebuffer();this.setRenderTarget=function(E,O=0,q=0){D=E,C=O,P=q;let K=!0,G=null,ue=!1,Me=!1;if(E){const be=ge.get(E);if(be.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(A.FRAMEBUFFER,null),K=!1;else if(be.__webglFramebuffer===void 0)Pe.setupRenderTarget(E);else if(be.__hasExternalTextures)Pe.rebindTextures(E,ge.get(E.texture).__webglTexture,ge.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ne=E.depthTexture;if(be.__boundDepthTexture!==Ne){if(Ne!==null&&ge.has(Ne)&&(E.width!==Ne.image.width||E.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(E)}}const Oe=E.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Me=!0);const Ve=ge.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ve[O])?G=Ve[O][q]:G=Ve[O],ue=!0):E.samples>0&&Pe.useMultisampledRTT(E)===!1?G=ge.get(E).__webglMultisampledFramebuffer:Array.isArray(Ve)?G=Ve[q]:G=Ve,L.copy(E.viewport),k.copy(E.scissor),W=E.scissorTest}else L.copy(ve).multiplyScalar(I).floor(),k.copy(Te).multiplyScalar(I).floor(),W=Be;if(q!==0&&(G=i0),oe.bindFramebuffer(A.FRAMEBUFFER,G)&&K&&oe.drawBuffers(E,G),oe.viewport(L),oe.scissor(k),oe.setScissorTest(W),ue){const be=ge.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+O,be.__webglTexture,q)}else if(Me){const be=O;for(let Oe=0;Oe<E.textures.length;Oe++){const Ve=ge.get(E.textures[Oe]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Oe,Ve.__webglTexture,q,be)}}else if(E!==null&&q!==0){const be=ge.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,be.__webglTexture,q)}y=-1},this.readRenderTargetPixels=function(E,O,q,K,G,ue,Me,Ce=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me]),be){oe.bindFramebuffer(A.FRAMEBUFFER,be);try{const Oe=E.textures[Ce],Ve=Oe.format,Ne=Oe.type;if(!ie.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-K&&q>=0&&q<=E.height-G&&(E.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ce),A.readPixels(O,q,K,G,Ie.convert(Ve),Ie.convert(Ne),ue))}finally{const Oe=D!==null?ge.get(D).__webglFramebuffer:null;oe.bindFramebuffer(A.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(E,O,q,K,G,ue,Me,Ce=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me]),be)if(O>=0&&O<=E.width-K&&q>=0&&q<=E.height-G){oe.bindFramebuffer(A.FRAMEBUFFER,be);const Oe=E.textures[Ce],Ve=Oe.format,Ne=Oe.type;if(!ie.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,it),A.bufferData(A.PIXEL_PACK_BUFFER,ue.byteLength,A.STREAM_READ),E.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ce),A.readPixels(O,q,K,G,Ie.convert(Ve),Ie.convert(Ne),0);const gt=D!==null?ge.get(D).__webglFramebuffer:null;oe.bindFramebuffer(A.FRAMEBUFFER,gt);const Pt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await pg(A,Pt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,it),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ue),A.deleteBuffer(it),A.deleteSync(Pt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,q=0){const K=Math.pow(2,-q),G=Math.floor(E.image.width*K),ue=Math.floor(E.image.height*K),Me=O!==null?O.x:0,Ce=O!==null?O.y:0;Pe.setTexture2D(E,0),A.copyTexSubImage2D(A.TEXTURE_2D,q,0,0,Me,Ce,G,ue),oe.unbindTexture()};const s0=A.createFramebuffer(),r0=A.createFramebuffer();this.copyTextureToTexture=function(E,O,q=null,K=null,G=0,ue=null){ue===null&&(G!==0?(eo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=G,G=0):ue=0);let Me,Ce,be,Oe,Ve,Ne,it,gt,Pt;const yt=E.isCompressedTexture?E.mipmaps[ue]:E.image;if(q!==null)Me=q.max.x-q.min.x,Ce=q.max.y-q.min.y,be=q.isBox3?q.max.z-q.min.z:1,Oe=q.min.x,Ve=q.min.y,Ne=q.isBox3?q.min.z:0;else{const En=Math.pow(2,-G);Me=Math.floor(yt.width*En),Ce=Math.floor(yt.height*En),E.isDataArrayTexture?be=yt.depth:E.isData3DTexture?be=Math.floor(yt.depth*En):be=1,Oe=0,Ve=0,Ne=0}K!==null?(it=K.x,gt=K.y,Pt=K.z):(it=0,gt=0,Pt=0);const vt=Ie.convert(O.format),Fe=Ie.convert(O.type);let At;O.isData3DTexture?(Pe.setTexture3D(O,0),At=A.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Pe.setTexture2DArray(O,0),At=A.TEXTURE_2D_ARRAY):(Pe.setTexture2D(O,0),At=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,O.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,O.unpackAlignment);const ot=A.getParameter(A.UNPACK_ROW_LENGTH),un=A.getParameter(A.UNPACK_IMAGE_HEIGHT),ps=A.getParameter(A.UNPACK_SKIP_PIXELS),dn=A.getParameter(A.UNPACK_SKIP_ROWS),Mr=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,yt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,yt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Oe),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ve),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ne);const Rt=E.isDataArrayTexture||E.isData3DTexture,yn=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const En=ge.get(E),jt=ge.get(O),sn=ge.get(En.__renderTarget),sl=ge.get(jt.__renderTarget);oe.bindFramebuffer(A.READ_FRAMEBUFFER,sn.__webglFramebuffer),oe.bindFramebuffer(A.DRAW_FRAMEBUFFER,sl.__webglFramebuffer);for(let zi=0;zi<be;zi++)Rt&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ge.get(E).__webglTexture,G,Ne+zi),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ge.get(O).__webglTexture,ue,Pt+zi)),A.blitFramebuffer(Oe,Ve,Me,Ce,it,gt,Me,Ce,A.DEPTH_BUFFER_BIT,A.NEAREST);oe.bindFramebuffer(A.READ_FRAMEBUFFER,null),oe.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||ge.has(E)){const En=ge.get(E),jt=ge.get(O);oe.bindFramebuffer(A.READ_FRAMEBUFFER,s0),oe.bindFramebuffer(A.DRAW_FRAMEBUFFER,r0);for(let sn=0;sn<be;sn++)Rt?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,En.__webglTexture,G,Ne+sn):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,En.__webglTexture,G),yn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,jt.__webglTexture,ue,Pt+sn):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,jt.__webglTexture,ue),G!==0?A.blitFramebuffer(Oe,Ve,Me,Ce,it,gt,Me,Ce,A.COLOR_BUFFER_BIT,A.NEAREST):yn?A.copyTexSubImage3D(At,ue,it,gt,Pt+sn,Oe,Ve,Me,Ce):A.copyTexSubImage2D(At,ue,it,gt,Oe,Ve,Me,Ce);oe.bindFramebuffer(A.READ_FRAMEBUFFER,null),oe.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else yn?E.isDataTexture||E.isData3DTexture?A.texSubImage3D(At,ue,it,gt,Pt,Me,Ce,be,vt,Fe,yt.data):O.isCompressedArrayTexture?A.compressedTexSubImage3D(At,ue,it,gt,Pt,Me,Ce,be,vt,yt.data):A.texSubImage3D(At,ue,it,gt,Pt,Me,Ce,be,vt,Fe,yt):E.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ue,it,gt,Me,Ce,vt,Fe,yt.data):E.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ue,it,gt,yt.width,yt.height,vt,yt.data):A.texSubImage2D(A.TEXTURE_2D,ue,it,gt,Me,Ce,vt,Fe,yt);A.pixelStorei(A.UNPACK_ROW_LENGTH,ot),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,un),A.pixelStorei(A.UNPACK_SKIP_PIXELS,ps),A.pixelStorei(A.UNPACK_SKIP_ROWS,dn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Mr),ue===0&&O.generateMipmaps&&A.generateMipmap(At),oe.unbindTexture()},this.initRenderTarget=function(E){ge.get(E).__webglFramebuffer===void 0&&Pe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Pe.setTextureCube(E,0):E.isData3DTexture?Pe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Pe.setTexture2DArray(E,0):Pe.setTexture2D(E,0),oe.unbindTexture()},this.resetState=function(){C=0,P=0,D=null,oe.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}const pf=new Ii,Vo=new H;class Du extends Kg{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new dt(e,3)),this.setAttribute("uv",new dt(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new Wc(t,6,1);return this.setAttribute("instanceStart",new jn(i,3,0)),this.setAttribute("instanceEnd",new jn(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new Wc(t,6,1);return this.setAttribute("instanceColorStart",new jn(i,3,0)),this.setAttribute("instanceColorEnd",new jn(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Xg(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),pf.setFromBufferAttribute(t),this.boundingBox.union(pf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xr),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Vo.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Vo)),Vo.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Vo));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}me.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new He(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};on.line={uniforms:lr.merge([me.common,me.fog,me.line]),vertexShader:`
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
		`};class vp extends tn{constructor(e){super({type:"LineMaterial",uniforms:lr.clone(on.line.uniforms),vertexShader:on.line.vertexShader,fragmentShader:on.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Nl=new St,mf=new H,gf=new H,Gt=new St,Vt=new St,Vn=new St,Hl=new H,Fl=new wt,Wt=new ex,xf=new H,Wo=new Ii,Xo=new xr,Wn=new St;let qn,is;function _f(n,e,t){return Wn.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),Wn.multiplyScalar(1/Wn.w),Wn.x=is/t.width,Wn.y=is/t.height,Wn.applyMatrix4(n.projectionMatrixInverse),Wn.multiplyScalar(1/Wn.w),Math.abs(Math.max(Wn.x,Wn.y))}function FS(n,e){const t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,l=o;a<l;a++){Wt.start.fromBufferAttribute(s,a),Wt.end.fromBufferAttribute(r,a),Wt.applyMatrix4(t);const c=new H,d=new H;qn.distanceSqToSegment(Wt.start,Wt.end,d,c),d.distanceTo(c)<is*.5&&e.push({point:d,pointOnLine:c,distance:qn.origin.distanceTo(d),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function OS(n,e,t){const i=e.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,d=Math.min(a.instanceCount,l.count),f=-e.near;qn.at(1,Vn),Vn.w=1,Vn.applyMatrix4(e.matrixWorldInverse),Vn.applyMatrix4(i),Vn.multiplyScalar(1/Vn.w),Vn.x*=r.x/2,Vn.y*=r.y/2,Vn.z=0,Hl.copy(Vn),Fl.multiplyMatrices(e.matrixWorldInverse,o);for(let u=0,p=d;u<p;u++){if(Gt.fromBufferAttribute(l,u),Vt.fromBufferAttribute(c,u),Gt.w=1,Vt.w=1,Gt.applyMatrix4(Fl),Vt.applyMatrix4(Fl),Gt.z>f&&Vt.z>f)continue;if(Gt.z>f){const b=Gt.z-Vt.z,S=(Gt.z-f)/b;Gt.lerp(Vt,S)}else if(Vt.z>f){const b=Vt.z-Gt.z,S=(Vt.z-f)/b;Vt.lerp(Gt,S)}Gt.applyMatrix4(i),Vt.applyMatrix4(i),Gt.multiplyScalar(1/Gt.w),Vt.multiplyScalar(1/Vt.w),Gt.x*=r.x/2,Gt.y*=r.y/2,Vt.x*=r.x/2,Vt.y*=r.y/2,Wt.start.copy(Gt),Wt.start.z=0,Wt.end.copy(Vt),Wt.end.z=0;const _=Wt.closestPointToPointParameter(Hl,!0);Wt.at(_,xf);const g=fg.lerp(Gt.z,Vt.z,_),h=g>=-1&&g<=1,T=Hl.distanceTo(xf)<is*.5;if(h&&T){Wt.start.fromBufferAttribute(l,u),Wt.end.fromBufferAttribute(c,u),Wt.start.applyMatrix4(o),Wt.end.applyMatrix4(o);const b=new H,S=new H;qn.distanceSqToSegment(Wt.start,Wt.end,S,b),t.push({point:S,pointOnLine:b,distance:qn.origin.distanceTo(S),object:n,face:null,faceIndex:u,uv:null,uv1:null})}}}class Mp extends Ot{constructor(e=new Du,t=new vp({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,l=t.count;o<l;o++,a+=2)mf.fromBufferAttribute(t,o),gf.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+mf.distanceTo(gf);const r=new Wc(s,2,1);return e.setAttribute("instanceDistanceStart",new jn(r,1,0)),e.setAttribute("instanceDistanceEnd",new jn(r,1,1)),this}raycast(e,t){const i=this.material.worldUnits,s=e.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;qn=e.ray;const o=this.matrixWorld,a=this.geometry,l=this.material;is=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Xo.copy(a.boundingSphere).applyMatrix4(o);let c;if(i)c=is*.5;else{const f=Math.max(s.near,Xo.distanceToPoint(qn.origin));c=_f(s,f,l.resolution)}if(Xo.radius+=c,qn.intersectsSphere(Xo)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Wo.copy(a.boundingBox).applyMatrix4(o);let d;if(i)d=is*.5;else{const f=Math.max(s.near,Wo.distanceToPoint(qn.origin));d=_f(s,f,l.resolution)}Wo.expandByScalar(d),qn.intersectsBox(Wo)!==!1&&(i?FS(this,t):OS(this,s,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Nl),this.material.uniforms.resolution.value.set(Nl.z,Nl.w))}}const Sp=[];function ct(n,e,t={}){const i=new vp({color:n,linewidth:e,transparent:t.transparent??!1,opacity:t.opacity??1,fog:t.fog??!0,depthWrite:!1});return Sp.push(i),i}function yp(n){return n.attributes.position.array}function Gr(n,e){const t=new Du,i=yp(n);i.length<6?t.setPositions([0,0,0,0,0,0]):t.setPositions(i);const s=new Mp(t,e);return s.frustumCulled=!1,s.visible=i.length>=6,s}function Yt(n,e){const t=new Du;t.setPositions(n);const i=new Mp(t,e);return i.frustumCulled=!1,i}function Iu(n,e){const t=yp(e);if(t.length<6){n.visible=!1;return}n.visible=!0,n.geometry.setPositions(t)}function wr(n,e){if(e.length<6){n.visible=!1;return}n.visible=!0,n.geometry.setPositions(e)}function Ep(n,e){for(const t of Sp)t.resolution.set(n,e)}const BS=["mines","scanner","shield","caltrops"],cr=["mines","caltrops","scanner","shield"],GS=3,Tp=90,VS=60,WS=3600,XS=1.6,bp=2.2,Ap=3,YS=2,Rp=120,qS=2.2,KS=1800,$S=2,ZS=5,jS=.97,JS=1,QS=1800,ey=90,ty=90,ny=1,iy=3,sy=1200,ry=6,oy=2,vf=5.5;function ay(n){return n==="mines"?GS:n==="caltrops"?YS:n==="scanner"?JS:n==="shield"?ny:0}function ly(n){return n==="mines"?Tp:n==="caltrops"?Rp:0}function ur(n){return{id:n,charges:ay(n),cooldownUntil:0}}const Uu=[{id:"mines",label:"Mine Layer",code:"MINE",description:"Deploy limited pressure mines with an arming delay."},{id:"scanner",label:"Scanner Beacon",code:"SCAN",description:"Deploy a destructible team scanner pulse that reveals enemies through cover."},{id:"shield",label:"Shield Emitter",code:"SHLD",description:"Raise a small temporary shell barrier."},{id:"caltrops",label:"Caltrops",code:"CAL",description:"Scatter ground hazards that slow and damage treads."}];function Cp(n){let e=n>>>0;const t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:t,int:(i,s)=>i+Math.floor(t()*(s-i+1)),state:()=>e}}const ye=.3,$a={hull:3,tread:2,gun:2,engine:2,core:1,ammo:1,scanner:6},cy={hull:1,tread:1.2,gun:.8,engine:1.5,core:1,ammo:1,scanner:3},uy={H:"hull",T:"tread",G:"gun",E:"engine",C:"core",A:"ammo",S:"scanner"};function wp(n){return{size:n,cells:new Array(n.x*n.y*n.z).fill(null),rev:0}}function zu(n,e,t,i){return e>=0&&t>=0&&i>=0&&e<n.size.x&&t<n.size.y&&i<n.size.z}function ku(n,e,t,i){return e+t*n.size.x+i*n.size.x*n.size.y}function Bt(n,e,t,i){return zu(n,e,t,i)?n.cells[ku(n,e,t,i)]:null}function dr(n,e,t,i,s){zu(n,e,t,i)&&(n.cells[ku(n,e,t,i)]=s,n.rev++)}function Nu(n,e){let t=0;for(const i of n.cells)i&&i.type===e&&t++;return t}function ft(n){const e=n.length,t=Math.max(...n.map(r=>r.length)),i=Math.max(...n.map(r=>Math.max(...r.map(o=>o.length)))),s=wp({x:i,y:e,z:t});for(let r=0;r<e;r++)for(let o=0;o<t;o++){const a=n[r][o]??"";for(let l=0;l<i;l++){const c=uy[a[l]??"."];c&&(s.cells[ku(s,l,r,o)]={type:c,hp:$a[c]})}}return s.rev=1,s}function wn(n,e){let t=0;for(const i of n.cells)i&&i.type===e&&(t+=i.hp);return t}function Hu(n,e){return{hull:wn(n,"hull")+wn(e,"hull"),core:wn(n,"core"),tread:wn(n,"tread"),gun:wn(e,"gun"),engine:wn(n,"engine")}}function Ol(n,e){return e<=0?0:Math.max(0,Math.min(1,n/e))}function Da(n){if(n.systems)return n.systems;const e=Ol(wn(n.hull,"tread"),n.maxHp.tread),t=Ol(wn(n.hull,"engine"),n.maxHp.engine),i=Ol(wn(n.turret,"gun"),n.maxHp.gun);return n.systems={drive:Math.max(0,Math.min(1,e*(.8+.2*t))),weapon:Math.max(0,Math.min(1,i))},n.systems}function dy(n){return Math.max(0,Math.min(1,n))}function fy(n){return Math.max(0,Math.min(1,n))}function hy(n){return .3+.7*Math.max(0,Math.min(1,n))}function py(n){return .4+.6*Math.max(0,Math.min(1,n))}function my(n){return 1+1.5*(1-Math.max(0,Math.min(1,n)))}const Ri=()=>({throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1,firePressed:!1,deploy:!1,deployPressed:!1}),qc=[Array(10).fill("TT.......TT"),["TTHHEEEHHTT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TT.HHHHH.TT","TT..HHH..TT"],["...........",".TTHHHHHTT.",".TTHHHHHTT.",".TTHHCHHTT.",".TTHHCHHTT.",".TTHHHHHTT.",".TT.HHH.TT.",".TT..H..TT.","...........","..........."]],Kc=[[".HHH.","HHHHH","HHGHH",".GGG.",".GGG.",".GGG."],[".....",".HHH.",".HHH.","..G..","..G..","..G.."]],gy=-.09,xy=1.05,_y=1.4,ai=(n,e,t)=>n<e?e:n>t?t:n;function Pp(n,e){let t=0;for(const r of[n,e])for(const o of r.cells)o&&(t+=cy[o.type]);const i=90/Math.sqrt(t),s=Nu(n,"tread");return{mass:t,topSpeed:i,accel:i/2.5,turnRate:1.8*ai(s/72,.5,1.5),turretSlew:2.2,fireRateMul:1,damageTakenMul:1}}function Os(n,e,t,i,s=0,r=n===0){const o=ft(qc),a=ft(Kc);return{id:n,team:s,hull:o,turret:a,hullBlueprint:ft(qc),turretBlueprint:ft(Kc),x:e,z:t,heading:i,speed:0,turretYaw:0,gunPitch:0,stats:Pp(o,a),maxHp:Hu(o,a),turretPivot:{x:0,y:o.size.y*ye,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,pointDefense:!1,human:r,variant:"player"}}const vy=qc,My=Kc,Sy=[Array(14).fill("TT.........TT"),["TTHHEEEEEHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TT.HHHHHHH.TT","TT..HHHHH..TT","TT...HHH...TT"],[".............",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHCHHHTT.",".TTHHHCHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TT.HHHHH.TT.",".TT..HHH..TT.",".TT...H...TT.","............."]],yy=[[".HHHH.","HHHHHH","HHGGHH",".HGGH.",".GGGG.",".GGGG.",".GGGG.",".GGGG.",".GGGG."],["......",".HHHH.",".HGGH.","..GG..","..GG..","..GG..","..GG..","..GG..","..GG.."]];function Fu(n,e,t,i,s,r=1,o=!1){const a=e==="slow"?vy:Sy,l=e==="slow"?My:yy,c=ft(a),d=ft(l),f=Pp(c,d),u=e==="super",p=u?1.8:1;return f.topSpeed*=p,f.accel=f.topSpeed/(u?1.8:2.5),f.turretSlew=u?2.8:1.4,u&&(f.turnRate*=1.12,f.fireRateMul=.5,f.damageTakenMul=.5),{id:n,team:r,hull:c,turret:d,hullBlueprint:ft(a),turretBlueprint:ft(l),x:t,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:f,maxHp:Hu(c,d),turretPivot:{x:0,y:c.size.y*ye,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,pointDefense:u,human:o,variant:e}}function Lp(n,e){const t=Math.cos(n.heading),i=Math.sin(n.heading);return[n.x+e[0]*t+e[2]*i,e[1],n.z-e[0]*i+e[2]*t]}function Za(n,e){const t=Math.cos(n.heading),i=Math.sin(n.heading),s=e[0]-n.x,r=e[2]-n.z;return[s*t-r*i,e[1],s*i+r*t]}function co(n,e){const t=Math.cos(n.gunPitch),i=Math.sin(n.gunPitch),s=e[1]*t+e[2]*i,r=-e[1]*i+e[2]*t,o=Math.cos(n.turretYaw),a=Math.sin(n.turretYaw),l=e[0]*o+r*a,c=-e[0]*a+r*o;return Lp(n,[l+n.turretPivot.x,s+n.turretPivot.y,c+n.turretPivot.z])}function Dp(n,e){const t=Za(n,e),i=t[0]-n.turretPivot.x,s=t[1]-n.turretPivot.y,r=t[2]-n.turretPivot.z,o=Math.cos(n.turretYaw),a=Math.sin(n.turretYaw),l=i*o-r*a,c=i*a+r*o,d=Math.cos(n.gunPitch),f=Math.sin(n.gunPitch);return[l,s*d-c*f,s*f+c*d]}function $c(n){const e=n.heading+n.turretYaw,t=Math.cos(n.gunPitch);return[t*Math.sin(e),Math.sin(n.gunPitch),t*Math.cos(e)]}function Ip(n,e,t,i){const s=Da(n),r=ai(e.throttle,-1,1)*n.stats.topSpeed*dy(s.drive),o=n.stats.accel*hy(s.drive)*t;n.speed+=ai(r-n.speed,-o,o),n.heading+=ai(e.turn,-1,1)*n.stats.turnRate*fy(s.drive)*t,n.x+=Math.sin(n.heading)*n.speed*t,n.z+=Math.cos(n.heading)*n.speed*t;const a=i-1.5;n.x=ai(n.x,-a,a),n.z=ai(n.z,-a,a),n.turretYaw+=ai(e.turretYaw,-1,1)*n.stats.turretSlew*py(s.weapon)*t,n.gunPitch=ai(n.gunPitch+ai(e.gunPitch,-1,1)*_y*t,gy,xy)}const Mf=[[".HHH.","HHHHH","HHCHH","HHHHH",".HHH."],["HHHHH","HHHHH","HHHHH","HHHHH","HHHHH"],[".HHH.","HHHHH","HHHHH","HHHHH",".HHH."]],Sf=[["..G..",".GGG.","GGGGG",".GGG.","..G..","..G..","..G..","..G..","..G.."],[".....","..G..","..G..","..G..","..G..","..G..","..G..","..G..","....."]];function Up(n,e,t,i,s){const r=ft(Mf),o=ft(Sf);return{id:n,team:e,hull:r,turret:o,hullBlueprint:ft(Mf),turretBlueprint:ft(Sf),x:t,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:{mass:1,topSpeed:0,accel:0,turnRate:0,turretSlew:1.6,fireRateMul:1,damageTakenMul:1},maxHp:Hu(r,o),turretPivot:{x:0,y:r.size.y*ye,z:0},alive:!0,cooldown:0,spawnTick:-1e3,selfDestructTick:null,stationary:!0}}const js=17,Bl=5;function Ey(n,e,t){const i=(js-1)/2;for(let s=0;s<js;s++)for(let r=0;r<js;r++){const o=r-i,a=s-i;o*o+a*a<=t*t&&dr(n,r,e,s,{type:"hull",hp:$a.hull})}}function Ty(){const n=wp({x:js,y:40,z:js}),e=Math.floor((js-Bl)/2);for(let t=e;t<e+Bl;t++)for(let i=e;i<e+Bl;i++)for(let s=0;s<=18;s++)dr(n,i,s,t,{type:"hull",hp:$a.hull});for(let t=14;t<40;t++){const i=(t-14)/25;Ey(n,t,Math.max(1,Math.round(8*(1-i))))}return n.rev=1,n}function by(n){return Ty()}const zp=[{kind:"pine",x:24,z:30},{kind:"pine",x:-38,z:12},{kind:"pine",x:60,z:-45},{kind:"pine",x:-70,z:-60},{kind:"pine",x:10,z:-90},{kind:"pine",x:95,z:70},{kind:"pine",x:-110,z:85},{kind:"pine",x:-15,z:55},{kind:"pine",x:45,z:80},{kind:"pine",x:-60,z:-20},{kind:"pine",x:80,z:-10},{kind:"pine",x:-95,z:-105},{kind:"pine",x:130,z:20}],Ay=[["HHHHHHHHHH"],["HHHHHHHHHH"],["HHHHHHHHHH"]],Ry=[["H","H","H","H","H","H","H","H","H","H"],["H","H","H","H","H","H","H","H","H","H"],["H","H","H","H","H","H","H","H","H","H"]],Cy=[["HHHHHHHHHHHHHHHHHHHH"],["HHHHHHHHHHHHHHHHHHHH"],["HHHHHHHHHHHHHHHHHHHH"]],wy=[Array(20).fill("H"),Array(20).fill("H"),Array(20).fill("H")],Py=Array.from({length:12},()=>["H".repeat(40),"H".repeat(40),"H".repeat(40)]),Ly=Array.from({length:12},()=>Array(40).fill("HHH")),Dy=[["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH"]],Iy=[["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"]],Uy=[["HHHH","HAAH","HAAH","HHHH"],["HHHH","HAAH","HAAH","HHHH"]],zy=[["HH.","HHH",".HH"],["HH.",".H.","..."]],ky=[["SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS"],["SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS"],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG"],["..GGG..","..GGG..","..GGG..","..GGG..","..GGG..","..GGG..","..GGG.."],["...G...","...G...","...G...","...G...","...G...","...G...","...G..."],["...G...","...G...","...G...","...G...","...G...","...G...","...G..."]],Ny=[["H"],["H"],["H"],["G"]],Hy=[["SSS","SSS","SSS"],[".S.","SSS",".S."],["...",".S.","..."],["...",".S.","..."],["...",".S.","..."],["...",".G.","..."]],Fy=Array.from({length:12},()=>["H".repeat(60),"H".repeat(60),"H".repeat(60)]),Oy=Array.from({length:12},()=>Array(60).fill("HHH")),By=Array.from({length:12},()=>["H".repeat(100),"H".repeat(100),"H".repeat(100)]),Gy=Array.from({length:12},()=>Array(100).fill("HHH"));function Vy(n){switch(n){case"mazeWallX":return ft(Fy);case"mazeWallZ":return ft(Oy);case"mazeWallX30":return ft(By);case"mazeWallZ30":return ft(Gy);case"wall":return ft(Ay);case"wallZ":return ft(Ry);case"wallLong":return ft(Cy);case"wallZLong":return ft(wy);case"baseWallX":return ft(Py);case"baseWallZ":return ft(Ly);case"bunker":return ft(Dy);case"tower":return ft(Iy);case"depot":return ft(Uy);case"rocks":return ft(zy);case"scan":return ft(ky);case"beacon":return ft(Hy);case"pylon":return ft(Ny);case"pine":return by()}}function zt(n,e,t,i,s,r=!1){return{id:n,kind:e,grid:Vy(e),x:t,z:i,owner:s,indestructible:r}}[zt(100,"wall",-20,-35),zt(101,"wall",35,55),zt(102,"bunker",-55,40),zt(103,"tower",70,-70),zt(104,"depot",15,-55),zt(105,"scan",-40,-80),zt(106,"pylon",-6,70),zt(107,"pylon",6,70),...zp.map((n,e)=>zt(200+e,n.kind,n.x,n.z))];function kp(n,e){const t=[];for(let i=0;i<n.size.z;i++)for(let s=0;s<n.size.y;s++)for(let r=0;r<n.size.x;r++){const o=Bt(n,r,s,i);if(!o)continue;(e==="hull"?o.type==="core":e==="turret"?o.type==="gun":s===0)&&t.push([r,s,i])}return t}const Wy=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function ma(n,e){if(e.length===0){const c=[];for(let d=0;d<n.size.z;d++)for(let f=0;f<n.size.y;f++)for(let u=0;u<n.size.x;u++)Bt(n,u,f,d)&&c.push([u,f,d]);for(const d of c)dr(n,d[0],d[1],d[2],null);return c}const t=n.size.x,i=n.size.y,s=n.size.z,r=new Uint8Array(t*i*s),o=(c,d,f)=>c+d*t+f*t*i,a=[];for(const c of e){const d=c[0],f=c[1],u=c[2];if(d<0||f<0||u<0||d>=t||f>=i||u>=s)continue;const p=o(d,f,u);r[p]||(r[p]=1,a.push(p))}for(;a.length;){const c=a.pop(),d=c%t,f=Math.floor(c/t)%i,u=Math.floor(c/(t*i));for(const p of Wy){const x=d+p[0],_=f+p[1],g=u+p[2];if(x<0||_<0||g<0||x>=t||_>=i||g>=s)continue;const h=o(x,_,g);r[h]||!n.cells[h]||(r[h]=1,a.push(h))}}const l=[];for(let c=0;c<s;c++)for(let d=0;d<i;d++)for(let f=0;f<t;f++){const u=o(f,d,c);n.cells[u]&&!r[u]&&l.push([f,d,c])}for(const c of l)dr(n,c[0],c[1],c[2],null);return l}function to(n,e,t,i,s=!1){const r=ye,o=[e[0]/r+n.size.x/2,e[1]/r,e[2]/r+n.size.z/2],a=[t[0]/r,t[1]/r,t[2]/r];if(a[0]===0&&a[1]===0&&a[2]===0)return[];let l=0,c=i;for(let h=0;h<3;h++){const b=h===0?n.size.x:h===1?n.size.y:n.size.z;if(Math.abs(a[h])<1e-12){if(o[h]<0||o[h]>b)return[];continue}let S=(0-o[h])/a[h],R=(b-o[h])/a[h];if(S>R&&([S,R]=[R,S]),S>l&&(l=S),R<c&&(c=R),l>c)return[]}if(c<0)return[];const d=Math.min(i,c),f=[Math.floor(o[0]),Math.floor(o[1]),Math.floor(o[2])],u=[a[0]>0?1:a[0]<0?-1:0,a[1]>0?1:a[1]<0?-1:0,a[2]>0?1:a[2]<0?-1:0],p=[a[0]!==0?Math.abs(1/a[0]):1/0,a[1]!==0?Math.abs(1/a[1]):1/0,a[2]!==0?Math.abs(1/a[2]):1/0],x=[0,1,2].map(h=>a[h]===0?1/0:((u[h]>0?f[h]+1:f[h])-o[h])/a[h]),_=[];let g=0;for(let h=0;h<1024&&!(g>d||zu(n,f[0],f[1],f[2])&&Bt(n,f[0],f[1],f[2])&&(_.push({cell:[f[0],f[1],f[2]],t:g}),s));h++){const T=x[0]<=x[1]?x[0]<=x[2]?0:2:x[1]<=x[2]?1:2;g=x[T],f[T]+=u[T],x[T]+=p[T]}return _}const Np=120,Hp=.9,Xy=6,Yy=1,Fp=2.5,Op=3,Bp=400,qy=72,Ia=36e3,Gp=7200,Ky=45,$y={hull:2,tread:2,gun:1.5,engine:2,core:3,ammo:1,scanner:5},Vp=7,Zy=6,Gl=4,ss=9,no=6.5,jy=7,yf=100,Ef=12,Jy=6,Qy=2400,eE=3,tE=8,Wp=600,nE=4.5,iE=6,Tf=180,sE=30,Xp=150,rE=300,Zc=180,oE=120;function Zi(n,e){const t=e.human===!0&&n.bomber?.playerControlled===!0&&n.bomber.owner===e.id;return e.alive&&n.tick-e.spawnTick>=oE&&!t}function Ou(n,e,t){let i=n.incomingFire.get(e);i||(i=new Map,n.incomingFire.set(e,i)),i.set(t,n.tick)}function Yp(n,e,t=Zc){const i=n.incomingFire.get(e);return i?[...i.entries()].filter(([,s])=>n.tick-s<=t).map(([s])=>s):[]}function cs(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return!0;const r=[i[0]/s,i[1]/s,i[2]/s];for(const o of n.structures){if(o.grid.cells.every(l=>!l))continue;const a=[e[0]-o.x,e[1],e[2]-o.z];if(to(o.grid,a,r,s,!0).length)return!1}return!0}function aE(n,e,t,i,s){let r=i,o="max";if(t[1]<-1e-6){const a=-e[1]/t[1];a>=0&&a<r&&(r=a,o="ground")}for(const a of n.structures){if(a.grid.cells.every(d=>!d))continue;const l=[e[0]-a.x,e[1],e[2]-a.z],c=to(a.grid,l,t,r,!0);c.length&&c[0].t<r&&(r=c[0].t,o="grid")}for(const a of n.tanks)if(!(!a.alive||a.id===s))for(const l of["hull","turret"]){const c=l==="hull"?a.hull:a.turret,d=l==="hull"?Za:Dp,f=d(a,e),u=lE(d(a,[e[0]+t[0],e[1]+t[1],e[2]+t[2]]),f),p=to(c,f,u,r,!0);p.length&&p[0].t<r&&(r=p[0].t,o="grid")}return{pos:[e[0]+t[0]*r,e[1]+t[1]*r,e[2]+t[2]*r],hit:o}}const lE=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]];function Pr(n,e,t,i){let s=n.awareness.get(e.id);s||(s=new Map,n.awareness.set(e.id,s)),s.set(t.id,{x:t.x,z:t.z,heading:t.heading,turretYaw:t.turretYaw,tick:n.tick,source:i})}function qp(n){for(const s of n.structures)s.untilTick===void 0||n.tick<s.untilTick||s.grid.cells.some(Boolean)&&(s.grid.cells.fill(null),s.grid.rev++);for(const[s,r]of n.incomingFire){for(const[o,a]of r)n.tick-a>Zc&&r.delete(o);r.size||n.incomingFire.delete(s)}const e=n.tanks.filter(s=>s.alive),t=(s,r)=>n.mode!=="tdm"||s.team!==r.team,i=n.tick%6===0;for(const s of e){let r=n.awareness.get(s.id);r||(r=new Map,n.awareness.set(s.id,r));for(const[o,a]of r){const l=a.source==="gunfire"||a.source==="ping"?Zc:rE;n.tick-a.tick>l&&r.delete(o)}if(!(n.stormUntil>n.tick))for(const o of n.tanks){if(o.id===s.id||!t(s,o)||!Zi(n,o))continue;const a=Math.hypot(o.x-s.x,o.z-s.z);a<=sE?Pr(n,s,o,"proximity"):i&&a<=Xp&&cs(n,[s.x,1.2,s.z],[o.x,1.2,o.z])&&Pr(n,s,o,"los")}}for(const s of n.events)if(s.kind==="fire"){const r=n.tanks.find(o=>o.id===s.owner);if(!r||!Zi(n,r))continue;for(const o of e){if(o.id===r.id||!t(o,r))continue;Pr(n,o,r,"gunfire");const a=[o.x-s.pos[0],1.2-s.pos[1],o.z-s.pos[2]],l=Math.max(0,Math.min(120,a[0]*s.dir[0]+a[1]*s.dir[1]+a[2]*s.dir[2]));Math.hypot(a[0]-s.dir[0]*l,a[1]-s.dir[1]*l,a[2]-s.dir[2]*l)<3.5&&(n.threats.set(o.id,{tick:n.tick,from:r.id}),Ou(n,o.id,r.id))}}else if(s.kind==="scanPing"&&s.owner===void 0)for(const r of e)for(const o of n.tanks)o.id!==r.id&&t(r,o)&&Zi(n,o)&&Pr(n,r,o,"ping");if(n.tick%ty===0)for(const s of n.structures){if(s.kind!=="beacon"||s.owner===void 0||!s.grid.cells.some(Boolean))continue;const r=n.tanks.find(a=>a.id===s.owner&&a.alive);if(!r)continue;const o=n.mode==="tdm"?n.tanks.filter(a=>a.alive&&a.team===r.team):[r];for(const a of n.tanks)if(Zi(n,a)&&!(Math.hypot(a.x-s.x,a.z-s.z)>ey))for(const l of o)l.id===a.id||!t(l,a)||Pr(n,l,a,"ping");n.events.push({kind:"scanPing",owner:s.owner,pos:[s.x,.5,s.z]})}}function Kp(n,e){const t=n.bases.find(r=>r.team===e)??n.bases[0];if(!t)return{x:0,z:0,heading:0};const i=t.stages[0],s=i?Math.atan2(i.x-t.spawnX,i.z-t.spawnZ):0;for(let r=0;r<30;r++){const o=n.rng.next()*Math.PI*2,a=1+n.rng.next()*6,l=Math.max(-190,Math.min(190,t.spawnX+Math.sin(o)*a)),c=Math.max(-190,Math.min(190,t.spawnZ+Math.cos(o)*a));let d=!0;for(const f of n.structures){if(!f.grid.cells.some(x=>x))continue;const u=f.grid.size.x*ye/2+2.5,p=f.grid.size.z*ye/2+2.5;if(Math.abs(l-f.x)<u&&Math.abs(c-f.z)<p){d=!1;break}}if(d&&!n.tanks.some(f=>f.alive&&Math.hypot(f.x-l,f.z-c)<4))return{x:l,z:c,heading:s}}return{x:t.spawnX,z:t.spawnZ,heading:s}}const $p=[{x:-170,z:0},{x:170,z:0},{x:0,z:-170},{x:0,z:170},{x:-120,z:-120},{x:120,z:-120},{x:-120,z:120},{x:120,z:120}];function Zp(n){let e=null,t=-1/0;for(const s of n.spawns){let r=!0;for(const a of n.structures){if(!a.grid.cells.some(d=>d))continue;const l=a.grid.size.x*ye/2+3,c=a.grid.size.z*ye/2+3;if(Math.abs(s.x-a.x)<l&&Math.abs(s.z-a.z)<c){r=!1;break}}if(!r)continue;for(const a of n.mines)if(Math.hypot(s.x-a.x,s.z-a.z)<7){r=!1;break}if(!r)continue;for(const a of n.caltrops)if(Math.hypot(s.x-a.x,s.z-a.z)<a.radius+2){r=!1;break}if(!r)continue;let o=1/0;for(const a of n.tanks)a.alive&&(o=Math.min(o,Math.hypot(a.x-s.x,a.z-s.z)));o>t&&(t=o,e={x:s.x,z:s.z,heading:s.heading})}const i=n.spawns[0]??{x:0,z:0,heading:0};return e??i}function rs(n,e){if(e.untilTick!==void 0&&n.tick>=e.untilTick||e.charges!==void 0&&e.charges<=0)return!1;if(e.kind==="shield")return!0;const t=n.structures.find(s=>s.id===e.pylonA),i=n.structures.find(s=>s.id===e.pylonB);return!!t&&!!i&&t.grid.cells.some(s=>s)&&i.grid.cells.some(s=>s)}function cE(n,e,t,i){if(e[1]>n.height||e[1]+t[1]*i<0)return null;const s=n.bx-n.ax,r=n.bz-n.az,o=t[0]*r-t[2]*s;if(Math.abs(o)<1e-9)return null;const a=n.ax-e[0],l=n.az-e[2],c=(a*r-l*s)/o,d=(a*t[2]-l*t[0])/o;return c<0||c>i||d<0||d>1?null:c}function uE(n,e,t,i){const s=n.bx-n.ax,r=n.bz-n.az,o=s*s+r*r;let a=((e-n.ax)*s+(t-n.az)*r)/o;a=Math.max(0,Math.min(1,a));const l=n.ax+s*a,c=n.az+r*a,d=e-l,f=t-c,u=Math.hypot(d,f);if(u>=i||u<1e-9)return null;const p=(i-u)/u;return{x:d*p,z:f*p}}const fr={slow:{speedMul:.9,slew:1.4,thinkTicks:24,err:.105,cooldown:[.9,1.2],range:[60,100],turretShotChance:.1},super:{speedMul:1.2,slew:2.094,thinkTicks:15,err:.035,cooldown:[.6,.9],range:[40,80],turretShotChance:.15},turret:{speedMul:0,slew:1.6,thinkTicks:15,err:.03,cooldown:[.9,1.3],range:[0,50],turretShotChance:.2}};function ja(n,e=!1){return{kind:n,mode:"patrol",targetId:null,playerTracker:e,aim:null,aimY:.45,patrolGoal:null,investigateGoal:null,searchCenter:null,searchUntilTick:0,coverGoal:null,coverStructureId:null,nextCoverSeekTick:0,orbitAngle:null,orbitDirection:1,nextOrbitTick:0,fleeGoal:null,nextFleeSeekTick:0,avoidGoal:null,reposition:null,objective:null,path:[],pathGoal:null,pathTick:-9999,nextThink:0,lastTargetSwitchTick:-9999,stuckTicks:0,lastThrottle:0,lastShotTick:-9999,shotsAtContact:0,lastX:0,lastZ:0,debug:{intent:null,los:!1,err:0,evading:!1,outnumbered:!1}}}const Tt=(n,e,t)=>n<e?e:n>t?t:n,kr=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),wi=n=>{for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n},Ct=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),ga=n=>n.id*37%9-4,Js=2.4;function Ja(n){return n.structures.filter(e=>e.grid.cells.some(t=>t))}function Qa(n,e,t,i,s){if(Math.abs(t)>n.arenaHalf-s||Math.abs(i)>n.arenaHalf-s)return!0;for(const r of e){const o=r.grid.size.x*ye/2+s,a=r.grid.size.z*ye/2+s;if(Math.abs(t-r.x)<o&&Math.abs(i-r.z)<a)return!0}return!1}function jp(n,e,t,i=Js){return Qa(n,Ja(n),e,t,i)}function us(n,e,t,i=Js,s=Ja(n)){const r=Ct(e,t),o=Math.max(1,Math.ceil(r/2));for(let a=1;a<=o;a++){const l=a/o;if(Qa(n,s,e.x+(t.x-e.x)*l,e.z+(t.z-e.z)*l,i))return!1}return!0}function dE(n,e,t,i){const s=i.x-t.x,r=i.z-t.z,o=Math.hypot(s,r);if(o<.001)return i;const a=ga(e)*1.1,l={x:i.x+-r/o*a,z:i.z+s/o*a};return us(n,t,l)?l:i}function fE(n,e){let t=0;for(const i of n.tanks){if(i.id===e.id||!i.alive||i.team!==e.team)continue;const s=i.x-e.x,r=i.z-e.z,o=Math.hypot(s,r);if(o<.1||o>7)continue;const a=wi(Math.atan2(s,r)-e.heading);Math.abs(a)>=.8||(t+=a>0?-.35:.35)}return Tt(t,-.5,.5)}function bf(n,e,t,i,s){const r=kr(e,t),o=Ja(n);if(us(n,e,t,Js,o)){const d=wi(r+fE(n,e)-e.heading);s.turn=Math.abs(d)<.025?0:Tt(d*1.6,-1,1),s.throttle=Math.abs(d)>1.1?Math.min(i,.2):i;return}let a=null;const l=[0,.35,-.35,.7,-.7,1.05,-1.05,1.4,-1.4,1.75,-1.75,2.1,-2.1];for(const d of l){const f=r+d,u={x:e.x+Math.sin(f)*7,z:e.z+Math.cos(f)*7};if(Qa(n,o,u.x,u.z,Js)||!us(n,e,u,Js,o))continue;const p=Math.abs(d)*1.4-Math.cos(wi(f-r))*.5;(!a||p<a.score)&&(a={angle:f,score:p})}if(!a){const d=wi(r+Math.PI-e.heading);s.turn=Tt(d*1.6,-1,1),s.throttle=-.35;return}const c=wi(a.angle-e.heading);s.turn=Math.abs(c)<.025?0:Tt(c*1.6,-1,1),s.throttle=Math.abs(c)>1.1?Math.min(i*.7,.2):i*.75}function hE(n,e,t){const i=n.awareness.get(e.id);if(!i)return null;const s=[];for(const[f,u]of i){const p=n.tanks.find(g=>g.id===f);if(!p||!Zi(n,p))continue;const x=Ct(e,p)<=Xp&&cs(n,[e.x,1.2,e.z],[p.x,1.2,p.z]),_=x?Ct(e,p):Ct(e,u);t.kind==="turret"&&_>fr.turret.range[1]||s.push({id:f,k:u,target:p,visual:x,distance:_})}const r=s.find(f=>f.id===t.targetId),o=s.filter(f=>f.visual),a=n.threats.get(e.id);if(a&&n.tick-a.tick<360){const f=s.find(u=>u.id===a.from);if(f&&(f.visual||!o.length))return f}const l=new Set(Yp(n,e.id));if(l.size>1){t.debug.outnumbered=!0;const f=s.filter(x=>l.has(x.id)),u=f.filter(x=>x.visual);if(r?.visual&&!u.length)return r;if(r?.visual&&u.some(x=>x.id===r.id)){const x=[...u].sort((g,h)=>g.distance-h.distance)[0],_=n.tick-t.lastTargetSwitchTick<60;return!x||_||x.distance+12>=r.distance?r:x}const p=[...u.length?u:f].sort((x,_)=>x.distance-_.distance)[0];if(p)return p}t.debug.outnumbered=!1;const c=f=>n.tanks.find(u=>u.id===f)?.human===!0;if(t.playerTracker){const f=s.find(u=>c(u.id));if(f)return f}return r&&n.tick-t.lastTargetSwitchTick<180?r:s.filter(f=>!c(f.id)).sort((f,u)=>u.k.tick-f.k.tick)[0]??s.sort((f,u)=>u.k.tick-f.k.tick)[0]??null}const ds=4,fs=-190,rt=Math.ceil((190-fs)/ds),Af=new WeakMap;function pE(n){const e=Af.get(n);if(e&&n.tick-e.tick<60)return e.blocked;const t=new Uint8Array(rt*rt),i=Ja(n);for(let s=0;s<rt;s++)for(let r=0;r<rt;r++)Qa(n,i,fs+(r+.5)*ds,fs+(s+.5)*ds,Js)&&(t[s*rt+r]=1);return Af.set(n,{tick:n.tick,blocked:t}),t}function Rf(n,e){const t=Tt(Math.floor((n-fs)/ds),0,rt-1);return Tt(Math.floor((e-fs)/ds),0,rt-1)*rt+t}function Cf(n,e){if(!n[e])return e;const t=e%rt,i=Math.floor(e/rt);for(let s=1;s<=6;s++)for(let r=-s;r<=s;r++)for(let o=-s;o<=s;o++){if(Math.abs(o)!==s&&Math.abs(r)!==s)continue;const a=t+o,l=i+r;if(a<0||l<0||a>=rt||l>=rt)continue;const c=l*rt+a;if(!n[c])return c}return null}function mE(n,e,t){const i=pE(n),s=Cf(i,Rf(e.x,e.z)),r=Cf(i,Rf(t.x,t.z));if(s===null||r===null)return[];if(s===r)return[t];const o=new Float32Array(rt*rt).fill(1/0),a=new Float32Array(rt*rt).fill(1/0),l=new Int32Array(rt*rt).fill(-1),c=new Uint8Array(rt*rt),d=[],f=r%rt,u=Math.floor(r/rt),p=h=>{const T=Math.abs(h%rt-f),b=Math.abs(Math.floor(h/rt)-u);return Math.max(T,b)+.4142*Math.min(T,b)},x=h=>{d.push(h);let T=d.length-1;for(;T>0;){const b=T-1>>1;if(a[d[b]]<=a[d[T]])break;[d[b],d[T]]=[d[T],d[b]],T=b}},_=()=>{const h=d[0],T=d.pop();if(d.length){d[0]=T;let b=0;for(;;){const S=b*2+1,R=S+1;let C=b;if(S<d.length&&a[d[S]]<a[d[C]]&&(C=S),R<d.length&&a[d[R]]<a[d[C]]&&(C=R),C===b)break;[d[b],d[C]]=[d[C],d[b]],b=C}}return h};o[s]=0,a[s]=p(s),x(s);let g=0;for(;d.length&&g++<18e3;){const h=_();if(c[h])continue;if(c[h]=1,h===r){const S=[];for(let D=h;D!==-1;D=l[D])S.push(D);S.reverse();const R=S.map(D=>({x:fs+(D%rt+.5)*ds,z:fs+(Math.floor(D/rt)+.5)*ds})),C=[];let P=0;for(;P<R.length-1;){let D=P+1;const y=Math.min(R.length-1,P+12);for(let v=y;v>P;v--)if(us(n,R[P],R[v])){D=v;break}C.push(R[D]),P=D}return C}const T=h%rt,b=Math.floor(h/rt);for(let S=-1;S<=1;S++)for(let R=-1;R<=1;R++){if(R===0&&S===0)continue;const C=T+R,P=b+S;if(C<0||P<0||C>=rt||P>=rt)continue;const D=P*rt+C;if(i[D]||c[D]||R!==0&&S!==0&&(i[b*rt+C]||i[P*rt+T]))continue;const y=R!==0&&S!==0?1.4142:1;o[h]+y>=o[D]||(l[D]=h,o[D]=o[h]+y,a[D]=o[D]+p(D),x(D))}}return[]}function gE(n,e,t,i,s,r){if((!t.path.length||n.tick-t.pathTick>15)&&us(n,e,i)){t.path=[],t.pathGoal=null,bf(n,e,i,s,r);return}for((!t.pathGoal||Ct(t.pathGoal,i)>4||n.tick-t.pathTick>120)&&(t.path=mE(n,e,i),t.pathGoal={x:i.x,z:i.z},t.pathTick=n.tick);t.path.length&&Ct(e,t.path[0])<2.5;)t.path.shift();bf(n,e,dE(n,e,e,t.path[0]??i),s,r)}function jc(n,e){let t={x:e.x,z:e.z};for(let i=0;i<12;i++){const s=n.rng.next()*Math.PI*2,r=45+n.rng.next()*65;if(t={x:Tt(e.x+Math.sin(s)*r,-190,190),z:Tt(e.z+Math.cos(s)*r,-190,190)},!jp(n,t.x,t.z)&&us(n,e,t))break}return t}function xE(n,e){let t={x:e.x,z:e.z};for(let i=0;i<5;i++){const s=n.rng.next()*Math.PI*2,r=18+n.rng.next()*22;if(t={x:Tt(e.x+Math.sin(s)*r,-190,190),z:Tt(e.z+Math.cos(s)*r,-190,190)},!jp(n,t.x,t.z))break}return t}function _E(n){const e=n.kind==="pine",t=(e?1.5:n.grid.size.x*ye)/2+2.2,i=(e?1.5:n.grid.size.z*ye)/2+2.2,s=Tt(Math.ceil(n.grid.size.x*ye/4),2,4),r=Tt(Math.ceil(n.grid.size.z*ye/4),2,4),o=[];for(let a=0;a<=s;a++){const l=-t+2*t*a/s;o.push({x:n.x+l,z:n.z-i},{x:n.x+l,z:n.z+i})}for(let a=1;a<r;a++){const l=-i+2*i*a/r;o.push({x:n.x-t,z:n.z+l},{x:n.x+t,z:n.z+l})}return o.map(a=>({x:Tt(a.x,-190,190),z:Tt(a.z,-190,190)}))}function Jp(n,e,t){return n.structures.some(i=>{if(i.id===t||!i.grid.cells.some(o=>o))return!1;const s=i.grid.size.x*ye/2+1.7,r=i.grid.size.z*ye/2+1.7;return Math.abs(e.x-i.x)<s&&Math.abs(e.z-i.z)<r})}function wf(n,e,t){return!cs(n,[t.x,1.2,t.z],[e.x,.45,e.z])}function vE(n,e,t){for(const[i,s]of n.brains){if(i===e.id||s.coverStructureId!==t)continue;const r=n.tanks.find(o=>o.id===i);if(r?.alive&&(n.mode!=="tdm"||r.team===e.team))return!0}return!1}function ME(n,e,t,i,s){const r=(i[0]+i[1])/2,o=s.length?s:[t];let a=null,l=1/0;for(const c of n.structures)if(!(!c.grid.cells.some(d=>d)||Ct(e,c)>55||vE(n,e,c.id)))for(const d of _E(c)){const f=Ct(e,d),u=Ct(t,d);if(f>45||u<i[0]-15||u>i[1]+15||Jp(n,d,c.id)||!cs(n,[d.x,1.2,d.z],[t.x,.45,t.z])||!wf(n,d,t))continue;const p=o.filter(_=>wf(n,d,_)).length,x=f+Math.abs(u-r)*.7-p*4;x<l&&(l=x,a={x:d.x,z:d.z,structureId:c.id})}return a}function SE(n,e,t){const s=fr[e.kind].turretShotChance*(n.tanks.find(r=>r.id===t)?.human?.5:1);e.aimY=n.rng.next()<s?1.2:.45+n.rng.next()*.12}function Pf(n,e,t){return n.mapId!=="maze"?480:Math.min(5e3,Math.max(900,Math.ceil(Ct(e,t)*24)))}function yE(n){const{x:e,y:t,z:i}=n.grid.size;for(let s=0;s<t;s++)for(let r=0;r<i;r++)for(let o=0;o<e;o++)if(Bt(n.grid,o,s,r))return{x:n.x+(o-e/2+.5)*ye,z:n.z+(r-i/2+.5)*ye,y:(s+.5)*ye};return{x:n.x,z:n.z,y:1.2}}function EE(n,e){if(n.mode!=="tdm"||e.team<0||e.team>1)return null;const t=n.teamOrders.get(e.team);if(t?.order==="follow"){const l=n.tanks.find(c=>c.id===t.sourceId&&c.alive);if(l){const c=ga(e)*1.4,d=9;return{x:Tt(l.x-Math.sin(l.heading)*d+Math.cos(l.heading)*c,-190,190),z:Tt(l.z-Math.cos(l.heading)*d-Math.sin(l.heading)*c,-190,190),holdRadius:4,siegeId:null,aim:null}}}if(t?.order==="defend"){const l=n.bases.find(d=>d.team===e.team),c=l?n.captures.find(d=>d.baseTeam===l.team):void 0;if(l&&c&&c.stage<l.stages.length){const d=l.stages[c.stage];return{x:d.x,z:d.z+ga(e)*.8,holdRadius:5,siegeId:null,aim:null}}}const i=n.bases.find(l=>l.team!==e.team);if(!i)return null;const s=n.captures.find(l=>l.baseTeam===i.team);if(!s||s.stage>=i.stages.length)return null;const r=i.stages[s.stage],o=n.fences.find(l=>l.kind==="gate"&&l.passTeam===i.team);if(o&&rs(n,o)){const l=[o.pylonA,o.pylonB].map(c=>n.structures.find(d=>d.id===c)).filter(c=>!!c&&c.grid.cells.some(Boolean));if(l.length){const c=l.sort((x,_)=>Ct(e,x)-Ct(e,_))[0],d=-c.x,f=-c.z,u=Math.hypot(d,f)||1,p=12;return{x:c.x+d/u*p,z:c.z+f/u*p,holdRadius:2.5,siegeId:c.id,aim:yE(c)}}}const a=ga(e)*1.2;return{x:r.x,z:r.z+a,holdRadius:Math.max(2.5,r.radius*.6),siegeId:null,aim:null}}function Lf(n,e,t,i,s){n.aim={x:n.aim?n.aim.x+(e-n.aim.x)*s:e,z:n.aim?n.aim.z+(t-n.aim.z)*s:t,y:i}}function Qp(n,e,t){const i={throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1};if(n.tick<e.nextThink)return zs(n,e,t,i);e.nextThink=n.tick+fr[e.kind].thinkTicks;const s=Ct(t,{x:e.lastX,z:e.lastZ});if(e.stuckTicks=e.lastThrottle>.25&&s<.2?e.stuckTicks+fr[e.kind].thinkTicks:0,e.lastX=t.x,e.lastZ=t.z,e.stuckTicks>180){e.stuckTicks=0;const f=n.rng.next()*Math.PI*2;let u={x:Tt(t.x+Math.sin(f)*30,-190,190),z:Tt(t.z+Math.cos(f)*30,-190,190)};for(let p=0;p<12&&(Jp(n,u,-1)||!us(n,t,u));p++){const x=n.rng.next()*Math.PI*2;u={x:Tt(t.x+Math.sin(x)*30,-190,190),z:Tt(t.z+Math.cos(x)*30,-190,190)}}e.mode==="engage"?e.avoidGoal=u:(e.mode="reposition",e.reposition=u)}e.objective=e.kind==="turret"?null:EE(n,t);const r=n.tanks.find(f=>f.id===e.targetId);e.targetId!==null&&(!r||!r.alive)&&(e.targetId=null,e.aim=null,e.mode="patrol",e.patrolGoal=null,e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.shotsAtContact=0);const o=hE(n,t,e);if(!o)return e.mode==="investigate"&&e.investigateGoal&&n.tick<=e.searchUntilTick?(e.targetId=null,e.aim=null,e.debug.los=!1,e.debug.intent=[e.investigateGoal.x,.8,e.investigateGoal.z],zs(n,e,t,i)):(e.targetId=null,e.aim=null,e.mode="patrol",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,(!e.patrolGoal||Ct(t,e.patrolGoal)<8)&&(e.patrolGoal=jc(n,t)),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],e.debug.los=!1,zs(n,e,t,i));const a=e.targetId!==o.id;a&&(e.lastTargetSwitchTick=n.tick,e.shotsAtContact=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null),e.targetId=o.id;const l=o.target,c=o.k,d=o.visual;if(e.debug.los=d,d){e.mode="engage",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.reposition=null,(a||e.shotsAtContact===0||e.shotsAtContact%8===0)&&SE(n,e,l.id);const u=Ct(t,l)/Np*(e.kind==="super"?.85:.65),p=l.x+Math.sin(l.heading)*l.speed*u,x=l.z+Math.cos(l.heading)*l.speed*u;return Lf(e,p,x,e.aimY,e.aim?.35:1),e.debug.intent=[p,x,e.aimY],zs(n,e,t,i)}return e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.mode!=="investigate"&&e.mode!=="reposition"?(e.mode="investigate",e.searchCenter={x:c.x,z:c.z},e.searchUntilTick=n.tick+Pf(n,t,c),e.investigateGoal={x:c.x,z:c.z},e.reposition=null):(e.searchCenter={x:c.x,z:c.z},e.searchUntilTick=Math.max(e.searchUntilTick,n.tick+Pf(n,t,c)),(!e.investigateGoal||Ct(t,e.investigateGoal)<6)&&(e.investigateGoal=xE(n,e.searchCenter))),n.tick>e.searchUntilTick?(e.mode="patrol",e.targetId=null,e.aim=null,e.investigateGoal=null,e.searchCenter=null,e.patrolGoal=jc(n,t),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],zs(n,e,t,i)):(Lf(e,e.investigateGoal.x,e.investigateGoal.z,.8,e.aim?.25:1),e.debug.intent=[e.investigateGoal.x,.8,e.investigateGoal.z],zs(n,e,t,i))}function TE(n,e){const t=n.awareness.get(e.id);return t?Yp(n,e.id).map(i=>t.get(i)).filter(i=>!!i).map(i=>({x:i.x,z:i.z})):[]}function zs(n,e,t,i){const s=bE(n,e,t,i);return e.lastThrottle=s.throttle,s}function bE(n,e,t,i){const s=fr[e.kind],r=n.tanks.find(_=>_.id===e.targetId);e.mode==="engage"&&(!r||!r.alive)&&(e.mode="patrol",e.targetId=null,e.aim=null,e.patrolGoal=null);const o=e.objective&&e.objective.siegeId!==null?e.objective.aim:null,a=e.mode==="patrol"&&!!e.objective&&e.objective.siegeId!==null,l=Nu(t.turret,"gun")===0,c=TE(n,t),d=c.length>1,f=n.threats.get(t.id),u=f!==void 0&&n.tick-f.tick<90;e.debug.outnumbered=d,e.debug.evading=u;let p=null,x=0;if(l)p=e.aim??e.investigateGoal??e.patrolGoal,x=1;else if(e.avoidGoal)p=e.avoidGoal,x=.8,Ct(t,p)<3&&(e.avoidGoal=null);else if(d){if(e.fleeGoal=null,p=null,i.throttle=-.8,r){const _=wi(kr(t,r)-t.heading);i.turn=Math.abs(_)>1.2?Tt(_*.8,-.35,.35):0}e.coverGoal=null,e.coverStructureId=null}else if(e.mode==="patrol"&&e.objective)e.fleeGoal=null,p=Ct(t,e.objective)<=e.objective.holdRadius?null:e.objective,x=.7,e.objective.siegeId!==null&&e.objective.aim&&(e.aim=e.objective.aim,e.aimY=e.objective.aim.y);else if(e.mode==="patrol")e.fleeGoal=null,(!e.patrolGoal||Ct(t,e.patrolGoal)<8)&&(e.patrolGoal=jc(n,t)),p=e.patrolGoal,x=.85;else if(e.mode==="investigate")e.fleeGoal=null,p=e.investigateGoal,x=.95;else if(e.mode==="reposition")e.fleeGoal=null,p=e.reposition,x=.75,p&&Ct(t,p)<6&&(e.reposition=null,e.mode=e.targetId?"investigate":"patrol");else if(e.mode==="engage"&&r){e.fleeGoal=null;const _=Ct(t,r);if(e.coverStructureId!==null&&!n.structures.some(h=>h.id===e.coverStructureId&&h.grid.cells.some(T=>T))||n.tick>=e.nextCoverSeekTick){const h=ME(n,t,r,s.range,c);e.coverGoal=h?{x:h.x,z:h.z}:null,e.coverStructureId=h?.structureId??null,e.nextCoverSeekTick=n.tick+(u?45:90)}if(u&&_<s.range[1]+20&&(!e.coverGoal||Ct(t,e.coverGoal)>18))p=null,i.throttle=-.8,i.turn=0;else if(_<s.range[0])e.coverGoal=null,p=null,i.throttle=-.65,i.turn=0;else if(e.coverGoal&&Ct(t,e.coverGoal)<3)p=e.coverGoal,x=0;else if(e.coverGoal)p=e.coverGoal,x=.55;else if(_>s.range[1])e.coverGoal=null,p=r,x=.95;else if(e.coverGoal)p=e.coverGoal,x=.45;else{e.orbitAngle===null&&(e.orbitAngle=kr(r,t)),n.tick>=e.nextOrbitTick&&(e.orbitAngle+=e.orbitDirection*.16,e.nextOrbitTick=n.tick+30);const h=(s.range[0]+s.range[1])/2;p={x:Tt(r.x+Math.sin(e.orbitAngle)*h,-190,190),z:Tt(r.z+Math.cos(e.orbitAngle)*h,-190,190)},x=u?.5:.35}}if(p&&gE(n,t,e,p,x,i),l||e.mode==="patrol"&&(i.turretYaw=Math.sin(n.tick*.01+t.id)*.35,!a))return i;if(e.aim){const _=wi(kr(t,e.aim)-t.heading),g=wi(_-t.turretYaw);i.turretYaw=Math.abs(g)<.015?0:Tt(g*3,-1,1);const h=Math.hypot(e.aim.x-t.x,e.aim.z-t.z),T=t.turretPivot.y+ye,b=Math.atan2(e.aim.y-T,h);i.gunPitch=Tt((b-t.gunPitch)*3,-1,1);const S=s.range[1]+(e.kind==="turret"?0:40),R=!!r&&e.debug.los&&cs(n,[t.x,1.2,t.z],[r.x,1.2,r.z]);let C=!1;if(a&&o){const P=t.x-o.x,D=t.z-o.z,y=Math.hypot(P,D)||1,v=[o.x+P/y*1.2,o.y,o.z+D/y*1.2];C=cs(n,[t.x,1.2,t.z],v)}if((R||C)&&Math.abs(g)<.1&&h<S&&t.cooldown===0){const P=1+h/100+(r?r.speed*Math.abs(Math.sin(r.heading-kr(t,r)))/10:0),D=e.shotsAtContact===0?2:1,y=a?s.err*.2:s.err*P*D;e.debug.err=y,t.turretYaw+=(n.rng.next()-.5)*2*y,i.fire=!0,e.shotsAtContact++,e.lastShotTick=n.tick}}return i}function AE(n=Ia){return{state:"dormant",untilTick:n-Gp,nextBomb:0,bombsLeft:0}}function RE(n){const e=n.volcano;if(n.sky.volcano&&!(n.tick<n.matchTicks-Gp))if(e.state==="dormant")e.state="rumble",e.untilTick=n.tick+600,n.events.push({kind:"volcanoRumble"});else if(e.state==="rumble")n.tick>=e.untilTick&&(e.state="erupt",e.untilTick=n.tick+600,e.bombsLeft=10+Math.floor(n.rng.next()*7),e.nextBomb=n.tick+30,n.events.push({kind:"volcanoErupt"}));else if(e.state==="erupt"){if(e.bombsLeft>0&&n.tick>=e.nextBomb){const t=(n.rng.next()-.5)*320,i=(n.rng.next()-.5)*320;n.telegraphs.push({x:t,z:i,impactTick:n.tick+90,radius:Vp,kind:"volcano"}),n.events.push({kind:"bombTelegraph",pos:[t,0,i]}),e.bombsLeft--,e.nextBomb=n.tick+45}n.tick>=e.untilTick&&(e.state="cooldown",e.untilTick=n.tick+1200)}else e.state==="cooldown"&&n.tick>=e.untilTick&&(e.state="rumble",e.untilTick=n.tick+600,n.events.push({kind:"volcanoRumble"}))}function CE(n,e,t,i="volcano"){if(i==="volcano"){if(n.lavaPools.push({x:e,z:t,radius:Jy+n.rng.next()*2,markerRadius:Vp,untilTick:n.tick+Qy}),n.rng.next()<.35){const s=Math.max(-190,Math.min(190,e+8)),r=Math.max(-190,Math.min(190,t+8));n.structures.push(zt(n.nextId++,"rocks",s,r))}}else{const s=Math.max(-190,Math.min(190,e+3.5)),r=Math.max(-190,Math.min(190,t+3.5));n.structures.push(zt(n.nextId++,"rocks",s,r))}}const Df=3,If=4,Vr={slow:100,missile:250,super:500,bomber:1e3,block:5},em=7200,Uf=90,wE=4,PE=1200,LE=3e3,zf=280,kf=240,DE=.45,Yo=1/60,qo={player:2,light:1,super:6,bomber:5},pi=(n,e,t)=>n<e?e:n>t?t:n,hr=n=>{const e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]};function Jc(n,e,t){const i=pi(n[0]*e[0]+n[1]*e[1]+n[2]*e[2],-1,1),s=Math.acos(i);if(s<=t||s<1e-6)return e;const r=t/s;return hr([n[0]+(e[0]-n[0])*r,n[1]+(e[1]-n[1])*r,n[2]+(e[2]-n[2])*r])}function tm(n){const e=n.tanks.filter(t=>t.human&&t.alive);return e.length<=1?e[0]??n.tanks.find(t=>t.human):e[Math.floor(n.rng.next()*e.length)]}function IE(n,e){for(let i=0;i<24;i++){const s=n.rng.next()*Math.PI*2,r=100+n.rng.next()*40,o=pi(e.x+Math.sin(s)*r,-190,190),a=pi(e.z+Math.cos(s)*r,-190,190);let l=!0;for(const c of n.structures){if(!c.grid.cells.some(u=>u))continue;const d=c.grid.size.x*ye/2+5,f=c.grid.size.z*ye/2+5;if(Math.abs(o-c.x)<d&&Math.abs(a-c.z)<f){l=!1;break}}if(l&&n.tanks.every(c=>!c.alive||Math.hypot(c.x-o,c.z-a)>14))return{x:o,z:a}}const t=n.rng.next()*Math.PI*2;return{x:Math.sin(t)*170,z:Math.cos(t)*170}}function Bs(n,e,t=1,i){const s=tm(n)??n.tanks[0];let r;if(n.mode==="tdm")r=Kp(n,t);else if(n.ffaEdgeSpawns)r=Zp(n);else{const l=IE(n,s);r={...l,heading:Math.atan2(s.x-l.x,s.z-l.z)}}const o=r.heading??Math.atan2(s.x-r.x,s.z-r.z),a=Fu(n.nextId++,e,r.x,r.z,o,t);if(a.spawnTick=n.tick,n.tanks.push(a),n.brains.set(a.id,ja(e)),e==="slow"){const l=["scanner","mines","shield"][(a.id-1)%3];n.abilities.set(a.id,ur(l))}else e==="super"&&n.abilities.set(a.id,ur("caltrops"));e==="super"&&(n.events.push({kind:"superSpawn",pos:[r.x,1,r.z]}),n.nextSuperVolleyTick=n.tick+480)}function UE(n){const e=n.tanks.filter(s=>!s.human&&s.alive&&n.brains.has(s.id));if(!e.length||e.filter(s=>n.brains.get(s.id).playerTracker).length===1)return;for(const s of e)n.brains.get(s.id).playerTracker=!1;const i=e.find(s=>n.brains.get(s.id).kind==="slow")??e[0];n.brains.get(i.id).playerTracker=!0}function zE(n){const e=[];for(const t of n.tanks){if(!t.alive)continue;const i=n.brains.get(t.id)?.kind;e.push({kind:"tank",id:t.id,weight:t.human?qo.player:i==="super"?qo.super:qo.light,pos:[t.x,1,t.z]})}return n.bomber?.alive&&e.push({kind:"bomber",id:n.bomber.id,weight:qo.bomber,pos:[...n.bomber.pos]}),e}function kE(n,e){const t=e.reduce((s,r)=>s+r.weight,0);let i=n.rng.next()*t;for(const s of e)if(i-=s.weight,i<=0)return s;return e[e.length-1]}function Bu(n,e={}){const t=zE(n);if(!t.length&&!e.target)return;const i=t.filter(h=>h.kind==="tank"&&n.tanks.find(T=>T.id===h.id)?.human===!0),s=i.length?i[Math.floor(n.rng.next()*i.length)]:void 0,r=e.target??(s&&n.rng.next()<.55?s:kE(n,t)),o=n.rng.next()*Math.PI*2,a=e.small?20+n.rng.next()*4:18+n.rng.next()*6,l=e.standOff?e.standOff[0]+n.rng.next()*(e.standOff[1]-e.standOff[0]):205,c=e.standOff?{x:r.pos[0],z:r.pos[2]}:{x:0,z:0},d=[pi(c.x+Math.sin(o)*l,-250,250),a,pi(c.z+Math.cos(o)*l,-250,250)],f=e.small?!0:n.rng.next()<.6,u=e.speed??[14,18],p=u[0]+n.rng.next()*(u[1]-u[0]),x=Math.hypot(r.pos[0]-d[0],r.pos[1]-d[1],r.pos[2]-d[2]),_=pi(Math.ceil(x/p*60*1.6)+240,PE,LE),g=n.nextId++;n.missiles.push({id:g,pos:d,dir:hr([r.pos[0]-d[0],0,r.pos[2]-d[2]]),speed:p,age:0,maxAge:_,alive:!0,targetKind:r.kind,targetId:r.id,owner:e.owner,mode:"cruise",acquireRange:e.small?70:80,scale:e.small?.62:1,tracking:f,turnRate:f?.45:.25,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:-9999}),r.kind==="tank"&&n.tanks.find(h=>h.id===r.id)?.human&&n.events.push({kind:"missileLock",id:g,pos:d,targetId:r.id})}function Nf(n,e){const t=e.kind==="bomber",i=t?3+Math.floor(n.rng.next()*3):3+Math.floor(n.rng.next()*2);for(let r=0;r<i;r++)Bu(n,{target:e,small:!0,speed:[24,30],standOff:[90,140]});const s=t?540+Math.floor(n.rng.next()*300):720+Math.floor(n.rng.next()*360);t?n.nextBomberVolleyTick=n.tick+s:n.nextSuperVolleyTick=n.tick+s,n.events.push({kind:"defenseVolley",defenderId:e.id,count:i,pos:[...e.pos]})}function Hf(n,e){return n.tanks.filter(t=>t.alive&&!t.human&&!t.stationary&&n.brains.has(t.id)&&t.team===e).length}function NE(n){if(n.phase!=="play")return;if(n.tick===1){for(let t=0;t<Df;t++)Bs(n,"slow",0);for(let t=0;t<If;t++)Bs(n,"slow",1);n.nextSpawnTick=n.tick+90;return}if(n.tick<n.nextSpawnTick)return;let e=!1;Hf(n,0)<Df&&(Bs(n,"slow",0),e=!0),Hf(n,1)<If&&(Bs(n,"slow",1),e=!0),e&&(n.nextSpawnTick=n.tick+90)}function HE(n){if(n.mode==="tdm"){NE(n),Of(n),Ff(n),Bf(n),Gf(n);return}if(n.phase==="play"){let e=n.tanks.filter(o=>o.alive&&n.brains.get(o.id)?.kind==="slow").length;for(;e<wE&&n.tick>=n.nextSpawnTick;)Bs(n,"slow"),e++,n.nextSpawnTick=n.tick+90;!n.tanks.some(o=>o.alive&&n.brains.get(o.id)?.kind==="super")&&n.tick>=n.nextSuperTick&&(Bs(n,"super"),n.nextSuperTick=n.tick+7200+Math.floor(n.rng.next()*3600)),UE(n);const i=n.missiles.filter(o=>o.alive&&o.scale>=1).length;if(n.tick>=n.nextMissileTick&&i<3&&n.missiles.length<12&&(Bu(n),n.nextMissileTick=n.tick+1500+Math.floor(n.rng.next()*1800)),!n.bomber&&n.tick>=n.nextBomberTick){const o=tm(n)??n.tanks.find(x=>x.alive)??n.tanks[0],a=o.x,l=o.z,d=Math.hypot(a,l)<1e-6?n.rng.next()*Math.PI*2:Math.atan2(a,l),f=[Math.sin(d),0,Math.cos(d)],u=o.x-f[0]*205,p=o.z-f[2]*205;n.bomber={id:n.nextId++,pos:[u,15,p],dir:f,speed:8,hp:3,alive:!0,nextBomb:n.tick+60,targetId:o.id},n.nextBomberTick=n.tick+em,n.nextBomberVolleyTick=n.tick+360,n.events.push({kind:"bomberInbound",pos:[u,15,p]})}const s=n.bomber?.alive?{kind:"bomber",id:n.bomber.id,weight:0,pos:[...n.bomber.pos]}:null;s&&(n.nextBomberVolleyTick>=1e9&&(n.nextBomberVolleyTick=n.tick+360),n.tick>=n.nextBomberVolleyTick&&(n.missiles.length<10?Nf(n,s):n.nextBomberVolleyTick=n.tick+120));const r=n.tanks.find(o=>o.alive&&n.brains.get(o.id)?.kind==="super");if(r&&(n.nextSuperVolleyTick>=1e9&&(n.nextSuperVolleyTick=n.tick+480),n.tick>=n.nextSuperVolleyTick)){const o={kind:"tank",id:r.id,weight:0,pos:[r.x,1,r.z]};n.missiles.length<10?Nf(n,o):n.nextSuperVolleyTick=n.tick+120}}Of(n),Ff(n),Bf(n),Gf(n)}function FE(n,e){if(e.targetKind==="bomber"){const i=n.bomber;return i?.alive&&i.id===e.targetId?[...i.pos]:null}const t=n.tanks.find(i=>i.id===e.targetId);return t?.alive?[t.x,1,t.z]:null}function Qc(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=i[0]*i[0]+i[1]*i[1]+i[2]*i[2];if(s<1e-9)return Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]);const r=pi(((n[0]-e[0])*i[0]+(n[1]-e[1])*i[1]+(n[2]-e[2])*i[2])/s,0,1);return Math.hypot(n[0]-e[0]-i[0]*r,n[1]-e[1]-i[1]*r,n[2]-e[2]-i[2]*r)}function OE(n,e){const t=n.bomber;if(t?.alive&&t.id===e)return[t.pos[0],t.pos[1]-.2,t.pos[2]];const i=n.tanks.find(s=>s.id===e&&s.alive);return i?co(i,[0,ye,i.turret.size.z/2*ye+.15]):null}function BE(n,e){if(e.interceptTick!==null||e.targetId===null)return;if(e.targetKind==="bomber"){const i=n.bomber;i?.alive&&i.id===e.targetId&&Math.hypot(i.pos[0]-e.pos[0],i.pos[1]-e.pos[1],i.pos[2]-e.pos[2])<(e.scale<1?32:26)&&(e.interceptorId=i.id,e.interceptTick=n.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=n.tick,e.lastDefenseTick=-9999);return}const t=n.tanks.find(i=>i.id===e.targetId&&i.alive);!t||t.pointDefense!==!0||Math.hypot(t.x-e.pos[0],1-e.pos[1],t.z-e.pos[2])<(e.scale<1?26:18)&&(e.interceptorId=t.id,e.interceptTick=n.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=n.tick,e.lastDefenseTick=-9999)}function GE(n,e,t){const s=Math.hypot(e.pos[0]-t[0],e.pos[1]-t[1],e.pos[2]-t[2])/kf,r=[e.pos[0]+e.dir[0]*s,e.pos[1]+e.dir[1]*s,e.pos[2]+e.dir[2]*s],o=e.defenseShotsFired+1,a=o>=4;if(!a){const c=hr([e.dir[2],0,-e.dir[0]]),d=4-o;r[0]+=c[0]*d*.9,r[1]+=d*.35,r[2]+=c[2]*d*.9}const l=hr([r[0]-t[0],r[1]-t[1],r[2]-t[2]]);n.defenseShots.push({id:n.nextId++,ownerId:e.interceptorId,missileId:e.id,pos:[...t],dir:l,speed:kf,life:DE,canHit:a}),n.events.push({kind:"defenseFire",pos:t,dir:l,owner:e.interceptorId,missileId:e.id,shotNumber:o,canHit:a}),e.defenseShotsFired=o,e.nextDefenseShotTick=n.tick+4,e.lastDefenseTick=n.tick}function VE(n,e){if(BE(n,e),e.interceptTick===null||e.interceptorId===null)return;const t=OE(n,e.interceptorId);if(!t){e.interceptTick=null,e.interceptorId=null;return}if(e.defenseShotsFired<4&&n.tick>=e.nextDefenseShotTick){GE(n,e,t);return}n.tick>=e.interceptTick&&(e.alive=!1,n.events.push({kind:"kill",id:e.id,what:"missile",by:e.interceptorId}),n.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:0,source:"airburst"}))}function Ff(n){for(const e of n.defenseShots){if(e.life<=0)continue;e.life-=Yo;const t=[...e.pos];if(e.pos[0]+=e.dir[0]*e.speed*Yo,e.pos[1]+=e.dir[1]*e.speed*Yo,e.pos[2]+=e.dir[2]*e.speed*Yo,!e.canHit)continue;const i=n.missiles.find(s=>s.id===e.missileId&&s.alive);i&&Qc(i.pos,t,e.pos)<2.2&&(i.alive=!1,e.life=0,n.events.push({kind:"kill",id:i.id,what:"missile",by:e.ownerId}),n.events.push({kind:"explosion",pos:[...i.pos],radius:1.5,damage:0,source:"airburst"}))}n.defenseShots=n.defenseShots.filter(e=>e.life>0),n.missiles=n.missiles.filter(e=>e.alive)}function WE(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return null;const r=[i[0]/s,i[1]/s,i[2]/s];let o=s,a=null;for(const l of n.structures){if(!l.grid.cells.some(f=>f))continue;const c=[e[0]-l.x,e[1],e[2]-l.z],d=to(l.grid,c,r,o,!0);d.length&&d[0].t<o&&(o=d[0].t,a=[e[0]+r[0]*o,e[1]+r[1]*o,e[2]+r[2]*o])}return a}function Of(n){for(const e of n.missiles){if(!e.alive||(e.age++,VE(n,e),!e.alive))continue;const t=FE(n,e);if(t){const a=Math.hypot(t[0]-e.pos[0],t[2]-e.pos[2]);if(e.mode==="cruise")if(a<=e.acquireRange)e.mode="attack";else{const l=hr([t[0]-e.pos[0],0,t[2]-e.pos[2]]);e.dir=Jc(e.dir,l,(e.tracking?.16:.08)/60)}if(e.mode==="attack"){const l=hr([t[0]-e.pos[0],t[1]-e.pos[1],t[2]-e.pos[2]]);e.dir=Jc(e.dir,l,e.turnRate/60)}}const i=[...e.pos];e.pos[0]+=e.dir[0]*e.speed/60,e.pos[1]+=e.dir[1]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;for(const a of n.shells)if(Math.hypot(a.pos[0]-e.pos[0],a.pos[1]-e.pos[1],a.pos[2]-e.pos[2])<1.8*e.scale){e.alive=!1,a.alive=!1,n.events.push({kind:"kill",id:e.id,what:"missile",by:a.owner}),n.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:2,source:"airburst"});break}if(!e.alive)continue;const s=WE(n,i,e.pos);if(s){e.alive=!1,n.pendingExplosions.push({pos:[s[0],Math.max(.5,s[1]),s[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}let r=!1;for(const a of n.tanks)if(a.alive&&Qc([a.x,1,a.z],i,e.pos)<2.4*e.scale){r=!0;break}if(r){e.alive=!1,n.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}const o=n.bomber;if(o?.alive&&Qc(o.pos,i,e.pos)<2.8*e.scale){e.alive=!1,o.alive=!1,n.events.push({kind:"kill",id:o.id,what:"bomber",by:null}),n.events.push({kind:"explosion",pos:[...o.pos],radius:3,damage:0,source:"airburst"});continue}e.pos[1]<=.35?(e.alive=!1,n.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null})):(e.age>e.maxAge||Math.abs(e.pos[0])>zf||Math.abs(e.pos[2])>zf)&&(e.alive=!1)}n.missiles=n.missiles.filter(e=>e.alive)}function Bf(n){const e=n.bomber;if(!e||!e.alive){e&&!e.alive&&(n.bomber=null),n.bomberAim=null;return}const t=(i,s)=>{n.telegraphs.push({x:i,z:s,impactTick:n.tick+Uf,radius:2,kind:"bomb",ownerId:e.owner??e.id,sx:e.pos[0],sy:e.pos[1],sz:e.pos[2],startTick:n.tick}),n.events.push({kind:"bombTelegraph",pos:[i,0,s]}),e.nextBomb=n.tick+Ky};if(e.playerControlled){const i=n.bomberCommand??Ri(),s=Math.atan2(e.dir[0],e.dir[2])+pi(i.turn,-1,1)*1/60;e.dir=[Math.sin(s),0,Math.cos(s)];const r=Math.max(6,20+22*pi(i.throttle,-1,1));e.speed+=Math.max(-.7,Math.min(.6,r-e.speed)),e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;const o=e.speed*(Uf/60);n.bomberAim={x:e.pos[0]+e.dir[0]*o,z:e.pos[2]+e.dir[2]*o},i.fire&&n.tick>=e.nextBomb&&t(n.bomberAim.x,n.bomberAim.z)}else{n.bomberAim=null;const i=n.tanks.find(s=>s.id===e.targetId&&s.alive)??n.tanks.find(s=>s.alive)??n.tanks[0];if(i.alive){const s=[i.x-e.pos[0],0,i.z-e.pos[2]],r=Math.hypot(s[0],s[2])||1;e.dir=Jc(e.dir,[s[0]/r,0,s[2]/r],.0025)}if(e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60,n.tick>=e.nextBomb){let s=e.pos[0],r=e.pos[2];for(const o of n.tanks)if(o.alive&&Math.hypot(o.x-e.pos[0],o.z-e.pos[2])<4){s=o.x,r=o.z;break}t(s,r)}}for(const i of n.shells)if(i.pos[1]>10&&Math.abs(i.pos[1]-e.pos[1])<3.5&&Math.hypot(i.pos[0]-e.pos[0],i.pos[2]-e.pos[2])<5.5){e.hp--,i.alive=!1,e.hp<=0&&(e.alive=!1,n.events.push({kind:"kill",id:e.id,what:"bomber",by:i.owner}),n.events.push({kind:"explosion",pos:[e.pos[0],e.pos[1],e.pos[2]],radius:3,damage:0,source:"airburst"}));break}e.playerControlled&&e.runUntilTick!==void 0&&n.tick>=e.runUntilTick&&(e.alive=!1),(Math.abs(e.pos[0])>220||Math.abs(e.pos[2])>220)&&(e.alive=!1),e.alive||(n.bomber=null,n.bomberAim=null)}function Gf(n){const e=n.telegraphs.filter(t=>n.tick>=t.impactTick);if(e.length){n.telegraphs=n.telegraphs.filter(t=>n.tick<t.impactTick);for(const t of e){const i=t.kind==="volcano",s=t.kind==="meteor",r=t.kind==="artillery";n.pendingExplosions.push({pos:[t.x,.5,t.z],radius:i||r?t.radius:s?4:t.radius,damage:i?Zy:r?jy:s?5:3,source:i?"volcano":r?"artillery":s?"meteor":"bomb",by:t.ownerId??null}),(t.kind==="volcano"||t.kind==="meteor")&&CE(n,t.x,t.z,t.kind)}}}const XE={missile:3,supertank:5,bomber:7,artillery:9};function Vf(){return{missile:!1,supertank:!1,bomber:!1,artillery:!1}}const Wf=[{dc:0,dr:1,from:"n",to:"s"},{dc:1,dr:0,from:"e",to:"w"},{dc:0,dr:-1,from:"s",to:"n"},{dc:-1,dr:0,from:"w",to:"e"}],YE=()=>({n:!1,e:!1,s:!1,w:!1}),qE=n=>(n.n?1:0)+(n.e?1:0)+(n.s?1:0)+(n.w?1:0);function nm(n=7,e=334542){if(n<2)throw new Error("maze needs at least 2 cells per side");const t=Cp(e),i=Array.from({length:n*n},YE),s=(l,c)=>c*n+l,r=(l,c)=>l>=0&&c>=0&&l<n&&c<n,o=new Uint8Array(n*n),a=[s(0,0)];for(o[0]=1;a.length;){const l=a[a.length-1],c=l%n,d=Math.floor(l/n),f=Wf.filter(x=>r(c+x.dc,d+x.dr)&&!o[s(c+x.dc,d+x.dr)]);if(!f.length){a.pop();continue}const u=f[Math.floor(t.next()*f.length)],p=s(c+u.dc,d+u.dr);i[l][u.from]=!0,i[p][u.to]=!0,o[p]=1,a.push(p)}for(;;){const l=i.findIndex(x=>qE(x)<=1);if(l<0)break;const c=l%n,d=Math.floor(l/n),f=Wf.filter(x=>r(c+x.dc,d+x.dr)&&!i[l][x.from]);if(!f.length)break;const u=f[Math.floor(t.next()*f.length)],p=s(c+u.dc,d+u.dr);i[l][u.from]=!0,i[p][u.to]=!0}return{n,cells:i}}const Gu=nm(7),KE=nm(7,1217),$E=()=>zp.map(n=>({kind:n.kind,x:n.x,z:n.z})),ZE=(n,e,t,i,s,r,o)=>({id:n,ax:e,az:t,bx:i,bz:s,pylonA:r,pylonB:o,height:2.4}),el=18,im=30,tl=Gu.n,sm=tl*el/2,jE=tl*im/2,rm=(n,e=el)=>(n-(tl-1)/2)*e,JE=(n,e=el)=>(n+.5-(tl-1)/2)*e,eu=[{side:"w",index:5},{side:"e",index:1},{side:"w",index:1},{side:"e",index:5},{side:"s",index:5},{side:"n",index:1},{side:"s",index:1},{side:"n",index:5},{side:"w",index:3},{side:"e",index:3},{side:"s",index:3},{side:"n",index:3}],QE=[{side:"w",index:3},{side:"e",index:3}],Xf=n=>{const e=Gu.n-1;return n.side==="w"?{c:0,r:n.index}:n.side==="e"?{c:e,r:n.index}:n.side==="s"?{c:n.index,r:0}:{c:n.index,r:e}},eT=n=>{const e=sm+12,t=rm(n.index);return n.side==="w"?{x:-e,z:t,heading:Math.PI/2}:n.side==="e"?{x:e,z:t,heading:-Math.PI/2}:n.side==="s"?{x:t,z:-e,heading:0}:{x:t,z:e,heading:Math.PI}},tT=eu.map(eT),Yf=n=>{const e=[],t=(x,_,g)=>{e.push({kind:x,x:_,z:g,indestructible:!0})},i=n==="ffa"?Gu:KE,s=i.n,r=n==="ffa"?el:im,o=n==="ffa"?sm:jE,a=n==="ffa"?"mazeWallX":"mazeWallX30",l=n==="ffa"?"mazeWallZ":"mazeWallZ30",c=x=>rm(x,r),d=x=>JE(x,r),f=n==="ffa"?eu:QE,u=new Set(f.map(x=>{const{c:_,r:g}=Xf(x);return`${_},${g}`})),p=(x,_)=>u.has(`${x},${_}`);for(let x=0;x<s;x++)for(let _=0;_<s;_++){const g=i.cells[x*s+_];_<s-1&&!g.e&&t(l,d(_),c(x)),x<s-1&&!g.n&&t(a,c(_),d(x)),_===0&&!g.w&&!p(_,x)&&t(l,-o,c(x)),_===s-1&&!g.e&&!p(_,x)&&t(l,o,c(x)),x===0&&!g.s&&!p(_,x)&&t(a,c(_),-o),x===s-1&&!g.n&&!p(_,x)&&t(a,c(_),o)}if(n==="ffa")for(const x of eu){const{c:_,r:g}=Xf(x);if(x.side==="w"||x.side==="e"){const h=x.side==="w"?-1:1,T=c(g);t(a,h*(o+9),T-9),t(a,h*(o+9),T+9),t(l,h*(o+18),T)}else{const h=x.side==="s"?-1:1,T=c(_);t(l,T-9,h*(o+9)),t(l,T+9,h*(o+9)),t(a,T,h*(o+18))}}else for(const x of[-1,1])t(a,x*(o+15),-12),t(a,x*(o+15),12);return e},nT=()=>{const n=[];for(let e=-60;e<=60;e+=30)for(let t=-60;t<=60;t+=30)e===0&&t===0||n.push({kind:"pine",x:e,z:t});for(const e of[-150,150])for(const t of[-150,150])n.push({kind:"pine",x:e,z:t});return n},Ua={classic:{id:"classic",label:"FOREST",placements:[{kind:"wall",x:-20,z:-35},{kind:"wall",x:35,z:55},{kind:"bunker",x:-55,z:40},{kind:"tower",x:70,z:-70},{kind:"depot",x:15,z:-55},{kind:"scan",x:-40,z:-80},{kind:"pylon",x:-6,z:70},{kind:"pylon",x:6,z:70},...$E(),{kind:"pine",x:-130,z:20},{kind:"pine",x:130,z:-60},{kind:"pine",x:-20,z:125},{kind:"pine",x:110,z:125},{kind:"pine",x:-140,z:120}],tdmPlacements:nT(),fences:[ZE(300,-6,70,6,70,106,107)],sky:{storm:!1,meteors:!1,volcano:!0}},battleground:{id:"battleground",label:"BATTLEGROUND",placements:[],fences:[],sky:{storm:!1,meteors:!1,volcano:!0}},maze:{id:"maze",label:"MAZE",placements:Yf("ffa"),tdmPlacements:Yf("tdm"),fences:[],sky:{storm:!1,meteors:!1,volcano:!1},spawns:tT}},Vu=["classic","battleground","maze"],iT=420,sT=9e3;function rT(n){const e=n.sky;if(e.storm&&n.tick>=n.nextStormTick&&n.stormUntil<=n.tick&&(n.stormUntil=n.tick+iT,n.nextStormTick=n.tick+24e3+Math.floor(n.rng.next()*12e3),n.events.push({kind:"ionStorm"})),e.meteors&&n.tick>=n.nextMeteorTick){const t=(n.rng.next()-.5)*300,i=(n.rng.next()-.5)*300;n.telegraphs.push({x:t,z:i,impactTick:n.tick+90,radius:2,kind:"meteor"}),n.events.push({kind:"meteorInbound",pos:[t,0,i]}),n.nextMeteorTick=n.tick+sT+Math.floor(n.rng.next()*3e3)}}const xa=[{x:-140,z:0,radius:8,turrets:2,drones:0},{x:-160,z:0,radius:8,turrets:4,drones:2},{x:-184,z:-18,radius:8,turrets:4,drones:4}],Vl=xa.map(n=>({...n,x:-n.x})),oT=[{team:0,x:xa[0].x,z:0,radius:xa[0].radius,stages:xa,spawnX:-186,spawnZ:20,repairX:-186,repairZ:28,repairRadius:3.5},{team:1,x:Vl[0].x,z:0,radius:Vl[0].radius,stages:Vl,spawnX:186,spawnZ:20,repairX:186,repairZ:28,repairRadius:3.5}],om=60,an=1/om,qf=30,Wl=4;function aT(n,e,t,i=3){for(const s of n.structures){if(!s.grid.cells.some(a=>a))continue;const r=s.grid.size.x*ye/2+i,o=s.grid.size.z*ye/2+i;if(Math.abs(e-s.x)<r&&Math.abs(t-s.z)<o)return!0}return!1}function lT(n){for(const t of n.bases){const i=t.team===0?-1:1,s=-i,r=t.stages,o=r[0],a=r[r.length-1],l=12,c=36,d=a.x+i*12,f=a.x-i*12;for(let h=-30;h<=30;h+=12)n.structures.push(zt(n.nextId++,"baseWallZ",d,h));for(const h of[-c,c])for(const T of[6,18])n.structures.push(zt(n.nextId++,"baseWallX",d+s*T,h));for(const h of[-30,-18,18,30])n.structures.push(zt(n.nextId++,"baseWallZ",f,h));for(const h of[-l,l])for(const T of[6,18,30,42])n.structures.push(zt(n.nextId++,"baseWallX",f+s*T,h));const u=o.x-i*16,p=zt(n.nextId++,"pylon",u,-l),x=zt(n.nextId++,"pylon",u,l);n.structures.push(p,x),n.fences.push({id:n.nextId++,ax:u,az:-l,bx:u,bz:l,pylonA:p.id,pylonB:x.id,height:3,kind:"gate",charges:300,passTeam:t.team});const _=(h,T,b)=>{const S=n.nextId++,R=Up(S,t.team,T,b,s*Math.PI/2);R.defenseStage=h,R.defenseBaseTeam=t.team,R.dormant=h>0,n.tanks.push(R),n.brains.set(S,ja("turret"))},g=[[{x:o.x+i*2,z:-9.5},{x:o.x+i*2,z:9.5}],[{x:r[1].x+i*7,z:-7},{x:r[1].x+i*7,z:7},{x:r[1].x-i*7,z:-7},{x:r[1].x-i*7,z:7}],[{x:a.x+i*7,z:a.z-7},{x:a.x+i*7,z:a.z+7},{x:a.x-i*7,z:a.z-7},{x:a.x-i*7,z:a.z+7}]];for(let h=0;h<g.length;h++)for(const T of g[h])_(h,T.x,T.z);for(let h=0;h<r.length;h++){const T=r[h];if(T.drones<=0)continue;const b=T.x+i*9.5,S=T.z;for(let R=0;R<T.drones;R++){const C=(R+.5)/Math.max(1,T.drones)*Math.PI*2;n.drones.push({id:n.nextId++,team:t.team,baseTeam:t.team,stage:h,x:b+i*Math.sin(C)*.7,y:1.2,z:S+Math.cos(C)*.7,dirX:i*Math.sin(C),dirZ:Math.cos(C),hp:3,alive:!0,active:!1,cooldown:0,angle:C*i,orbitDir:R%2===0?1:-1,targetId:null})}}}}const cT=[{x:-30,z:0},{x:30,z:0},{x:0,z:58}],uT=[{x:-52,z:30},{x:52,z:30},{x:0,z:-46}],dT=[{x:-40,z:0},{x:40,z:0},{x:0,z:40},{x:0,z:-40},{x:-70,z:0},{x:70,z:0},{x:0,z:70},{x:0,z:-70},{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130},{x:-80,z:-80},{x:80,z:80},{x:-80,z:80},{x:80,z:-80}],fT=[{x:-90,z:0},{x:90,z:0},{x:25,z:90},{x:-25,z:-90},{x:-25,z:25},{x:25,z:-25},{x:-55,z:55},{x:55,z:-55},{x:-55,z:-55},{x:55,z:55}],hT=[{x:0,z:150},{x:0,z:-150},{x:120,z:130},{x:-120,z:130},{x:120,z:-130},{x:-120,z:-130},{x:160,z:80},{x:-160,z:80},{x:160,z:-80},{x:-160,z:-80}],pT=[{x:80,z:150},{x:-80,z:150},{x:80,z:-150},{x:-80,z:-150},{x:150,z:150},{x:-150,z:150},{x:150,z:-150},{x:-150,z:-150}],am=[{x:0,z:20},{x:20,z:0},{x:0,z:-20},{x:-20,z:0},{x:14,z:14},{x:-14,z:14},{x:14,z:-14},{x:-14,z:-14},{x:0,z:50},{x:50,z:0},{x:0,z:-50},{x:-50,z:0}],lm=[{x:0,z:32},{x:32,z:0},{x:0,z:-32},{x:-32,z:0},{x:24,z:24},{x:-24,z:24},{x:24,z:-24},{x:-24,z:-24},{x:0,z:72},{x:0,z:-72}],mT=[...am,{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-75,z:-75},{x:75,z:-75},{x:-75,z:75},{x:75,z:75}],gT=[...lm,{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130}];function xT(n,e,t){const i=e==="battleground",s=i&&t==="ffa",r=!i&&t==="ffa",o=e==="classic"&&t==="tdm",a=s?mT:i?am:o?hT:r?dT:cT,l=s?gT:i?lm:o?pT:r?fT:uT,c=i?5:4,d=(f,u,p)=>t!=="ffa"||$p.every(x=>Math.hypot(f-x.x,u-x.z)>p);for(const f of a)if(d(f.x,f.z,30))for(let u=0;u<c;u++){const p=u/c*Math.PI*2;n.mines.push({id:n.nextId++,owner:-1,x:f.x+Math.sin(p)*2.2,z:f.z+Math.cos(p)*2.2,armedTick:0,untilTick:Ia+600,armed:!0})}for(const f of l)d(f.x,f.z,28)&&n.caltrops.push({id:n.nextId++,owner:-1,x:f.x,z:f.z,radius:i?4.5:4,untilTick:Ia+600})}function _T(n){const e=n.bases;for(let t=0;t<28;t++)for(let i=0;i<40;i++){const s=(n.rng.next()*2-1)*185,r=(n.rng.next()*2-1)*185;if(!(Math.abs(s)<18&&Math.abs(r)<18)&&!e.some(o=>{const a=Math.min(o.spawnX,o.stages[o.stages.length-1].x)-8,l=Math.max(o.spawnX,o.stages[0].x)+8;return s>a&&s<l&&Math.abs(r)<44})&&!n.tanks.some(o=>o.alive&&Math.hypot(o.x-s,o.z-r)<12)&&!aT(n,s,r,3)){n.structures.push(zt(n.nextId++,"pine",s,r));break}}}function Xl(n,e="classic",t="mines",i="ffa",s={}){const r=Ua[e],o=Math.max(60,Math.floor(s.matchTicks??Ia)),a=r.spawns??$p.map(R=>({x:R.x,z:R.z,heading:Math.atan2(-R.x,-R.z)})),l=Math.max(1,Math.min(a.length,Math.floor(s.humanCount??1))),c=l>1,d=i==="tdm"&&e==="classic",f=i==="ffa"&&(e==="battleground"||e==="maze"||s.ffaEdgeSpawns===!0||c),u=i==="tdm"&&r.tdmPlacements?r.tdmPlacements:r.placements,p=d?u.filter(R=>R.kind==="pine"):u,x=i==="tdm"?oT.map(R=>({...R})):[],_=x[0],g=a[0],h=_?_.spawnX:f?g.x:0,T=_?_.spawnZ:f?g.z:0,b=_?Math.atan2(_.stages[0].x-_.spawnX,_.stages[0].z-_.spawnZ):f?g.heading:0,S={seed:n,mapId:e,matchTicks:o,spawns:a,teamOrders:new Map,mode:i,tick:0,rng:Cp(n),arenaHalf:200,ffaEdgeSpawns:f,tanks:Array.from({length:l},(R,C)=>{if(i==="tdm"){if(l===1)return Os(0,h,T,b,0,!0);const D=C%2,y=x[D],v=Math.floor(C/2),L=Math.max(-195,Math.min(195,y.spawnX+(D===0?-1:1)*v*5)),k=y.spawnZ+(v===0?0:(v%2===0?1:-1)*Math.ceil(v/2)*5);return Os(C,L,k,D===0?Math.PI/2:-Math.PI/2,D,!0)}if(C===0)return Os(0,h,T,b,0,!0);const P=a[C];return Os(C,P.x,P.z,P.heading,0,!0)}),players:new Map,multiplayer:c,bases:x,structures:p.map((R,C)=>zt(100+C,R.kind,R.x,R.z,void 0,R.indestructible)),shells:[],chunks:[],rubble:[],rubbleRev:0,events:[],pendingExplosions:[],nextId:100+Math.max(r.placements.length,r.tdmPlacements?.length??0),awareness:new Map,brains:new Map,threats:new Map,incomingFire:new Map,missiles:[],defenseShots:[],mines:[],caltrops:[],drones:[],droneShots:[],abilities:new Map(Array.from({length:l},(R,C)=>[C,ur(t)])),bomber:null,bomberAim:null,bomberCommand:null,artilleryAim:null,artilleryUsed:!1,artilleryWatchUntil:0,telegraphs:[],fences:d?[]:r.fences.map(R=>({...R})),sky:r.sky,nextStormTick:15e3,nextMeteorTick:6e3,volcano:AE(o),lavaPools:[],stormUntil:0,score:0,lives:3,teamScores:[0,0],playerStreak:0,powerups:Vf(),captures:x.map(R=>({baseTeam:R.team,stage:0,progress:0,attackers:0,defenders:0})),matchWinner:null,phase:"play",nextSpawnTick:i==="tdm"?1:120,nextSuperTick:i==="tdm"?1e9:9e3,nextMissileTick:i==="tdm"?1e9:1800,nextBomberVolleyTick:1e9,nextSuperVolleyTick:1e9,nextBomberTick:i==="tdm"?1e9:em,respawnTick:0,nextLifeAt:1e4,lastHitBy:new Map,lastHitSource:new Map};for(const R of S.tanks)R.human&&S.players.set(R.id,{tankId:R.id,human:!0,score:0,lives:3,streak:0,powerups:R.id===0?S.powerups:Vf(),respawnTick:0,nextLifeAt:1e4,kills:0,deaths:0,artilleryAim:null,artilleryWatchUntil:0});return i==="tdm"&&lT(S),s.denseForest&&e==="classic"&&_T(S),e!=="maze"&&(d||e==="battleground"||i==="ffa"&&f)&&xT(S,e,i),S}function za(n,e){return e==null?!1:n.tanks.find(t=>t.id===e)?.human===!0}function vT(n,e,t){return n.mode==="ffa"?e.id!==t.id:e.team!==t.team}function Qs(n,e){return e.human===!0&&n.bomber?.playerControlled===!0&&n.bomber.owner===e.id}function cm(n,e){return e===0?n.powerups:n.players.get(e)?.powerups}function um(n,e){return e===0?n.playerStreak:n.players.get(e)?.streak??0}function dm(n,e,t){const i=n.players.get(e);i&&(i.streak=t),e===0&&(n.playerStreak=t)}function MT(n,e){return e===0?n.score:n.players.get(e)?.score??0}function tu(n,e,t){const i=n.players.get(e);i&&(i.score+=t),e===0&&(n.score+=t)}function ST(n,e){return e===0?n.lives:n.players.get(e)?.lives??0}function yT(n,e,t){const i=n.players.get(e);i&&(i.lives=t),e===0&&(n.lives=t)}function ET(n,e){return e===0?n.respawnTick:n.players.get(e)?.respawnTick??0}function nu(n,e,t){const i=n.players.get(e);i&&(i.respawnTick=t),e===0&&(n.respawnTick=t)}function Kf(n,e){return e===0?n.nextLifeAt:n.players.get(e)?.nextLifeAt??1e4}function TT(n,e,t){const i=n.players.get(e);i&&(i.nextLifeAt=t),e===0&&(n.nextLifeAt=t)}function _a(n,e){return e===0?n.artilleryAim:n.players.get(e)?.artilleryAim??null}function ka(n,e,t){const i=n.players.get(e);i&&(i.artilleryAim=t),e===0&&(n.artilleryAim=t)}function $f(n,e){return e===0?n.artilleryWatchUntil:n.players.get(e)?.artilleryWatchUntil??0}function fm(n,e,t){const i=n.players.get(e);i&&(i.artilleryWatchUntil=t),e===0&&(n.artilleryWatchUntil=t)}function Wu(n){const e=n.structures.map(t=>({g:t.grid,structure:t}));for(const t of n.tanks)t.alive&&e.push({g:t.hull,tank:t,part:"hull"},{g:t.turret,tank:t,part:"turret"});return e}function bT(n,e){return[(e[0]-n.size.x/2+.5)*ye,(e[1]+.5)*ye,(e[2]-n.size.z/2+.5)*ye]}function uo(n,e){const t=bT(n.g,e);return n.structure?[n.structure.x+t[0],t[1],n.structure.z+t[2]]:n.part==="turret"?co(n.tank,t):Lp(n.tank,t)}const Nr=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],hm=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],va=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],AT=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]);function Xu(n,e,t,i,s,r="shell"){const o=Bt(e.g,t[0],t[1],t[2]);if(!o)return;const a=uo(e,t);dr(e.g,t[0],t[1],t[2],null),i.set(e.g,e),e.tank&&(n.lastHitSource.set(e.tank.id,r),s!==null?(n.threats.set(e.tank.id,{tick:n.tick,from:s}),n.lastHitBy.set(e.tank.id,s),Ou(n,e.tank.id,s)):n.lastHitBy.set(e.tank.id,null)),n.events.push({kind:"blockDestroyed",pos:a,by:s}),o.type==="ammo"&&n.pendingExplosions.push({pos:a,radius:Fp,damage:Op,source:"ammo",by:s});for(const l of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const c=[t[0]+l[0],t[1]+l[1],t[2]+l[2]],d=Bt(e.g,c[0],c[1],c[2]);d&&(d.hp-=Yy*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),i.set(e.g,e),d.hp<=0&&Xu(n,e,c,i,s,r))}}function fo(n,e,t,i,s,r,o="shell"){if(e.structure?.indestructible||e.tank&&Qs(n,e.tank))return;const a=Bt(e.g,t[0],t[1],t[2]);a&&(a.hp-=i*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),s.set(e.g,e),e.tank&&(n.lastHitSource.set(e.tank.id,o),r!==null?(n.threats.set(e.tank.id,{tick:n.tick,from:r}),n.lastHitBy.set(e.tank.id,r),Ou(n,e.tank.id,r)):n.lastHitBy.set(e.tank.id,null)),a.hp<=0&&Xu(n,e,t,s,r,o))}function Zf(n,e,t,i,s,r,o){const a=t-n,l=i-e,c=a*a+l*l,d=c>1e-9?Math.max(0,Math.min(1,((s-n)*a+(r-e)*l)/c)):1,f=n+a*d,u=e+l*d;return Math.hypot(s-f,r-u)<=o}function RT(n,e){const t=Np*an,i=Wu(n);for(const s of n.shells){if(!s.alive||s.spawnedTick===n.tick)continue;let r=1/0,o=null;for(const u of n.fences){if(!rs(n,u)||u.owner===s.owner||u.passTeam!==void 0&&n.tanks.find(_=>_.id===s.owner)?.team===u.passTeam)continue;const p=cE(u,s.pos,s.dir,t);p!==null&&p<r&&(r=p,o=u)}const a=s.pos[0]+s.dir[0]*t,l=s.pos[2]+s.dir[2]*t;let c=!1;if(s.pos[1]<1.5)for(let u=0;u<n.mines.length;u++){const p=n.mines[u];if(Zf(s.pos[0],s.pos[2],a,l,p.x,p.z,.85)){n.mines.splice(u,1),n.pendingExplosions.push({pos:[p.x,.4,p.z],radius:bp,damage:Ap,source:"mine",by:p.owner<0?null:p.owner}),s.alive=!1,n.events.push({kind:"shellImpact",pos:[p.x,.4,p.z]}),c=!0;break}}if(!c&&s.pos[1]<.9)for(let u=0;u<n.caltrops.length;u++){const p=n.caltrops[u];if(Zf(s.pos[0],s.pos[2],a,l,p.x,p.z,p.radius)){n.caltrops.splice(u,1),n.pendingExplosions.push({pos:[p.x,.4,p.z],radius:3,damage:6,source:"caltrops",by:p.owner<0?null:p.owner}),s.alive=!1,n.events.push({kind:"shellImpact",pos:[p.x,.4,p.z]}),c=!0;break}}if(c)continue;const d=[];for(const u of i){if(u.tank&&u.tank.id===s.owner)continue;let p,x;if(u.structure)p=[s.pos[0]-u.structure.x,s.pos[1],s.pos[2]-u.structure.z],x=s.dir;else{const _=u.part==="turret"?Dp:Za;p=_(u.tank,s.pos),x=hm(_(u.tank,Nr(s.pos,s.dir)),p)}for(const _ of to(u.g,p,x,t))d.push({t:_.t,ctx:u,cell:_.cell})}if(d.sort((u,p)=>u.t-p.t),r!==1/0&&o&&(!d.length||r<=d[0].t)&&o){s.pos=Nr(s.pos,va(s.dir,r)),s.alive=!1,o.charges!==void 0&&o.charges--,n.events.push({kind:"shellImpact",pos:[...s.pos]});continue}for(const u of d){if(!s.alive||o&&rs(n,o)&&u.t>=r)break;const p=Bt(u.ctx.g,u.cell[0],u.cell[1],u.cell[2]);if(!p)continue;const x=uo(u.ctx,u.cell);if(u.ctx.tank&&(n.lastHitBy.set(u.ctx.tank.id,s.owner),n.lastHitSource.set(u.ctx.tank.id,"shell")),u.ctx.structure?.indestructible){s.alive=!1,n.events.push({kind:"shellImpact",pos:x});break}const _=$y[p.type];if(s.budget<_){fo(n,u.ctx,u.cell,1,e,s.owner),s.alive=!1,n.events.push({kind:"shellImpact",pos:x});break}s.budget-=_,Xu(n,u.ctx,u.cell,e,s.owner)}if(s.alive){if(r!==1/0&&o&&rs(n,o)&&r<t){s.pos=Nr(s.pos,va(s.dir,r)),s.alive=!1,o.charges!==void 0&&o.charges--,n.events.push({kind:"shellImpact",pos:[...s.pos]});continue}s.pos=Nr(s.pos,va(s.dir,t)),s.pos[1]<0?(s.alive=!1,n.events.push({kind:"shellImpact",pos:[s.pos[0],0,s.pos[2]]})):(Math.abs(s.pos[0])>n.arenaHalf||Math.abs(s.pos[2])>n.arenaHalf)&&(s.alive=!1)}}n.shells=n.shells.filter(s=>s.alive)}function CT(n,e){const t=Wu(n);for(;n.pendingExplosions.length;){const i=n.pendingExplosions.shift();n.events.push({kind:"explosion",pos:i.pos,radius:i.radius,damage:i.damage,source:i.source});for(const s of t)for(let r=0;r<s.g.size.z;r++)for(let o=0;o<s.g.size.y;o++)for(let a=0;a<s.g.size.x;a++){if(!Bt(s.g,a,o,r))continue;const l=[a,o,r];AT(uo(s,l),i.pos)<=i.radius&&fo(n,s,l,i.damage,e,i.by??null,i.source)}}}function Na(n){const e=new Map;for(let t=0;t<n.size.z;t++)for(let i=0;i<n.size.y;i++)for(let s=0;s<n.size.x;s++){const r=Bt(n,s,i,t);r&&e.set(`${s},${i},${t}`,r.type)}return e}function Wr(n,e,t,i){if(!t.length)return;const s=t.map(a=>uo(e,a)),r=[0,0,0];for(const a of s)r[0]+=a[0]/s.length,r[1]+=a[1]/s.length,r[2]+=a[2]/s.length;const o={id:n.nextId++,pos:r,vel:[(n.rng.next()-.5)*3,2+n.rng.next()*2,(n.rng.next()-.5)*3],angle:0,spin:(n.rng.next()-.5)*6,settleTick:n.tick+qy,cells:t.map((a,l)=>({off:hm(s[l],r),type:i.get(a.join(","))??"hull"}))};n.chunks.push(o),n.events.push({kind:"chunkDetached",id:o.id})}function wT(n,e){const t=new Set,i=Wu(n);for(const[s,r]of e){if(r.tank&&(r.tank.systems=void 0),t.has(s))continue;t.add(s);const o=r.structure?"structure":r.part,a=Na(s),l=kp(s,o);if(l.length===0){if(Wr(n,r,ma(s,[]),a),r.tank&&r.part==="hull"){r.tank.alive=!1;const c=n.lastHitBy.get(r.tank.id)??null,d=c===null?void 0:n.tanks.find(u=>u.id===c);if(n.events.push({kind:"tankKilled",id:r.tank.id,pos:[r.tank.x,1,r.tank.z],by:c,cause:"core",source:n.lastHitSource.get(r.tank.id)??"shell"}),n.mode==="tdm"&&d&&d.team!==r.tank.team&&(n.teamScores[d.team]+=1),c!==null&&za(n,c)&&d&&vT(n,d,r.tank)&&(_m(n,c),!r.tank.human)){const u=n.brains.get(r.tank.id);tu(n,c,u?.kind==="super"?Vr.super:Vr.slow)}r.tank.human&&vm(n,r.tank);const f=i.find(u=>u.tank===r.tank&&u.part==="turret");f&&!t.has(f.g)&&(t.add(f.g),Wr(n,f,ma(f.g,[]),Na(f.g)))}}else{const c=ma(s,l);c.length&&Wr(n,r,c,a)}}}function PT(n,e){for(const t of n.tanks)if(t.alive){if(t.selfDestructTick===null){if(Nu(t.turret,"gun")>0)continue;t.selfDestructTick=n.tick+Wp,n.events.push({kind:"selfDestructArmed",id:t.id,pos:[t.x,1,t.z],seconds:10});continue}if(!(n.tick<t.selfDestructTick)){n.pendingExplosions.push({pos:[t.x,.6,t.z],radius:nE,damage:iE,source:"selfDestruct"});for(const[i,s]of[[t.hull,"hull"],[t.turret,"turret"]]){const r={g:i,tank:t,part:s};Wr(n,r,ma(i,[]),Na(i)),e.set(i,r)}t.alive=!1,n.events.push({kind:"tankKilled",id:t.id,pos:[t.x,1,t.z],by:null,cause:"selfDestruct",source:"selfDestruct"}),t.human&&vm(n,t)}}}function LT(n){const e=[];for(const t of n.chunks)t.vel[1]-=9.8*an,t.pos=Nr(t.pos,va(t.vel,an)),t.angle+=t.spin*an,(t.pos[1]<=.2||n.tick>=t.settleTick)&&e.push(t);if(e.length){n.chunks=n.chunks.filter(t=>!e.includes(t));for(const t of e)for(const i of t.cells)n.rubble.push({x:t.pos[0]+i.off[0],z:t.pos[2]+i.off[2],type:i.type,born:n.tick});for(;n.rubble.length>Bp;)n.rubble.shift();n.rubbleRev++,n.events.push({kind:"rubbleChanged"})}}function pm(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="mines"||t.charges<=0||n.tick<t.cooldownUntil||n.mines.filter(s=>s.owner>=0).length>=12)return;t.charges--,t.cooldownUntil=n.tick+Tp;const i=2.6;n.mines.push({id:n.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),armedTick:n.tick+VS,untilTick:n.tick+WS,armed:!1})}function DT(n){if(n.tick%60===0)for(const e of n.tanks){if(e.human||!e.alive)continue;const t=n.abilities.get(e.id);if(!t||t.charges<=0||n.tick<t.cooldownUntil||t.id!=="mines"&&t.id!=="caltrops"&&t.id!=="scanner"&&t.id!=="shield")continue;const i=n.brains.get(e.id);if(!i)continue;if(t.id==="scanner"){if(n.structures.some(c=>c.kind==="beacon"&&c.owner===e.id&&c.grid.cells.some(Boolean))||i.mode==="engage"&&i.debug.los||n.tick%600!==0)continue;gm(n,e);continue}if(i.targetId===null)continue;const s=n.tanks.find(l=>l.id===i.targetId);if(!s||!s.alive)continue;const r=Math.hypot(s.x-e.x,s.z-e.z);if(r<8||r>55)continue;const o=n.threats.get(e.id),a=o!==void 0&&n.tick-o.tick<120;if(t.id==="shield"){if(!a&&i.mode!=="engage")continue;xm(n,e)}else if(t.id==="caltrops"){if(r>35||i.mode!=="engage"&&i.mode!=="reposition"&&!a)continue;mm(n,e)}else{if(r>38||i.mode!=="engage"&&i.mode!=="reposition"&&!a)continue;pm(n,e)}}}function mm(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="caltrops"||t.charges<=0||n.tick<t.cooldownUntil||n.caltrops.length>=10)return;t.charges--,t.cooldownUntil=n.tick+Rp;const i=4.2;n.caltrops.push({id:n.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),radius:qS,untilTick:n.tick+KS})}function gm(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="scanner"||t.charges<=0||n.tick<t.cooldownUntil||n.structures.filter(l=>l.kind==="beacon"&&l.owner===e.id&&l.grid.cells.some(Boolean)).length>=2)return;t.charges--,t.cooldownUntil=n.tick;const s=4.2,r=Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*s)),o=Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*s)),a=zt(n.nextId++,"beacon",r,o,e.id);a.untilTick=n.tick+QS,n.structures.push(a),n.events.push({kind:"scanPing",owner:e.id,pos:[r,.5,o]})}function xm(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="shield"||t.charges<=0||n.tick<t.cooldownUntil)return;t.charges--,t.cooldownUntil=n.tick;const i=e.heading,s=Math.max(-190,Math.min(190,e.x+Math.sin(i)*vf)),r=Math.max(-190,Math.min(190,e.z+Math.cos(i)*vf)),o=ry/2,a=Math.cos(i)*o,l=-Math.sin(i)*o,c=Math.max(-190,Math.min(190,s+a)),d=Math.max(-190,Math.min(190,r+l)),f=Math.max(-190,Math.min(190,s-a)),u=Math.max(-190,Math.min(190,r-l));n.fences.push({id:n.nextId++,ax:c,az:d,bx:f,bz:u,pylonA:0,pylonB:0,height:oy,owner:e.id,kind:"shield",charges:iy,untilTick:n.tick+sy})}function Ko(n,e,t){const i=cm(n,e);if(!i||i[t])return;const s=um(n,e);s===XE[t]&&(t==="artillery"&&n.artilleryUsed||(i[t]=!0,n.events.push({kind:"powerupEarned",powerup:t,streak:s,owner:e})))}function _m(n,e){const t=n.players.get(e);t&&(t.kills++,dm(n,e,um(n,e)+1),Ko(n,e,"missile"),Ko(n,e,"supertank"),Ko(n,e,"bomber"),Ko(n,e,"artillery"))}function vm(n,e){const t=n.players.get(e.id);if(!t)return;if(t.deaths++,dm(n,e.id,0),ka(n,e.id,null),fm(n,e.id,0),n.mode==="tdm"||n.multiplayer){nu(n,e.id,n.tick+Tf);return}const i=ST(n,e.id)-1;yT(n,e.id,i),i<=0?n.phase="over":nu(n,e.id,n.tick+Tf)}function IT(n,e,t){const i=cm(n,e.id);if(!i||!i[t]||!e.alive)return!1;if(t==="artillery")return n.artilleryUsed||_a(n,e.id)?!1:(n.artilleryUsed=!0,i.artillery=!1,ka(n,e.id,{x:e.x,z:e.z}),n.events.push({kind:"powerupUsed",powerup:"artillery",owner:e.id}),!0);const r=n.tanks.filter(o=>o.alive&&o.id!==e.id&&(n.mode==="ffa"||o.team!==e.team)).reduce((o,a)=>o?Math.hypot(a.x-e.x,a.z-e.z)<Math.hypot(o.x-e.x,o.z-e.z)?a:o:a,null);if(t==="missile"){if(!r)return!1;Bu(n,{target:{kind:"tank",id:r.id,weight:1,pos:[r.x,1,r.z]},owner:e.id})}else if(t==="supertank"){const o=Fu(e.id,"super",e.x,e.z,e.heading,e.team,!0);o.turretYaw=e.turretYaw,o.gunPitch=e.gunPitch,o.speed=e.speed,o.cooldown=e.cooldown,o.spawnTick=e.spawnTick,o.selfDestructTick=e.selfDestructTick;const a=n.tanks.findIndex(l=>l.id===e.id);a>=0&&(n.tanks[a]=o),n.abilities.set(e.id,ur(n.abilities.get(e.id)?.id??"mines"))}else{if(n.bomber)return!1;const o=r?Math.atan2(r.x-e.x,r.z-e.z):e.heading,a=Math.max(-190,Math.min(190,e.x-Math.sin(o)*165)),l=Math.max(-190,Math.min(190,e.z-Math.cos(o)*165));n.bomber={id:n.nextId++,pos:[a,22,l],dir:[Math.sin(o),0,Math.cos(o)],speed:30,hp:4,alive:!0,nextBomb:n.tick+30,targetId:r?.id??e.id,owner:e.id,playerControlled:!0,runUntilTick:n.tick+1500}}return i[t]=!1,n.events.push({kind:"powerupUsed",powerup:t,owner:e.id}),!0}function UT(n,e,t,i){const s=n.arenaHalf-(ss+no),r=Math.max(-s,Math.min(s,t)),o=Math.max(-s,Math.min(s,i));for(let a=0;a<Gl;a++){const l=a/Gl*Math.PI*2,c=r+Math.sin(l)*ss,d=o+Math.cos(l)*ss;n.telegraphs.push({x:c,z:d,impactTick:n.tick+yf+a*Ef,radius:no,kind:"artillery",ownerId:e}),n.events.push({kind:"bombTelegraph",pos:[c,0,d]})}fm(n,e,n.tick+yf+Ef*(Gl-1)+30),n.events.push({kind:"artilleryCalled",pos:[r,0,o],owner:e})}function zT(n,e){if(!n.caltrops.length)return;const t=n.tick%30===0;for(const i of n.caltrops){if(n.tick>=i.untilTick)continue;const s=n.tanks.find(r=>r.id===i.owner);for(const r of n.tanks){if(!r.alive||Math.hypot(r.x-i.x,r.z-i.z)>i.radius||n.mode==="tdm"&&s&&r.team===s.team||(r.speed*=jS,!t))continue;const o=[];for(let a=0;a<r.hull.size.z;a++)for(let l=0;l<r.hull.size.y;l++)for(let c=0;c<r.hull.size.x;c++)Bt(r.hull,c,l,a)?.type==="tread"&&o.push([c,l,a]);if(o.length)for(let a=0;a<ZS&&o.length;a++){const l=o.splice(Math.floor(n.rng.next()*o.length),1)[0];fo(n,{g:r.hull,tank:r,part:"hull"},l,$S,e,i.owner<0?null:i.owner,"caltrops")}}}n.caltrops=n.caltrops.filter(i=>n.tick<i.untilTick)}function kT(n){const e=[];for(const t of n.mines){if(n.tick>=t.untilTick)continue;!t.armed&&n.tick>=t.armedTick&&(t.armed=!0);let i=!1;if(t.armed){const s=n.tanks.find(r=>r.id===t.owner);for(const r of n.tanks)if(!(!r.alive||r.id===t.owner||!Zi(n,r))&&!(n.mode==="tdm"&&s&&r.team===s.team)&&Math.hypot(r.x-t.x,r.z-t.z)<=XS){i=!0;break}}i?n.pendingExplosions.push({pos:[t.x,.4,t.z],radius:bp,damage:Ap,source:"mine",by:t.owner<0?null:t.owner}):e.push(t)}n.mines=e}function NT(n){let e=0;for(const t of[n.hull,n.turret])for(const i of t.cells){if(e>=Wl)break;if(!i)continue;const s=$a[i.type];i.hp>=s||(i.hp=Math.min(s,i.hp+1),e++)}if(e<Wl){const t=[[n.hull,n.hullBlueprint],[n.turret,n.turretBlueprint]];for(const[i,s]of t)for(let r=0;r<i.cells.length&&e<Wl;r++){if(i.cells[r])continue;const o=s.cells[r];o&&(i.cells[r]={type:o.type,hp:o.hp},i.rev++,e++)}}e&&(n.systems=void 0)}function HT(n){if(n.tick%30===0)for(const e of n.bases)for(const t of n.tanks)!t.alive||t.team!==e.team||Qs(n,t)||Math.hypot(t.x-e.repairX,t.z-e.repairZ)>e.repairRadius||NT(t);for(const e of n.bases){const t=n.captures.find(o=>o.baseTeam===e.team);if(!t||t.stage>=e.stages.length)continue;const i=e.stages[t.stage];let s=0,r=0;for(const o of n.tanks)o.alive&&(Qs(n,o)||Math.hypot(o.x-i.x,o.z-i.z)>i.radius||(o.team===e.team?r++:s++));if(t.attackers=s,t.defenders=r,s>0&&r===0?t.progress+=an/qf*(1+.7*(s-1)):r>0&&(t.progress-=an/(qf*2)),t.progress=Math.max(0,Math.min(1,t.progress)),t.progress>=1){const o=s>0?e.team===0?1:0:null;o!==null?(t.stage+=1,t.progress=0,n.events.push({kind:"baseStageCaptured",team:o,baseTeam:e.team,stage:t.stage,stages:e.stages.length}),t.stage>=e.stages.length&&(n.matchWinner=o,n.phase="over",n.events.push({kind:"baseCaptured",team:o,baseTeam:e.team}))):t.progress=0}}}function FT(n,e){const t=[];for(const i of n.droneShots){if(i.life-=1,i.pos[0]+=i.dir[0]*i.speed/60,i.pos[1]+=i.dir[1]*i.speed/60,i.pos[2]+=i.dir[2]*i.speed/60,i.life<=0)continue;let s=!1;for(const r of n.tanks){if(!r.alive||r.team===i.team||Qs(n,r)||Math.hypot(r.x-i.pos[0],1-i.pos[1],r.z-i.pos[2])>1.8)continue;const o={g:r.hull,tank:r,part:"hull"},a=[];for(let l=0;l<r.hull.size.z;l++)for(let c=0;c<r.hull.size.y;c++)for(let d=0;d<r.hull.size.x;d++)Bt(r.hull,d,c,l)&&a.push([d,c,l]);if(a.length){const l=a[Math.floor(n.rng.next()*a.length)];fo(n,o,l,2,e,null,"drone")}n.events.push({kind:"explosion",pos:[...i.pos],radius:.5,damage:0,source:"airburst"}),s=!0;break}s||t.push(i)}n.droneShots=t;for(const i of n.drones)if(i.alive){for(const s of n.shells)if(s.alive&&!(Math.hypot(s.pos[0]-i.x,s.pos[1]-i.y,s.pos[2]-i.z)>2.4)){if(s.alive=!1,i.hp-=1,i.hp<=0){i.alive=!1;const r=n.tanks.find(o=>o.id===s.owner);r&&r.team!==i.team&&(n.teamScores[r.team]+=1),s.owner!==void 0&&za(n,s.owner)&&r&&r.team!==i.team&&_m(n,s.owner),n.events.push({kind:"droneKilled",id:i.id,team:i.team,by:s.owner,pos:[i.x,i.y,i.z]}),n.events.push({kind:"explosion",pos:[i.x,i.y,i.z],radius:2,damage:0,source:"airburst"})}break}}for(const i of n.drones){if(!i.alive)continue;const s=n.bases.find(h=>h.team===i.baseTeam),r=n.captures.find(h=>h.baseTeam===i.baseTeam);if(!s||!r)continue;if(!i.active){if(r.stage<i.stage)continue;const h=s.stages[i.stage];if(!h||!n.tanks.some(b=>b.alive&&b.team!==i.baseTeam&&!Qs(n,b)&&Math.hypot(b.x-h.x,b.z-h.z)<=h.radius+6))continue;i.active=!0,i.cooldown=n.tick+30,n.events.push({kind:"droneLaunched",id:i.id,team:i.team,pos:[i.x,i.y,i.z]})}let o=null,a=25;for(const h of n.tanks){if(!h.alive||h.team===i.baseTeam||!Zi(n,h)||Qs(n,h))continue;const T=Math.hypot(h.x-i.x,h.z-i.z);T>=a||cs(n,[i.x,i.y,i.z],[h.x,1.2,h.z])&&(a=T,o=h)}i.targetId=o?.id??null,i.angle+=i.orbitDir*.45/60;const l=s.stages[Math.min(i.stage,s.stages.length-1)],c=o??l,d=o?26:16,f=c.x+Math.sin(i.angle)*d,u=c.z+Math.cos(i.angle)*d,p=f-i.x,x=u-i.z,_=Math.hypot(p,x),g=Math.min(_,14/60);if(_>1e-6&&(i.dirX=p/_,i.dirZ=x/_,i.x+=i.dirX*g,i.z+=i.dirZ*g),i.x=Math.max(-190,Math.min(190,i.x)),i.z=Math.max(-190,Math.min(190,i.z)),i.y+=((o?9:8)-i.y)*.05,o&&n.tick>=i.cooldown&&a<=25){const h=Math.hypot(o.x-i.x,1.2-i.y,o.z-i.z)||1;n.droneShots.push({id:n.nextId++,droneId:i.id,team:i.team,pos:[i.x,i.y,i.z],dir:[(o.x-i.x)/h,(1.2-i.y)/h,(o.z-i.z)/h],speed:60,life:90}),i.cooldown=n.tick+90+Math.floor(n.rng.next()*60)}}n.drones=n.drones.filter(i=>i.alive)}function Mm(n){return n.kind==="baseWallX"||n.kind==="baseWallZ"}function jf(n){return Math.max(n.hull.size.x,n.hull.size.z)*ye*.45}function OT(n){for(let e=0;e<n.tanks.length;e++){const t=n.tanks[e];if(t.alive)for(let i=e+1;i<n.tanks.length;i++){const s=n.tanks[i];if(!s.alive||t.stationary&&s.stationary)continue;const r=jf(t),o=jf(s),a=r+o;let l=s.x-t.x,c=s.z-t.z,d=Math.hypot(l,c);if(d>=a)continue;if(d<1e-5){const g=(t.id*37+s.id*91)%360*(Math.PI/180);l=Math.sin(g),c=Math.cos(g),d=1}const f=l/d,u=c/d,p=a-d,x=t.stationary?0:s.stationary?1:.5,_=s.stationary?0:t.stationary?1:.5;t.x=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,t.x-f*p*x)),t.z=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,t.z-u*p*x)),s.x=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,s.x+f*p*_)),s.z=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,s.z+u*p*_))}}}function BT(n,e){const t=e.hull.size.x*ye/2,i=e.hull.size.z*ye/2,s=Math.hypot(t,i)*.9,r=ye/2,o=e.hull.size.y*ye,a=Math.sin(e.heading),l=Math.cos(e.heading);for(let c=0;c<6;c++){let d=0,f=0,u=0;for(const x of n.structures){if(!Mm(x)&&!x.indestructible||!x.grid.cells.some(R=>R))continue;const _=x.grid.size.x*ye/2,g=x.grid.size.z*ye/2;if(e.x<x.x-_-s||e.x>x.x+_+s||e.z<x.z-g-s||e.z>x.z+g+s)continue;const h=Math.max(0,Math.floor((e.x-s-x.x)/ye+x.grid.size.x/2)),T=Math.min(x.grid.size.x-1,Math.floor((e.x+s-x.x)/ye+x.grid.size.x/2)),b=Math.max(0,Math.floor((e.z-s-x.z)/ye+x.grid.size.z/2)),S=Math.min(x.grid.size.z-1,Math.floor((e.z+s-x.z)/ye+x.grid.size.z/2));for(let R=b;R<=S;R++)for(let C=h;C<=T;C++){let P=!1;for(let I=0;I<x.grid.size.y&&I*ye<o;I++)if(Bt(x.grid,C,I,R)){P=!0;break}if(!P)continue;const D=x.x+(C-x.grid.size.x/2+.5)*ye,y=x.z+(R-x.grid.size.z/2+.5)*ye,v=Math.max(D-r,Math.min(e.x,D+r)),L=Math.max(y-r,Math.min(e.z,y+r)),k=e.x-v,W=e.z-L,X=Math.hypot(k,W);if(X>=s)continue;let $,Y,z;if(X>1e-6)$=k/X,Y=W/X,z=s-X;else{const I=r+s-Math.abs(e.x-D),Z=r+s-Math.abs(e.z-y);I<Z?($=e.x>=D?1:-1,Y=0,z=I):($=0,Y=e.z>=y?1:-1,z=Z)}z>d&&(d=z,f=$,u=Y)}}if(d<=0)break;e.x+=f*d,e.z+=u*d,a*f+l*u<-.995&&(e.speed*=.5)}}function Sm(n,e=[]){if(n.events=[],n.phase==="over")return;n.tick+=1;const t=new Map;if(n.mode==="tdm")for(const s of n.tanks){if(!s.human||!s.alive)continue;const r=e[s.id]?.aiOrder;r&&(n.teamOrders.set(s.team,{order:r,sourceId:s.id,tick:n.tick}),n.events.push({kind:"aiOrder",team:s.team,order:r,by:s.id}))}if(n.phase==="play")for(let s=0;s<n.tanks.length;s++){const r=n.tanks[s];if(!r.human||r.alive)continue;const o=ET(n,r.id);if(o<=0||n.tick<o)continue;const a=e[r.id];if(n.mode!=="tdm"&&!a?.firePressed)continue;let l,c,d;if(n.mode==="tdm"){const u=Kp(n,r.team);l=u.x,c=u.z,d=u.heading}else if(n.ffaEdgeSpawns){const u=Zp(n);l=u.x,c=u.z,d=u.heading}else{const u=n.rng.next()*Math.PI*2;l=Math.sin(u)*120,c=Math.cos(u)*120,d=n.rng.next()*Math.PI*2}const f=Os(r.id,l,c,d,r.team,!0);f.spawnTick=n.tick,n.tanks[s]=f,n.abilities.set(r.id,ur(n.abilities.get(r.id)?.id??"mines")),nu(n,r.id,0)}if(n.mode==="tdm")for(const s of n.tanks){if(!s.stationary||s.defenseBaseTeam===void 0)continue;const r=n.captures.find(o=>o.baseTeam===s.defenseBaseTeam);s.dormant&&(!r||r.stage>=(s.defenseStage??0))&&(s.dormant=!1,s.warmupUntil=n.tick+90)}for(const s of n.tanks){if(!s.human||!s.alive)continue;const r=e[s.id],o=n.bomber?.playerControlled===!0&&n.bomber.owner===s.id,a=_a(n,s.id)!==null||n.tick<$f(n,s.id);r?.powerup&&!o&&!a&&IT(n,s,r.powerup)}for(const s of n.tanks){if(!s.human)continue;const r=_a(n,s.id);if(!r)continue;const o=e[s.id]??Ri();if(!s.alive||o.artilleryCancel){ka(n,s.id,null);continue}if(o.artilleryAim){const a=n.arenaHalf-(ss+no);r.x=Math.max(-a,Math.min(a,o.artilleryAim.x)),r.z=Math.max(-a,Math.min(a,o.artilleryAim.z))}o.artilleryFire&&(UT(n,s.id,r.x,r.z),ka(n,s.id,null))}const i=n.bomber?.playerControlled===!0?n.bomber.owner:void 0;n.bomberCommand=i!==void 0?e[i]??Ri():null;for(let s=0;s<n.tanks.length;s++){const r=n.tanks[s];if(!r.alive||r.dormant||r.warmupUntil!==void 0&&n.tick<r.warmupUntil)continue;const o=n.brains.get(r.id),a=n.bomber?.playerControlled===!0&&n.bomber.owner===r.id,l=_a(n,r.id)!==null||n.tick<$f(n,r.id),c=r.human?a||l?Ri():e[r.id]??Ri():o?Qp(n,o,r):Ri();if(r.human&&c.selfDestruct&&r.selfDestructTick===null&&Da(r).drive<=0&&(r.selfDestructTick=n.tick+Wp,n.events.push({kind:"selfDestructArmed",id:r.id,pos:[r.x,1,r.z],seconds:10})),c.deployPressed){const d=n.abilities.get(r.id);d?.id==="caltrops"?mm(n,r):d?.id==="scanner"?gm(n,r):d?.id==="shield"?xm(n,r):pm(n,r)}if(Ip(r,c,an,n.arenaHalf),r.cooldown=Math.max(0,r.cooldown-an),c.fire&&r.cooldown===0&&kp(r.turret,"turret").length>0){const d=c.aimDir??$c(r),f=co(r,[0,ye,r.turret.size.z/2*ye+.15]);n.shells.push({id:n.nextId++,owner:r.id,pos:f,dir:d,budget:Xy,alive:!0,spawnedTick:n.tick});const u=n.brains.get(r.id)?.kind,p=u?fr[u].cooldown:null,x=my(Da(r).weapon);r.cooldown=(p?p[0]+n.rng.next()*(p[1]-p[0]):Hp)*x*r.stats.fireRateMul,n.events.push({kind:"fire",pos:f,dir:d,owner:r.id})}}if(RT(n,t),HE(n),RE(n),rT(n),DT(n),kT(n),n.tick%600===0){for(const s of n.structures)if(s.kind==="scan"&&s.grid.cells.some(r=>r)){n.events.push({kind:"scanPing",pos:[s.x,.5,s.z]});break}}CT(n,t),OT(n);for(const s of n.tanks)s.alive&&BT(n,s);for(const s of n.tanks){if(!s.alive||Math.abs(s.speed)<.5)continue;const r=s.hull.size.x*ye/2,o=s.hull.size.z*ye/2,a=Math.hypot(r,o)+ye,l=s.hull.size.y*ye;for(const c of n.structures){if(Mm(c)||c.indestructible)continue;const d=c.grid.size.x*ye/2+a,f=c.grid.size.z*ye/2+a;if(Math.abs(s.x-c.x)>d||Math.abs(s.z-c.z)>f)continue;const u=s.x-c.x,p=s.z-c.z,x=Math.max(0,Math.floor((u-a)/ye+c.grid.size.x/2)),_=Math.min(c.grid.size.x-1,Math.ceil((u+a)/ye+c.grid.size.x/2)),g=Math.max(0,Math.floor((p-a)/ye+c.grid.size.z/2)),h=Math.min(c.grid.size.z-1,Math.ceil((p+a)/ye+c.grid.size.z/2)),T=[];for(let C=g;C<=h;C++)for(let P=x;P<=_;P++)for(let D=0;D<c.grid.size.y&&!(D*ye>=l);D++){if(!Bt(c.grid,P,D,C))continue;const y=c.x+(P-c.grid.size.x/2+.5)*ye,v=c.z+(C-c.grid.size.z/2+.5)*ye,L=Za(s,[y,0,v]);Math.abs(L[0])<=r+ye*.5&&Math.abs(L[2])<=o+ye*.5&&T.push([P,D,C])}if(!T.length)continue;const b={g:c.grid,structure:c},S=Na(c.grid),R=[];for(const C of T)Bt(c.grid,C[0],C[1],C[2])?.type==="ammo"?n.pendingExplosions.push({pos:uo(b,C),radius:Fp,damage:Op,source:"ammo",by:s.id}):R.push(C),dr(c.grid,C[0],C[1],C[2],null);t.set(c.grid,b),Wr(n,b,R,S),s.speed*=.85}for(const c of n.fences){if(!rs(n,c)||c.owner===s.id||c.passTeam!==void 0&&s.team===c.passTeam)continue;const d=uE(c,s.x,s.z,s.hull.size.z*ye/2);d&&(s.x+=d.x,s.z+=d.z,s.speed*=.5)}}if(n.tick%30===0){for(const s of n.lavaPools)if(!(n.tick>=s.untilTick))for(const r of n.tanks){if(!r.alive||Math.hypot(r.x-s.x,r.z-s.z)>s.radius)continue;const o=[];for(let a=0;a<r.hull.size.z;a++)for(let l=0;l<r.hull.size.y;l++)for(let c=0;c<r.hull.size.x;c++)Bt(r.hull,c,l,a)&&o.push([c,l,a]);if(o.length)for(let a=0;a<tE&&o.length;a++){const l=o.splice(Math.floor(n.rng.next()*o.length),1)[0];fo(n,{g:r.hull,tank:r,part:"hull"},l,eE,t,null,"volcano")}}n.lavaPools=n.lavaPools.filter(s=>n.tick<s.untilTick)}zT(n,t),FT(n,t),wT(n,t),PT(n,t),LT(n),qp(n),n.mode==="tdm"&&HT(n);for(const s of n.events)s.kind==="blockDestroyed"&&s.by!==null&&za(n,s.by)?tu(n,s.by,Vr.block):s.kind==="kill"&&s.by!==null&&za(n,s.by)&&tu(n,s.by,s.what==="bomber"?Vr.bomber:Vr.missile);for(const s of n.tanks)if(s.human)for(;MT(n,s.id)>=Kf(n,s.id);){const r=n.players.get(s.id);r&&r.lives++,s.id===0&&n.lives++,TT(n,s.id,Kf(n,s.id)+1e4)}for(;n.rubble.length>Bp;)n.rubble.shift(),n.rubbleRev++;n.phase==="play"&&n.tick>=n.matchTicks&&(n.phase="over",n.events.push({kind:"matchEnd"}))}const GT=5;function VT(n){const e=n.toUpperCase();let t=2166136261;for(let i=0;i<e.length;i++)t^=e.charCodeAt(i),t=Math.imul(t,16777619);return t>>>0||42}const Wb=[3800939,3531007,16755251,16739286,10320895,16769899,7077808,16743275],WT=["missile","supertank","bomber","artillery"];function $o(n){return typeof n!="number"||!Number.isFinite(n)?0:Math.max(-1,Math.min(1,n))}function Gi(n){return n===!0}function Xb(n){const e=WT.includes(n.powerup)?n.powerup:void 0,t=n.artilleryAim,i=t&&Number.isFinite(t.x)&&Number.isFinite(t.z)?{x:t.x,z:t.z}:void 0,s=n.aimDir;let r;if(s&&s.every(o=>Number.isFinite(o))){const o=Math.hypot(s[0],s[1],s[2]);o>1e-4&&(r=[s[0]/o,s[1]/o,s[2]/o])}return{throttle:$o(n.throttle),turn:$o(n.turn),turretYaw:$o(n.turretYaw),gunPitch:$o(n.gunPitch),fire:Gi(n.fire),firePressed:Gi(n.firePressed),deploy:Gi(n.deploy),deployPressed:Gi(n.deployPressed),selfDestruct:Gi(n.selfDestruct),powerup:e,artilleryAim:i,artilleryFire:Gi(n.artilleryFire),artilleryCancel:Gi(n.artilleryCancel),aiOrder:n.aiOrder==="follow"||n.aiOrder==="attack"||n.aiOrder==="defend"?n.aiOrder:void 0,aimDir:r}}const XT=n=>{const e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]};class YT{shells=[];nextVolley;recent=[];explosions=0;constructor(e=Math.random){this.nextVolley=.15+e()*.35}get activeCount(){return this.shells.length}get recentEvents(){return this.recent}get explosionCount(){return this.explosions}clear(){this.shells=[],this.recent=[]}forceVolley(e=Math.random,t=0){this.spawnVolley(e,t)}update(e,t=Math.random,i=0){this.nextVolley-=e;const s=[],r=[];for(const o of this.shells)o.age+=e,o.pos[0]+=o.dir[0]*o.speed*e,o.pos[1]+=o.dir[1]*o.speed*e,o.pos[2]+=o.dir[2]*o.speed*e,s.push({kind:"tracer",pos:[...o.pos],dir:[...o.dir]}),o.age>=o.life?(this.explosions++,s.push({kind:"explosion",pos:[...o.pos]})):r.push(o);return this.shells=r,this.nextVolley<=0&&this.spawnVolley(t,i),this.recent=s,s}spawnVolley(e,t){const i=2+Math.floor(e()*2),s=t+(e()-.5)*1.2;for(let r=0;r<i;r++){const o=s+(e()-.5)*.3,a=700+e()*100,l=[Math.sin(o)*a,.6+e()*.8,Math.cos(o)*a],c=o+(e()-.5)*.35,d=a+(e()-.5)*80,f=[Math.sin(c)*d,160+e()*80,Math.cos(c)*d],u=XT([f[0]-l[0],f[1]-l[1],f[2]-l[2]]),p=85+e()*35;this.shells.push({pos:l,dir:u,speed:p,age:0,life:.9+e()*.3})}this.nextVolley=.7+e()*1.1}}const qT=[{d:[1,0,0],corners:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{d:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]},{d:[0,1,0],corners:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{d:[0,-1,0],corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{d:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{d:[0,0,-1],corners:[[0,0,0],[0,1,0],[1,1,0],[1,0,0]]}];function Yu(n,e){const t=[],i=new Map,s=ye,r=_=>(_-n.size.x/2)*s,o=_=>_*s,a=_=>(_-n.size.z/2)*s,l=(_,g,h,T)=>[r(g+_[0]),o(h+_[1]),a(T+_[2])],c=128,d=c*c*c,f=(_,g,h)=>(_*c+g)*c+h;for(let _=e.z0;_<=e.z1;_++)for(let g=e.y0;g<=e.y1;g++)for(let h=e.x0;h<=e.x1;h++)if(Bt(n,h,g,_))for(const{d:T,corners:b}of qT){if(Bt(n,h+T[0],g+T[1],_+T[2]))continue;const S=b.map(R=>l(R,h,g,_));for(const R of[0,1,2,0,2,3])t.push(...S[R]);for(let R=0;R<4;R++){const C=b[R],P=b[(R+1)%4],D=h+C[0],y=g+C[1],v=_+C[2],L=h+P[0],k=g+P[1],W=_+P[2],X=f(D,y,v),$=f(L,k,W),Y=X<$?X*d+$:$*d+X;i.has(Y)||i.set(Y,[r(D),o(y),a(v),r(L),o(k),a(W)])}}const u=new pt;u.setAttribute("position",new dt(t,3));const p=[];for(const _ of i.values())p.push(..._);const x=new pt;return x.setAttribute("position",new dt(p,3)),{faces:u,edges:x}}function ym(n){return Yu(n,{x0:0,y0:0,z0:0,x1:n.size.x-1,y1:n.size.y-1,z1:n.size.z-1})}const Xr=[200,140,90,50,30],KT=Xr[0],$T=4e3;function ZT(n,e){const t=Xr.indexOf(n),i=t<0?0:t,s=Math.max(0,Math.min(Xr.length-1,i+(e?1:-1)));return Xr[s]}function jT(n,e,t,i=200,s=38){const r=Math.cos(t),o=Math.sin(t);let a=(-n*r+e*o)*(s/i),l=-(n*o+e*r)*(s/i);const c=Math.hypot(a,l),d=c>s;return d&&(a*=s/c,l*=s/c),{x:a,y:l,clamped:d}}function Jf(n,e){return{x:Math.sin(n)*e,y:-Math.cos(n)*e}}function qu(n,e){return n+e}function yi(n,e=0){return e-n}function JT(n,e,t=1200){const i=n-e;return i>=0&&i<t?i/t:null}function QT(n,e,t){return t-Math.atan2(n,e)}const Un=58,Em=12,Qf=Em+Un*2+18,e1=62,eh=[16729139,16723245,13840175,12986408,12000284];function t1(n,e=255,t=!1){return"#"+(t?16723245:eh[Math.abs(n)%eh.length]).toString(16).padStart(6,"0")+Math.max(0,Math.min(255,e)).toString(16).padStart(2,"0")}function n1(n){return n>1?`MISSILE LOCK ×${n}`:"MISSILE LOCK"}function i1(n){return .35+.65*(.5+.5*Math.sin(n/120))}function s1(n,e){return n&&e>0}function r1(){const n=document.createElement("canvas");n.id="hud",document.body.append(n);const e=n.getContext("2d"),t=document.createElement("div");t.id="alerts",document.body.append(t);const i=document.createElement("button");i.id="self-destruct",i.type="button",i.textContent="SELF-DESTRUCT [B]",document.body.append(i);const s=()=>{n.width=window.innerWidth,n.height=window.innerHeight};s(),window.addEventListener("resize",s);function r(l){const c=document.createElement("div");for(c.className="alert",c.textContent=l,t.append(c),setTimeout(()=>c.remove(),4200);t.children.length>3;)t.firstChild?.remove()}function o(l,c,d,f,u){e.fillStyle=u,e.beginPath(),e.moveTo(l+Math.sin(d)*f,c-Math.cos(d)*f),e.lineTo(l+Math.sin(d+2.55)*f*.75,c-Math.cos(d+2.55)*f*.75),e.lineTo(l+Math.sin(d-2.55)*f*.75,c-Math.cos(d-2.55)*f*.75),e.closePath(),e.fill()}function a(l){const c=n.width,d=n.height;e.clearRect(0,0,c,d);const f=l.palette,u=f.hud,p=qu(l.heading,l.turretYaw);l.artilleryAim&&(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.shadowColor="#ffaa33",e.shadowBlur=12,e.fillText("ARTILLERY BOMBARD",c/2,40),e.font="bold 11px monospace",e.fillText("MOVE CURSOR · CLICK TO FIRE 4 SHELLS · ESC TO CANCEL",c/2,60),e.shadowBlur=0,e.textAlign="left");const x=c/2,_=Em+Un;e.strokeStyle=u+"aa",e.beginPath(),e.arc(x,_,Un,0,Math.PI*2),e.stroke(),e.strokeStyle=u+"44",e.beginPath(),e.arc(x,_,Un*30/l.radarRange,0,Math.PI*2),e.stroke();const g=yi(p,p),h=Jf(g,Un);e.strokeStyle=u+"55",e.beginPath(),e.moveTo(x,_),e.lineTo(x+h.x,_+h.y),e.stroke();const T=(z,I)=>{const Z=jT(z-l.x,I-l.z,p,l.radarRange,Un-3);return{x:x+Z.x,y:_+Z.y}},b=l.team===0?"#39ff6b":"#ff4433",S=l.team===0?"#ff4433":"#39ff6b";if(l.storm){e.fillStyle=u+"66";for(let z=0;z<60;z++){const I=Math.random()*Math.PI*2,Z=Math.random()*Un;e.fillRect(x+Math.sin(I)*Z,_-Math.cos(I)*Z,1.5,1.5)}}else{for(const z of l.bases){if(Math.hypot(z.x-l.x,z.z-l.z)>l.radarRange)continue;const I=T(z.x,z.z),Z=z.team===l.team?b:S;e.fillStyle=Z+"22",e.fillRect(I.x-4,I.y-4,8,8),e.strokeStyle=Z+"cc",e.lineWidth=2,e.strokeRect(I.x-4,I.y-4,8,8)}for(const z of l.allies){const I=T(z.x,z.z),Z=yi(z.heading,p),ne=yi(z.heading+z.turretYaw,p);o(I.x,I.y,Z,z.super?8.5:6,b),e.strokeStyle=b+"cc",e.beginPath(),e.moveTo(I.x,I.y),e.lineTo(I.x+Math.sin(ne)*11,I.y-Math.cos(ne)*11),e.stroke()}if(l.known)for(const[z,I]of l.known){const Z=T(I.x,I.z),ne=l.tick-I.tick,ve=I.source==="gunfire"||I.source==="ping"?Math.max(0,1-ne/180):1,Te=Math.floor(ve*255),Be=l.superIds.has(z),tt=l.contactColors.get(z),Xe=tt!==void 0?`#${tt.toString(16).padStart(6,"0")}${Te.toString(16).padStart(2,"0")}`:t1(z,Te,Be),J=l.tankHeadings.get(z)??I.heading,te=l.tankTurrets.get(z)??I.turretYaw??0;o(Z.x,Z.y,yi(J,p),Be?8.5:6,Xe);const xe=yi(J+te,p);e.strokeStyle=Xe,e.beginPath(),e.moveTo(Z.x,Z.y),e.lineTo(Z.x+Math.sin(xe)*11,Z.y-Math.cos(xe)*11),e.stroke()}e.fillStyle="#35e0ff";for(const z of l.scanners){const I=T(z.x,z.z);e.beginPath(),e.moveTo(I.x,I.y-6),e.lineTo(I.x+6,I.y),e.lineTo(I.x,I.y+6),e.lineTo(I.x-6,I.y),e.closePath(),e.fill()}if(l.scanPulses.length){e.save(),e.beginPath(),e.arc(x,_,Un,0,Math.PI*2),e.clip(),e.lineWidth=2;for(const z of l.scanPulses){const I=T(z.x,z.z),Z=Math.max(0,Math.min(1,z.progress));e.strokeStyle=`rgba(53,224,255,${(1-Z).toFixed(3)})`,e.beginPath(),e.arc(I.x,I.y,5+Z*26,0,Math.PI*2),e.stroke()}e.restore()}for(const z of l.mineBlips){const I=T(z.x,z.z);e.fillStyle=z.armed?f.worldCss:f.worldCss+"55",e.fillRect(I.x-2.5,I.y-2.5,5,5)}for(const z of l.caltropBlips){const I=T(z.x,z.z);e.strokeStyle=f.worldCss+"cc",e.strokeRect(I.x-3,I.y-3,6,6)}e.strokeStyle=f.worldCss+"bb",e.lineWidth=1.5;for(const z of l.shieldLines){const I=T(z.ax,z.az),Z=T(z.bx,z.bz);e.beginPath(),e.moveTo(I.x,I.y),e.lineTo(Z.x,Z.y),e.stroke()}for(const z of l.missiles){const I=T(z.x,z.z),Z=(z.targeted?7+Math.sin(l.tick*.4)*2:5)*z.scale,ne=z.owned?f.worldCss:"#ff4433";o(I.x,I.y,yi(z.heading,p),Z,ne)}if(l.bomber&&l.bomberBlip){const z=T(l.bomber.x,l.bomber.z);o(z.x,z.y,yi(l.bomber.heading,p),8,l.bomberRun?f.worldCss:"#ff4433")}}if(l.threatBearing){const z=l.threatBearing.angle,I=Un-5,Z=x+Math.sin(z)*I,ne=_-Math.cos(z)*I,ve=Math.max(0,Math.min(1,l.threatBearing.progress)),Te=ve<.55?1:Math.max(0,(1-ve)/.45),Be=11+Math.sin(l.now/110)*2;o(Z,ne,z,Be+4,`rgba(0,0,0,${(Te*.75).toFixed(3)})`),o(Z,ne,z,Be,`rgba(255,204,0,${Te.toFixed(3)})`)}o(x,_,yi(l.heading,p),8,f.worldCss);const R=Jf(0,14);e.strokeStyle=f.worldCss,e.beginPath(),e.moveTo(x,_),e.lineTo(x+R.x,_+R.y),e.stroke(),e.font="13px monospace",e.textAlign="left",l.mode==="tdm"?(e.fillStyle="#39ff6b",e.fillText(`GREEN ${String(l.teamScores[0]).padStart(3,"0")}`,12,32),e.fillStyle="#ff4433",e.fillText(`RED ${String(l.teamScores[1]).padStart(3,"0")}`,12,52)):(e.fillStyle=u,e.fillText(`SCORE ${String(l.score).padStart(6,"0")}`,12,32),e.fillText(`LIVES ${l.lives}`,12,52));const C=Math.floor(l.secondsLeft/60),P=Math.floor(l.secondsLeft%60);e.textAlign="right",e.fillStyle=u,e.fillText(`T-${String(C).padStart(2,"0")}:${String(P).padStart(2,"0")}`,x-Un-14,32),e.font="10px monospace",e.fillStyle=u+"99",e.fillText(`RADAR ${Math.round(l.radarRange)}M`,x-Un-14,48),e.textAlign="left";const D=l.mode==="tdm"?l.captures.filter(z=>z.progress>0||z.attackers>0):[];if(D.length){e.font="bold 11px monospace",e.textAlign="center";let z=Qf;for(const I of D){const Z=I.baseTeam===l.team,ne=I.attackers>0&&I.defenders>0,ve=ne?"#ffaa33":Z?S:b,Te=Z?ne?"BASE CONTESTED":"BASE UNDER ATTACK":ne?"ENEMY BASE CONTESTED":"ENEMY BASE";e.fillStyle=ve,e.fillText(`${Te} · STAGE ${Math.min(I.stage+1,3)}/3 · ${Math.round(I.progress*100)}%`,c/2,z),e.fillStyle=ve+"33",e.fillRect(c/2-120,z+5,240,5),e.fillStyle=ve,e.fillRect(c/2-120,z+5,240*I.progress,5),z+=24}e.textAlign="left"}const y=`${Qf+D.length*24+8}px`;if(t.style.top!==y&&(t.style.top=y),l.alive&&!l.bomberRun){const z=c/2,I=d/2;e.strokeStyle=f.worldCss+"cc",e.beginPath(),e.moveTo(z-10,I),e.lineTo(z-4,I),e.moveTo(z+4,I),e.lineTo(z+10,I),e.moveTo(z,I-10),e.lineTo(z,I-4),e.moveTo(z,I+4),e.lineTo(z,I+10),e.stroke(),e.strokeStyle=u+"aa",e.beginPath(),e.arc(z,I,15,-Math.PI/2,-Math.PI/2+Math.PI*2*l.cooldownFrac),e.stroke();const Z=I-l.elevation*40;if(e.strokeStyle=f.worldCss+"88",e.beginPath(),e.moveTo(z-6,Z),e.lineTo(z+6,Z),e.stroke(),l.threatBearing){const ne=Math.max(0,Math.min(1,l.threatBearing.progress)),ve=ne<.55?1:Math.max(0,(1-ne)/.45),Te=l.threatBearing.angle,Be=27,tt=z+Math.sin(Te)*Be,Xe=I-Math.cos(Te)*Be,J=z+Math.sin(Te)*(Be-8),te=I-Math.cos(Te)*(Be-8),xe=Math.cos(Te)*6,ke=Math.sin(Te)*6;e.strokeStyle=`rgba(0,0,0,${(ve*.8).toFixed(3)})`,e.lineWidth=6,e.beginPath(),e.moveTo(J+xe,te+ke),e.lineTo(tt,Xe),e.lineTo(J-xe,te-ke),e.stroke(),e.strokeStyle=`rgba(255,204,0,${ve.toFixed(3)})`,e.lineWidth=3,e.beginPath(),e.moveTo(J+xe,te+ke),e.lineTo(tt,Xe),e.lineTo(J-xe,te-ke),e.stroke()}}if(l.deathcam){const z=Math.max(120,d*.24);e.font="bold 16px monospace",e.textAlign="center";const I=e.measureText(l.deathcam).width;e.fillStyle=u+"20",e.fillRect(c/2-I/2-16,z-22,I+32,32),e.fillStyle=u,e.fillText(l.deathcam,c/2,z),e.textAlign="left"}if(l.bomberRun){if(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.fillText("BOMBER RUN",c/2,d*.28),l.bomberSecondsLeft!==null){const z=Math.max(0,Math.ceil(l.bomberSecondsLeft));e.font="bold 14px monospace",e.fillStyle=z<=5?"#ff4433":"#ffcc66",e.fillText(`CONTROL ${z}s`,c/2,d*.28+20)}e.font="11px monospace",e.fillStyle=u+"cc",e.fillText("W/S THROTTLE · A/D STEER · C CAMERA · SPACE BOMB",c/2,d*.28+38),e.textAlign="left"}if(l.alive&&l.missileLocks>0){const z=d*.82,I=i1(l.now),Z=n1(l.missileLocks);e.font="bold 16px monospace",e.textAlign="center";const ne=e.measureText(Z).width;e.fillStyle=u+Math.floor(I*32).toString(16).padStart(2,"0"),e.fillRect(c/2-ne/2-16,z-22,ne+32,32),e.strokeStyle=u+Math.floor(I*220).toString(16).padStart(2,"0"),e.lineWidth=1.5,e.strokeRect(c/2-ne/2-16,z-22,ne+32,32),e.fillStyle=u+Math.floor(I*255).toString(16).padStart(2,"0"),e.fillText(Z,c/2,z),e.textAlign="left"}if(l.alive&&s1(l.pointDefense,l.missileLocks)){const z=.7+.3*(.5+.5*Math.sin(l.now/170));e.font="bold 12px monospace",e.textAlign="center",e.fillStyle="#ffaa33"+Math.floor(z*255).toString(16).padStart(2,"0"),e.fillText("POINT DEFENSE ACTIVE",c/2,d*.82+30),e.textAlign="left"}const v=d*.68,L=z=>{e.font="bold 13px monospace",e.textAlign="center";const I=e.measureText(z).width;e.fillStyle=u+"18",e.fillRect(c/2-I/2-12,v-19,I+24,28),e.fillStyle=u,e.fillText(z,c/2,v),e.textAlign="left"};if(l.spectator?L(l.respawnReady?`SPECTATING ${l.spectator.label} · ←/→ CYCLE · PRESS SPACE TO RESPAWN`:`SPECTATING ${l.spectator.label} · ←/→ CYCLE · RESPAWN ${Math.ceil(l.spectator.secondsLeft)}s`):l.respawnReady&&L("PRESS SPACE TO RESPAWN"),l.alive&&!l.bomberRun&&l.status.drive<=0){const z=l.selfDestructSeconds!==null?`SELF-DESTRUCT ${Math.ceil(l.selfDestructSeconds)}s`:"SELF-DESTRUCT [B]";i.textContent!==z&&(i.textContent=z),i.style.display="block"}else i.style.display="none";l.alive&&l.selfDestructSeconds!==null&&l.status.drive>0&&(e.font="bold 16px monospace",e.textAlign="center",e.fillStyle=u,e.fillText(`SELF-DESTRUCT ${Math.ceil(l.selfDestructSeconds)}s`,c/2,d-96),e.textAlign="left");const W=[["HULL",l.status.hull],["CORE",l.status.core],["DRIVE",l.status.drive],["WEAPON",l.status.weapon]],X=50,$=78,Y=l.mobile?62:d-78;if(e.font="10px monospace",W.forEach(([z,I],Z)=>{const ne=Y+Z*14;e.fillStyle=u+"cc",e.fillText(z,12,ne+4),e.fillStyle=u+"22",e.fillRect(X,ne-3,$,7),e.fillStyle=I<.35?u:f.worldCss,e.fillRect(X,ne-3,$*I,7),e.strokeStyle=u+"77",e.strokeRect(X+.5,ne-2.5,$-1,6),e.fillStyle=u+"cc",e.fillText(`${Math.round(I*100)}%`,X+$+7,ne+4)}),!l.mobile){e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=u+"cc",e.fillText(`STREAK ${l.streak}`,c-12,d-108);const z=[];if(l.powerups.missile&&z.push("1 MISSILE"),l.powerups.supertank&&z.push("2 SUPERTANK"),l.powerups.bomber&&z.push("3 BOMBER"),l.powerups.artillery&&z.push("4 ARTILLERY"),z.length&&(e.fillStyle="#ffaa33",e.fillText(z.join(" · "),c-12,d-94)),e.textAlign="left",l.ability){const I=l.ability.charges>0&&l.ability.cooldownFrac>=1;e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=I?u:u+"77";const Z=l.ability.charges<=0?" · EMPTY":l.ability.cooldownFrac<1?" · RECHARGING":" · [E]";e.fillText(`${l.ability.code} ×${l.ability.charges}${Z}`,c-12,d-80),e.textAlign="left"}}l.repairing&&(e.font="bold 11px monospace",e.textAlign="center",e.fillStyle="#39ff6b",e.fillText("REPAIR AREA",c/2,d-64),e.textAlign="left"),e.font="11px monospace",e.textAlign="right",l.killfeed.slice(-4).forEach((z,I)=>{const Z=l.now-z.born,ne=Math.max(0,1-Z/6e3);e.fillStyle=u+Math.floor(ne*220).toString(16).padStart(2,"0"),e.fillText(z.text,c-12,e1+I*14)}),e.textAlign="left"}return{canvas:n,selfDestructButton:i,draw:a,alert:r}}function o1(n,e){return(n?1:0)-(e?1:0)}function a1(n,e){return(n?1:0)-(e?1:0)}const gn=new Set;let th=!1,Zo=!1,ji=null,er=null,Ha=!1;const $t={throttle:0,turn:0,turretYaw:0,gunPitch:0};let Ku=!1,$u=!1;const l1=new Set(["KeyW","KeyA","KeyS","KeyD","KeyE","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space","Digit1","Digit2","Digit3","Digit4","KeyB","KeyF","KeyG","KeyH"]);function c1(n){const e=n.target;e&&(e.tagName==="INPUT"||e.tagName==="SELECT"||e.tagName==="TEXTAREA")||l1.has(n.code)&&(n.preventDefault(),gn.add(n.code),n.repeat||(n.code==="Digit1"?ji="missile":n.code==="Digit2"?ji="supertank":n.code==="Digit3"?ji="bomber":n.code==="Digit4"?ji="artillery":n.code==="KeyB"?Ha=!0:n.code==="KeyF"?er="follow":n.code==="KeyG"?er="attack":n.code==="KeyH"&&(er="defend")))}function u1(n){gn.delete(n.code)}function d1(){gn.clear(),$t.throttle=0,$t.turn=0,$t.turretYaw=0,$t.gunPitch=0,Ku=!1,$u=!1}function jo(n){const e=t=>Math.max(-1,Math.min(1,t));n.throttle!==void 0&&($t.throttle=e(n.throttle)),n.turn!==void 0&&($t.turn=e(n.turn)),n.turretYaw!==void 0&&($t.turretYaw=e(n.turretYaw)),n.gunPitch!==void 0&&($t.gunPitch=e(n.gunPitch))}function Jo(n,e){n==="fire"?Ku=e:$u=e}function f1(){window.addEventListener("keydown",c1),window.addEventListener("keyup",u1),window.addEventListener("blur",d1)}function h1(){Ha=!0}function Tm(){const n=Ri();n.throttle=(gn.has("KeyW")?1:0)-(gn.has("KeyS")?1:0),n.turn=a1(gn.has("KeyA"),gn.has("KeyD")),n.turretYaw=o1(gn.has("ArrowLeft"),gn.has("ArrowRight")),n.gunPitch=(gn.has("ArrowUp")?1:0)-(gn.has("ArrowDown")?1:0),($t.throttle!==0||$t.turn!==0||$t.turretYaw!==0||$t.gunPitch!==0)&&(n.throttle=$t.throttle,n.turn=$t.turn,n.turretYaw=$t.turretYaw,n.gunPitch=$t.gunPitch);const e=gn.has("Space")||Ku;n.fire=e,n.firePressed=e&&!th,th=e;const t=gn.has("KeyE")||$u;n.deploy=t,n.deployPressed=t&&!Zo,Zo=t,ji&&(n.powerup=ji,ji=null),Ha&&(n.selfDestruct=!0,Ha=!1),er&&(n.aiOrder=er,er=null);const i=navigator.getGamepads?navigator.getGamepads():[];for(const s of i){if(!s)continue;const r=u=>Math.abs(u)>.15?u:0,o=r(s.axes[0]??0),a=r(s.axes[1]??0),l=r(s.axes[2]??0),c=r(s.axes[3]??0),d=!!s.buttons[0]?.pressed||!!s.buttons[7]?.pressed,f=!!s.buttons[2]?.pressed;if(o||a||l||c||d||f){n.throttle=-a,n.turn=-o,n.turretYaw=-l,n.gunPitch=-c,n.fire=d,n.deploy=f,n.deployPressed=f&&!Zo,Zo=f;break}}return n}const Hn=[{id:"green",label:"P1 green",world:3800939,worldCss:"#39ff6b",dim:1931834,grid:668441,gridCenter:1002788,rubble:1931834,moon:10485696,hud:"#ff4433",hazard:[1,.35,.1]},{id:"amber",label:"P3 amber",world:16756736,worldCss:"#ffb000",dim:9064960,grid:3350528,gridCenter:5058560,rubble:9064960,moon:16769184,hud:"#ffcc55",hazard:[1,.25,.1]},{id:"cyan",label:"P4 cyan",world:3531007,worldCss:"#35e0ff",dim:1927802,grid:665651,gridCenter:997965,rubble:1927802,moon:10547455,hud:"#77ffff",hazard:[1,.35,.1]},{id:"bw",label:"B&W",world:16777215,worldCss:"#ffffff",dim:10066329,grid:2236962,gridCenter:3355443,rubble:10066329,moon:16777215,hud:"#ffffff",hazard:[1,1,1]}];class p1{object;max;pos;col;p;cursor=0;constructor(e=1024,t=!0){this.max=e,this.pos=new Float32Array(e*6),this.col=new Float32Array(e*6),this.p=new Float32Array(e*15);const i=new pt;i.setAttribute("position",new Sn(this.pos,3).setUsage(dd)),i.setAttribute("color",new Sn(this.col,3).setUsage(dd));const s=new Cu({vertexColors:!0,blending:Kr,depthWrite:!1,transparent:!0,fog:t});this.object=new up(i,s),this.object.frustumCulled=!1}spawn(e,t,i,s,r,o,a,l,c,d,f=.5,u=0,p=0,x=0){const _=this.cursor++%this.max*15,g=this.p;g[_]=e,g[_+1]=t,g[_+2]=i,g[_+3]=s,g[_+4]=r,g[_+5]=o,g[_+6]=a,g[_+7]=a,g[_+8]=f,g[_+9]=l,g[_+10]=c,g[_+11]=d,g[_+12]=u,g[_+13]=p,g[_+14]=x}update(e){const t=this.p;for(let i=0;i<this.max;i++){const s=i*15,r=i*6;if(t[s+6]<=0){this.pos[r]=this.pos[r+3]=0,this.pos[r+1]=this.pos[r+4]=-1e3,this.pos[r+2]=this.pos[r+5]=0,this.col[r]=this.col[r+1]=this.col[r+2]=0,this.col[r+3]=this.col[r+4]=this.col[r+5]=0;continue}t[s+6]-=e,t[s]+=t[s+3]*e,t[s+1]+=t[s+4]*e,t[s+2]+=t[s+5]*e;let o=t[s+12],a=t[s+13],l=t[s+14];o===0&&a===0&&l===0&&(o=t[s+3],a=t[s+4],l=t[s+5]);const c=Math.hypot(o,a,l)||1,d=t[s+8]/c;this.pos[r]=t[s],this.pos[r+1]=t[s+1],this.pos[r+2]=t[s+2],this.pos[r+3]=t[s]-o*d,this.pos[r+4]=t[s+1]-a*d,this.pos[r+5]=t[s+2]-l*d;const f=Math.max(t[s+6],0)/t[s+7];this.col[r]=this.col[r+3]=t[s+9]*f,this.col[r+1]=this.col[r+4]=t[s+10]*f,this.col[r+2]=this.col[r+5]=t[s+11]*f}this.object.geometry.attributes.position.needsUpdate=!0,this.object.geometry.attributes.color.needsUpdate=!0}}const Ma={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ho{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const m1=new hp(-1,1,1,-1,0,1);class g1 extends pt{constructor(){super(),this.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new dt([0,2,0,0,2,0],2))}}const x1=new g1;class bm{constructor(e){this._mesh=new Ot(x1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,m1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Am extends ho{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof tn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=lr.clone(e.uniforms),this.material=new tn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new bm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class nh extends ho{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class _1 extends ho{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class v1{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new He);this._width=i.width,this._height=i.height,t=new Mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:di}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Am(Ma),this.copyPass.material.blending=ui,this.clock=new Zg}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}nh!==void 0&&(o instanceof nh?i=!0:o instanceof _1&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new He);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class M1 extends ho{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Qe}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const S1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class pr extends ho{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new He(e.x,e.y):new He(256,256),this.clearColor=new Qe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Mn(r,o,{type:di}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new Mn(r,o,{type:di});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const u=new Mn(r,o,{type:di});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}const a=S1;this.highPassUniforms=lr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new He(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=lr.clone(Ma.uniforms),this.blendMaterial=new tn({uniforms:this.copyUniforms,vertexShader:Ma.vertexShader,fragmentShader:Ma.fragmentShader,blending:Kr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Qe,this._oldClearAlpha=1,this._basic=new mi,this._fsQuad=new bm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new He(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=pr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=pr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new tn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new He(.5,.5)},direction:{value:new He(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new tn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}pr.BlurDirectionX=new He(1,0);pr.BlurDirectionY=new He(0,1);const y1={uniforms:{tDiffuse:{value:null},tPrev:{value:null},uTime:{value:0},uRes:{value:new He(1,1)},uScan:{value:.2},uVignette:{value:.4},uBarrel:{value:.04},uPersist:{value:.4},uRoll:{value:.08},uSafe:{value:0}},vertexShader:`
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
  `};function E1(n,e,t){const i=n.getDrawingBufferSize(new He),s=new Mn(i.x,i.y,{type:On}),r=new v1(n,s);r.addPass(new M1(e,t));const o=new pr(new He(i.x,i.y),.9,.5,0);r.addPass(o);const a=new Am(y1);a.uniforms.uRes.value.set(i.x,i.y),r.addPass(a);let l=new Nd(i.x,i.y);return a.uniforms.tPrev.value=l,{composer:r,bloom:o,crt:a,render(c){a.uniforms.uTime.value=c,r.render(),n.copyFramebufferToTexture(l)},resize(c,d){r.setSize(c,d);const f=n.getDrawingBufferSize(new He);a.uniforms.uRes.value.set(f.x,f.y),l.dispose(),l=new Nd(f.x,f.y),a.uniforms.tPrev.value=l}}}const ih=1931834,Qo=Math.PI*2;function T1(n){const e=(v,L)=>new tx(400,80,v,L),t=[];for(let v=0;v<256;v++){const L=v/256*Qo,k=14+22*Math.abs(Math.sin(L*3.1))+12*Math.abs(Math.sin(L*7.3+1.7))+6*Math.sin(L*13.7);t.push(Math.sin(L)*620,k,Math.cos(L)*620)}new pt().setAttribute("position",new dt(t,3));const r=[];for(let v=0;v<256;v++){const L=v*3,k=(v+1)%256*3;r.push(t[L],t[L+1],t[L+2],t[k],t[k+1],t[k+2])}const o=ct(ih,1.1,{fog:!1});n.add(Yt(r,o));const a=[];for(let v=0;v<256;v++){const L=v*3,k=(v+1)%256*3;a.push(t[L],-2,t[L+2],t[k],-2,t[k+2],t[k],t[k+1],t[k+2],t[L],-2,t[L+2],t[k],t[k+1],t[k+2],t[L],t[L+1],t[L+2])}const l=new pt;l.setAttribute("position",new dt(a,3));const c=new mi({color:0,side:ln,fog:!1}),d=new Ot(l,c);n.add(d);const f=.9,u=Math.sin(f)*620,p=Math.cos(f)*620,x=[[0,95],[22,64],[44,40],[64,24],[76,15]],_=10,g=[];for(const[v,L]of x)for(let k=0;k<_;k++){const W=k/_*Qo,X=(k+1)/_*Qo;g.push(u+Math.sin(W)*L,v,p+Math.cos(W)*L,u+Math.sin(X)*L,v,p+Math.cos(X)*L)}for(let v=0;v<_;v++){const L=v/_*Qo;for(let k=0;k<x.length-1;k++){const[W,X]=x[k],[$,Y]=x[k+1];g.push(u+Math.sin(L)*X,W,p+Math.cos(L)*X,u+Math.sin(L)*Y,$,p+Math.cos(L)*Y)}}const h=ct(ih,1.2,{fog:!1});n.add(Yt(g,h));const T=new H(u,78,p),b=[],S=-350,R=210,C=-520,P=14;for(let v=0;v<=40;v++){const L=Math.PI*.25+v/40*Math.PI*1.5;b.push(S+Math.cos(L)*P,R+Math.sin(L)*P,C)}for(let v=40;v>=0;v--){const L=Math.PI*.25+v/40*Math.PI*1.5;b.push(S+6+Math.cos(L)*P*.92,R+Math.sin(L)*P*.92,C)}const D=[];for(let v=0;v<b.length/3-1;v++){const L=v*3,k=L+3;D.push(b[L],b[L+1],b[L+2],b[k],b[k+1],b[k+2])}const y=ct(10485696,1.2,{fog:!1});return n.add(Yt(D,y)),{crater:T,mountainMat:o,volcanoMat:h,moonMat:y,makeGrid:e}}function b1(n){const e=[],t=[],i=ye;for(const o of n){const a=o.x-i/2,l=o.x+i/2,c=0,d=i,f=o.z-i/2,u=o.z+i/2,p=[[a,c,f],[l,c,f],[l,c,u],[a,c,u],[a,d,f],[l,d,f],[l,d,u],[a,d,u]],x=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];for(const _ of x){for(const g of[0,1,2,0,2,3])e.push(...p[_[g]]);for(let g=0;g<4;g++)t.push(...p[_[g]],...p[_[(g+1)%4]])}}const s=new pt;s.setAttribute("position",new dt(e,3));const r=new pt;return r.setAttribute("position",new dt(t,3)),{faces:s,edges:r}}function A1(n){const e=[],t=ye/2;for(const{off:s}of n){const[r,o,a]=s,l=[[r-t,o-t,a-t],[r+t,o-t,a-t],[r+t,o-t,a+t],[r-t,o-t,a+t],[r-t,o+t,a-t],[r+t,o+t,a-t],[r+t,o+t,a+t],[r-t,o+t,a+t]],c=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];for(const[d,f]of c)e.push(...l[d],...l[f])}const i=new pt;return i.setAttribute("position",new dt(e,3)),i}const Gs={palette:0,bloom:.9,crt:.6,wireframe:!1,safe:!1,shake:!0,fov:60,res:1,map:"classic",mode:"ffa",ability:"mines",devMode:!1,director:!1,directorFirstPerson:!1,showUi:!0,volMaster:.8,volSfx:.8},Rm="vectorzone-settings";function R1(n){const e={...Gs,...n??{}};return BS.includes(e.ability)||(e.ability=Gs.ability),cr.includes(e.ability)||(e.ability=Gs.ability),Vu.includes(e.map)||(e.map=Gs.map),e.mode==="solo"&&(e.mode="ffa"),e.mode!=="ffa"&&e.mode!=="tdm"&&(e.mode="ffa"),e}function C1(){try{const n=localStorage.getItem(Rm);return n?R1(JSON.parse(n)):{...Gs}}catch{return{...Gs}}}function tr(n){try{localStorage.setItem(Rm,JSON.stringify(n))}catch{}}function w1(n,e,t){const i=document.createElement("div");i.id="panel";const s=()=>{tr(n),t(n)},r=(D,y)=>{const v=document.createElement("label");v.className="row";const L=document.createElement("span");L.textContent=D,v.append(L,y),i.append(v)},o=document.createElement("button"),a=()=>{o.textContent=e[n.palette%e.length]};a(),o.onclick=()=>{n.palette=(n.palette+1)%e.length,a(),s()},r("phosphor",o);const l=document.createElement("input");l.type="checkbox",l.checked=n.wireframe,l.onchange=()=>{n.wireframe=l.checked,s()},r("wireframe",l);const c=document.createElement("input");c.type="checkbox",c.checked=n.safe,c.onchange=()=>{n.safe=c.checked,s()},r("safe mode",c);const d=document.createElement("input");d.type="range",d.min="0",d.max="2",d.step="0.1",d.value=String(n.bloom),d.oninput=()=>{n.bloom=Number(d.value),s()},r("bloom",d);const f=document.createElement("input");f.type="range",f.min="0",f.max="1",f.step="0.1",f.value=String(n.crt),f.oninput=()=>{n.crt=Number(f.value),s()},r("crt",f);const u=document.createElement("input");u.type="checkbox",u.checked=n.shake,u.onchange=()=>{n.shake=u.checked,s()},r("shake",u);const p=document.createElement("input");p.type="range",p.min="50",p.max="90",p.step="5",p.value=String(n.fov),p.oninput=()=>{n.fov=Number(p.value),s()},r("fov",p);const x=document.createElement("input");x.type="range",x.min="0.5",x.max="1",x.step="0.25",x.value=String(n.res),x.oninput=()=>{n.res=Number(x.value),s()},r("res",x);const _=document.createElement("select");for(const D of Vu){const y=document.createElement("option");y.value=D,y.textContent=Ua[D].label,_.append(y)}_.value=n.map,_.onchange=()=>{n.map=_.value,s()},r("map",_);const g=document.createElement("select");{const D=document.createElement("option");D.value="ffa",D.textContent="FFA";const y=document.createElement("option");y.value="tdm",y.textContent="TDM",g.append(D,y)}g.value=n.mode,g.onchange=()=>{n.mode=g.value,s()},r("mode",g);const h=document.createElement("select");for(const D of Uu){const y=document.createElement("option");y.value=D.id,y.textContent=cr.includes(D.id)?D.label:`${D.label} (LOCKED)`,y.disabled=!cr.includes(D.id),h.append(y)}h.value=n.ability,h.onchange=()=>{n.ability=h.value,s()},r("loadout",h);const T=document.createElement("input");T.type="checkbox",T.checked=n.devMode,T.onchange=()=>{n.devMode=T.checked,s()},r("dev mode",T);const b=document.createElement("input");b.type="checkbox",b.id="setting-director",b.checked=n.director,b.onchange=()=>{n.director=b.checked,s()},r("director cam",b);const S=document.createElement("input");S.type="checkbox",S.id="setting-director-first",S.checked=n.directorFirstPerson,S.onchange=()=>{n.directorFirstPerson=S.checked,s()},r("director 1P",S);const R=document.createElement("input");R.type="checkbox",R.id="setting-ui",R.checked=n.showUi,R.onchange=()=>{n.showUi=R.checked,s()},r("ui",R);const C=document.createElement("input");C.type="range",C.min="0",C.max="1",C.step="0.1",C.value=String(n.volMaster),C.oninput=()=>{n.volMaster=Number(C.value),s()},r("vol",C);const P=document.createElement("input");return P.type="range",P.min="0",P.max="1",P.step="0.1",P.value=String(n.volSfx),P.oninput=()=>{n.volSfx=Number(P.value),s()},r("sfx",P),i}function P1(n,e,t){const i=document.createElement("div");i.id="start-menu";const s=document.createElement("div");s.className="menu-panel",i.append(s);const r=document.createElement("h1");r.textContent="VECTORZONE";const o=document.createElement("p");o.className="menu-sub",o.textContent="V1.0 · SELECT MODE, MAP AND LOADOUT",s.append(r,o);const a=document.createElement("div");a.className="mode-row";const l=document.createElement("button");l.type="button",l.className="mode-card",l.textContent="FFA";const c=document.createElement("button");c.type="button",c.className="mode-card",c.textContent="TDM";const d=()=>{l.classList.toggle("active",n.mode==="ffa"),c.classList.toggle("active",n.mode==="tdm")};l.onclick=()=>{n.mode!=="ffa"&&(n.mode="ffa",e(n),d())},c.onclick=()=>{n.mode!=="tdm"&&(n.mode="tdm",e(n),d())},d(),a.append(l,c),s.append(a);const f=document.createElement("div");f.className="mode-row map-row";const u=new Map,p=()=>{for(const[j,ie]of u)ie.classList.toggle("active",n.map===j)};for(const j of Vu){const ie=document.createElement("button");ie.type="button",ie.className="mode-card",ie.textContent=Ua[j].label,ie.onclick=()=>{n.map!==j&&(n.map=j,e(n),p())},u.set(j,ie),f.append(ie)}p(),s.append(f);const x=document.createElement("div");x.className="ability-grid";const _=new Map;for(const j of Uu){const ie=cr.includes(j.id),oe=document.createElement("button");oe.type="button",oe.className="ability-card",oe.disabled=!ie;const Ee=document.createElement("strong");Ee.textContent=ie?j.code:`${j.code}·LOCK`;const ge=document.createElement("span");ge.textContent=j.label;const Pe=document.createElement("small");Pe.textContent=ie?j.description:`${j.description} Coming soon.`,oe.append(Ee,ge,Pe),oe.onclick=()=>{if(ie){n.ability=j.id,e(n);for(const[nt,mt]of _)mt.classList.toggle("selected",nt===j.id)}},_.set(j.id,oe),x.append(oe)}s.append(x);const g=document.createElement("div");g.className="mp-block";const h=document.createElement("div");h.className="mp-head",h.textContent="ONLINE MULTIPLAYER · WEBRTC";const T=document.createElement("div");T.className="mp-row",T.style.gridTemplateColumns="1fr 1fr 0.7fr";const b=(j,ie,oe,Ee=T)=>{const ge=document.createElement("label"),Pe=document.createElement("span");Pe.textContent=j;const nt=document.createElement("input");return nt.type="text",nt.value=ie,nt.placeholder=oe,nt.spellcheck=!1,ge.append(Pe,nt),Ee.append(ge),nt};let S="PILOT";try{S=localStorage.getItem("vectorzone-mp-name")||S}catch{}const R=b("JOIN CODE","","ABCDE");R.maxLength=8;const C=b("NAME",S,"PILOT"),P=document.createElement("label"),D=document.createElement("span");D.textContent="PLAYERS";const y=document.createElement("select");for(let j=2;j<=8;j++){const ie=document.createElement("option");ie.value=String(j),ie.textContent=String(j),y.append(ie)}y.value="2",P.append(D,y),T.append(P);const v=document.createElement("div");v.className="mp-row",v.style.gridTemplateColumns="0.8fr 1.1fr 1.1fr";const L=(j,ie,oe)=>{const Ee=document.createElement("label"),ge=document.createElement("span");ge.textContent=j;const Pe=document.createElement("select");for(const[nt,mt]of ie){const w=document.createElement("option");w.value=nt,w.textContent=mt,Pe.append(w)}return Pe.value=oe,Ee.append(ge,Pe),v.append(Ee),Pe},k=L("MODE",[["ffa","FFA"],["tdm","TDM"]],"ffa"),W=L("MAP",[["battleground","BATTLEGROUND"],["classic","FOREST"],["maze","MAZE"]],"battleground"),X=L("ABILITY",[["mines","MINES"],["caltrops","CALTROPS"],["scanner","SCANNER"],["shield","SHIELD"]],"mines");let $="",Y="",z="";try{$=localStorage.getItem("vectorzone-turn")||"",Y=localStorage.getItem("vectorzone-turn-user")||"",z=localStorage.getItem("vectorzone-turn-pass")||""}catch{}const I=document.createElement("details");I.className="mp-turn";const Z=document.createElement("summary");Z.textContent="TURN / RELAY (OPTIONAL)";const ne=document.createElement("div");ne.className="mp-row",ne.style.gridTemplateColumns="1.4fr 0.8fr 0.8fr";const ve=b("TURN URL",$,"turns:turn.example.com:5349?transport=tcp",ne),Te=b("USER",Y,"vz",ne),Be=b("PASS",z,"secret",ne),tt=document.createElement("p");tt.className="mp-note",tt.textContent="Self-hosted TURN is shared in the join link/QR. Leave blank to use the public dev relay.",I.append(Z,ne,tt);const Xe=document.createElement("div");Xe.className="mp-actions";const J=document.createElement("button");J.type="button",J.className="mp-join",J.textContent="HOST ONLINE";const te=document.createElement("button");te.type="button",te.className="mp-join",te.textContent="JOIN ONLINE";const xe=()=>C.value.trim().slice(0,24)||"PILOT",ke=(j,ie)=>{const oe=xe();try{localStorage.setItem("vectorzone-mp-name",oe)}catch{}const Ee=new URL(window.location.href);Ee.search="",Ee.searchParams.set("webrtc",j),Ee.searchParams.set("code",ie),Ee.searchParams.set("name",oe),Ee.searchParams.set("players",y.value),Ee.searchParams.set("mode",k.value),Ee.searchParams.set("map",W.value),Ee.searchParams.set("ability",X.value);const ge=ve.value.trim(),Pe=Te.value.trim(),nt=Be.value;if(ge&&Pe&&nt){Ee.searchParams.set("turn",ge),Ee.searchParams.set("turnUser",Pe),Ee.searchParams.set("turnPass",nt);try{localStorage.setItem("vectorzone-turn",ge),localStorage.setItem("vectorzone-turn-user",Pe),localStorage.setItem("vectorzone-turn-pass",nt)}catch{}}return Ee.toString()};J.onclick=()=>{const j="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let ie="";for(let oe=0;oe<5;oe++)ie+=j[Math.floor(Math.random()*j.length)];window.location.assign(ke("host",ie))},te.onclick=()=>{const j=R.value.trim().toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8);if(j.length<4){R.focus();return}window.location.assign(ke("join",j))},Xe.append(J,te);const m=document.createElement("p");m.className="mp-note",m.textContent="Host keeps the tab open. WebRTC connects peers directly; some strict NATs still need a relay.",g.append(h,T,v,Xe,m,I),s.append(g);const U=document.createElement("p");U.className="menu-hint",U.textContent="WASD DRIVE · ARROWS AIM · SPACE FIRE · E DEPLOY",s.append(U);const B=document.createElement("div");B.className="menu-footer";const A=document.createElement("span");A.textContent=`MODE: ${n.mode.toUpperCase()} · MAP: ${Ua[n.map].label}`;const re=document.createElement("button");re.type="button",re.id="start-match",re.textContent="START MATCH",re.onclick=t,B.append(A,re),s.append(B);for(const[j,ie]of _)ie.classList.toggle("selected",j===n.ability);return i}function bn(n,e,t){return n+(e-n)*t}function sh(n,e,t){const i=Math.atan2(Math.sin(e-n),Math.cos(e-n));return n+i*t}function L1(n){let e;return n.kind==="turret"?(e=Up(n.id,n.team,n.x,n.z,n.heading),e.dormant=!1):n.kind==="player"?e=Os(n.id,n.x,n.z,n.heading,n.team,!0):e=Fu(n.id,n.kind,n.x,n.z,n.heading,n.team,n.human),e.spawnTick=-1e3,e}function Yl(n,e){e.reset&&(n.size.x=e.reset.size[0],n.size.y=e.reset.size[1],n.size.z=e.reset.size[2],n.cells=e.reset.cells.map(t=>t?{type:t.type,hp:t.hp}:null),n.rev++)}function D1(n,e){if(e.kind==="tank"){const i=n.tanks.find(r=>r.id===e.id);if(!i)return;const s=e.part==="turret"?i.turret:i.hull;if(e.reset){Yl(s,e);return}for(const r of e.changes??[])s.cells[r.index]=r.remove?null:r.type?{type:r.type,hp:r.hp??1}:s.cells[r.index];s.rev++;return}let t=n.structures.find(i=>i.id===e.id);if(!t&&e.structure&&e.reset){const i={size:{x:1,y:1,z:1},cells:[],rev:0};Yl(i,e),t={id:e.id,kind:e.structure.kind,x:e.structure.x,z:e.structure.z,grid:i},n.structures.push(t);return}if(t){if(e.reset){Yl(t.grid,e);return}for(const i of e.changes??[])t.grid.cells[i.index]=i.remove?null:i.type?{type:i.type,hp:i.hp??1}:t.grid.cells[i.index];t.grid.rev++}}function I1(n,e,t={}){const i=t.previous??null,s=t.alpha??1,r=t.localTankId,o=i?new Map(i.tanks.map(u=>[u.id,u])):null;n.tick=e.tick,n.phase=e.phase,n.teamScores=[e.teamScores[0],e.teamScores[1]],n.matchWinner=e.matchWinner,n.stormUntil=e.stormUntil,n.volcano.state=e.volcanoState,n.captures=e.captures.map(u=>({...u}));const a=new Map,l=new Set;for(const u of e.tanks){l.add(u.id),a.set(u.id,u.kind);let p=n.tanks.find(T=>T.id===u.id);const x=p?p.mpKind:void 0,_=p!==void 0&&!p.alive&&u.alive;if(!p||x!==u.kind||_){p=L1(u),p.mpKind=u.kind,!u.human&&u.kind!=="player"&&n.brains.set(u.id,ja(u.kind));const T=n.tanks.findIndex(b=>b.id===u.id);T>=0?n.tanks[T]=p:n.tanks.push(p)}const g=o?.get(u.id),h=g&&g.alive&&u.alive&&u.id!==r?s:1;p.x=g?bn(g.x,u.x,h):u.x,p.z=g?bn(g.z,u.z,h):u.z,p.heading=g?sh(g.heading,u.heading,h):u.heading,p.speed=u.speed,p.turretYaw=g?sh(g.turretYaw,u.turretYaw,h):u.turretYaw,p.gunPitch=g?bn(g.gunPitch,u.gunPitch,h):u.gunPitch,p.alive=u.alive}n.tanks=n.tanks.filter(u=>l.has(u.id));const c=i?new Map(i.missiles.map(u=>[u.id,u])):null;n.missiles=e.missiles.map(u=>{const p=c?.get(u.id),x=p?bn(p.x,u.x,s):u.x,_=p?bn(p.y,u.y,s):u.y,g=p?bn(p.z,u.z,s):u.z;return{id:u.id,pos:[x,_,g],dir:[u.dirX,u.dirY,u.dirZ],speed:0,age:0,maxAge:1e9,alive:!0,targetKind:u.targetKind,targetId:u.targetId,owner:u.owner,mode:u.mode,acquireRange:0,scale:u.scale,tracking:!1,turnRate:0,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:0}});const d=i?new Map(i.shells.map(u=>[u.id,u])):null;n.shells=e.shells.map(u=>{const p=d?.get(u.id);return{id:u.id,owner:u.owner,pos:p?[bn(p.x,u.x,s),bn(p.y,u.y,s),bn(p.z,u.z,s)]:[u.x,u.y,u.z],dir:[u.dirX,u.dirY,u.dirZ],budget:1,alive:!0}}),e.mines&&(n.mines=e.mines.map(u=>({id:u.id,owner:u.owner,x:u.x,z:u.z,armedTick:0,untilTick:u.untilTick,armed:u.armed}))),e.caltrops&&(n.caltrops=e.caltrops.map(u=>({id:u.id,owner:u.owner,x:u.x,z:u.z,radius:u.radius,untilTick:u.untilTick}))),n.fences=e.fences.map(u=>({id:u.id,owner:u.owner,ax:u.ax,az:u.az,bx:u.bx,bz:u.bz,pylonA:0,pylonB:0,height:u.height,kind:u.kind,charges:u.charges,untilTick:u.untilTick,passTeam:u.passTeam})),n.drones=e.drones.map(u=>({id:u.id,team:u.team,baseTeam:u.team,stage:0,x:u.x,y:u.y,z:u.z,dirX:u.dirX,dirZ:u.dirZ,hp:1,alive:u.alive,active:u.active,cooldown:0,angle:0,orbitDir:1,targetId:null})),n.telegraphs=e.telegraphs.map(u=>({x:u.x,z:u.z,impactTick:u.impactTick,radius:u.radius,kind:u.kind,ownerId:u.ownerId,sx:u.sx,sy:u.sy,sz:u.sz,startTick:u.startTick})),n.lavaPools=e.lavaPools.map(u=>({x:u.x,z:u.z,radius:u.radius,markerRadius:u.markerRadius,untilTick:u.untilTick}));const f=i?.bomber??null;n.bomber=e.bomber?{id:e.bomber.id,pos:f?.id===e.bomber.id?[bn(f.x,e.bomber.x,s),bn(f.y,e.bomber.y,s),bn(f.z,e.bomber.z,s)]:[e.bomber.x,e.bomber.y,e.bomber.z],dir:[e.bomber.dirX,0,e.bomber.dirZ],speed:0,hp:1,alive:e.bomber.alive,nextBomb:1e9,targetId:0,owner:e.bomber.owner??void 0,playerControlled:e.bomber.playerControlled,runUntilTick:e.bomber.runUntilTick}:null,n.bomberAim=e.bomber&&e.bomber.aimX!==null&&e.bomber.aimZ!==null?{x:e.bomber.aimX,z:e.bomber.aimZ}:null;for(const u of e.players)u.ability?n.abilities.set(u.id,{...u.ability}):n.abilities.delete(u.id);for(const u of e.gridDeltas)D1(n,u);n.events=e.events,qp(n);for(const u of e.players)u.threat?n.threats.set(u.id,{tick:u.threat.tick,from:u.threat.from}):n.threats.delete(u.id),u.lastHitSource?n.lastHitSource.set(u.id,u.lastHitSource):n.lastHitSource.delete(u.id);return new Map(e.tanks.map(u=>[u.id,u.status]))}class Yb{connected=!1;playerId=0;started=!1;lobby=null;latest=null;previous=null;latestAt=0;intervalMs=1e3/60;events=[];seq=0;lastSentAt=0;pendingCommand=null;onWelcome=null;onLobby=null;onStarted=null;onRematch=null;onRehost=null;onClose=null;onError=null;connectionInfo(){return Promise.resolve(null)}rematch(){}setReady(e){}rehost(e){}resetSession(){this.connected=!1,this.started=!1,this.lobby=null,this.latest=null,this.previous=null,this.events=[],this.pendingCommand=null,this.lastSentAt=0}receiveSnapshot(e){const t=performance.now();if(this.latest){const i=e.tick-this.latest.tick;i>0&&(this.intervalMs=Math.max(8,Math.min(200,i*1e3/60))),this.previous=this.latest}this.latest=e,this.latestAt=t,this.events.push(...e.events)}handleMessage(e){if(e.type==="welcome"){if(e.protocol!==GT){this.onError?.("PROTOCOL MISMATCH"),this.closeRaw();return}this.connected=!0,this.playerId=e.playerId,this.onWelcome?.(e.playerId)}else e.type==="lobby"?(this.lobby=e.lobby,this.onLobby?.(e.lobby)):e.type==="started"?(this.started=!0,this.onStarted?.()):e.type==="rematch"?this.onRematch?.():e.type==="rehost"?this.onRehost?.({mode:e.mode,map:e.map,ability:e.ability,players:e.players}):e.type==="snapshot"?this.receiveSnapshot(e.snapshot):e.type==="error"&&this.onError?.(e.message)}consume(){if(!this.latest)return null;const e=this.latest,t=this.events,i=this.previous?Math.max(0,Math.min(1,(performance.now()-this.latestAt)/this.intervalMs)):1;return this.events=[],{snapshot:e,previous:this.previous,alpha:i,events:t}}sendCommand(e){if(!this.connected)return;const t=this.pendingCommand,i={...e,firePressed:e.firePressed||t?.firePressed===!0,deployPressed:e.deployPressed||t?.deployPressed===!0,selfDestruct:e.selfDestruct||t?.selfDestruct===!0,artilleryFire:e.artilleryFire||t?.artilleryFire===!0,artilleryCancel:e.artilleryCancel||t?.artilleryCancel===!0,powerup:e.powerup??t?.powerup};this.pendingCommand=i;const s=performance.now();s-this.lastSentAt<1e3/60||(this.lastSentAt=s,this.pendingCommand=null,this.seq++,this.sendRaw(JSON.stringify({type:"input",seq:this.seq,command:i})))}}function rh(n,e){return e<=0?0:Math.max(0,Math.min(1,n/e))}function U1(n){const e=Da(n);return{hull:rh(wn(n.hull,"hull")+wn(n.turret,"hull"),n.maxHp.hull),core:rh(wn(n.hull,"core"),n.maxHp.core),drive:e.drive,weapon:e.weapon}}function Cm(n,e=0){return n.filter(t=>t.id!==e&&t.alive).sort((t,i)=>t.id-i.id)}function z1(n,e,t){if(n.length===0)return null;const i=n.findIndex(r=>r.id===e),s=i<0?0:(i+t+n.length)%n.length;return n[s].id}function k1(n,e){return e==="super"?"SUPERTANK":`LIGHT TANK ${n.id}`}function N1(n,e,t){if(t==="airburst")return 0;const i=Math.max(14,e*3.5);if(n>=i)return 0;const s=1-n/i;return Math.min(.85,s*(.25+e*.07))}function H1(n){return n<5?(1-n/5)*.18:0}const F1=900,O1=1400,B1=2200;function G1(n){return n.cause==="selfDestruct"||n.source==="selfDestruct"?"SELF-DESTRUCT":n.source==="missile"?"MISSILE":n.source==="bomb"?"BOMBER":n.source==="volcano"?"VOLCANO":n.source==="meteor"?"METEOR":n.source==="artillery"?"ARTILLERY":n.source==="ammo"?"AMMO EXPLOSION":n.source==="mine"?"MINE":n.source==="caltrops"?"CALTROPS":n.source==="drone"?"BASE DRONE":n.by!==null?n.killerKind==="super"?`SUPERTANK AI-${n.by}`:`AI-${n.by}`:"THE ZONE"}function V1(n,e,t,i){return{stage:"explosion",startedAt:n,pos:[...e],killerId:t,bomberId:i}}function W1(n,e,t){const i=e-n.startedAt;if(n.stage==="explosion"){const s=n.killerId!==null&&t;if(i>=(s?F1:B1))return{...n,stage:s?"killer":"spectator",startedAt:e}}else if(n.stage==="killer"&&(!t||i>=O1))return{...n,stage:"spectator",startedAt:e};return n}const Zu=3800939,_t=new HS({antialias:!0});_t.setPixelRatio(Math.min(window.devicePixelRatio,2));_t.setSize(window.innerWidth,window.innerHeight);_t.info.autoReset=!1;document.body.appendChild(_t.domElement);const Je=new Hg;Je.background=new Qe(0);Je.fog=new Ru(0,60,260);const ea=Je.fog,Ye=new Cn(60,window.innerWidth/window.innerHeight,.1,2e3),Yr=document.getElementById("stats"),ju=new mi({color:0,side:ln}),io=ct(Zu,2.4),Sa=ct(3800939,2.4),Lr=ct(16729139,2.4),X1=ct(1534772,2.2),Y1=ct(8002070,2.2),wm=ct(Zu,1.4),Pm=ct(Zu,1.8),q1=ct(16755251,2.6,{fog:!1}),K1=new mi({color:16739115,fog:!1,depthWrite:!1}),$1=ct(16729139,1.8),Z1=ct(3531007,1.8),ze=C1(),bt=new URLSearchParams(window.location.search),Xt=bt.get("demo")==="1"||bt.get("ai")==="1",j1=Math.max(1,Math.min(10,Number(bt.get("minutes")??5)||5)),J1=Math.round(j1*60*om),Q1=bt.get("seed")?Math.abs(Math.floor(Number(bt.get("seed"))||0))>>>0:11827170,eb=bt.get("map")==="maze"?"maze":bt.get("map")==="battleground"?"battleground":"classic",tb=bt.get("mode")==="tdm"?"tdm":"ffa";Xt&&(ze.map=eb,ze.mode=tb,ze.ability="mines",ze.director=!0,ze.directorFirstPerson=!1);const Jn=bt.get("webrtc"),Fn=(bt.get("code")||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8),Lm=!Xt&&(Jn==="host"||Jn==="join")&&Fn.length>=4,so=Fn||"LOBBY",Ji=bt.get("mode")==="tdm"?"tdm":"ffa",Qi=Math.max(2,Math.min(8,Number(bt.get("players")??2)||2)),es=bt.get("map")==="maze"?"maze":bt.get("map")==="battleground"?"battleground":"classic",ta=bt.get("ability"),ts=ta==="scanner"||ta==="shield"||ta==="caltrops"?ta:"mines",oh=(bt.get("turn")??"").split(",").map(n=>n.trim()).filter(Boolean),ah=bt.get("turnUser")??"",lh=bt.get("turnPass")??"",nb=oh.length&&ah&&lh?{urls:oh,username:ah,credential:lh}:void 0,Dm=bt.get("seed")?Math.abs(Math.floor(Number(bt.get("seed"))||0))>>>0:VT(Fn||so),ib=(bt.get("name")||`PILOT ${Math.floor(Math.random()*900+100)}`).slice(0,24),sb=(()=>{try{const n="vectorzone-peer-token";let e=sessionStorage.getItem(n);return e||(e=crypto.randomUUID?.()??`${Date.now()}-${Math.random().toString(36).slice(2)}`,sessionStorage.setItem(n,e)),e}catch{return`${Date.now()}-${Math.random().toString(36).slice(2)}`}})(),N=Lm?Xl(Dm,es,ts,Ji,{humanCount:Qi,ffaEdgeSpawns:Ji==="ffa"}):Xt?Xl(Q1,ze.map,ze.ability,ze.mode,{humanCount:1,ffaEdgeSpawns:!0,matchTicks:J1}):Xl(11827170,ze.map,ze.ability,ze.mode,{denseForest:ze.map==="classic",ffaEdgeSpawns:!0});if(Xt&&ze.mode==="ffa"){N.lives=999;const n=N.players.get(0);n&&(n.lives=999)}const ch=Xt?ja("slow"):null;let le=N.tanks[0],qe=0,st=null,An=null,Yi=null,Yn=null,en=null,ya=!1,Rn=new Map,Ut=null,Hr=0,uh=-1,Fa=null,iu=!1;const Ns=new Map;function su(n){return co(n,[0,ye,n.turret.size.z/2*ye+.15])}function rb(){if(!Fa)return null;const n=su(le),e={...le,...Fa},t=su(e);return[n[0]-t[0],n[1]-t[1],n[2]-t[2]]}let dh="",nr=null,os="",Dr="",mn=null,_n=null,ru=null,Ir=null,fh=0,ql=!1;function ou(n){Ut={x:n.x,z:n.z,heading:n.heading,speed:n.speed,turretYaw:n.turretYaw,gunPitch:n.gunPitch},Hr=0}function hh(n,e){return Math.atan2(Math.sin(n-e),Math.cos(n-e))}function ob(n,e){if(!e.alive){ou(e);return}const t=e.x-n.x,i=e.z-n.z,s=Math.hypot(t,i),r=hh(e.heading,n.heading),o=hh(e.turretYaw,n.turretYaw),a=e.gunPitch-n.gunPitch;if(s>5||Math.abs(r)>1.2){ou(e);return}(s>.6||Math.abs(r)>.3)&&(n.x+=t*.35,n.z+=i*.35,n.heading+=r*.35,n.speed+=(e.speed-n.speed)*.35),Math.abs(o)>.25&&(n.turretYaw+=o*.35),Math.abs(a)>.15&&(n.gunPitch+=a*.35)}function Im(){if(!Yn)return;if(iu){Yn.textContent="RECONNECTING…";return}if(!Yi){Yn.textContent="CONNECTING…";return}if(Yi.countdownEndsAt){const t=Math.max(0,Yi.countdownEndsAt-Date.now());Yn.textContent=t>0?`STARTING IN ${(t/1e3).toFixed(1)}S`:"STARTING…";return}const n=Yi.players.length;if(n<2){Yn.textContent="WAITING FOR PLAYERS";return}const e=Yi.ready.length;Yn.textContent=e<n?`${e} / ${n} READY`:"READY"}async function ab(){const n=`webrtc|${Fn}|${Qi}|${es}|${ts}`;if(dh===n&&nr){mn&&(mn.src=nr);return}if(Dr!==n){Dr=n,mn&&(mn.classList.add("mp-qr-loading"),mn.alt="BUILDING QR…");try{const e=new URL(window.location.href);e.search="",e.searchParams.set("webrtc","join"),e.searchParams.set("code",Fn),e.searchParams.set("players",String(Qi)),e.searchParams.set("mode",Ji),e.searchParams.set("map",es),e.searchParams.set("ability",ts);for(const s of["turn","turnUser","turnPass","relay"]){const r=bt.get(s);r&&e.searchParams.set(s,r)}os=e.toString(),ru&&(ru.value=os);const{renderJoinQr:t}=await Fh(async()=>{const{renderJoinQr:s}=await import("./qr-BPPBriOl.js");return{renderJoinQr:s}},[],import.meta.url),i=t(os);if(Dr!==n)return;dh=n,nr=i,mn&&(mn.src=i,mn.alt=`JOIN ${Fn}`,mn.classList.remove("mp-qr-loading")),_n&&(_n.textContent=`SCAN TO JOIN · ${Fn}`)}catch{_n&&(_n.textContent="QR UNAVAILABLE"),mn&&(mn.classList.remove("mp-qr-loading"),mn.alt="QR UNAVAILABLE")}finally{Dr===n&&(Dr="")}}}async function lb(){if(!nr)return;try{if(navigator.clipboard?.write&&typeof ClipboardItem<"u"){const e=await(await fetch(nr)).blob();await navigator.clipboard.write([new ClipboardItem({"image/png":e})]),_n&&(_n.textContent="QR IMAGE COPIED");return}}catch{}const n=document.createElement("a");n.href=nr,n.download=`vectorzone-${so}.png`,n.click(),_n&&(_n.textContent="QR IMAGE DOWNLOADED")}async function cb(){if(os)try{await navigator.clipboard.writeText(os),_n&&(_n.textContent="JOIN LINK COPIED")}catch{_n&&(_n.textContent=os)}}function ub(){if(!en)return;const n=[...Rn.values()].sort((s,r)=>r.score-s.score||r.kills-s.kills||s.id-r.id);en.replaceChildren();const e=document.createElement("h2");e.textContent=`FFA ROOM ${so}`;const t=document.createElement("div");t.className="mp-score-head",t.textContent="PLAYER · SCORE · K / D · STREAK · PWR";const i=document.createElement("ol");i.className="mp-score-list";for(const s of n){const r=document.createElement("li"),o=document.createElement("i");o.style.background=`#${s.color.toString(16).padStart(6,"0")}`;const a=document.createElement("span");a.className="mp-score-name",a.textContent=s.id===qe?`${s.name} (YOU)`:s.name;const l=document.createElement("span");l.textContent=String(s.score).padStart(6,"0");const c=document.createElement("span");c.textContent=`${s.kills} / ${s.deaths}`;const d=document.createElement("span");d.textContent=s.streak>0?`x${s.streak}`:"—";const f=document.createElement("span");f.className="mp-score-tokens";const u=[s.powerups.missile&&"M",s.powerups.supertank&&"S",s.powerups.bomber&&"B",s.powerups.artillery&&"A"].filter(Boolean).join("");f.textContent=u||"—",r.append(o,a,l,c,d,f),i.append(r)}en.append(e,t,i)}let ph=new Map,Xn=null,mh=null,at=null,Ea=null;function Vs(n,e=io){const t=ym(n),i=new Ot(t.faces,ju),s=Gr(t.edges,e),r=new $i;return r.add(i,s),{group:r,mesh:i,lines:s,rev:n.rev,grid:n}}const as=[];function na(n,e,t=""){if(n.rev===e.rev&&n.grid===e)return;const i=performance.now(),s=ym(e);n.mesh.geometry.dispose(),n.lines.geometry.dispose(),n.mesh.geometry=s.faces,Iu(n.lines,s.edges),n.rev=e.rev,n.grid=e,nl++,as.push({label:t,size:[e.size.x,e.size.y,e.size.z],ms:performance.now()-i,t:i}),as.length>300&&as.shift()}function db(n){const e={x0:0,y0:0,z0:0,x1:n.x-1,y1:n.y-1,z1:n.z-1},t=Math.max(n.x,n.y,n.z);if(t<24)return[e];const i=Math.floor(t/2),s={...e},r={...e};return n.x===t?(s.x1=i-1,r.x0=i):n.y===t?(s.y1=i-1,r.y0=i):(s.z1=i-1,r.z0=i),[s,r]}function Um(n,e){let t=2166136261,i=!1;const s=n.size.x,r=n.size.y;for(let o=e.z0;o<=e.z1;o++)for(let a=e.y0;a<=e.y1;a++){const l=a*s+o*s*r;for(let c=e.x0;c<=e.x1;c++){const d=l+c;n.cells[d]&&(i=!0,t=Math.imul(t^d+1,16777619))}}return{sig:t|0,hasCells:i}}function fb(n,e,t){const i=Yu(n,e),s=new Ot(i.faces,ju),r=Gr(i.edges,t),o=new $i;o.add(s,r);const a=Um(n,e);return o.visible=a.hasCells,{group:o,mesh:s,lines:r,bounds:e,sig:a.sig}}function zm(n,e,t=!1){const i=new $i,s={x0:0,y0:0,z0:0,x1:n.size.x-1,y1:n.size.y-1,z1:n.size.z-1},r=(t?[s]:db(n.size)).map(o=>{const a=fb(n,o,e);return i.add(a.group),a});return{group:i,chunks:r,rev:n.rev,grid:n}}function hb(n,e,t){nl++,as.push({label:n,size:[e.x1-e.x0+1,e.y1-e.y0+1,e.z1-e.z0+1],ms:performance.now()-t,t}),as.length>300&&as.shift()}function pb(n,e,t){const i=performance.now(),s=Yu(e,n.bounds);n.mesh.geometry.dispose(),n.lines.geometry.dispose(),n.mesh.geometry=s.faces,Iu(n.lines,s.edges),hb(t,n.bounds,i)}function mb(n,e,t){if(!(n.rev===e.rev&&n.grid===e)){for(const i of n.chunks){const s=Um(e,i.bounds);i.group.visible=s.hasCells,s.sig!==i.sig&&(i.sig=s.sig,pb(i,e,t))}n.rev=e.rev,n.grid=e}}const Oa=N.mode==="tdm"?Sa:io,Ws=Vs(le.hull,Oa),rn=Vs(le.turret,Oa),gh=new Map;function xh(n){let e=gh.get(n);return e||(e=ct(n,2.4),gh.set(n,e)),e}rn.group.position.set(le.turretPivot.x,le.turretPivot.y,le.turretPivot.z);rn.group.rotation.order="YXZ";Ws.group.add(rn.group);Je.add(Ws.group);let nl=0;const au=new Map,km=n=>n==="depot"?$1:n==="scan"||n==="beacon"?Z1:wm;for(const n of N.structures){const e=zm(n.grid,km(n.kind),n.indestructible===!0);e.group.position.set(n.x,0,n.z),Je.add(e.group),au.set(n.id,e)}const Nm=new mi({color:0,side:ln}),Ju=ct(1931834,1);let Ba=new Ot(new pt,Nm),Ga=Yt(new Float32Array(6),Ju);Ba.frustumCulled=!1;Ga.frustumCulled=!1;Je.add(Ba,Ga);let _h=-1;const ia=new Map,vh=ct(3800939,1.4,{transparent:!0,opacity:.4}),Mh=ct(16755251,2),gb=(()=>{const n=[],e=[0,.8,0],t=[[.62,.1,0],[0,.1,.62],[-.62,.1,0],[0,.1,-.62]];for(const i of t)n.push(e[0],e[1],e[2],i[0],i[1],i[2]);for(let i=0;i<t.length;i++){const s=t[i],r=t[(i+1)%t.length];n.push(s[0],s[1],s[2],r[0],r[1],r[2])}return new Float32Array(n)})(),sa=new Map,Kl=new Map,Sh=ct(3800939,1.2,{transparent:!0,opacity:.6}),yh=ct(3531007,1.5,{transparent:!0,opacity:.55}),Hm=ct(16726831,3.6,{transparent:!0,opacity:.8}),Fm=new mi({color:16726831,transparent:!0,opacity:.12,side:ln,depthWrite:!1,fog:!1}),lu=Yt(new Float32Array(6),Hm),Xs=new Ot(new pt,Fm);Xs.frustumCulled=!1;Je.add(lu,Xs);let Eh="",$l=0;const Om=ct(16758861,2,{transparent:!0,opacity:.85,fog:!1}),Bm=new mi({color:16758861,transparent:!0,opacity:.02,side:ln,depthWrite:!1,fog:!1}),cu=Yt(new Float32Array(6),Om),Ys=new Ot(new pt,Bm);Ys.frustumCulled=!1;Je.add(cu,Ys);let Th="";const bh=n=>{const e=Math.sin(n*12.9898)*43758.5453;return e-Math.floor(e)},xb=ct(3800939,2.2,{transparent:!0,opacity:.5,fog:!1}),_b=ct(16729139,2.2,{transparent:!0,opacity:.5,fog:!1}),vb=ct(3800939,1.6,{transparent:!0,opacity:.3,fog:!1}),Mb=ct(16729139,1.6,{transparent:!0,opacity:.3,fog:!1});for(const n of N.bases){const e=[];for(const r of n.stages){const o=r.radius;for(let a=0;a<48;a++){const l=a/48*Math.PI*2,c=(a+1)/48*Math.PI*2;e.push(r.x+Math.sin(l)*o,.08,r.z+Math.cos(l)*o,r.x+Math.sin(c)*o,.08,r.z+Math.cos(c)*o)}}const t=n.stages[n.stages.length-1];e.push(t.x,.08,t.z,t.x,12,t.z),e.push(t.x-1,12,t.z,t.x+1,12,t.z),e.push(t.x,12,t.z-1,t.x,12,t.z+1),Je.add(Yt(new Float32Array(e),n.team===0?xb:_b));const i=[],s=n.repairRadius;for(let r=0;r<32;r++){const o=r/32*Math.PI*2,a=(r+1)/32*Math.PI*2;i.push(n.repairX+Math.sin(o)*s,.07,n.repairZ+Math.cos(o)*s,n.repairX+Math.sin(a)*s,.07,n.repairZ+Math.cos(a)*s)}i.push(n.repairX-1.4,.09,n.repairZ,n.repairX+1.4,.09,n.repairZ,n.repairX,.09,n.repairZ-1.4,n.repairX,.09,n.repairZ+1.4),Je.add(Yt(new Float32Array(i),n.team===0?vb:Mb))}let pn=0;const Ei=new Float32Array(432),Gm=ct(3531007,1.1,{transparent:!0,opacity:.5,fog:!1}),Va=Yt(Ei,Gm);Va.visible=!1;Je.add(Va);let Zl=0;const Fr=new Map,ra=new Map,oa=new Map,Sb=new Float32Array([-1.4,0,0,1.4,0,0,0,0,-1.4,0,0,1.4,-1.4,0,.8,0,.5,1.4,1.4,0,.8,0,.5,1.4,0,0,0,0,1,0]);let ri=null;const yb=(()=>{const n=[];for(let t=0;t<24;t++){const i=t/24*Math.PI*2,s=(t+1)/24*Math.PI*2;n.push(Math.sin(i)*2,0,Math.cos(i)*2,Math.sin(s)*2,0,Math.cos(s)*2)}return n.push(-2.8,0,0,2.8,0,0,0,0,-2.8,0,0,2.8),new Float32Array(n)})(),Eb=ct(16729139,2.4,{transparent:!0,opacity:.9,fog:!1}),qs=Yt(yb,Eb);qs.visible=!1;Je.add(qs);const Tb=new Float32Array([-.35,.15,0,.35,.15,0,0,.15,-.35,0,.15,.35,0,.55,0,0,-.85,0]),bb=ct(16755251,2.2,{fog:!1}),aa=new Map,Ab=ss+no,Rb=340,Cb=(()=>{const n=[],e=(t,i,s,r)=>{for(let o=0;o<r;o++){const a=o/r*Math.PI*2,l=(o+1)/r*Math.PI*2;n.push(t+Math.sin(a)*s,0,i+Math.cos(a)*s,t+Math.sin(l)*s,0,i+Math.cos(l)*s)}};e(0,0,Ab,48);for(let t=0;t<4;t++){const i=t/4*Math.PI*2;e(Math.sin(i)*ss,Math.cos(i)*ss,no,20)}return n.push(-3,0,0,3,0,0,0,0,-3,0,0,3),new Float32Array(n)})(),Vm=ct(16755251,2.2,{transparent:!0,opacity:.9,fog:!1}),Ks=Yt(Cb,Vm);Ks.visible=!1;Je.add(Ks);const zn={x:0,y:0,has:!1,click:!1,cancel:!1};_t.domElement.addEventListener("pointermove",n=>{zn.x=n.clientX/window.innerWidth*2-1,zn.y=-(n.clientY/window.innerHeight)*2+1,zn.has=!0});_t.domElement.addEventListener("pointerdown",n=>{n.button===0&&(zn.click=!0)});window.addEventListener("keydown",n=>{n.code==="Escape"&&(zn.cancel=!0)});let jl=!1;const Ah=new jg,Rh=new He,wb=new bi(new H(0,1,0),0),Jl=new H;let ro=!1;window.addEventListener("keydown",n=>{n.code==="KeyX"&&(ro=!ro)});const Ch=new Float32Array(4096),Wa=Yt(new Float32Array(6),ct(16729139,1,{transparent:!0,opacity:.7}));Wa.visible=!1;Je.add(Wa);const Wm=ct(1931834,.9,{transparent:!0,opacity:.5}),It=new Float32Array(18),Ta=Yt(It,Wm);Je.add(Ta);const Et=r1();Et.selfDestructButton.addEventListener("click",h1);let wh=-1e9;const ks=[];let Ph=!1;const Ti=[],Lh=Math.ceil($T/1e3*60);function Xm(){if(!le.alive)return null;const n=N.threats.get(qe);if(!n||n.from===qe)return null;const e=N.tick-n.tick;if(e<0||e>Lh)return null;const t=N.lastHitSource.get(qe);if(t!=="shell"&&t!=="missile"&&t!=="bomb")return null;const i=N.tanks.find(a=>a.id===n.from),s=N.awareness.get(qe)?.get(n.from),r=i?.x??s?.x,o=i?.z??s?.z;return r===void 0||o===void 0?null:{angle:QT(r-le.x,o-le.z,qu(le.heading,le.turretYaw)),progress:e/Lh}}const Ym="vectorzone-scores";function Pb(){try{return JSON.parse(localStorage.getItem(Ym)??"[]")}catch{return[]}}function Lb(){const n=Hn[ze.palette%Hn.length],e=document.createElement("div");if(e.id="gameover",st&&N.mode==="tdm"){const r=N.teamScores[0],o=N.teamScores[1],a=N.matchWinner!==null,l=a?N.matchWinner:r>o?0:o>r?1:-1;e.style.color=l===1?"#ff4433":"#39ff6b";const c=document.createElement("h1");c.textContent=a?`${l===0?"GREEN":"RED"} CAPTURED ${l===0?"RED":"GREEN"} BASE`:l===0?"GREEN TEAM WINS":l===1?"RED TEAM WINS":"DRAW";const d=document.createElement("p");if(d.className="final",d.textContent=`GREEN ${r} · RED ${o}`,e.append(c,d),Jn==="host"){const f=document.createElement("button");f.type="button",f.textContent="REMATCH",f.onclick=()=>st?.rematch(),e.append(f)}else{const f=document.createElement("p");f.className="hint",f.textContent="WAITING FOR HOST TO REMATCH",e.append(f)}document.body.append(e);return}if(st){const r=[...Rn.values()].sort((c,d)=>d.score-c.score||d.kills-c.kills||c.id-d.id),o=document.createElement("h1");o.textContent="MATCH COMPLETE",e.append(o);const a=document.createElement("table"),l=document.createElement("tr");for(const c of["PLAYER","SCORE","K / D","STREAK"]){const d=document.createElement("th");d.textContent=c,l.append(d)}a.append(l);for(const c of r){const d=document.createElement("tr");c.id===qe&&(d.className="me");const f=document.createElement("td");f.textContent=c.id===qe?`${c.name} (YOU)`:c.name;const u=document.createElement("td");u.textContent=String(c.score).padStart(6,"0");const p=document.createElement("td");p.textContent=`${c.kills} / ${c.deaths}`;const x=document.createElement("td");x.textContent=c.streak>0?`x${c.streak}`:"—",d.append(f,u,p,x),a.append(d)}if(e.append(a),Jn==="host"){const c=document.createElement("button");c.type="button",c.textContent="REMATCH",c.onclick=()=>st?.rematch(),e.append(c)}else{const c=document.createElement("p");c.className="hint",c.textContent="WAITING FOR HOST TO REMATCH",e.append(c)}document.body.append(e);return}if(N.mode==="tdm"){const r=N.teamScores[0],o=N.teamScores[1],a=N.matchWinner!==null,l=a?N.matchWinner:r>o?0:o>r?1:-1;e.style.color=l===1?"#ff4433":"#39ff6b";const c=a?`${l===0?"GREEN":"RED"} CAPTURED ${l===0?"RED":"GREEN"} BASE`:l===0?"GREEN TEAM WINS":l===1?"RED TEAM WINS":"DRAW";e.innerHTML=`<h1>${c}</h1><p class="final"><span style="color:#39ff6b">GREEN ${r}</span> · <span style="color:#ff4433">RED ${o}</span></p><p class="hint">PRESS R TO RESTART</p>`,document.body.append(e);return}const t=Pb();t.push({score:N.score,date:new Date().toISOString().slice(0,10)}),t.sort((r,o)=>o.score-r.score);const i=t.slice(0,5);try{localStorage.setItem(Ym,JSON.stringify(i))}catch{}e.style.color=n.hud;const s=N.lives<=0?"GAME OVER":"MATCH COMPLETE";e.innerHTML=`<h1>${s}</h1><p class="final">SCORE ${String(N.score).padStart(6,"0")}</p><table><tr><th>#</th><th>SCORE</th><th>DATE</th></tr>`+i.map((r,o)=>`<tr${r.score===N.score&&r.date===new Date().toISOString().slice(0,10)?' class="me"':""}><td>${o+1}</td><td>${String(r.score).padStart(6,"0")}</td><td>${r.date}</td></tr>`).join("")+'</table><p class="hint">PRESS R TO RESTART</p>',document.body.append(e)}window.addEventListener("keydown",n=>{n.code!=="KeyR"||N.phase!=="over"||(st?Jn==="host"&&st.rematch():location.reload())});function Db(){const n=[0,0,2.2,0,0,-1.6,0,0,2.2,-.45,0,1.2,0,0,2.2,.45,0,1.2,0,0,2.2,0,.45,1.2,0,0,2.2,0,-.45,1.2,-.45,0,1.2,-.9,0,.2,.45,0,1.2,.9,0,.2,0,.45,1.2,0,.9,.2,0,-.45,1.2,0,-.9,.2,-.9,0,.2,-.9,0,-.7,.9,0,.2,.9,0,-.7,0,.9,.2,0,.9,-.7,0,-.9,.2,0,-.9,-.7,0,0,-1.6,0,0,-2.6],e=new pt;return e.setAttribute("position",new dt(n,3)),e}const qm=new Pu(.28,1.4,4);qm.rotateX(Math.PI/2);function Ib(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d");e.clearRect(0,0,64,64),e.strokeStyle="#ffaa33",e.lineWidth=5,e.beginPath(),e.moveTo(32,5),e.lineTo(59,32),e.lineTo(32,59),e.lineTo(5,32),e.closePath(),e.stroke(),e.fillStyle="#fff3c4",e.fillRect(27,27,10,10);const t=new Wg(n);return t.colorSpace=xn,t}const Ub=new ap({map:Ib(),transparent:!0,fog:!1,depthWrite:!1,blending:Kr});function zb(){const n=[0,0,-2.4,0,0,2.4,0,.25,1.5,0,.25,2.1,-3.2,0,.2,3.2,0,.2,-3.2,0,.2,-3.2,.3,0,3.2,0,.2,3.2,.3,0,-1.2,0,-2.1,1.2,0,-2.1,0,0,-2.2,0,.9,-2.3,0,.9,-2.3,0,.5,-1.7],e=new pt;return e.setAttribute("position",new dt(n,3)),e}const la=new H(0,le.turret.size.y*ye+.25,-.9),Dh=new hs().setFromAxisAngle(new H(0,1,0),Math.PI);f1();const Di=document.createElement("div");Di.id="touch-controls";Di.hidden=!0;const uu=bt.get("touch")==="1"||window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0,Km=[];let du=null;const Ih=n=>{const e=document.createElement("div");e.className=`touch-stick touch-${n}`;const t=document.createElement("div");t.className="touch-knob",e.append(t);let i=!1,s=-1;const r=l=>{const c=e.getBoundingClientRect(),d=Math.max(1,c.width/2);let f=(l.clientX-(c.left+d))/d,u=(l.clientY-(c.top+d))/d;const p=Math.hypot(f,u);p>1&&(f/=p,u/=p);const x=.12;f=Math.abs(f)<x?0:f,u=Math.abs(u)<x?0:u,t.style.transform=`translate(${f*d*.55}px, ${u*d*.55}px)`,jo(n==="drive"?{throttle:-u,turn:-f}:{turretYaw:-f,gunPitch:-u})},o=()=>{i=!1,s=-1,t.style.transform="translate(0, 0)",jo(n==="drive"?{throttle:0,turn:0}:{turretYaw:0,gunPitch:0})};e.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),i=!0,s=l.pointerId;try{e.setPointerCapture(l.pointerId)}catch{}r(l)}),e.addEventListener("pointermove",l=>{!i||l.pointerId!==s||(l.preventDefault(),r(l))});const a=l=>{l.pointerId===s&&(l.preventDefault(),o())};return e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("lostpointercapture",a),e},fu=(n,e,t,i)=>{const s=document.createElement("button");s.type="button",s.textContent=n,s.className=e,s.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation();try{s.setPointerCapture(o.pointerId)}catch{}t()});const r=o=>{o.preventDefault(),o.stopPropagation(),i()};return s.addEventListener("pointerup",r),s.addEventListener("pointercancel",r),s.addEventListener("lostpointercapture",r),s},Ur=(n,e,t="")=>fu(n,t,()=>window.dispatchEvent(new KeyboardEvent("keydown",{code:e,bubbles:!0})),()=>window.dispatchEvent(new KeyboardEvent("keyup",{code:e,bubbles:!0})));if(uu){document.body.classList.add("touch");const n=Ih("drive"),e=Ih("aim"),t=document.createElement("div");t.className="touch-powerups";const i=["MISSILE","SUPER","BOMBER","ARTY"];for(let p=1;p<=4;p++){const x=Ur(i[p-1],`Digit${p}`,"touch-power");x.title=`${p}: ${i[p-1]}`,Km.push(x),t.append(x)}const s=document.createElement("div");s.className="touch-cluster",s.append(t,n);const r=fu("FIRE","touch-fire",()=>Jo("fire",!0),()=>Jo("fire",!1)),o=fu("DEPLOY","touch-deploy",()=>Jo("deploy",!0),()=>Jo("deploy",!1));du=o;const a=Ur("VIEW","KeyC","touch-view"),l=document.createElement("div");l.className="touch-action-row",l.append(o,a);const c=document.createElement("button");c.type="button",c.className="touch-fullscreen",c.textContent="⛶",c.title="Fullscreen",typeof document.documentElement.requestFullscreen!="function"?(c.textContent="HOME",c.title="Add to Home Screen for fullscreen",c.onclick=()=>Et.alert("ADD TO HOME SCREEN FOR FULLSCREEN")):c.onclick=()=>{if(document.fullscreenElement){document.exitFullscreen?.();return}document.documentElement.requestFullscreen?.({navigationUI:"hide"}).then(()=>{screen.orientation?.lock?.("landscape").catch(()=>{})}).catch(()=>{})};const d=document.createElement("div");d.className="touch-orders",d.hidden=N.mode!=="tdm",d.append(Ur("FOLLOW","KeyF","touch-order"),Ur("ATTACK","KeyG","touch-order"),Ur("DEFEND","KeyH","touch-order"));const f=document.createElement("div");f.className="touch-cluster",f.append(c,l,r,e),Di.append(s,d,f),document.body.append(Di);const u=document.createElement("div");u.id="rotate-hint",u.textContent="ROTATE TO LANDSCAPE",document.body.append(u)}const ci=T1(Je);let Hs=ci.makeGrid(Hn[0].gridCenter,Hn[0].grid);Je.add(Hs);const Lt=new p1(1024,!1);Je.add(Lt.object);let Ql=0;const Kn=E1(_t,Je,Ye),Re={tracer:[.6,1,.7],spark:[.2,.9,.4],hazard:[1,.35,.1],scorch:[.45,.22,.08],smoke:[.1,.35,.16]},ba=new YT;let Uh=ze.map,zh=ze.mode,kh=ze.ability,kt=!1;function Qu(n){if(n.map!==Uh){Uh=n.map,tr(n),location.reload();return}if(n.mode!==zh){zh=n.mode,tr(n),location.reload();return}if(n.ability!==kh){kh=n.ability,!kt&&cr.includes(n.ability)&&N.abilities.set(0,ur(n.ability)),tr(n);return}const e=Hn[n.palette%Hn.length];Ye.fov=n.fov,Ye.updateProjectionMatrix(),_t.setPixelRatio(Math.min(window.devicePixelRatio,2)*n.res),_t.setSize(window.innerWidth,window.innerHeight),Kn.resize(window.innerWidth,window.innerHeight),Ep(window.innerWidth,window.innerHeight),io.color.setHex(e.world),wm.color.setHex(e.world),Pm.color.setHex(e.world),Ju.color.setHex(e.rubble),Wm.color.setHex(e.dim),ci.mountainMat.color.setHex(e.dim),ci.volcanoMat.color.setHex(e.dim),ci.moonMat.color.setHex(e.moon),Je.remove(Hs),Hs.geometry.dispose(),Hs.material.dispose(),Hs=ci.makeGrid(e.gridCenter,e.grid),Je.add(Hs);const t=new Qe(e.world);Re.tracer=[t.r*.7+.2,t.g*.7+.2,t.b*.7+.2],Re.spark=[t.r*.4,t.g*.9,t.b*.5],Re.hazard=e.hazard,Re.scorch=[e.hazard[0]*.45,e.hazard[1]*.45,e.hazard[2]*.45];const i=new Qe(e.dim);Re.smoke=[i.r*.6,i.g*.6,i.b*.6],Yr.style.color=e.hud,Yr.style.textShadow=`0 0 6px ${e.hud}99`,document.getElementById("alerts").style.color=e.hud,Kn.bloom.strength=n.bloom;const s=Kn.crt.uniforms;s.uScan.value=.3*n.crt,s.uVignette.value=.6*n.crt,s.uBarrel.value=.06*n.crt,s.uPersist.value=n.safe?0:.55*n.crt,s.uRoll.value=n.safe?0:.15*n.crt,s.uSafe.value=n.safe?1:0,ju.visible=!n.wireframe,Nm.visible=!n.wireframe,Yr.style.display=n.showUi&&n.devMode?"":"none",ro=n.devMode,$m()}const mr=document.createElement("button");mr.id="options-toggle";mr.textContent="OPTIONS";const Xa=w1(ze,Hn.map(n=>n.label),Qu);mr.onclick=()=>Xa.classList.toggle("open");document.body.append(mr,Xa);Qu(ze);let oo=!1,hu=!1;const et={active:!1,pos:new H,yaw:0,pitch:0,keys:new Set,dragging:!1},kb=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight"]);function Nb(){et.active=!0,et.pos.copy(Ye.position);const n=new Bn().setFromQuaternion(Ye.quaternion,"YXZ");et.yaw=n.y,et.pitch=n.x}function Hb(n){et.active||Nb();const e=(et.keys.has("ShiftLeft")||et.keys.has("ShiftRight")?70:22)*n,t=new hs().setFromEuler(new Bn(et.pitch,et.yaw,0,"YXZ")),i=new H(0,0,-1).applyQuaternion(t);i.y=0,i.lengthSq()<1e-4&&i.set(0,0,-1).applyAxisAngle(new H(0,1,0),et.yaw),i.normalize();const s=new H(1,0,0).applyAxisAngle(new H(0,1,0),et.yaw);et.keys.has("KeyW")&&et.pos.addScaledVector(i,e),et.keys.has("KeyS")&&et.pos.addScaledVector(i,-e),et.keys.has("KeyD")&&et.pos.addScaledVector(s,e),et.keys.has("KeyA")&&et.pos.addScaledVector(s,-e),et.keys.has("KeyE")&&(et.pos.y+=e),et.keys.has("KeyQ")&&(et.pos.y-=e),Ye.position.copy(et.pos),Ye.quaternion.copy(t)}function $m(){const n=ze.showUi;Et.canvas&&(Et.canvas.style.display=n?"":"none");const e=document.getElementById("alerts");e&&(e.style.display=n?"":"none"),Et.selfDestructButton&&(Et.selfDestructButton.style.display=n?"":"none"),typeof mr<"u"&&(mr.style.display=n?"":"none"),typeof Xa<"u"&&!n&&Xa.classList.remove("open"),typeof Di<"u"&&(Di.hidden=!n||!kt||N.phase==="over"),Yr.style.display=n&&ze.devMode?"":"none"}function Zm(){const n=document.getElementById("setting-director"),e=document.getElementById("setting-director-first"),t=document.getElementById("setting-ui");n&&(n.checked=ze.director),e&&(e.checked=ze.directorFirstPerson),t&&(t.checked=ze.showUi)}function Fb(){ze.showUi=!ze.showUi,tr(ze),Zm(),$m()}function Ob(){!Xt||!ze.director||(ze.directorFirstPerson=!ze.directorFirstPerson,tr(ze),Zm(),ze.directorFirstPerson&&document.pointerLockElement&&document.exitPointerLock())}function Bb(n){const t=n.target?.tagName;return t==="INPUT"||t==="SELECT"||t==="TEXTAREA"}window.addEventListener("keydown",n=>{if(!Bb(n)){if(n.code==="KeyU"){Fb();return}if(n.code==="KeyV"){Ob();return}Xt&&ze.director&&!ze.directorFirstPerson&&kb.has(n.code)&&(et.keys.add(n.code),n.preventDefault())}});window.addEventListener("keyup",n=>{et.keys.delete(n.code)});window.addEventListener("blur",()=>et.keys.clear());_t.domElement.addEventListener("click",()=>{!Xt||!ze.director||ze.directorFirstPerson||_t.domElement.requestPointerLock?.()});_t.domElement.addEventListener("pointerdown",n=>{if(!(!Xt||!ze.director||ze.directorFirstPerson)){et.dragging=!0;try{_t.domElement.setPointerCapture(n.pointerId)}catch{}}});window.addEventListener("pointerup",()=>{et.dragging=!1});_t.domElement.addEventListener("pointermove",n=>{if(!Xt||!ze.director||ze.directorFirstPerson||!et.dragging||document.pointerLockElement===_t.domElement)return;const e=.0025;et.yaw-=n.movementX*e,et.pitch=Math.max(-1.5,Math.min(1.5,et.pitch-n.movementY*e))});document.addEventListener("mousemove",n=>{if(!Xt||!ze.director||ze.directorFirstPerson||document.pointerLockElement!==_t.domElement)return;const e=.0022;et.yaw-=n.movementX*e,et.pitch=Math.max(-1.5,Math.min(1.5,et.pitch-n.movementY*e))});const jm="vectorzone-radar-range";let ns=KT;try{const n=Number(localStorage.getItem(jm));Xr.some(e=>e===n)&&(ns=n)}catch{}function pu(n){const e=ZT(ns,n);if(e!==ns){ns=e;try{localStorage.setItem(jm,String(ns))}catch{}}}window.addEventListener("wheel",n=>{!kt||n.ctrlKey||n.metaKey||n.deltaY===0||(n.preventDefault(),pu(n.deltaY<0))},{passive:!1});window.addEventListener("keydown",n=>{kt&&(n.code==="BracketLeft"?pu(!1):n.code==="BracketRight"&&pu(!0))});window.addEventListener("keydown",n=>{n.code==="KeyC"&&(N.bomber?.playerControlled?hu=!hu:oo=!oo),!le.alive&&(n.code==="ArrowLeft"||n.code==="ArrowRight")&&(Xn=z1(Cm(N.tanks,qe),Xn,n.code==="ArrowRight"?1:-1))});function ec(n,e,t){for(let i=0;i<16;i++){const s=i/16*Math.PI*2;Lt.spawn(n+Math.sin(s)*t,.02,e+Math.cos(s)*t,0,0,0,20,Re.scorch[0],Re.scorch[1],Re.scorch[2],.5,Math.cos(s),0,-Math.sin(s))}}const Aa={cam:null},Jm=4e3,qr=[];function Gb(n){qr.push(n),qr.length>Jm&&qr.shift()}const Vb={samples:qr,limit:Jm,reset:()=>{qr.length=0}};window.__vz={world:N,renderer:_t,debug:Aa,perf:Vb,hud:Et,get radarRange(){return ns},get threatBearing(){return Xm()},get killfeed(){return Ti},get mpShellOffsets(){return Ns},get mpPrediction(){return Ut},get mpAuthTank(){return Fa},get chase(){return oo},get mpSession(){return st},get mpPlayers(){return Rn},get enemyBodies(){return Fr},get rebuildLog(){return as},aa:ba,camera:Ye,turretObj:rn.group,step:(n,e)=>{for(let t=0;t<e;t++)Sm(N,n)},get rebuilds(){return nl},get spectatorId(){return Xn},get deathStage(){return at?.stage??null},get deathLabel(){return Ea},post:Kn,scene:Je,command:Tm,sample:n=>{const t=_t.getDrawingBufferSize(new He),i=Math.floor(t.x/2-96/2),s=Math.floor(t.y/2-96/2);if(n){Kn.composer.renderToScreen=!1,Kn.composer.render();const a=new Uint8Array(9216*4);return _t.readRenderTargetPixels(Kn.composer.readBuffer,i,s,96,96,a),Kn.composer.renderToScreen=!0,Nh(a,96)}const r=new Mn(t.x,t.y,{type:On});_t.setRenderTarget(r),_t.render(Je,Ye);const o=new Uint8Array(9216*4);return _t.readRenderTargetPixels(r,i,s,96,96,o),_t.setRenderTarget(null),r.dispose(),Nh(o,96)}};function Nh(n,e){let t=0;const i=[0,0,0],s=new Array(e).fill(0);for(let a=0;a<e;a++)for(let l=0;l<e;l++){const c=(a*e+l)*4,d=n[c]+n[c+1]+n[c+2];s[a]+=d,d>60&&(t++,i[0]+=n[c],i[1]+=n[c+1],i[2]+=n[c+2])}t&&(i[0]/=t,i[1]/=t,i[2]/=t);const r=s.reduce((a,l)=>a+l,0)/e,o=s.reduce((a,l)=>a+(l-r)*(l-r),0)/e;return{lit:t,mean:i.map(a=>Math.round(a)),rowVar:Math.round(o)}}let Ci=0,ao=performance.now(),tc=0,ca=0,Hh=0;const mu=P1(ze,Qu,()=>{kt=!0,Ci=0,ao=performance.now(),mu.remove()});if(Xt)kt=!0,Ci=0,ao=performance.now(),mu.remove();else if(!Lm)document.body.append(mu);else{const n=document.createElement("div");n.id="mp-connect",n.style.cssText=["position:fixed","inset:0","z-index:20","display:flex","align-items:center","justify-content:center","background:rgba(0,0,0,0.82)","color:#39ff6b","font:bold 15px monospace","letter-spacing:2px","text-align:center","padding:24px","text-shadow:0 0 10px rgba(57,255,107,0.55)"].join(";"),document.body.append(n),en=document.createElement("div"),en.id="mp-scoreboard",en.hidden=!0,document.body.append(en),window.addEventListener("keydown",i=>{i.code==="Tab"&&(i.preventDefault(),ya=!0,en&&(en.hidden=!kt))}),window.addEventListener("keyup",i=>{i.code==="Tab"&&(i.preventDefault(),ya=!1,en&&(en.hidden=!0))}),window.addEventListener("blur",()=>{ya=!1,en&&(en.hidden=!0)});const e=(i,s="")=>{Yi=i,n.replaceChildren();const r=document.createElement("div");r.className="mp-lobby";const o=document.createElement("h2");o.textContent=`ROOM ${so}`;const a=document.createElement("p");a.className="mp-lobby-sub";const l=i?.mode??Ji,c=i?.map??es,d=i?.ability??ts,f=i?.capacity??Qi;a.textContent=`${f} PLAYER ${l.toUpperCase()} · ${c.toUpperCase()} · ${d.toUpperCase()}`;const u=document.createElement("ul");if(u.className="mp-lobby-list",i?.players.length)for(const g of i.players){const h=document.createElement("li"),T=document.createElement("i");T.style.background=`#${g.color.toString(16).padStart(6,"0")}`;const b=document.createElement("span");b.textContent=g.id===qe?`${g.name} (YOU)`:g.name;const S=document.createElement("span");S.className="mp-ready-mark",S.textContent=i.ready.includes(g.id)?"READY":"—",h.append(T,b,S),u.append(h)}else{const g=document.createElement("li");g.textContent=s||"WAITING FOR PLAYERS",u.append(g)}const p=document.createElement("p");p.className="mp-lobby-status",p.textContent="CONNECTING…",Yn=p;const x=document.createElement("div");if(x.className="mp-lobby-ready",i&&i.players.some(g=>g.id===qe)){const g=i.ready.includes(qe),h=document.createElement("button");h.type="button",h.textContent=g?"CANCEL READY":"READY",h.onclick=()=>st?.setReady(!g),x.append(h)}const _=()=>{const g=document.createElement("div");g.className="mp-lobby-qr";const h=document.createElement("img");h.width=190,h.height=190,h.alt="BUILDING QR…",h.className="mp-qr-loading",mn=h;const T=document.createElement("p");T.className="mp-qr-note",T.textContent="SCAN TO JOIN",_n=T;const b=document.createElement("input");b.type="text",b.readOnly=!0,b.className="mp-qr-link",b.placeholder="BUILDING JOIN LINK…",b.value=os,ru=b;const S=document.createElement("div");S.className="mp-qr-actions";const R=document.createElement("button");R.type="button",R.textContent="COPY QR",R.onclick=()=>{lb()};const C=document.createElement("button");return C.type="button",C.textContent="COPY LINK",C.onclick=()=>{cb()},S.append(R,C),g.append(h,T,b,S),g};if(Jn==="host"){const g=document.createElement("div");g.className="mp-host-settings";const h=document.createElement("p");h.className="mp-qr-note",h.textContent="HOST SETTINGS",g.append(h);const T=document.createElement("div");T.className="mp-host-setting-row";const b=($,Y,z)=>{const I=document.createElement("label"),Z=document.createElement("span");Z.textContent=$;const ne=document.createElement("select");for(const[ve,Te]of Y){const Be=document.createElement("option");Be.value=ve,Be.textContent=Te,ne.append(Be)}return ne.value=z,I.append(Z,ne),T.append(I),ne},S=b("MODE",[["ffa","FFA"],["tdm","TDM"]],i?.mode??Ji),R=b("MAP",[["battleground","BATTLEGROUND"],["classic","FOREST"],["maze","MAZE"]],i?.map??es),C=b("ABILITY",[["mines","MINES"],["caltrops","CALTROPS"],["scanner","SCANNER"],["shield","SHIELD"]],i?.ability??ts),P=Math.max(2,i?.players.length??2),D=b("PLAYERS",Array.from({length:9-P},($,Y)=>{const z=Y+P;return[String(z),String(z)]}),String(Math.max(P,i?.capacity??Qi))),y=document.createElement("button");y.type="button",y.textContent="APPLY & RESTART LOBBY",y.onclick=()=>{st?.rehost({mode:S.value==="tdm"?"tdm":"ffa",map:R.value==="maze"?"maze":R.value==="classic"?"classic":"battleground",ability:C.value,players:Number(D.value)})};const v=document.createElement("p");v.className="mp-qr-note",v.textContent="Changing settings restarts the lobby and clears ready state.",g.append(T,y,v);const L=document.createElement("div");L.className="mp-lobby-code";const k=document.createElement("p");k.className="mp-qr-note",k.textContent="SHARE THIS CODE · KEEP THIS TAB ACTIVE";const W=document.createElement("input");W.type="text",W.readOnly=!0,W.className="mp-online-code",W.value=Fn;const X=document.createElement("button");X.type="button",X.textContent="COPY CODE",X.onclick=()=>{navigator.clipboard.writeText(Fn).then(()=>{k.textContent="JOIN CODE COPIED"}).catch(()=>{W.select()})},L.append(k,W,X),r.append(o,a,u,g,x,L,_(),p),ab()}else r.append(o,a,u,x,p);n.append(r),Im()};e(null,`CONNECTING TO ${so}…`);const t=i=>{st=i,i.onWelcome=s=>{iu=!1,qe=s,le=N.tanks.find(r=>r.id===s)??N.tanks[0],e(st?.lobby??null,"CONNECTED")},i.onLobby=s=>{if(Jn==="join"&&(s.mode!==Ji||s.map!==es||s.ability!==ts||s.capacity!==Qi)){const r=new URL(window.location.href);r.searchParams.set("players",String(s.capacity)),r.searchParams.set("mode",s.mode),r.searchParams.set("map",s.map),r.searchParams.set("ability",s.ability),setTimeout(()=>window.location.assign(r.toString()),120);return}e(s)},i.onStarted=()=>{Yi=null,Yn=null,kt=!0,Ci=0,ao=performance.now(),n.remove()},i.onRematch=()=>{setTimeout(()=>window.location.reload(),300)},i.onRehost=s=>{const r=new URL(window.location.href);r.searchParams.set("players",String(s.players)),r.searchParams.set("mode",s.mode),r.searchParams.set("map",s.map),r.searchParams.set("ability",s.ability),window.location.assign(r.toString())},i.onError=s=>{n.isConnected||document.body.append(n),n.replaceChildren();const r=document.createElement("div");r.className="mp-lobby",r.textContent=`MULTIPLAYER ERROR: ${s}`,n.append(r)},i.onClose=s=>{s&&(iu=!0,Ut=null,kt=!1,n.isConnected||document.body.append(n),e(null,"CONNECTION LOST"),Yn&&(Yn.textContent="RECONNECTING…"))}};{n.replaceChildren();const i=document.createElement("div");i.className="mp-lobby",i.textContent=Jn==="host"?"STARTING ONLINE ROOM…":`CONNECTING TO ${Fn}…`,n.append(i),Fh(async()=>{const{HostSession:s,PeerClient:r}=await import("./webrtc-PQUbUS32.js");return{HostSession:s,PeerClient:r}},[],import.meta.url).then(({HostSession:s,PeerClient:r})=>{const o={code:Fn,name:ib,players:Qi,map:es,ability:ts,mode:Ji,seed:Dm,relayOnly:bt.get("relay")==="1",turn:nb,token:sb};t(Jn==="host"?new s(o):new r(o))}).catch(()=>{n.replaceChildren();const s=document.createElement("div");s.className="mp-lobby",s.textContent="ONLINE MULTIPLAYER UNAVAILABLE",n.append(s)})}}function Qm(n){requestAnimationFrame(Qm);const e=performance.now(),t=Math.min((n-ao)/1e3,.25);ao=n,Ci+=t,(!Xt||!ze.director)&&et.active&&(et.active=!1,et.keys.clear());let i=Tm();if(Xt){const m=i.aiOrder,U=N.tanks.find(B=>B.id===qe);U?.alive&&ch?i=Qp(N,ch,U):i={...Ri(),firePressed:!0},m&&(i.aiOrder=m)}if(Jn==="host"&&kt&&(document.hidden?ql=!0:ql&&(ql=!1,Et.alert("HOST TAB WAS BACKGROUNDED — GUESTS MAY HAVE LAGGED"))),Di&&(Di.hidden=!ze.showUi||!kt||N.phase==="over"),uu){const m=st?An?.powerups:N.powerups;if(m){const B=[m.missile,m.supertank,m.bomber,m.artillery];Km.forEach((A,re)=>{A.disabled=!B[re],A.classList.toggle("ready",B[re])})}const U=N.abilities.get(qe);du&&(du.textContent=U?`DEPLOY ${U.charges}`:"DEPLOY")}st&&!kt&&Im(),st&&en&&ya&&kt&&(en.hidden=!1,ub()),kt&&N.artilleryAim&&jl&&(Rh.set(zn.x,zn.y),Ah.setFromCamera(Rh,Ye),Ah.ray.intersectPlane(wb,Jl)&&(i.artilleryAim={x:Jl.x,z:Jl.z}),zn.click&&(i.artilleryFire=!0),zn.cancel&&(i.artilleryCancel=!0));const s=[];let r=0,o=0;if(st){if(kt){const m=st.consume();if(m){ph=I1(N,m.snapshot,{previous:m.previous,alpha:m.alpha,localTankId:qe}),Rn=new Map(m.snapshot.players.map(j=>[j.id,j])),An=Rn.get(qe)??null;const U=An?.color;N.mode==="tdm"?Oa.color.setHex(le.team===0?3800939:16729139):U!==void 0&&Oa.color.setHex(U),N.artilleryAim=An?.artilleryAim??null,N.artilleryWatchUntil=An?.artilleryWatchUntil??0;const B=m.snapshot.tanks.find(j=>j.id===qe);Fa=B??null;const A=N.artilleryAim!==null||N.tick<N.artilleryWatchUntil;if(!B||!B.alive||A||N.bomber?.playerControlled===!0)Ut=null;else if(Ut?m.snapshot.tick!==uh&&ob(Ut,B):ou(B),uh=m.snapshot.tick,Ut){for(Hr=Math.min(Hr+t,an*4);Hr>=an;){const j={...le,...Ut};Ip(j,i,an,N.arenaHalf),Ut.x=j.x,Ut.z=j.z,Ut.heading=j.heading,Ut.speed=j.speed,Ut.turretYaw=j.turretYaw,Ut.gunPitch=j.gunPitch,Hr-=an}le.x=Ut.x,le.z=Ut.z,le.heading=Ut.heading,le.speed=Ut.speed,le.turretYaw=Ut.turretYaw,le.gunPitch=Ut.gunPitch}const re=new Set(N.shells.map(j=>j.id));for(const j of Ns.keys())re.has(j)||Ns.delete(j);for(const j of N.shells)if(j.owner===qe&&!Ns.has(j.id)){const ie=rb();ie&&Ns.set(j.id,ie)}s.push(...m.events),o=1}}kt&&st.connected&&(i.aimDir=$c(le),st.sendCommand(i)),kt&&performance.now()-fh>2e3&&(fh=performance.now(),st.connectionInfo().then(m=>{Ir=m})),Ci=0}else if(kt&&N.phase!=="over")for(;Ci>=an;){const m=performance.now();Sm(N,[i]),r+=performance.now()-m,s.push(...N.events),Ci-=an,o++}else Ci=0;(o>0||N.artilleryAim===null)&&(zn.click=!1,zn.cancel=!1);const a=performance.now();le=N.tanks.find(m=>m.id===qe)??N.tanks[0],le.alive&&(at=null,Ea=null),na(Ws,le.hull,"player-hull"),na(rn,le.turret,"player-turret");const l=N.volcano.state,c=l==="erupt"?50:l==="rumble"?18:l==="cooldown"?10:3;for(Ql+=t;Ql>=1/c;){Ql-=1/c;const m=l==="erupt",U=m?45:l==="rumble"?28:12,B=m&&Math.random()<.4;Lt.spawn(ci.crater.x+(Math.random()-.5)*U,ci.crater.y+(Math.random()-.5)*8,ci.crater.z+(Math.random()-.5)*U,(Math.random()-.5)*(m?12:4)+(m?6:0),(m?16:6)+Math.random()*(m?14:5),(Math.random()-.5)*(m?12:4),(m?10:5)+Math.random()*(m?8:4),B?Re.hazard[0]:Re.smoke[0]*1.4,B?Re.hazard[1]:Re.smoke[1]*1.4,B?Re.hazard[2]:Re.smoke[2]*1.4,(m?12:l==="rumble"?6:2.5)+Math.random()*(m?18:5))}if(ci.volcanoMat.color.setHex(l==="erupt"?16739115:l==="rumble"?9062944:Hn[ze.palette%Hn.length].dim),kt&&N.phase==="play")for(const m of ba.update(t,Math.random,qu(le.heading,le.turretYaw)))if(m.kind==="tracer")Lt.spawn(m.pos[0],m.pos[1],m.pos[2],m.dir[0]*80,m.dir[1]*80,m.dir[2]*80,.18,Re.tracer[0],Re.tracer[1],Re.tracer[2],7);else{for(let U=0;U<10;U++){const B=Math.random()*Math.PI*2,A=(Math.random()-.5)*2,re=Math.hypot(Math.sin(B),A,Math.cos(B))||1;Lt.spawn(m.pos[0],m.pos[1],m.pos[2],0,0,0,.28,1,.9,.55,3+Math.random()*2,Math.sin(B)/re,A/re,Math.cos(B)/re)}for(let U=0;U<24;U++){const B=Math.random()*Math.PI*2,A=(Math.random()-.5)*2,re=12+Math.random()*10;Lt.spawn(m.pos[0],m.pos[1],m.pos[2],Math.sin(B)*re,A*re,Math.cos(B)*re,1+Math.random()*.6,Re.hazard[0],Re.hazard[1],Re.hazard[2],1.5+Math.random()*1.5)}}else ba.clear();Lt.update(t);const d=N.bomber?.playerControlled?N.bomber:null,f=d?d.pos[0]:le.x,u=d?d.pos[2]:le.z,p=d?260:200,x=d?300:220;Ws.group.visible=le.alive&&!N.bomber?.playerControlled;let _=0;for(const m of N.structures){let U=au.get(m.id);U||(U=zm(m.grid,km(m.kind),m.indestructible===!0),U.group.position.set(m.x,0,m.z),Je.add(U.group),au.set(m.id,U)),mb(U,m.grid,`${m.kind}#${m.id}`),U.group.visible=Math.hypot(m.x-f,m.z-u)<p,U.group.visible&&_++}if(N.rubbleRev!==_h){_h=N.rubbleRev;const m=b1(N.rubble);Ba.geometry.dispose(),Ga.geometry.dispose(),Ba.geometry=m.faces,Iu(Ga,m.edges),nl++}for(const m of N.chunks){let U=ia.get(m.id);U||(U=Gr(A1(m.cells),Ju),ia.set(m.id,U),Je.add(U)),U.position.set(m.pos[0],m.pos[1],m.pos[2]),U.rotation.set(m.angle*.7,m.angle,0)}for(const[m,U]of ia)N.chunks.some(B=>B.id===m)||(Je.remove(U),U.geometry.dispose(),ia.delete(m));for(const m of N.mines){let U=sa.get(m.id);if(!U){const B=Yt(gb,m.armed?Mh:vh);Je.add(B),U={lines:B,armed:m.armed},sa.set(m.id,U)}U.armed!==m.armed&&(U.armed=m.armed,U.lines.material=m.armed?Mh:vh),U.lines.position.set(m.x,0,m.z),U.lines.visible=m.armed||Math.floor(N.tick/8)%2===0}for(const[m,U]of sa)N.mines.some(B=>B.id===m)||(Je.remove(U.lines),U.lines.geometry.dispose(),sa.delete(m));for(const m of N.shells){const U=Ns.get(m.id),B=U?.[0]??0,A=U?.[1]??0,re=U?.[2]??0;Lt.spawn(m.pos[0]+B,m.pos[1]+A,m.pos[2]+re,m.dir[0]*60,m.dir[1]*60,m.dir[2]*60,.06,Re.tracer[0],Re.tracer[1],Re.tracer[2],2.5)}for(const m of N.droneShots)Lt.spawn(m.pos[0],m.pos[1],m.pos[2],m.dir[0]*45,m.dir[1]*45,m.dir[2]*45,.06,Re.hazard[0],Re.hazard[1],Re.hazard[2],2);for(const m of N.tanks){if(m.id===qe)continue;let U=Fr.get(m.id);if(!U){if(m.stationary){const B=ct(m.team===0?3800939:16729139,2.4),A=m.team===0?X1:Y1,re=m.dormant?A:B;U={hull:Vs(m.hull,re),turret:Vs(m.turret,re),turretMats:{active:B,dim:A}}}else{const B=st&&m.human?Rn.get(m.id)?.color:void 0,A=st?B!==void 0?xh(B):Lr:N.mode==="tdm"?m.team===0?Sa:Lr:io;U={hull:Vs(m.hull,A),turret:Vs(m.turret,A)}}U.turret.group.position.set(m.turretPivot.x,m.turretPivot.y,m.turretPivot.z),U.turret.group.rotation.order="YXZ",U.hull.group.add(U.turret.group),Je.add(U.hull.group),Fr.set(m.id,U)}if(na(U.hull,m.hull,`tank${m.id}-hull`),na(U.turret,m.turret,`tank${m.id}-turret`),!U.turretMats){const B=st&&m.human?Rn.get(m.id)?.color:void 0,A=N.mode==="tdm"?m.team===le.team?Sa:Lr:st?B!==void 0?xh(B):Lr:io;U.hull.lines.material!==A&&(U.hull.lines.material=A,U.turret.lines.material=A)}if(U.turretMats){const B=!m.dormant&&m.warmupUntil!==void 0&&N.tick<m.warmupUntil,A=Math.floor(N.tick/5)%2===0,re=m.dormant||B&&!A?U.turretMats.dim:U.turretMats.active;U.hull.lines.material!==re&&(U.hull.lines.material=re,U.turret.lines.material=re)}U.hull.group.visible=m.alive&&Math.hypot(m.x-f,m.z-u)<x,U.hull.group.position.set(m.x,0,m.z),U.hull.group.rotation.y=m.heading,U.turret.group.rotation.y=m.turretYaw,U.turret.group.rotation.x=-m.gunPitch}for(const[m,U]of Fr)N.tanks.some(B=>B.id===m)||(Je.remove(U.hull.group),Fr.delete(m));for(const m of N.missiles){let U=ra.get(m.id);if(!U){U=Gr(Db(),q1);const A=new Ot(qm,K1);A.position.z=.25,U.add(A);const re=new Fg(Ub);re.scale.set(1.6,1.6,1.6),U.add(re),ra.set(m.id,U),Je.add(U)}U.position.set(m.pos[0],m.pos[1],m.pos[2]),U.scale.setScalar(m.scale);const B=new H(m.dir[0],m.dir[1],m.dir[2]).normalize();U.quaternion.setFromUnitVectors(new H(0,0,1),B);for(let A=0;A<2;A++){const re=(2.2+A*.8)*m.scale;Lt.spawn(m.pos[0]-B.x*re,m.pos[1]-B.y*re,m.pos[2]-B.z*re,-B.x*2+(Math.random()-.5),Math.random()-.5,-B.z*2+(Math.random()-.5),.45+A*.15,Re.hazard[0],Re.hazard[1],Re.hazard[2],1.3*m.scale,B.x,B.y,B.z)}}for(const[m,U]of ra)N.missiles.some(B=>B.id===m)||(Je.remove(U),U.geometry.dispose(),ra.delete(m));for(const m of N.defenseShots)Lt.spawn(m.pos[0],m.pos[1],m.pos[2],m.dir[0]*60,m.dir[1]*60,m.dir[2]*60,.06,Re.tracer[0],Re.tracer[1],Re.tracer[2],1.3);N.bomber?(ri||(ri=Gr(zb(),Pm),Je.add(ri)),ri.position.set(N.bomber.pos[0],N.bomber.pos[1],N.bomber.pos[2]),ri.rotation.y=Math.atan2(N.bomber.dir[0],N.bomber.dir[2])):ri&&(Je.remove(ri),ri.geometry.dispose(),ri=null),N.bomber?.playerControlled&&N.bomberAim?(qs.visible=!0,qs.position.set(N.bomberAim.x,.1,N.bomberAim.z),qs.rotation.y=Math.atan2(N.bomber.dir[0],N.bomber.dir[2])):qs.visible=!1,N.artilleryAim?(Ks.visible=!0,Ks.position.set(N.artilleryAim.x,.15,N.artilleryAim.z),Ks.rotation.y=n/4e3,Vm.opacity=.55+.45*(.5+.5*Math.sin(n/160))):Ks.visible=!1;for(const m of N.drones){if(!m.active||!m.alive)continue;let U=oa.get(m.id);U||(U=Yt(Sb,m.team===0?Sa:Lr),Je.add(U),oa.set(m.id,U)),U.position.set(m.x,m.y+Math.sin(n/180+m.id)*.25,m.z),U.rotation.y=Math.atan2(m.dirX,m.dirZ)}for(const[m,U]of oa){const B=N.drones.find(A=>A.id===m);B&&B.active&&B.alive||(Je.remove(U),U.geometry.dispose(),oa.delete(m))}const g=new Set;for(const m of N.telegraphs){const U=.5+.5*Math.sin(n/90),B=m.kind==="volcano"?32:m.kind==="artillery"?24:16;for(let A=0;A<B;A++){const re=A/B*Math.PI*2;Lt.spawn(m.x+Math.sin(re)*m.radius,.05,m.z+Math.cos(re)*m.radius,0,0,0,.12,Re.hazard[0]*U,Re.hazard[1]*U,Re.hazard[2]*U,m.kind==="volcano"?1.2:m.kind==="artillery"?.9:.5,Math.cos(re),0,-Math.sin(re))}if(m.kind==="volcano"||m.kind==="meteor"||m.kind==="artillery"){const re=1-Math.max(0,m.impactTick-N.tick)/90,j=85*(1-re)*(1-re)+1;for(let ie=0;ie<7;ie++)Lt.spawn(m.x+Math.sin(ie*.7+n/200)*.5,j+ie*1.4,m.z+Math.cos(ie*.7+n/200)*.5,-1.5,-22,-1.5,.25,Re.hazard[0],Re.hazard[1],Re.hazard[2],2.2)}if(m.kind==="bomb"){const A=`${m.impactTick}:${m.x.toFixed(2)}:${m.z.toFixed(2)}`;g.add(A);let re=aa.get(A);re||(re=Yt(Tb,bb),Je.add(re),aa.set(A,re));const j=m.startTick??m.impactTick-90,ie=Math.max(1,m.impactTick-j),oe=Math.max(0,Math.min(1,(N.tick-j)/ie)),Ee=m.sx??m.x,ge=m.sy??22,Pe=m.sz??m.z,nt=Ee+(m.x-Ee)*oe,mt=Pe+(m.z-Pe)*oe,w=ge*(1-oe*oe)+.25;re.position.set(nt,w,mt),re.rotation.set(n/90+m.x,n/140+m.z,n/110),Lt.spawn(nt,w+.15,mt,0,-3,0,.12,Re.hazard[0],Re.hazard[1],Re.hazard[2],.7)}}for(const[m,U]of aa)g.has(m)||(Je.remove(U),U.geometry.dispose(),aa.delete(m));for(const m of N.fences){const U=rs(N,m);let B=Kl.get(m.id);if(U&&!B){const A=[],re=Math.hypot(m.bx-m.ax,m.bz-m.az),j=Math.max(2,Math.floor(re/.6));for(let ie=0;ie<=j;ie++){const oe=ie/j,Ee=m.ax+(m.bx-m.ax)*oe,ge=m.az+(m.bz-m.az)*oe;A.push(Ee,0,ge,Ee,m.height,ge)}A.push(m.ax,m.height,m.az,m.bx,m.height,m.bz),A.push(m.ax,.05,m.az,m.bx,.05,m.bz),B=Yt(A,m.kind==="gate"?yh:Sh),Kl.set(m.id,B),Je.add(B)}else!U&&B&&(Je.remove(B),B.geometry.dispose(),Kl.delete(m.id))}const h=.45+.25*Math.sin(n/180);Sh.opacity=h,yh.opacity=h;const T=N.stormUntil>N.tick;if(Va.visible=T,T){let m=0;for(let U=0;U<3;U++)for(let B=0;B<24;B++){const A=B/24*Math.PI*2,re=(B+1)/24*Math.PI*2,j=130+U*18+Math.sin(A*3+n/400+U)*10,ie=130+U*18+Math.sin(re*3+n/400+U)*10;Ei[m++]=Math.sin(A)*520,Ei[m++]=j,Ei[m++]=Math.cos(A)*520,Ei[m++]=Math.sin(re)*520,Ei[m++]=ie,Ei[m++]=Math.cos(re)*520}wr(Va,Ei),Gm.opacity=.3+.25*Math.sin(n/300)}if(N.sky.meteors)for(Zl+=t;Zl>.35;){Zl-=.35;const m=Math.random()*Math.PI*2;Lt.spawn(Math.sin(m)*400,150+Math.random()*60,Math.cos(m)*400,-Math.sin(m)*60-20,-35,-Math.cos(m)*60,1.2,Re.tracer[0],Re.tracer[1],Re.tracer[2],6)}pn*=Math.exp(-t*6);const b=N.lavaPools.map(m=>`${m.x.toFixed(1)},${m.z.toFixed(1)},${m.markerRadius.toFixed(1)},${m.untilTick}`).join("|");if(b!==Eh){Eh=b;const m=[],U=[];for(const B of N.lavaPools){const A=B.markerRadius;for(let re=0;re<32;re++){const j=re/32*Math.PI*2,ie=(re+1)/32*Math.PI*2;m.push(B.x+Math.sin(j)*A,.07,B.z+Math.cos(j)*A,B.x+Math.sin(ie)*A,.07,B.z+Math.cos(ie)*A),U.push(B.x,.03,B.z,B.x+Math.sin(j)*A,.03,B.z+Math.cos(j)*A,B.x+Math.sin(ie)*A,.03,B.z+Math.cos(ie)*A)}}wr(lu,m.length?m:new Float32Array(6)),lu.visible=N.lavaPools.length>0,Xs.geometry.dispose(),Xs.geometry=new pt,Xs.geometry.setAttribute("position",new dt(U,3)),Xs.visible=U.length>0}for(Hm.opacity=.65+.35*(.5+.5*Math.sin(n/180)),Fm.opacity=.1+.06*(.5+.5*Math.sin(n/180)),$l+=t;$l>.12&&N.lavaPools.length;){$l-=.12;const m=N.lavaPools[Math.floor(Math.random()*N.lavaPools.length)];Lt.spawn(m.x+(Math.random()-.5)*m.radius,.1,m.z+(Math.random()-.5)*m.radius,(Math.random()-.5)*1.5,3+Math.random()*4,(Math.random()-.5)*1.5,.8,Re.hazard[0],Re.hazard[1],Re.hazard[2],.7)}const S=N.caltrops.map(m=>`${m.id}:${m.x.toFixed(1)}:${m.z.toFixed(1)}`).join("|");if(S!==Th){Th=S;const m=[],U=[];for(const B of N.caltrops){const A=B.radius;for(let re=0;re<16;re+=2){const j=re/16*Math.PI*2,ie=(re+1)/16*Math.PI*2;m.push(B.x+Math.sin(j)*A,.09,B.z+Math.cos(j)*A,B.x+Math.sin(ie)*A,.09,B.z+Math.cos(ie)*A)}for(let re=0;re<16;re++){const j=re/16*Math.PI*2,ie=(re+1)/16*Math.PI*2;U.push(B.x,.03,B.z,B.x+Math.sin(j)*A,.03,B.z+Math.cos(j)*A,B.x+Math.sin(ie)*A,.03,B.z+Math.cos(ie)*A)}for(let re=0;re<24;re++){const j=bh(B.id*31+re)*Math.PI*2,ie=Math.sqrt(bh(B.id*57+re+7))*A*.82,oe=B.x+Math.sin(j)*ie,Ee=B.z+Math.cos(j)*ie;m.push(oe-.26,.16,Ee,oe+.26,.16,Ee,oe,.16,Ee-.26,oe,.16,Ee+.26,oe,.02,Ee,oe,.46,Ee,oe-.2,.04,Ee,oe+.2,.34,Ee,oe+.2,.04,Ee,oe-.2,.34,Ee,oe,.04,Ee-.2,oe,.34,Ee+.2,oe,.04,Ee+.2,oe,.34,Ee-.2)}}wr(cu,m.length?m:new Float32Array(6)),cu.visible=N.caltrops.length>0,Ys.geometry.dispose(),Ys.geometry=new pt,Ys.geometry.setAttribute("position",new dt(U,3)),Ys.visible=U.length>0}if(Om.opacity=.8+.2*(.5+.5*Math.sin(n/220)),Bm.opacity=.04+.03*(.5+.5*Math.sin(n/220)),Wa.visible=ro,ro){let m=0;const U=(...B)=>{for(const A of B)Ch[m++]=A};for(const B of N.tanks){const A=N.brains.get(B.id);if(!(!A||!B.alive)&&(A.debug.intent&&U(B.x,1.4,B.z,A.debug.intent[0],1.4,A.debug.intent[2]),A.aim)){const re=B.heading+B.turretYaw,j=A.debug.err||.05;for(const ie of[-1,1])U(B.x,1.4,B.z,B.x+Math.sin(re+j*ie)*20,1.4,B.z+Math.cos(re+j*ie)*20)}}wr(Wa,Ch.subarray(0,m))}for(const m of s){if(m.kind==="superSpawn")Et.alert("SUPERTANK INBOUND");else if(m.kind==="bomberInbound")Et.alert("BOMBER RUN");else if(m.kind==="volcanoRumble")Et.alert("VOLCANO RUMBLING — ERUPTION IMMINENT");else if(m.kind==="volcanoErupt")Et.alert("ERUPTION");else if(m.kind==="matchEnd")Et.alert("MATCH COMPLETE");else if(m.kind==="kill"&&m.what==="bomber")Et.alert("BOMBER DOWN");else if(m.kind==="scanPing")m.owner===void 0?(Et.alert("SCAN PING"),m.pos&&ks.push({x:m.pos[0],z:m.pos[2],born:n})):m.owner===qe&&m.pos&&ks.push({x:m.pos[0],z:m.pos[2],born:n});else if(m.kind==="powerupEarned"){const U=m.powerup==="missile"?"MISSILE STRIKE [1]":m.powerup==="supertank"?"SUPERTANK [2]":m.powerup==="bomber"?"BOMBER RUN [3]":"ARTILLERY BOMBARD [4]";Et.alert(`${U} READY`)}else if(m.kind==="powerupUsed"&&m.powerup!=="artillery"){const U=m.powerup==="missile"?"MISSILE AWAY":m.powerup==="supertank"?"SUPERTANK ONLINE":"BOMBER RUN STARTED";Et.alert(U)}else m.kind==="baseCaptured"?Et.alert(`${m.team===0?"GREEN":"RED"} CAPTURED THE ${m.baseTeam===0?"GREEN":"RED"} BASE`):m.kind==="baseStageCaptured"?Et.alert(`${m.team===0?"GREEN":"RED"} TOOK ${m.baseTeam===0?"GREEN":"RED"} BASE STAGE ${m.stage}/${m.stages}`):m.kind==="droneLaunched"?Et.alert(m.team===1?"ENEMY BASE DRONES DEPLOYED":"DEFENSE DRONES DEPLOYED"):m.kind==="ionStorm"?Et.alert("ION STORM — RADAR DOWN"):m.kind==="meteorInbound"?Et.alert("METEOR INBOUND"):m.kind==="missileLock"||(m.kind==="selfDestructArmed"&&m.id===qe?Et.alert("SELF-DESTRUCT ARMED — 10s"):m.kind==="bombTelegraph"?wh=n:m.kind==="artilleryCalled"&&Et.alert("ARTILLERY INBOUND — 4 SHELLS"));if(m.kind==="fire"&&m.owner===qe&&(pn=Math.min(.35,pn+.035)),m.kind==="explosion"){const U=Math.hypot(m.pos[0]-le.x,m.pos[2]-le.z);pn=Math.min(1,pn+N1(U,m.radius,m.source))}if(m.kind==="tankKilled"&&m.id===qe&&(pn=Math.min(.8,pn+.3)),m.kind==="tankKilled"){if(m.id===qe){mh=m.by,at=V1(n,m.pos,m.by,N.bomber?.id??null),Ea=`KILLED BY: ${G1({by:m.by,cause:m.cause,source:m.source,killerKind:m.by===null?void 0:N.brains.get(m.by)?.kind})}`,Xn=null;const U=m.by!==null?Rn.get(m.by)?.name:null;Ti.push({text:m.cause==="selfDestruct"?"YOU SELF-DESTRUCTED":m.by===null?"THE ZONE KILLED YOU":U?`${U} KILLED YOU`:"ENEMY KILLED YOU",born:n})}else if(m.cause==="selfDestruct")Ti.push({text:"ENEMY SELF-DESTRUCTED",born:n});else if(m.by===qe){const U=Rn.get(m.id)?.name;Ti.push({text:U?`YOU KILLED ${U}`:`YOU KILLED ${N.brains.get(m.id)?.kind==="super"?"SUPERTANK":"TANK"}`,born:n})}else if(st){const U=m.by!==null?Rn.get(m.by)?.name:null,B=Rn.get(m.id)?.name;U?Ti.push({text:`${U} KILLED ${B??"TANK"}`,born:n}):B&&Ti.push({text:`${B} DESTROYED`,born:n})}}else m.kind==="kill"&&m.by===qe&&Ti.push({text:m.what==="bomber"?"YOU DOWNED BOMBER":"YOU DOWNED MISSILE",born:n});if(m.kind==="blockDestroyed"&&m.by!==qe&&Math.hypot(m.pos[0]-le.x,m.pos[2]-le.z)<4&&(pn=Math.min(.5,pn+H1(Math.hypot(m.pos[0]-le.x,m.pos[2]-le.z)))),m.kind==="fire"){const U=m.owner===qe?su(le):null,B=U?.[0]??m.pos[0],A=U?.[1]??m.pos[1],re=U?.[2]??m.pos[2];for(let j=0;j<8;j++)Lt.spawn(B,A,re,m.dir[0]*12+(Math.random()-.5)*6,m.dir[1]*12+(Math.random()-.5)*6,m.dir[2]*12+(Math.random()-.5)*6,.15,Re.tracer[0],Re.tracer[1],Re.tracer[2],.6)}else if(m.kind==="blockDestroyed")for(let U=0;U<6;U++)Lt.spawn(m.pos[0],m.pos[1],m.pos[2],(Math.random()-.5)*8,Math.random()*6,(Math.random()-.5)*8,.4,Re.spark[0],Re.spark[1],Re.spark[2],.4);else if(m.kind==="shellImpact"){ec(m.pos[0],m.pos[2],1.2);for(let U=0;U<10;U++)Lt.spawn(m.pos[0],m.pos[1]+.1,m.pos[2],(Math.random()-.5)*7,Math.random()*5,(Math.random()-.5)*7,.35,Re.spark[0],Re.spark[1],Re.spark[2],.4)}else if(m.kind==="explosion"){m.pos[1]<5&&ec(m.pos[0],m.pos[2],m.radius);for(let U=0;U<40;U++){const B=Math.random()*Math.PI*2,A=4+Math.random()*8;Lt.spawn(m.pos[0],m.pos[1]+.2,m.pos[2],Math.sin(B)*A,Math.random()*9,Math.cos(B)*A,.7,Re.hazard[0],Re.hazard[1],Re.hazard[2],.8)}}else if(m.kind==="tankKilled"){ec(m.pos[0],m.pos[2],2.5);for(let U=0;U<60;U++){const B=Math.random()*Math.PI*2,A=3+Math.random()*10;Lt.spawn(m.pos[0],m.pos[1],m.pos[2],Math.sin(B)*A,Math.random()*12,Math.cos(B)*A,1,Re.hazard[0],Re.hazard[1],Re.hazard[2],.9)}}}const R=le.alive||st?[]:Cm(N.tanks,qe);if(!le.alive&&at){const m=at.stage,U=at.killerId,B=U!==null&&(N.bomber?.alive===!0&&N.bomber.id===U||R.some(A=>A.id===U));at=W1(at,n,B),m==="explosion"&&at.stage==="killer"&&!at.focusPos&&(at={...at,focusPos:[Ye.position.x,Ye.position.y,Ye.position.z]})}const C=!at||at.stage==="spectator";le.alive?Xn=null:C&&R.length&&(Xn===null?Xn=R.find(m=>m.id===mh)?.id??R[0].id:R.some(m=>m.id===Xn)||(Xn=R[0].id));const P=C?R.find(m=>m.id===Xn)??null:null;N.phase==="over"&&!Ph&&C&&(Ph=!0,Lb()),Ws.group.position.set(le.x,0,le.z),Ws.group.rotation.y=le.heading,rn.group.position.set(le.turretPivot.x,le.turretPivot.y,le.turretPivot.z),rn.group.rotation.y=le.turretYaw,rn.group.rotation.x=-le.gunPitch;const D=N.artilleryAim!==null||N.tick<N.artilleryWatchUntil;if(ea.near=D?300:60,ea.far=D?900:260,jl=!1,Xt&&ze.director&&(!ze.directorFirstPerson||!le.alive))Hb(t),ea.near=300,ea.far=1200;else if(Xt&&ze.director&&ze.directorFirstPerson)la.set(0,le.turret.size.y*ye+.25,-.9),rn.group.updateWorldMatrix(!0,!1),Ye.position.copy(la).applyMatrix4(rn.group.matrixWorld),Ye.quaternion.setFromRotationMatrix(rn.group.matrixWorld).multiply(Dh);else if(Aa.cam)Ye.position.set(...Aa.cam.p),Ye.lookAt(...Aa.cam.l);else if(D)jl=!0,Ye.position.set(0,Rb,.01),Ye.lookAt(0,0,0);else if(!st&&at?.stage==="explosion"){const U=(n-at.startedAt)/1e3*.25;Ye.position.set(at.pos[0]+Math.sin(U)*7,at.pos[1]+3.5,at.pos[2]+Math.cos(U)*7),Ye.lookAt(at.pos[0],at.pos[1],at.pos[2])}else if(!st&&at?.stage==="killer"){at.focusPos&&Ye.position.set(...at.focusPos);const m=at.killerId,U=N.bomber?.alive&&N.bomber.id===m?N.bomber:null,B=N.tanks.find(A=>A.alive&&A.id===m);U?Ye.lookAt(U.pos[0],U.pos[1],U.pos[2]):B?Ye.lookAt(B.x,1.2,B.z):Ye.lookAt(at.pos[0],at.pos[1],at.pos[2])}else if(!le.alive&&P)Ye.position.set(P.x-Math.sin(P.heading)*12,6.5,P.z-Math.cos(P.heading)*12),Ye.lookAt(P.x,1.2,P.z);else if(!le.alive)Ye.position.set(le.x+6,4,le.z+6),Ye.lookAt(le.x,1,le.z);else if(N.bomber?.playerControlled){const m=N.bomber;hu&&N.bomberAim?(Ye.position.set(m.pos[0]-m.dir[0]*1.5,m.pos[1]-4,m.pos[2]-m.dir[2]*1.5),Ye.lookAt(N.bomberAim.x,.3,N.bomberAim.z)):(Ye.position.set(m.pos[0]-m.dir[0]*18,m.pos[1]+6,m.pos[2]-m.dir[2]*18),Ye.lookAt(m.pos[0]+m.dir[0]*20,m.pos[1]-2,m.pos[2]+m.dir[2]*20))}else oo?(Ye.position.set(le.x-Math.sin(le.heading)*12,6.5,le.z-Math.cos(le.heading)*12),Ye.lookAt(le.x,1.2,le.z)):(la.set(0,le.turret.size.y*ye+.25,-.9),rn.group.updateWorldMatrix(!0,!1),Ye.position.copy(la).applyMatrix4(rn.group.matrixWorld),Ye.quaternion.setFromRotationMatrix(rn.group.matrixWorld).multiply(Dh));ze.shake&&!(Xt&&ze.director&&!ze.directorFirstPerson)&&pn>.001&&at?.stage!=="killer"&&(Ye.position.x+=(Math.random()-.5)*pn,Ye.position.y+=(Math.random()-.5)*pn,Ye.position.z+=(Math.random()-.5)*pn);const y=performance.now()-a;_t.info.reset();const v=performance.now();Kn.render(n/1e3);const L=performance.now()-v,k=_t.info.render.calls,W=_t.info.render.triangles,X=performance.now();if(le.alive){const m=$c(le),U=co(le,[0,ye,le.turret.size.z/2*ye+.15]),B=aE(N,U,m,400,0);It[0]=U[0],It[1]=U[1],It[2]=U[2],It[3]=B.pos[0],It[4]=B.pos[1],It[5]=B.pos[2];const A=.5;It[6]=B.pos[0]-A,It[7]=B.pos[1],It[8]=B.pos[2],It[9]=B.pos[0]+A,It[10]=B.pos[1],It[11]=B.pos[2],It[12]=B.pos[0],It[13]=B.pos[1],It[14]=B.pos[2]-A,It[15]=B.pos[0],It[16]=B.pos[1],It[17]=B.pos[2]+A,wr(Ta,It),Ta.visible=!0}else Ta.visible=!1;const $=performance.now()-X,Y=performance.now(),z=new Set,I=new Map,Z=new Map;for(const m of N.tanks)I.set(m.id,m.heading),Z.set(m.id,m.turretYaw),(N.brains.get(m.id)?.kind==="super"||m.variant==="super")&&z.add(m.id);const ne=N.structures.filter(m=>(m.kind==="scan"||m.kind==="beacon"&&m.owner===qe)&&m.grid.cells.some(U=>U)).map(m=>({x:m.x,z:m.z}));for(;ks.length&&n-ks[0].born>=1200;)ks.shift();const ve=ks.map(m=>({x:m.x,z:m.z,progress:JT(n,m.born)})).filter(m=>m.progress!==null),Te=N.abilities.get(qe),Be=N.bases.find(m=>m.team===le.team),tt=N.mode==="tdm"&&le.alive&&Be!==void 0&&Math.hypot(le.x-Be.repairX,le.z-Be.repairZ)<=Be.repairRadius,Xe=N.mode==="tdm"?N.tanks.filter(m=>m.id!==qe&&m.alive&&m.team===le.team).map(m=>({id:m.id,x:m.x,z:m.z,heading:m.heading,turretYaw:m.turretYaw,super:N.brains.get(m.id)?.kind==="super"})):[],J=Te?Uu.find(m=>m.id===Te.id):void 0,te=Te&&J&&cr.includes(Te.id)?{code:J.code,charges:Te.charges,cooldownFrac:Te.cooldownUntil<=N.tick?1:1-(Te.cooldownUntil-N.tick)/Math.max(1,ly(Te.id))}:null;Et.draw({tick:N.tick,heading:le.heading,turretYaw:le.turretYaw,x:le.x,z:le.z,radarRange:ns,known:N.awareness.get(qe),contactColors:st?new Map([...Rn.values()].filter(m=>m.id!==qe).map(m=>[m.id,N.mode==="tdm"?le.team===0?16729139:3800939:m.color])):new Map,tankHeadings:I,tankTurrets:Z,missiles:N.missiles.map(m=>({id:m.id,x:m.pos[0],z:m.pos[2],heading:Math.atan2(m.dir[0],m.dir[2]),targeted:m.targetId===qe,scale:m.scale,mode:m.mode,owner:m.owner,owned:m.owner===qe})),missileLocks:N.missiles.filter(m=>m.alive&&m.targetId===qe).length,pointDefense:le.pointDefense===!0,scanners:ne,scanPulses:ve,bomber:N.bomber?{x:N.bomber.pos[0],z:N.bomber.pos[2],heading:Math.atan2(N.bomber.dir[0],N.bomber.dir[2])}:null,bomberBlip:N.bomber?.playerControlled===!0||n-wh<3e3,superIds:z,storm:N.stormUntil>N.tick,score:st?An?.score??0:N.score,lives:st?An?.lives??0:N.lives,mode:N.mode,team:le.team,teamScores:N.teamScores,allies:Xe,bases:N.bases.flatMap(m=>m.stages.map(U=>({team:m.team,x:U.x,z:U.z,radius:U.radius}))),captures:N.captures,repairing:tt,cooldownFrac:1-Math.min(1,le.cooldown/(Hp*le.stats.fireRateMul)),secondsLeft:Math.max(0,(N.matchTicks-N.tick)/60),palette:Hn[ze.palette%Hn.length],alive:le.alive,status:ph.get(qe)??U1(le),killfeed:Ti,threatBearing:Xm(),elevation:le.gunPitch,selfDestructSeconds:st||le.selfDestructTick===null?null:Math.max(0,(le.selfDestructTick-N.tick)/60),spectator:!st&&P?{label:k1(P,N.brains.get(P.id)?.kind),secondsLeft:Math.max(0,(N.respawnTick-N.tick)/60)}:null,deathcam:!st&&at&&at.stage!=="spectator"?Ea:null,respawnReady:st?!le.alive&&An!==null&&An.respawnTick>0&&N.tick>=An.respawnTick:C&&!le.alive&&N.respawnTick>0&&N.tick>=N.respawnTick,ability:te,mineBlips:N.mines.filter(m=>m.owner===qe).map(m=>({x:m.x,z:m.z,armed:m.armed})),caltropBlips:N.caltrops.filter(m=>m.owner===qe).map(m=>({x:m.x,z:m.z})),shieldLines:N.fences.filter(m=>m.owner===qe&&rs(N,m)).map(m=>({ax:m.ax,az:m.az,bx:m.bx,bz:m.bz})),streak:st?An?.streak??0:N.playerStreak,powerups:st?An?.powerups??{missile:!1,supertank:!1,bomber:!1,artillery:!1}:N.powerups,artilleryAim:N.artilleryAim!==null,bomberRun:N.bomber?.playerControlled===!0,bomberSecondsLeft:N.bomber?.playerControlled===!0?Math.max(0,((N.bomber.runUntilTick??N.tick)-N.tick)/60):null,now:n,mobile:uu});const xe=performance.now()-Y;Gb({t:n,total:performance.now()-e,sim:r,sync:y,render:L,trace:$,hud:xe,calls:k,tris:W,structs:N.structures.length,visibleStructs:_,tanks:N.tanks.length,shells:N.shells.length,drones:N.drones.filter(m=>m.alive&&m.active).length,x:le.x,z:le.z,tick:N.tick}),tc++,ca+=t,ca>=.5&&(Hh=Math.round(tc/ca),tc=0,ca=0);const ke=Ir?` · ${Ir.relay?"RELAY":"DIRECT"}${Ir.rttMs!==null?` ${Ir.rttMs}ms`:""}`:"";Yr.textContent=`FPS ${Hh} · calls ${_t.info.render.calls} · tick ${N.tick} · v ${le.speed.toFixed(1)} m/s · aa ${ba.activeCount} · ${ze.mode}/${ze.ability} · ${oo?"chase":"scope"} [C]${ke}`}requestAnimationFrame(Qm);window.addEventListener("resize",()=>{Ye.aspect=window.innerWidth/window.innerHeight,Ye.updateProjectionMatrix(),_t.setSize(window.innerWidth,window.innerHeight),Kn.resize(window.innerWidth,window.innerHeight),Ep(window.innerWidth,window.innerHeight)});export{Yb as M,Wb as P,Sm as a,wn as b,Xl as c,GT as d,rs as f,Ri as n,Xb as s,Da as t};
