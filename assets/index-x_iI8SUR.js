(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Q0="modulepreload",eg=function(n,e){return new URL(n,e).href},Fd={},wp=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let c=function(d){return Promise.all(d.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");s=c(t.map(d=>{if(d=eg(d,i),d in Fd)return;Fd[d]=!0;const f=d.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(i)for(let g=o.length-1;g>=0;g--){const v=o[g];if(v.href===d&&(!f||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${u}`))return;const p=document.createElement("link");if(p.rel=f?"stylesheet":Q0,f||(p.as="script"),p.crossOrigin="",p.href=d,l&&p.setAttribute("nonce",l),document.head.appendChild(p),f)return new Promise((g,v)=>{p.addEventListener("load",g),p.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};const qu="180",tg=0,Hd=1,ng=2,Pp=1,ig=2,_i=3,Wi=0,un=1,ln=2,Ei=0,ur=1,go=2,Od=3,Bd=4,sg=5,ss=100,rg=101,og=102,ag=103,lg=104,cg=200,ug=201,dg=202,fg=203,Pc=204,Lc=205,hg=206,pg=207,mg=208,gg=209,xg=210,vg=211,_g=212,Mg=213,Sg=214,Dc=0,Ic=1,zc=2,_r=3,kc=4,Uc=5,Nc=6,Fc=7,Lp=0,yg=1,Eg=2,Vi=0,Tg=1,bg=2,Ag=3,Rg=4,Cg=5,wg=6,Pg=7,Dp=300,Mr=301,Sr=302,Hc=303,Oc=304,Sl=306,Bc=1e3,as=1001,Gc=1002,Cn=1003,Lg=1004,Oo=1005,li=1006,Il=1007,ls=1008,Jn=1009,Ip=1010,zp=1011,xo=1012,Yu=1013,ys=1014,yi=1015,Ti=1016,Ku=1017,$u=1018,vo=1020,kp=35902,Up=35899,Np=1021,Fp=1022,Kn=1023,_o=1026,Mo=1027,Hp=1028,Zu=1029,Op=1030,ju=1031,Ju=1033,ka=33776,Ua=33777,Na=33778,Fa=33779,Vc=35840,Wc=35841,Xc=35842,qc=35843,Yc=36196,Kc=37492,$c=37496,Zc=37808,jc=37809,Jc=37810,Qc=37811,eu=37812,tu=37813,nu=37814,iu=37815,su=37816,ru=37817,ou=37818,au=37819,lu=37820,cu=37821,uu=36492,du=36494,fu=36495,hu=36283,pu=36284,mu=36285,gu=36286,Dg=3200,Ig=3201,zg=0,kg=1,Hi="",An="srgb",yr="srgb-linear",el="linear",_t="srgb",Cs=7680,Gd=519,Ug=512,Ng=513,Fg=514,Bp=515,Hg=516,Og=517,Bg=518,Gg=519,xu=35044,Vd=35048,Wd="300 es",ci=2e3,tl=2001;class Lr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xd=1234567;const ao=Math.PI/180,So=180/Math.PI;function bi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function Qu(n,e){return(n%e+e)%e}function Vg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Wg(n,e,t){return n!==e?(t-n)/(e-n):0}function lo(n,e,t){return(1-t)*n+t*e}function Xg(n,e,t,i){return lo(n,e,1-Math.exp(-t*i))}function qg(n,e=1){return e-Math.abs(Qu(n,e*2)-e)}function Yg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Kg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function $g(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Zg(n,e){return n+Math.random()*(e-n)}function jg(n){return n*(.5-Math.random())}function Jg(n){n!==void 0&&(Xd=n);let e=Xd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qg(n){return n*ao}function ex(n){return n*So}function tx(n){return(n&n-1)===0&&n!==0}function nx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ix(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function sx(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),d=o((e+i)/2),f=r((e-i)/2),u=o((e-i)/2),p=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*d,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*d,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*d,a*c);break;case"XZX":n.set(a*d,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*d,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function xt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const rx={DEG2RAD:ao,RAD2DEG:So,generateUUID:bi,clamp:je,euclideanModulo:Qu,mapLinear:Vg,inverseLerp:Wg,lerp:lo,damp:Xg,pingpong:qg,smoothstep:Yg,smootherstep:Kg,randInt:$g,randFloat:Zg,randFloatSpread:jg,seededRandom:Jg,degToRad:Qg,radToDeg:ex,isPowerOfTwo:tx,ceilPowerOfTwo:nx,floorPowerOfTwo:ix,setQuaternionFromProperEuler:sx,normalize:xt,denormalize:Yn};class Ue{constructor(e=0,t=0){Ue.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class As{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],d=i[s+2],f=i[s+3];const u=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(f!==v||l!==u||c!==p||d!==g){let x=1-a;const m=l*u+c*p+d*g+f*v,S=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const A=Math.sqrt(M),R=Math.atan2(A,m*S);x=Math.sin(x*R)/A,a=Math.sin(a*R)/A}const _=a*S;if(l=l*x+u*_,c=c*x+p*_,d=d*x+g*_,f=f*x+v*_,x===1-a){const A=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=A,c*=A,d*=A,f*=A}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],d=i[s+3],f=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+d*f+l*p-c*u,e[t+1]=l*g+d*u+c*f-a*p,e[t+2]=c*g+d*p+a*u-l*f,e[t+3]=d*g-a*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(s/2),f=a(r/2),u=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*d*f+c*p*g,this._y=c*p*f-u*d*g,this._z=c*d*g+u*p*f,this._w=c*d*f-u*p*g;break;case"YXZ":this._x=u*d*f+c*p*g,this._y=c*p*f-u*d*g,this._z=c*d*g-u*p*f,this._w=c*d*f+u*p*g;break;case"ZXY":this._x=u*d*f-c*p*g,this._y=c*p*f+u*d*g,this._z=c*d*g+u*p*f,this._w=c*d*f-u*p*g;break;case"ZYX":this._x=u*d*f-c*p*g,this._y=c*p*f+u*d*g,this._z=c*d*g-u*p*f,this._w=c*d*f+u*p*g;break;case"YZX":this._x=u*d*f+c*p*g,this._y=c*p*f+u*d*g,this._z=c*d*g-u*p*f,this._w=c*d*f-u*p*g;break;case"XZY":this._x=u*d*f-c*p*g,this._y=c*p*f-u*d*g,this._z=c*d*g+u*p*f,this._w=c*d*f+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],f=t[10],u=i+a+f;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(d-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-i*c,this._z=r*d+o*c+i*l-s*a,this._w=o*d-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),f=Math.sin((1-t)*d)/c,u=Math.sin(t*d)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,i=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),d=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*d,this.y=i+l*d+a*c-r*f,this.z=s+l*f+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return zl.copy(this).projectOnVector(e),this.sub(zl)}reflect(e){return this.sub(zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const zl=new N,qd=new As;class et{constructor(e,t,i,s,r,o,a,l,c){et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],d=i[4],f=i[7],u=i[2],p=i[5],g=i[8],v=s[0],x=s[3],m=s[6],S=s[1],M=s[4],_=s[7],A=s[2],R=s[5],w=s[8];return r[0]=o*v+a*S+l*A,r[3]=o*x+a*M+l*R,r[6]=o*m+a*_+l*w,r[1]=c*v+d*S+f*A,r[4]=c*x+d*M+f*R,r[7]=c*m+d*_+f*w,r[2]=u*v+p*S+g*A,r[5]=u*x+p*M+g*R,r[8]=u*m+p*_+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-i*r*d+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],f=d*o-a*c,u=a*l-d*r,p=c*r-o*l,g=t*f+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=f*v,e[1]=(s*c-d*i)*v,e[2]=(a*i-s*o)*v,e[3]=u*v,e[4]=(d*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(kl.makeScale(e,t)),this}rotate(e){return this.premultiply(kl.makeRotation(-e)),this}translate(e,t){return this.premultiply(kl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const kl=new et;function Gp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function nl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ox(){const n=nl("canvas");return n.style.display="block",n}const Yd={};function yo(n){n in Yd||(Yd[n]=!0,console.warn(n))}function ax(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Kd=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$d=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lx(){const n={enabled:!0,workingColorSpace:yr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?el:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return yo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return yo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[yr]:{primaries:e,whitePoint:i,transfer:el,toXYZ:Kd,fromXYZ:$d,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:Kd,fromXYZ:$d,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),n}const dt=lx();function Ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ws;class cx{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ws===void 0&&(ws=nl("canvas")),ws.width=e.width,ws.height=e.height;const s=ws.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ws}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=nl("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ai(t[i]/255)*255):t[i]=Ai(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ux=0;class ed{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ul(s[o].image)):r.push(Ul(s[o]))}else r=Ul(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Ul(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cx.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let dx=0;const Nl=new N;class tn extends Lr{constructor(e=tn.DEFAULT_IMAGE,t=tn.DEFAULT_MAPPING,i=as,s=as,r=li,o=ls,a=Kn,l=Jn,c=tn.DEFAULT_ANISOTROPY,d=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=bi(),this.name="",this.source=new ed(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Nl).x}get height(){return this.source.getSize(Nl).y}get depth(){return this.source.getSize(Nl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bc:e.x=e.x-Math.floor(e.x);break;case as:e.x=e.x<0?0:1;break;case Gc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bc:e.y=e.y-Math.floor(e.y);break;case as:e.y=e.y<0?0:1;break;case Gc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Dp;tn.DEFAULT_ANISOTROPY=1;class Et{constructor(e=0,t=0,i=0,s=1){Et.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],d=l[4],f=l[8],u=l[1],p=l[5],g=l[9],v=l[2],x=l[6],m=l[10];if(Math.abs(d-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-x)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+x)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,_=(p+1)/2,A=(m+1)/2,R=(d+u)/4,w=(f+v)/4,D=(g+x)/4;return M>_&&M>A?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=R/i,r=w/i):_>A?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=R/s,r=D/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=w/r,s=D/r),this.set(i,s,r,t),this}let S=Math.sqrt((x-g)*(x-g)+(f-v)*(f-v)+(u-d)*(u-d));return Math.abs(S)<.001&&(S=1),this.x=(x-g)/S,this.y=(f-v)/S,this.z=(u-d)/S,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fx extends Lr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new tn(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new ed(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wn extends fx{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Vp extends tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hx extends tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yi{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bo.copy(i.boundingBox)),Bo.applyMatrix4(e.matrixWorld),this.union(Bo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Nr),Go.subVectors(this.max,Nr),Ps.subVectors(e.a,Nr),Ls.subVectors(e.b,Nr),Ds.subVectors(e.c,Nr),wi.subVectors(Ls,Ps),Pi.subVectors(Ds,Ls),Zi.subVectors(Ps,Ds);let t=[0,-wi.z,wi.y,0,-Pi.z,Pi.y,0,-Zi.z,Zi.y,wi.z,0,-wi.x,Pi.z,0,-Pi.x,Zi.z,0,-Zi.x,-wi.y,wi.x,0,-Pi.y,Pi.x,0,-Zi.y,Zi.x,0];return!Fl(t,Ps,Ls,Ds,Go)||(t=[1,0,0,0,1,0,0,0,1],!Fl(t,Ps,Ls,Ds,Go))?!1:(Vo.crossVectors(wi,Pi),t=[Vo.x,Vo.y,Vo.z],Fl(t,Ps,Ls,Ds,Go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const hi=[new N,new N,new N,new N,new N,new N,new N,new N],Gn=new N,Bo=new Yi,Ps=new N,Ls=new N,Ds=new N,wi=new N,Pi=new N,Zi=new N,Nr=new N,Go=new N,Vo=new N,ji=new N;function Fl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ji.fromArray(n,r);const a=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),l=e.dot(ji),c=t.dot(ji),d=i.dot(ji);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const px=new Yi,Fr=new N,Hl=new N;class Dr{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):px.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);const t=Fr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Fr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(Hl)),this.expandByPoint(Fr.copy(e.center).sub(Hl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const pi=new N,Ol=new N,Wo=new N,Li=new N,Bl=new N,Xo=new N,Gl=new N;class td{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ol.copy(e).add(t).multiplyScalar(.5),Wo.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(Ol);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Wo),a=Li.dot(this.direction),l=-Li.dot(Wo),c=Li.lengthSq(),d=Math.abs(1-o*o);let f,u,p,g;if(d>0)if(f=o*l-a,u=o*a-l,g=r*d,f>=0)if(u>=-g)if(u<=g){const v=1/d;f*=v,u*=v,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ol).addScaledVector(Wo,u),p}intersectSphere(e,t){pi.subVectors(e.center,this.origin);const i=pi.dot(this.direction),s=pi.dot(pi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,i,s,r){Bl.subVectors(t,e),Xo.subVectors(i,e),Gl.crossVectors(Bl,Xo);let o=this.direction.dot(Gl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,e);const l=a*this.direction.dot(Xo.crossVectors(Li,Xo));if(l<0)return null;const c=a*this.direction.dot(Bl.cross(Li));if(c<0||l+c>o)return null;const d=-a*Li.dot(Gl);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pt{constructor(e,t,i,s,r,o,a,l,c,d,f,u,p,g,v,x){Pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,d,f,u,p,g,v,x)}set(e,t,i,s,r,o,a,l,c,d,f,u,p,g,v,x){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=d,m[10]=f,m[14]=u,m[3]=p,m[7]=g,m[11]=v,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Is.setFromMatrixColumn(e,0).length(),r=1/Is.setFromMatrixColumn(e,1).length(),o=1/Is.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const u=o*d,p=o*f,g=a*d,v=a*f;t[0]=l*d,t[4]=-l*f,t[8]=c,t[1]=p+g*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*d,p=l*f,g=c*d,v=c*f;t[0]=u+v*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*d,t[9]=-a,t[2]=p*a-g,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*d,p=l*f,g=c*d,v=c*f;t[0]=u-v*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*d,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*d,p=o*f,g=a*d,v=a*f;t[0]=l*d,t[4]=g*c-p,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,p=o*c,g=a*l,v=a*c;t[0]=l*d,t[4]=v-u*f,t[8]=g*f+p,t[1]=f,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=p*f+g,t[10]=u-v*f}else if(e.order==="XZY"){const u=o*l,p=o*c,g=a*l,v=a*c;t[0]=l*d,t[4]=-f,t[8]=c*d,t[1]=u*f+v,t[5]=o*d,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*d,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mx,e,gx)}lookAt(e,t,i){const s=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Di.crossVectors(i,vn),Di.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Di.crossVectors(i,vn)),Di.normalize(),qo.crossVectors(vn,Di),s[0]=Di.x,s[4]=qo.x,s[8]=vn.x,s[1]=Di.y,s[5]=qo.y,s[9]=vn.y,s[2]=Di.z,s[6]=qo.z,s[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],d=i[1],f=i[5],u=i[9],p=i[13],g=i[2],v=i[6],x=i[10],m=i[14],S=i[3],M=i[7],_=i[11],A=i[15],R=s[0],w=s[4],D=s[8],T=s[12],E=s[1],z=s[5],H=s[9],Y=s[13],K=s[2],Q=s[6],$=s[10],k=s[14],P=s[3],O=s[7],W=s[11],ie=s[15];return r[0]=o*R+a*E+l*K+c*P,r[4]=o*w+a*z+l*Q+c*O,r[8]=o*D+a*H+l*$+c*W,r[12]=o*T+a*Y+l*k+c*ie,r[1]=d*R+f*E+u*K+p*P,r[5]=d*w+f*z+u*Q+p*O,r[9]=d*D+f*H+u*$+p*W,r[13]=d*T+f*Y+u*k+p*ie,r[2]=g*R+v*E+x*K+m*P,r[6]=g*w+v*z+x*Q+m*O,r[10]=g*D+v*H+x*$+m*W,r[14]=g*T+v*Y+x*k+m*ie,r[3]=S*R+M*E+_*K+A*P,r[7]=S*w+M*z+_*Q+A*O,r[11]=S*D+M*H+_*$+A*W,r[15]=S*T+M*Y+_*k+A*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],f=e[6],u=e[10],p=e[14],g=e[3],v=e[7],x=e[11],m=e[15];return g*(+r*l*f-s*c*f-r*a*u+i*c*u+s*a*p-i*l*p)+v*(+t*l*p-t*c*u+r*o*u-s*o*p+s*c*d-r*l*d)+x*(+t*c*f-t*a*p-r*o*f+i*o*p+r*a*d-i*c*d)+m*(-s*a*d-t*l*f+t*a*u+s*o*f-i*o*u+i*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],f=e[9],u=e[10],p=e[11],g=e[12],v=e[13],x=e[14],m=e[15],S=f*x*c-v*u*c+v*l*p-a*x*p-f*l*m+a*u*m,M=g*u*c-d*x*c-g*l*p+o*x*p+d*l*m-o*u*m,_=d*v*c-g*f*c+g*a*p-o*v*p-d*a*m+o*f*m,A=g*f*l-d*v*l-g*a*u+o*v*u+d*a*x-o*f*x,R=t*S+i*M+s*_+r*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/R;return e[0]=S*w,e[1]=(v*u*r-f*x*r-v*s*p+i*x*p+f*s*m-i*u*m)*w,e[2]=(a*x*r-v*l*r+v*s*c-i*x*c-a*s*m+i*l*m)*w,e[3]=(f*l*r-a*u*r-f*s*c+i*u*c+a*s*p-i*l*p)*w,e[4]=M*w,e[5]=(d*x*r-g*u*r+g*s*p-t*x*p-d*s*m+t*u*m)*w,e[6]=(g*l*r-o*x*r-g*s*c+t*x*c+o*s*m-t*l*m)*w,e[7]=(o*u*r-d*l*r+d*s*c-t*u*c-o*s*p+t*l*p)*w,e[8]=_*w,e[9]=(g*f*r-d*v*r-g*i*p+t*v*p+d*i*m-t*f*m)*w,e[10]=(o*v*r-g*a*r+g*i*c-t*v*c-o*i*m+t*a*m)*w,e[11]=(d*a*r-o*f*r-d*i*c+t*f*c+o*i*p-t*a*p)*w,e[12]=A*w,e[13]=(d*v*s-g*f*s+g*i*u-t*v*u-d*i*x+t*f*x)*w,e[14]=(g*a*s-o*v*s-g*i*l+t*v*l+o*i*x-t*a*x)*w,e[15]=(o*f*s-d*a*s+d*i*l-t*f*l-o*i*u+t*a*u)*w,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+i,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,d=o+o,f=a+a,u=r*c,p=r*d,g=r*f,v=o*d,x=o*f,m=a*f,S=l*c,M=l*d,_=l*f,A=i.x,R=i.y,w=i.z;return s[0]=(1-(v+m))*A,s[1]=(p+_)*A,s[2]=(g-M)*A,s[3]=0,s[4]=(p-_)*R,s[5]=(1-(u+m))*R,s[6]=(x+S)*R,s[7]=0,s[8]=(g+M)*w,s[9]=(x-S)*w,s[10]=(1-(u+v))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Is.set(s[0],s[1],s[2]).length();const o=Is.set(s[4],s[5],s[6]).length(),a=Is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Vn.copy(this);const c=1/r,d=1/o,f=1/a;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=d,Vn.elements[5]*=d,Vn.elements[6]*=d,Vn.elements[8]*=f,Vn.elements[9]*=f,Vn.elements[10]*=f,t.setFromRotationMatrix(Vn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ci,l=!1){const c=this.elements,d=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s);let g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===ci)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===tl)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ci,l=!1){const c=this.elements,d=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s);let g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===ci)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===tl)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Is=new N,Vn=new Pt,mx=new N(0,0,0),gx=new N(1,1,1),Di=new N,qo=new N,vn=new N,Zd=new Pt,jd=new As;class Qn{constructor(e=0,t=0,i=0,s=Qn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Zd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jd.setFromEuler(this),this.setFromQuaternion(jd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qn.DEFAULT_ORDER="XYZ";class nd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let xx=0;const Jd=new N,zs=new As,mi=new Pt,Yo=new N,Hr=new N,vx=new N,_x=new As,Qd=new N(1,0,0),ef=new N(0,1,0),tf=new N(0,0,1),nf={type:"added"},Mx={type:"removed"},ks={type:"childadded",child:null},Vl={type:"childremoved",child:null};class dn extends Lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const e=new N,t=new Qn,i=new As,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new et}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.multiply(zs),this}rotateOnWorldAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.premultiply(zs),this}rotateX(e){return this.rotateOnAxis(Qd,e)}rotateY(e){return this.rotateOnAxis(ef,e)}rotateZ(e){return this.rotateOnAxis(tf,e)}translateOnAxis(e,t){return Jd.copy(e).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qd,e)}translateY(e){return this.translateOnAxis(ef,e)}translateZ(e){return this.translateOnAxis(tf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yo.copy(e):Yo.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Hr,Yo,this.up):mi.lookAt(Yo,Hr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(mi),this.quaternion.premultiply(zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nf),ks.child=e,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mx),Vl.child=e,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nf),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,vx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,_x,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),f=o(e.shapes),u=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}dn.DEFAULT_UP=new N(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wn=new N,gi=new N,Wl=new N,xi=new N,Us=new N,Ns=new N,sf=new N,Xl=new N,ql=new N,Yl=new N,Kl=new Et,$l=new Et,Zl=new Et;class On{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Wn.subVectors(e,t),s.cross(Wn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Wn.subVectors(s,t),gi.subVectors(i,t),Wl.subVectors(e,t);const o=Wn.dot(Wn),a=Wn.dot(gi),l=Wn.dot(Wl),c=gi.dot(gi),d=gi.dot(Wl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,p=(c*l-a*d)*u,g=(o*d-a*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(o,xi.y),l.addScaledVector(a,xi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Kl.setScalar(0),$l.setScalar(0),Zl.setScalar(0),Kl.fromBufferAttribute(e,t),$l.fromBufferAttribute(e,i),Zl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Kl,r.x),o.addScaledVector($l,r.y),o.addScaledVector(Zl,r.z),o}static isFrontFacing(e,t,i,s){return Wn.subVectors(i,t),gi.subVectors(e,t),Wn.cross(gi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Wn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return On.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return On.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return On.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return On.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return On.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Us.subVectors(s,i),Ns.subVectors(r,i),Xl.subVectors(e,i);const l=Us.dot(Xl),c=Ns.dot(Xl);if(l<=0&&c<=0)return t.copy(i);ql.subVectors(e,s);const d=Us.dot(ql),f=Ns.dot(ql);if(d>=0&&f<=d)return t.copy(s);const u=l*f-d*c;if(u<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(i).addScaledVector(Us,o);Yl.subVectors(e,r);const p=Us.dot(Yl),g=Ns.dot(Yl);if(g>=0&&p<=g)return t.copy(r);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Ns,a);const x=d*g-p*f;if(x<=0&&f-d>=0&&p-g>=0)return sf.subVectors(r,s),a=(f-d)/(f-d+(p-g)),t.copy(s).addScaledVector(sf,a);const m=1/(x+v+u);return o=v*m,a=u*m,t.copy(i).addScaledVector(Us,o).addScaledVector(Ns,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Ko={h:0,s:0,l:0};function jl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class $e{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=dt.workingColorSpace){if(e=Qu(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=jl(o,r,e+1/3),this.g=jl(o,r,e),this.b=jl(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=An){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=An){const i=Wp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return dt.workingToColorSpace(Qt.copy(this),e),Math.round(je(Qt.r*255,0,255))*65536+Math.round(je(Qt.g*255,0,255))*256+Math.round(je(Qt.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Qt.copy(this),t);const i=Qt.r,s=Qt.g,r=Qt.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=d<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=An){dt.workingToColorSpace(Qt.copy(this),e);const t=Qt.r,i=Qt.g,s=Qt.b;return e!==An?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(Ko);const i=lo(Ii.h,Ko.h,t),s=lo(Ii.s,Ko.s,t),r=lo(Ii.l,Ko.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qt=new $e;$e.NAMES=Wp;let Sx=0;class Ir extends Lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=ur,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Lc,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ur&&(i.blending=this.blending),this.side!==Wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Pc&&(i.blendSrc=this.blendSrc),this.blendDst!==Lc&&(i.blendDst=this.blendDst),this.blendEquation!==ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Bn extends Ir{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Lp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nt=new N,$o=new Ue;let yx=0;class Pn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=xu,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$o.fromBufferAttribute(this,t),$o.applyMatrix3(e),this.setXY(t,$o.x,$o.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Yn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=xt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),s=xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xu&&(e.usage=this.usage),e}}class Xp extends Pn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class qp extends Pn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class lt extends Pn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Ex=0;const In=new Pt,Jl=new dn,Fs=new N,_n=new Yi,Or=new Yi,Xt=new N;class ht extends Lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gp(e)?qp:Xp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,i){return In.makeTranslation(e,t,i),this.applyMatrix4(In),this}scale(e,t,i){return In.makeScale(e,t,i),this.applyMatrix4(In),this}lookAt(e){return Jl.lookAt(e),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Or.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(_n.min,Or.min),_n.expandByPoint(Xt),Xt.addVectors(_n.max,Or.max),_n.expandByPoint(Xt)):(_n.expandByPoint(Or.min),_n.expandByPoint(Or.max))}_n.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Xt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Xt.fromBufferAttribute(a,c),l&&(Fs.fromBufferAttribute(e,c),Xt.add(Fs)),s=Math.max(s,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new N,l[D]=new N;const c=new N,d=new N,f=new N,u=new Ue,p=new Ue,g=new Ue,v=new N,x=new N;function m(D,T,E){c.fromBufferAttribute(i,D),d.fromBufferAttribute(i,T),f.fromBufferAttribute(i,E),u.fromBufferAttribute(r,D),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,E),d.sub(c),f.sub(c),p.sub(u),g.sub(u);const z=1/(p.x*g.y-g.x*p.y);isFinite(z)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(z),x.copy(f).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(z),a[D].add(v),a[T].add(v),a[E].add(v),l[D].add(x),l[T].add(x),l[E].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let D=0,T=S.length;D<T;++D){const E=S[D],z=E.start,H=E.count;for(let Y=z,K=z+H;Y<K;Y+=3)m(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}const M=new N,_=new N,A=new N,R=new N;function w(D){A.fromBufferAttribute(s,D),R.copy(A);const T=a[D];M.copy(T),M.sub(A.multiplyScalar(A.dot(T))).normalize(),_.crossVectors(R,T);const z=_.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,z)}for(let D=0,T=S.length;D<T;++D){const E=S[D],z=E.start,H=E.count;for(let Y=z,K=z+H;Y<K;Y+=3)w(e.getX(Y+0)),w(e.getX(Y+1)),w(e.getX(Y+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,d=new N,f=new N;if(e)for(let u=0,p=e.count;u<p;u+=3){const g=e.getX(u+0),v=e.getX(u+1),x=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,x),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,x),a.add(d),l.add(d),c.add(d),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,l){const c=a.array,d=a.itemSize,f=a.normalized,u=new c.constructor(l.length*d);let p=0,g=0;for(let v=0,x=l.length;v<x;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*d;for(let m=0;m<d;m++)u[g++]=c[p++]}return new Pn(u,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ht,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,f=c.length;d<f;d++){const u=c[d],p=e(u,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let f=0,u=c.length;f<u;f++){const p=c[f];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],f=r[c];for(let u=0,p=f.length;u<p;u++)d.push(f[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,d=o.length;c<d;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rf=new Pt,Ji=new td,Zo=new Dr,of=new N,jo=new N,Jo=new N,Qo=new N,Ql=new N,ea=new N,af=new N,ta=new N;class Ut extends dn{constructor(e=new ht,t=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){ea.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],f=r[l];d!==0&&(Ql.fromBufferAttribute(f,e),o?ea.addScaledVector(Ql,d):ea.addScaledVector(Ql.sub(t),d))}t.add(ea)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(r),Ji.copy(e.ray).recast(e.near),!(Zo.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Zo,of)===null||Ji.origin.distanceToSquared(of)>(e.far-e.near)**2))&&(rf.copy(r).invert(),Ji.copy(e.ray).applyMatrix4(rf),!(i.boundingBox!==null&&Ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const x=u[g],m=o[x.materialIndex],S=Math.max(x.start,p.start),M=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let _=S,A=M;_<A;_+=3){const R=a.getX(_),w=a.getX(_+1),D=a.getX(_+2);s=na(this,m,e,i,c,d,f,R,w,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let x=g,m=v;x<m;x+=3){const S=a.getX(x),M=a.getX(x+1),_=a.getX(x+2);s=na(this,o,e,i,c,d,f,S,M,_),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const x=u[g],m=o[x.materialIndex],S=Math.max(x.start,p.start),M=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let _=S,A=M;_<A;_+=3){const R=_,w=_+1,D=_+2;s=na(this,m,e,i,c,d,f,R,w,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let x=g,m=v;x<m;x+=3){const S=x,M=x+1,_=x+2;s=na(this,o,e,i,c,d,f,S,M,_),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}}function Tx(n,e,t,i,s,r,o,a){let l;if(e.side===un?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Wi,a),l===null)return null;ta.copy(a),ta.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ta);return c<t.near||c>t.far?null:{distance:c,point:ta.clone(),object:n}}function na(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,jo),n.getVertexPosition(l,Jo),n.getVertexPosition(c,Qo);const d=Tx(n,e,t,i,jo,Jo,Qo,af);if(d){const f=new N;On.getBarycoord(af,jo,Jo,Qo,f),s&&(d.uv=On.getInterpolatedAttribute(s,a,l,c,f,new Ue)),r&&(d.uv1=On.getInterpolatedAttribute(r,a,l,c,f,new Ue)),o&&(d.normal=On.getInterpolatedAttribute(o,a,l,c,f,new N),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new N,materialIndex:0};On.getNormal(jo,Jo,Qo,u.normal),d.face=u,d.barycoord=f}return d}class Do extends ht{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],f=[];let u=0,p=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function g(v,x,m,S,M,_,A,R,w,D,T){const E=_/w,z=A/D,H=_/2,Y=A/2,K=R/2,Q=w+1,$=D+1;let k=0,P=0;const O=new N;for(let W=0;W<$;W++){const ie=W*z-Y;for(let xe=0;xe<Q;xe++){const we=xe*E-H;O[v]=we*S,O[x]=ie*M,O[m]=K,c.push(O.x,O.y,O.z),O[v]=0,O[x]=0,O[m]=R>0?1:-1,d.push(O.x,O.y,O.z),f.push(xe/w),f.push(1-W/D),k+=1}}for(let W=0;W<D;W++)for(let ie=0;ie<w;ie++){const xe=u+ie+Q*W,we=u+ie+Q*(W+1),Xe=u+(ie+1)+Q*(W+1),Ne=u+(ie+1)+Q*W;l.push(xe,we,Ne),l.push(we,Xe,Ne),P+=6}a.addGroup(p,P,T),p+=P,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Do(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Er(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function rn(n){const e={};for(let t=0;t<n.length;t++){const i=Er(n[t]);for(const s in i)e[s]=i[s]}return e}function bx(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Yp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const Tr={clone:Er,merge:rn};var Ax=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class cn extends Ir{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ax,this.fragmentShader=Rx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Er(e.uniforms),this.uniformsGroups=bx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Kp extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zi=new N,lf=new Ue,cf=new Ue;class Fn extends Kp{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=So*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return So*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,lf,cf),t.subVectors(cf,lf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ao*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Hs=-90,Os=1;class Cx extends dn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Fn(Hs,Os,e,t);s.layers=this.layers,this.add(s);const r=new Fn(Hs,Os,e,t);r.layers=this.layers,this.add(r);const o=new Fn(Hs,Os,e,t);o.layers=this.layers,this.add(o);const a=new Fn(Hs,Os,e,t);a.layers=this.layers,this.add(a);const l=new Fn(Hs,Os,e,t);l.layers=this.layers,this.add(l);const c=new Fn(Hs,Os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===tl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,d),e.setRenderTarget(f,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class $p extends tn{constructor(e=[],t=Mr,i,s,r,o,a,l,c,d){super(e,t,i,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class wx extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new $p(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Do(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:Er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:Ei});r.uniforms.tEquirect.value=t;const o=new Ut(s,r),a=t.minFilter;return t.minFilter===ls&&(t.minFilter=li),new Cx(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}class cs extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Px={type:"move"};class ec{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const x=t.getJointPose(v,i),m=this._getHandJoint(c,v);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}const d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=d.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Px)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new cs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class id{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=i}clone(){return new id(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Lx extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Zp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xu,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const sn=new N;class ui{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Yn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=xt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Yn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),s=xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ui(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class jp extends Ir{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Bs;const Br=new N,Gs=new N,Vs=new N,Ws=new Ue,Gr=new Ue,Jp=new Pt,ia=new N,Vr=new N,sa=new N,uf=new Ue,tc=new Ue,df=new Ue;class Dx extends dn{constructor(e=new jp){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new ht;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Zp(t,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new ui(i,3,0,!1)),Bs.setAttribute("uv",new ui(i,2,3,!1))}this.geometry=Bs,this.material=e,this.center=new Ue(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),Jp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Vs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;ra(ia.set(-.5,-.5,0),Vs,o,Gs,s,r),ra(Vr.set(.5,-.5,0),Vs,o,Gs,s,r),ra(sa.set(.5,.5,0),Vs,o,Gs,s,r),uf.set(0,0),tc.set(1,0),df.set(1,1);let a=e.ray.intersectTriangle(ia,Vr,sa,!1,Br);if(a===null&&(ra(Vr.set(-.5,.5,0),Vs,o,Gs,s,r),tc.set(0,1),a=e.ray.intersectTriangle(ia,sa,Vr,!1,Br),a===null))return;const l=e.ray.origin.distanceTo(Br);l<e.near||l>e.far||t.push({distance:l,point:Br.clone(),uv:On.getInterpolation(Br,ia,Vr,sa,uf,tc,df,new Ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ra(n,e,t,i,s,r){Ws.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Gr.x=r*Ws.x-s*Ws.y,Gr.y=s*Ws.x+r*Ws.y):Gr.copy(Ws),n.copy(e),n.x+=Gr.x,n.y+=Gr.y,n.applyMatrix4(Jp)}const nc=new N,Ix=new N,zx=new et;class Fi{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=nc.subVectors(i,t).cross(Ix.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(nc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||zx.getNormalMatrix(e),s=this.coplanarPoint(nc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qi=new Dr,kx=new Ue(.5,.5),oa=new N;class Qp{constructor(e=new Fi,t=new Fi,i=new Fi,s=new Fi,r=new Fi,o=new Fi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ci,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],d=r[4],f=r[5],u=r[6],p=r[7],g=r[8],v=r[9],x=r[10],m=r[11],S=r[12],M=r[13],_=r[14],A=r[15];if(s[0].setComponents(c-o,p-d,m-g,A-S).normalize(),s[1].setComponents(c+o,p+d,m+g,A+S).normalize(),s[2].setComponents(c+a,p+f,m+v,A+M).normalize(),s[3].setComponents(c-a,p-f,m-v,A-M).normalize(),i)s[4].setComponents(l,u,x,_).normalize(),s[5].setComponents(c-l,p-u,m-x,A-_).normalize();else if(s[4].setComponents(c-l,p-u,m-x,A-_).normalize(),t===ci)s[5].setComponents(c+l,p+u,m+x,A+_).normalize();else if(t===tl)s[5].setComponents(l,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){Qi.center.set(0,0,0);const t=kx.distanceTo(e.center);return Qi.radius=.7071067811865476+t,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(oa.x=s.normal.x>0?e.max.x:e.min.x,oa.y=s.normal.y>0?e.max.y:e.min.y,oa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sd extends Ir{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const il=new N,sl=new N,ff=new Pt,Wr=new td,aa=new Dr,ic=new N,hf=new N;class Ux extends dn{constructor(e=new ht,t=new sd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)il.fromBufferAttribute(t,s-1),sl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=il.distanceTo(sl);e.setAttribute("lineDistance",new lt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,e.ray.intersectsSphere(aa)===!1)return;ff.copy(s).invert(),Wr.copy(e.ray).applyMatrix4(ff);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=p,x=g-1;v<x;v+=c){const m=d.getX(v),S=d.getX(v+1),M=la(this,e,Wr,l,m,S,v);M&&t.push(M)}if(this.isLineLoop){const v=d.getX(g-1),x=d.getX(p),m=la(this,e,Wr,l,v,x,g-1);m&&t.push(m)}}else{const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=p,x=g-1;v<x;v+=c){const m=la(this,e,Wr,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){const v=la(this,e,Wr,l,g-1,p,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function la(n,e,t,i,s,r,o){const a=n.geometry.attributes.position;if(il.fromBufferAttribute(a,s),sl.fromBufferAttribute(a,r),t.distanceSqToSegment(il,sl,ic,hf)>i)return;ic.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(ic);if(!(c<e.near||c>e.far))return{distance:c,point:hf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const pf=new N,mf=new N;class em extends Ux{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)pf.fromBufferAttribute(t,s),mf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+pf.distanceTo(mf);e.setAttribute("lineDistance",new lt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class gf extends tn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Cn,this.minFilter=Cn,this.generateMipmaps=!1,this.needsUpdate=!0}}class Nx extends tn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class tm extends tn{constructor(e,t,i=ys,s,r,o,a=Cn,l=Cn,c,d=_o,f=1){if(d!==_o&&d!==Mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,s,r,o,a,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ed(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class nm extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class rd extends ht{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],f=[],u=[],p=[];let g=0;const v=[],x=i/2;let m=0;S(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new lt(f,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(p,2));function S(){const _=new N,A=new N;let R=0;const w=(t-e)/i;for(let D=0;D<=r;D++){const T=[],E=D/r,z=E*(t-e)+e;for(let H=0;H<=s;H++){const Y=H/s,K=Y*l+a,Q=Math.sin(K),$=Math.cos(K);A.x=z*Q,A.y=-E*i+x,A.z=z*$,f.push(A.x,A.y,A.z),_.set(Q,w,$).normalize(),u.push(_.x,_.y,_.z),p.push(Y,1-E),T.push(g++)}v.push(T)}for(let D=0;D<s;D++)for(let T=0;T<r;T++){const E=v[T][D],z=v[T+1][D],H=v[T+1][D+1],Y=v[T][D+1];(e>0||T!==0)&&(d.push(E,z,Y),R+=3),(t>0||T!==r-1)&&(d.push(z,H,Y),R+=3)}c.addGroup(m,R,0),m+=R}function M(_){const A=g,R=new Ue,w=new N;let D=0;const T=_===!0?e:t,E=_===!0?1:-1;for(let H=1;H<=s;H++)f.push(0,x*E,0),u.push(0,E,0),p.push(.5,.5),g++;const z=g;for(let H=0;H<=s;H++){const K=H/s*l+a,Q=Math.cos(K),$=Math.sin(K);w.x=T*$,w.y=x*E,w.z=T*Q,f.push(w.x,w.y,w.z),u.push(0,E,0),R.x=Q*.5+.5,R.y=$*.5*E+.5,p.push(R.x,R.y),g++}for(let H=0;H<s;H++){const Y=A+H,K=z+H;_===!0?d.push(K,K+1,Y):d.push(K+1,K,Y),D+=3}c.addGroup(m,D,_===!0?1:2),m+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rd(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class od extends rd{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new od(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Io extends ht{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,d=l+1,f=e/a,u=t/l,p=[],g=[],v=[],x=[];for(let m=0;m<d;m++){const S=m*u-o;for(let M=0;M<c;M++){const _=M*f-r;g.push(_,-S,0),v.push(0,0,1),x.push(M/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){const M=S+c*m,_=S+c*(m+1),A=S+1+c*(m+1),R=S+1+c*m;p.push(M,_,R),p.push(_,A,R)}this.setIndex(p),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Io(e.width,e.height,e.widthSegments,e.heightSegments)}}class ad extends ht{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const d=[],f=new N,u=new N,p=[],g=[],v=[],x=[];for(let m=0;m<=i;m++){const S=[],M=m/i;let _=0;m===0&&o===0?_=.5/t:m===i&&l===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){const R=A/t;f.x=-e*Math.cos(s+R*r)*Math.sin(o+M*a),f.y=e*Math.cos(o+M*a),f.z=e*Math.sin(s+R*r)*Math.sin(o+M*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),x.push(R+_,1-M),S.push(c++)}d.push(S)}for(let m=0;m<i;m++)for(let S=0;S<t;S++){const M=d[m][S+1],_=d[m][S],A=d[m+1][S],R=d[m+1][S+1];(m!==0||o>0)&&p.push(M,_,R),(m!==i-1||l<Math.PI)&&p.push(_,A,R)}this.setIndex(p),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ad(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Fx extends ht{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],i=new Set,s=new N,r=new N;if(e.index!==null){const o=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,d=l.length;c<d;++c){const f=l[c],u=f.start,p=f.count;for(let g=u,v=u+p;g<v;g+=3)for(let x=0;x<3;x++){const m=a.getX(g+x),S=a.getX(g+(x+1)%3);s.fromBufferAttribute(o,m),r.fromBufferAttribute(o,S),xf(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){const d=3*a+c,f=3*a+(c+1)%3;s.fromBufferAttribute(o,d),r.fromBufferAttribute(o,f),xf(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new lt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function xf(n,e,t){const i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}class Hx extends Ir{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ox extends Ir{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class im extends Kp{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Bx extends ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Gx extends Fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Vx{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class vu extends Zp{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const vf=new Pt;class Wx{constructor(e,t,i=0,s=1/0){this.ray=new td(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new nd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return vf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vf),this}intersectObject(e,t=!0,i=[]){return _u(e,this,i,t),i.sort(_f),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)_u(e[s],this,i,t);return i.sort(_f),i}}function _f(n,e){return n.distance-e.distance}function _u(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)_u(r[o],e,t,!0)}}const Mf=new N,ca=new N,Xs=new N,qs=new N,sc=new N,Xx=new N,qx=new N;class Yx{constructor(e=new N,t=new N){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Mf.subVectors(e,this.start),ca.subVectors(this.end,this.start);const i=ca.dot(ca);let r=ca.dot(Mf)/i;return t&&(r=je(r,0,1)),r}closestPointToPoint(e,t,i){const s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=Xx,i=qx){const s=10000000000000001e-32;let r,o;const a=this.start,l=e.start,c=this.end,d=e.end;Xs.subVectors(c,a),qs.subVectors(d,l),sc.subVectors(a,l);const f=Xs.dot(Xs),u=qs.dot(qs),p=qs.dot(sc);if(f<=s&&u<=s)return t.copy(a),i.copy(l),t.sub(i),t.dot(t);if(f<=s)r=0,o=p/u,o=je(o,0,1);else{const g=Xs.dot(sc);if(u<=s)o=0,r=je(-g/f,0,1);else{const v=Xs.dot(qs),x=f*u-v*v;x!==0?r=je((v*p-g*u)/x,0,1):r=0,o=(v*r+p)/u,o<0?(o=0,r=je(-g/f,0,1)):o>1&&(o=1,r=je((v-g)/f,0,1))}}return t.copy(a).add(Xs.multiplyScalar(r)),i.copy(l).add(qs.multiplyScalar(o)),t.sub(i),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class Kx extends em{constructor(e=10,t=10,i=4473924,s=8947848){i=new $e(i),s=new $e(s);const r=t/2,o=e/t,a=e/2,l=[],c=[];for(let u=0,p=0,g=-a;u<=t;u++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);const v=u===r?i:s;v.toArray(c,p),p+=3,v.toArray(c,p),p+=3,v.toArray(c,p),p+=3,v.toArray(c,p),p+=3}const d=new ht;d.setAttribute("position",new lt(l,3)),d.setAttribute("color",new lt(c,3));const f=new sd({vertexColors:!0,toneMapped:!1});super(d,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function Sf(n,e,t,i){const s=$x(i);switch(t){case Np:return n*e;case Hp:return n*e/s.components*s.byteLength;case Zu:return n*e/s.components*s.byteLength;case Op:return n*e*2/s.components*s.byteLength;case ju:return n*e*2/s.components*s.byteLength;case Fp:return n*e*3/s.components*s.byteLength;case Kn:return n*e*4/s.components*s.byteLength;case Ju:return n*e*4/s.components*s.byteLength;case ka:case Ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Na:case Fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wc:case qc:return Math.max(n,16)*Math.max(e,8)/4;case Vc:case Xc:return Math.max(n,8)*Math.max(e,8)/2;case Yc:case Kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case eu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case tu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case iu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case su:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ru:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ou:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case au:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case lu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case cu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case uu:case du:case fu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case hu:case pu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case mu:case gu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $x(n){switch(n){case Jn:case Ip:return{byteLength:1,components:1};case xo:case zp:case Ti:return{byteLength:2,components:1};case Ku:case $u:return{byteLength:2,components:4};case ys:case Yu:case yi:return{byteLength:4,components:1};case kp:case Up:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qu);function sm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Zx(n){const e=new WeakMap;function t(a,l){const c=a.array,d=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const d=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,d);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){const g=f[u],v=f[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){const v=f[p];n.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var jx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jx=`#ifdef USE_ALPHAHASH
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
#endif`,Qx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ev=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iv=`#ifdef USE_AOMAP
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
#endif`,sv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rv=`#ifdef USE_BATCHING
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
#endif`,ov=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,av=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uv=`#ifdef USE_IRIDESCENCE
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
#endif`,dv=`#ifdef USE_BUMPMAP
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
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_v=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mv=`#define PI 3.141592653589793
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
} // validated`,Sv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yv=`vec3 transformedNormal = objectNormal;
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
#endif`,Ev=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Av=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wv=`#ifdef USE_ENVMAP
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
#endif`,Pv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iv=`#ifdef USE_ENVMAP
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
#endif`,zv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fv=`#ifdef USE_GRADIENTMAP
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
}`,Hv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gv=`uniform bool receiveShadow;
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
#endif`,Vv=`#ifdef USE_ENVMAP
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
#endif`,Wv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kv=`PhysicalMaterial material;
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
#endif`,$v=`struct PhysicalMaterial {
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
}`,Zv=`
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
#endif`,jv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o_=`#if defined( USE_POINTS_UV )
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
#endif`,a_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f_=`#ifdef USE_MORPHTARGETS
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
#endif`,h_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,__=`#ifdef USE_NORMALMAP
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
#endif`,M_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k_=`float getShadowMask() {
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
}`,U_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N_=`#ifdef USE_SKINNING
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
#endif`,F_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H_=`#ifdef USE_SKINNING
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
#endif`,O_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W_=`#ifdef USE_TRANSMISSION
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
#endif`,X_=`#ifdef USE_TRANSMISSION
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Z_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j_=`uniform sampler2D t2D;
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
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nM=`#include <common>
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
}`,iM=`#if DEPTH_PACKING == 3200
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
}`,sM=`#define DISTANCE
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
}`,rM=`#define DISTANCE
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
}`,oM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lM=`uniform float scale;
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
}`,cM=`uniform vec3 diffuse;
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
}`,uM=`#include <common>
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
}`,dM=`uniform vec3 diffuse;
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
}`,fM=`#define LAMBERT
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
}`,hM=`#define LAMBERT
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
}`,pM=`#define MATCAP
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
}`,mM=`#define MATCAP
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
}`,gM=`#define NORMAL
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
}`,xM=`#define NORMAL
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
}`,vM=`#define PHONG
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
}`,_M=`#define PHONG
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
}`,MM=`#define STANDARD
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
}`,SM=`#define STANDARD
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
}`,yM=`#define TOON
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
}`,EM=`#define TOON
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
}`,TM=`uniform float size;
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
}`,bM=`uniform vec3 diffuse;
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
}`,AM=`#include <common>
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
}`,RM=`uniform vec3 color;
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
}`,CM=`uniform float rotation;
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
}`,wM=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:jx,alphahash_pars_fragment:Jx,alphamap_fragment:Qx,alphamap_pars_fragment:ev,alphatest_fragment:tv,alphatest_pars_fragment:nv,aomap_fragment:iv,aomap_pars_fragment:sv,batching_pars_vertex:rv,batching_vertex:ov,begin_vertex:av,beginnormal_vertex:lv,bsdfs:cv,iridescence_fragment:uv,bumpmap_pars_fragment:dv,clipping_planes_fragment:fv,clipping_planes_pars_fragment:hv,clipping_planes_pars_vertex:pv,clipping_planes_vertex:mv,color_fragment:gv,color_pars_fragment:xv,color_pars_vertex:vv,color_vertex:_v,common:Mv,cube_uv_reflection_fragment:Sv,defaultnormal_vertex:yv,displacementmap_pars_vertex:Ev,displacementmap_vertex:Tv,emissivemap_fragment:bv,emissivemap_pars_fragment:Av,colorspace_fragment:Rv,colorspace_pars_fragment:Cv,envmap_fragment:wv,envmap_common_pars_fragment:Pv,envmap_pars_fragment:Lv,envmap_pars_vertex:Dv,envmap_physical_pars_fragment:Vv,envmap_vertex:Iv,fog_vertex:zv,fog_pars_vertex:kv,fog_fragment:Uv,fog_pars_fragment:Nv,gradientmap_pars_fragment:Fv,lightmap_pars_fragment:Hv,lights_lambert_fragment:Ov,lights_lambert_pars_fragment:Bv,lights_pars_begin:Gv,lights_toon_fragment:Wv,lights_toon_pars_fragment:Xv,lights_phong_fragment:qv,lights_phong_pars_fragment:Yv,lights_physical_fragment:Kv,lights_physical_pars_fragment:$v,lights_fragment_begin:Zv,lights_fragment_maps:jv,lights_fragment_end:Jv,logdepthbuf_fragment:Qv,logdepthbuf_pars_fragment:e_,logdepthbuf_pars_vertex:t_,logdepthbuf_vertex:n_,map_fragment:i_,map_pars_fragment:s_,map_particle_fragment:r_,map_particle_pars_fragment:o_,metalnessmap_fragment:a_,metalnessmap_pars_fragment:l_,morphinstance_vertex:c_,morphcolor_vertex:u_,morphnormal_vertex:d_,morphtarget_pars_vertex:f_,morphtarget_vertex:h_,normal_fragment_begin:p_,normal_fragment_maps:m_,normal_pars_fragment:g_,normal_pars_vertex:x_,normal_vertex:v_,normalmap_pars_fragment:__,clearcoat_normal_fragment_begin:M_,clearcoat_normal_fragment_maps:S_,clearcoat_pars_fragment:y_,iridescence_pars_fragment:E_,opaque_fragment:T_,packing:b_,premultiplied_alpha_fragment:A_,project_vertex:R_,dithering_fragment:C_,dithering_pars_fragment:w_,roughnessmap_fragment:P_,roughnessmap_pars_fragment:L_,shadowmap_pars_fragment:D_,shadowmap_pars_vertex:I_,shadowmap_vertex:z_,shadowmask_pars_fragment:k_,skinbase_vertex:U_,skinning_pars_vertex:N_,skinning_vertex:F_,skinnormal_vertex:H_,specularmap_fragment:O_,specularmap_pars_fragment:B_,tonemapping_fragment:G_,tonemapping_pars_fragment:V_,transmission_fragment:W_,transmission_pars_fragment:X_,uv_pars_fragment:q_,uv_pars_vertex:Y_,uv_vertex:K_,worldpos_vertex:$_,background_vert:Z_,background_frag:j_,backgroundCube_vert:J_,backgroundCube_frag:Q_,cube_vert:eM,cube_frag:tM,depth_vert:nM,depth_frag:iM,distanceRGBA_vert:sM,distanceRGBA_frag:rM,equirect_vert:oM,equirect_frag:aM,linedashed_vert:lM,linedashed_frag:cM,meshbasic_vert:uM,meshbasic_frag:dM,meshlambert_vert:fM,meshlambert_frag:hM,meshmatcap_vert:pM,meshmatcap_frag:mM,meshnormal_vert:gM,meshnormal_frag:xM,meshphong_vert:vM,meshphong_frag:_M,meshphysical_vert:MM,meshphysical_frag:SM,meshtoon_vert:yM,meshtoon_frag:EM,points_vert:TM,points_frag:bM,shadow_vert:AM,shadow_frag:RM,sprite_vert:CM,sprite_frag:wM},ge={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},mn={basic:{uniforms:rn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:rn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new $e(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:rn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:rn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:rn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new $e(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:rn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:rn([ge.points,ge.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:rn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:rn([ge.common,ge.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:rn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:rn([ge.sprite,ge.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:rn([ge.common,ge.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:rn([ge.lights,ge.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};mn.physical={uniforms:rn([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const ua={r:0,b:0,g:0},es=new Qn,PM=new Pt;function LM(n,e,t,i,s,r,o){const a=new $e(0);let l=r===!0?0:1,c,d,f=null,u=0,p=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function v(M){let _=!1;const A=g(M);A===null?m(a,l):A&&A.isColor&&(m(A,1),_=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(M,_){const A=g(_);A&&(A.isCubeTexture||A.mapping===Sl)?(d===void 0&&(d=new Ut(new Do(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Er(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,w,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),es.copy(_.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(PM.makeRotationFromEuler(es)),d.material.toneMapped=dt.getTransfer(A.colorSpace)!==_t,(f!==A||u!==A.version||p!==n.toneMapping)&&(d.material.needsUpdate=!0,f=A,u=A.version,p=n.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Ut(new Io(2,2),new cn({name:"BackgroundMaterial",uniforms:Er(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=dt.getTransfer(A.colorSpace)!==_t,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||u!==A.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=A,u=A.version,p=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,_){M.getRGB(ua,Yp(n)),i.buffers.color.setClear(ua.r,ua.g,ua.b,_,o)}function S(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(a,l)},render:v,addToRenderList:x,dispose:S}}function DM(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(E,z,H,Y,K){let Q=!1;const $=f(Y,H,z);r!==$&&(r=$,c(r.object)),Q=p(E,Y,H,K),Q&&g(E,Y,H,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,_(E,z,H,Y),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function d(E){return n.deleteVertexArray(E)}function f(E,z,H){const Y=H.wireframe===!0;let K=i[E.id];K===void 0&&(K={},i[E.id]=K);let Q=K[z.id];Q===void 0&&(Q={},K[z.id]=Q);let $=Q[Y];return $===void 0&&($=u(l()),Q[Y]=$),$}function u(E){const z=[],H=[],Y=[];for(let K=0;K<t;K++)z[K]=0,H[K]=0,Y[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:H,attributeDivisors:Y,object:E,attributes:{},index:null}}function p(E,z,H,Y){const K=r.attributes,Q=z.attributes;let $=0;const k=H.getAttributes();for(const P in k)if(k[P].location>=0){const W=K[P];let ie=Q[P];if(ie===void 0&&(P==="instanceMatrix"&&E.instanceMatrix&&(ie=E.instanceMatrix),P==="instanceColor"&&E.instanceColor&&(ie=E.instanceColor)),W===void 0||W.attribute!==ie||ie&&W.data!==ie.data)return!0;$++}return r.attributesNum!==$||r.index!==Y}function g(E,z,H,Y){const K={},Q=z.attributes;let $=0;const k=H.getAttributes();for(const P in k)if(k[P].location>=0){let W=Q[P];W===void 0&&(P==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),P==="instanceColor"&&E.instanceColor&&(W=E.instanceColor));const ie={};ie.attribute=W,W&&W.data&&(ie.data=W.data),K[P]=ie,$++}r.attributes=K,r.attributesNum=$,r.index=Y}function v(){const E=r.newAttributes;for(let z=0,H=E.length;z<H;z++)E[z]=0}function x(E){m(E,0)}function m(E,z){const H=r.newAttributes,Y=r.enabledAttributes,K=r.attributeDivisors;H[E]=1,Y[E]===0&&(n.enableVertexAttribArray(E),Y[E]=1),K[E]!==z&&(n.vertexAttribDivisor(E,z),K[E]=z)}function S(){const E=r.newAttributes,z=r.enabledAttributes;for(let H=0,Y=z.length;H<Y;H++)z[H]!==E[H]&&(n.disableVertexAttribArray(H),z[H]=0)}function M(E,z,H,Y,K,Q,$){$===!0?n.vertexAttribIPointer(E,z,H,K,Q):n.vertexAttribPointer(E,z,H,Y,K,Q)}function _(E,z,H,Y){v();const K=Y.attributes,Q=H.getAttributes(),$=z.defaultAttributeValues;for(const k in Q){const P=Q[k];if(P.location>=0){let O=K[k];if(O===void 0&&(k==="instanceMatrix"&&E.instanceMatrix&&(O=E.instanceMatrix),k==="instanceColor"&&E.instanceColor&&(O=E.instanceColor)),O!==void 0){const W=O.normalized,ie=O.itemSize,xe=e.get(O);if(xe===void 0)continue;const we=xe.buffer,Xe=xe.type,Ne=xe.bytesPerElement,Z=Xe===n.INT||Xe===n.UNSIGNED_INT||O.gpuType===Yu;if(O.isInterleavedBufferAttribute){const ne=O.data,_e=ne.stride,Le=O.offset;if(ne.isInstancedInterleavedBuffer){for(let Te=0;Te<P.locationSize;Te++)m(P.location+Te,ne.meshPerAttribute);E.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Te=0;Te<P.locationSize;Te++)x(P.location+Te);n.bindBuffer(n.ARRAY_BUFFER,we);for(let Te=0;Te<P.locationSize;Te++)M(P.location+Te,ie/P.locationSize,Xe,W,_e*Ne,(Le+ie/P.locationSize*Te)*Ne,Z)}else{if(O.isInstancedBufferAttribute){for(let ne=0;ne<P.locationSize;ne++)m(P.location+ne,O.meshPerAttribute);E.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ne=0;ne<P.locationSize;ne++)x(P.location+ne);n.bindBuffer(n.ARRAY_BUFFER,we);for(let ne=0;ne<P.locationSize;ne++)M(P.location+ne,ie/P.locationSize,Xe,W,ie*Ne,ie/P.locationSize*ne*Ne,Z)}}else if($!==void 0){const W=$[k];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(P.location,W);break;case 3:n.vertexAttrib3fv(P.location,W);break;case 4:n.vertexAttrib4fv(P.location,W);break;default:n.vertexAttrib1fv(P.location,W)}}}}S()}function A(){D();for(const E in i){const z=i[E];for(const H in z){const Y=z[H];for(const K in Y)d(Y[K].object),delete Y[K];delete z[H]}delete i[E]}}function R(E){if(i[E.id]===void 0)return;const z=i[E.id];for(const H in z){const Y=z[H];for(const K in Y)d(Y[K].object),delete Y[K];delete z[H]}delete i[E.id]}function w(E){for(const z in i){const H=i[z];if(H[E.id]===void 0)continue;const Y=H[E.id];for(const K in Y)d(Y[K].object),delete Y[K];delete H[E.id]}}function D(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:x,disableUnusedAttributes:S}}function IM(n,e,t){let i;function s(c){i=c}function r(c,d){n.drawArrays(i,c,d),t.update(d,i,1)}function o(c,d,f){f!==0&&(n.drawArraysInstanced(i,c,d,f),t.update(d,i,f))}function a(c,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,f);let p=0;for(let g=0;g<f;g++)p+=d[g];t.update(p,i,1)}function l(c,d,f,u){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],d[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,d,0,u,0,f);let g=0;for(let v=0;v<f;v++)g+=d[v]*u[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function zM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Kn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const D=w===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Jn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==yi&&!D)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:A,maxSamples:R}}function kM(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Fi,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=d(f,u,0)},this.setState=function(f,u,p){const g=f.clippingPlanes,v=f.clipIntersection,x=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||r&&!x)r?d(null):c();else{const S=r?0:i,M=S*4;let _=m.clippingState||null;l.value=_,_=d(g,u,M,p);for(let A=0;A!==M;++A)_[A]=t[A];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,u,p,g){const v=f!==null?f.length:0;let x=null;if(v!==0){if(x=l.value,g!==!0||x===null){const m=p+v*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<m)&&(x=new Float32Array(m));for(let M=0,_=p;M!==v;++M,_+=4)o.copy(f[M]).applyMatrix4(S,a),o.normal.toArray(x,_),x[_+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function UM(n){let e=new WeakMap;function t(o,a){return a===Hc?o.mapping=Mr:a===Oc&&(o.mapping=Sr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Hc||a===Oc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new wx(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const er=4,yf=[.125,.215,.35,.446,.526,.582],rs=20,rc=new im,Ef=new $e;let oc=null,ac=0,lc=0,cc=!1;const is=(1+Math.sqrt(5))/2,Ys=1/is,Tf=[new N(-is,Ys,0),new N(is,Ys,0),new N(-Ys,0,is),new N(Ys,0,is),new N(0,is,-Ys),new N(0,is,Ys),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],NM=new N;class bf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=NM}=r;oc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(oc,ac,lc),this._renderer.xr.enabled=cc,e.scissorTest=!1,da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mr||e.mapping===Sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),oc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:li,minFilter:li,generateMipmaps:!1,type:Ti,format:Kn,colorSpace:yr,depthBuffer:!1},s=Af(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Af(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=FM(r)),this._blurMaterial=HM(r,e,t)}return s}_compileMaterial(e){const t=new Ut(this._lodPlanes[0],e);this._renderer.compile(t,rc)}_sceneToCubeUV(e,t,i,s,r){const l=new Fn(90,1,t,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(Ef),f.toneMapping=Vi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const v=new Bn({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),x=new Ut(new Do,v);let m=!1;const S=e.background;S?S.isColor&&(v.color.copy(S),e.background=null,m=!0):(v.color.copy(Ef),m=!0);for(let M=0;M<6;M++){const _=M%3;_===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[M],r.y,r.z)):_===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[M]));const A=this._cubeSize;da(s,_*A,M>2?A:0,A,A),f.setRenderTarget(s),m&&f.render(x,l),f.render(e,l)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=p,f.autoClear=u,e.background=S}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Mr||e.mapping===Sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;da(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,rc)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Tf[(s-r-1)%Tf.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new Ut(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*rs-1),v=r/g,x=isFinite(r)?1+Math.floor(d*v):rs;x>rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${rs}`);const m=[];let S=0;for(let w=0;w<rs;++w){const D=w/v,T=Math.exp(-D*D/2);m.push(T),w===0?S+=T:w<x&&(S+=2*T)}for(let w=0;w<m.length;w++)m[w]=m[w]/S;u.envMap.value=e.texture,u.samples.value=x,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-i;const _=this._sizeLods[s],A=3*_*(s>M-er?s-M+er:0),R=4*(this._cubeSize-_);da(t,A,R,3*_,2*_),l.setRenderTarget(t),l.render(f,rc)}}function FM(n){const e=[],t=[],i=[];let s=n;const r=n-er+1+yf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-er?l=yf[o-n+er-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),d=-c,f=1+c,u=[d,d,f,d,f,f,d,d,f,f,d,f],p=6,g=6,v=3,x=2,m=1,S=new Float32Array(v*g*p),M=new Float32Array(x*g*p),_=new Float32Array(m*g*p);for(let R=0;R<p;R++){const w=R%3*2/3-1,D=R>2?0:-1,T=[w,D,0,w+2/3,D,0,w+2/3,D+1,0,w,D,0,w+2/3,D+1,0,w,D+1,0];S.set(T,v*g*R),M.set(u,x*g*R);const E=[R,R,R,R,R,R];_.set(E,m*g*R)}const A=new ht;A.setAttribute("position",new Pn(S,v)),A.setAttribute("uv",new Pn(M,x)),A.setAttribute("faceIndex",new Pn(_,m)),e.push(A),s>er&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Af(n,e,t){const i=new wn(n,e,t);return i.texture.mapping=Sl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function da(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function HM(n,e,t){const i=new Float32Array(rs),s=new N(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ld(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Rf(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ld(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Cf(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ld(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function ld(){return`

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
	`}function OM(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Hc||l===Oc,d=l===Mr||l===Sr;if(c||d){let f=e.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new bf(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return c&&p&&p.height>0||d&&p&&s(p)?(t===null&&(t=new bf(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function BM(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&yo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function GM(n,e,t,i){const s={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];const p=r.get(u);p&&(e.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(f){const u=f.attributes;for(const p in u)e.update(u[p],n.ARRAY_BUFFER)}function c(f){const u=[],p=f.index,g=f.attributes.position;let v=0;if(p!==null){const S=p.array;v=p.version;for(let M=0,_=S.length;M<_;M+=3){const A=S[M+0],R=S[M+1],w=S[M+2];u.push(A,R,R,w,w,A)}}else if(g!==void 0){const S=g.array;v=g.version;for(let M=0,_=S.length/3-1;M<_;M+=3){const A=M+0,R=M+1,w=M+2;u.push(A,R,R,w,w,A)}}else return;const x=new(Gp(u)?qp:Xp)(u,1);x.version=v;const m=r.get(f);m&&e.remove(m),r.set(f,x)}function d(f){const u=r.get(f);if(u){const p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:d}}function VM(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){n.drawElements(i,p,r,u*o),t.update(p,i,1)}function c(u,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,u*o,g),t.update(p,i,g))}function d(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,g);let x=0;for(let m=0;m<g;m++)x+=p[m];t.update(x,i,1)}function f(u,p,g,v){if(g===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<u.length;m++)c(u[m]/o,p[m],v[m]);else{x.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,v,0,g);let m=0;for(let S=0;S<g;S++)m+=p[S]*v[S];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function WM(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function XM(n,e,t){const i=new WeakMap,s=new Et;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0;let u=i.get(a);if(u===void 0||u.count!==f){let T=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let M=0;p===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let _=a.attributes.position.count*M,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const R=new Float32Array(_*A*4*f),w=new Vp(R,_,A,f);w.type=yi,w.needsUpdate=!0;const D=M*4;for(let E=0;E<f;E++){const z=x[E],H=m[E],Y=S[E],K=_*A*4*E;for(let Q=0;Q<z.count;Q++){const $=Q*D;p===!0&&(s.fromBufferAttribute(z,Q),R[K+$+0]=s.x,R[K+$+1]=s.y,R[K+$+2]=s.z,R[K+$+3]=0),g===!0&&(s.fromBufferAttribute(H,Q),R[K+$+4]=s.x,R[K+$+5]=s.y,R[K+$+6]=s.z,R[K+$+7]=0),v===!0&&(s.fromBufferAttribute(Y,Q),R[K+$+8]=s.x,R[K+$+9]=s.y,R[K+$+10]=s.z,R[K+$+11]=Y.itemSize===4?s.w:1)}}u={count:f,texture:w,size:new Ue(_,A)},i.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];const g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function qM(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,d=l.geometry,f=e.get(l,d);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const rm=new tn,wf=new tm(1,1),om=new Vp,am=new hx,lm=new $p,Pf=[],Lf=[],Df=new Float32Array(16),If=new Float32Array(9),zf=new Float32Array(4);function zr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Pf[s];if(r===void 0&&(r=new Float32Array(s),Pf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function yl(n,e){let t=Lf[e];t===void 0&&(t=new Int32Array(e),Lf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function YM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function KM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function $M(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function ZM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function jM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;zf.set(i),n.uniformMatrix2fv(this.addr,!1,zf),Wt(t,i)}}function JM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;If.set(i),n.uniformMatrix3fv(this.addr,!1,If),Wt(t,i)}}function QM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;Df.set(i),n.uniformMatrix4fv(this.addr,!1,Df),Wt(t,i)}}function eS(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function tS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function nS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function iS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function sS(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function rS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function oS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function aS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function lS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(wf.compareFunction=Bp,r=wf):r=rm,t.setTexture2D(e||r,s)}function cS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||am,s)}function uS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||lm,s)}function dS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||om,s)}function fS(n){switch(n){case 5126:return YM;case 35664:return KM;case 35665:return $M;case 35666:return ZM;case 35674:return jM;case 35675:return JM;case 35676:return QM;case 5124:case 35670:return eS;case 35667:case 35671:return tS;case 35668:case 35672:return nS;case 35669:case 35673:return iS;case 5125:return sS;case 36294:return rS;case 36295:return oS;case 36296:return aS;case 35678:case 36198:case 36298:case 36306:case 35682:return lS;case 35679:case 36299:case 36307:return cS;case 35680:case 36300:case 36308:case 36293:return uS;case 36289:case 36303:case 36311:case 36292:return dS}}function hS(n,e){n.uniform1fv(this.addr,e)}function pS(n,e){const t=zr(e,this.size,2);n.uniform2fv(this.addr,t)}function mS(n,e){const t=zr(e,this.size,3);n.uniform3fv(this.addr,t)}function gS(n,e){const t=zr(e,this.size,4);n.uniform4fv(this.addr,t)}function xS(n,e){const t=zr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function vS(n,e){const t=zr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function _S(n,e){const t=zr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function MS(n,e){n.uniform1iv(this.addr,e)}function SS(n,e){n.uniform2iv(this.addr,e)}function yS(n,e){n.uniform3iv(this.addr,e)}function ES(n,e){n.uniform4iv(this.addr,e)}function TS(n,e){n.uniform1uiv(this.addr,e)}function bS(n,e){n.uniform2uiv(this.addr,e)}function AS(n,e){n.uniform3uiv(this.addr,e)}function RS(n,e){n.uniform4uiv(this.addr,e)}function CS(n,e,t){const i=this.cache,s=e.length,r=yl(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||rm,r[o])}function wS(n,e,t){const i=this.cache,s=e.length,r=yl(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||am,r[o])}function PS(n,e,t){const i=this.cache,s=e.length,r=yl(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||lm,r[o])}function LS(n,e,t){const i=this.cache,s=e.length,r=yl(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||om,r[o])}function DS(n){switch(n){case 5126:return hS;case 35664:return pS;case 35665:return mS;case 35666:return gS;case 35674:return xS;case 35675:return vS;case 35676:return _S;case 5124:case 35670:return MS;case 35667:case 35671:return SS;case 35668:case 35672:return yS;case 35669:case 35673:return ES;case 5125:return TS;case 36294:return bS;case 36295:return AS;case 36296:return RS;case 35678:case 36198:case 36298:case 36306:case 35682:return CS;case 35679:case 36299:case 36307:return wS;case 35680:case 36300:case 36308:case 36293:return PS;case 36289:case 36303:case 36311:case 36292:return LS}}class IS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=fS(t.type)}}class zS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=DS(t.type)}}class kS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const uc=/(\w+)(\])?(\[|\.)?/g;function kf(n,e){n.seq.push(e),n.map[e.id]=e}function US(n,e,t){const i=n.name,s=i.length;for(uc.lastIndex=0;;){const r=uc.exec(i),o=uc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){kf(t,c===void 0?new IS(a,n,e):new zS(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new kS(a),kf(t,f)),t=f}}}class Ha{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);US(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function Uf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const NS=37297;let FS=0;function HS(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Nf=new et;function OS(n){dt._getMatrix(Nf,dt.workingColorSpace,n);const e=`mat3( ${Nf.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case el:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ff(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+HS(n.getShaderSource(e),a)}else return r}function BS(n,e){const t=OS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function GS(n,e){let t;switch(e){case Tg:t="Linear";break;case bg:t="Reinhard";break;case Ag:t="Cineon";break;case Rg:t="ACESFilmic";break;case wg:t="AgX";break;case Pg:t="Neutral";break;case Cg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const fa=new N;function VS(){dt.getLuminanceCoefficients(fa);const n=fa.x.toFixed(4),e=fa.y.toFixed(4),t=fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function WS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function XS(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function qS(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function to(n){return n!==""}function Hf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Of(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const YS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mu(n){return n.replace(YS,$S)}const KS=new Map;function $S(n,e){let t=nt[e];if(t===void 0){const i=KS.get(e);if(i!==void 0)t=nt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Mu(t)}const ZS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bf(n){return n.replace(ZS,jS)}function jS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function JS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Pp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ig?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function QS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Mr:case Sr:e="ENVMAP_TYPE_CUBE";break;case Sl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ey(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Sr&&(e="ENVMAP_MODE_REFRACTION"),e}function ty(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Lp:e="ENVMAP_BLENDING_MULTIPLY";break;case yg:e="ENVMAP_BLENDING_MIX";break;case Eg:e="ENVMAP_BLENDING_ADD";break}return e}function ny(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function iy(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=JS(t),c=QS(t),d=ey(t),f=ty(t),u=ny(t),p=WS(t),g=XS(r),v=s.createProgram();let x,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(to).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(to).join(`
`),m.length>0&&(m+=`
`)):(x=[Gf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),m=[Gf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?nt.tonemapping_pars_fragment:"",t.toneMapping!==Vi?GS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,BS("linearToOutputTexel",t.outputColorSpace),VS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(to).join(`
`)),o=Mu(o),o=Hf(o,t),o=Of(o,t),a=Mu(a),a=Hf(a,t),a=Of(a,t),o=Bf(o),a=Bf(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Wd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=S+x+o,_=S+m+a,A=Uf(s,s.VERTEX_SHADER,M),R=Uf(s,s.FRAGMENT_SHADER,_);s.attachShader(v,A),s.attachShader(v,R),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(z){if(n.debug.checkShaderErrors){const H=s.getProgramInfoLog(v)||"",Y=s.getShaderInfoLog(A)||"",K=s.getShaderInfoLog(R)||"",Q=H.trim(),$=Y.trim(),k=K.trim();let P=!0,O=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,A,R);else{const W=Ff(s,A,"vertex"),ie=Ff(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+Q+`
`+W+`
`+ie)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):($===""||k==="")&&(O=!1);O&&(z.diagnostics={runnable:P,programLog:Q,vertexShader:{log:$,prefix:x},fragmentShader:{log:k,prefix:m}})}s.deleteShader(A),s.deleteShader(R),D=new Ha(s,v),T=qS(s,v)}let D;this.getUniforms=function(){return D===void 0&&w(this),D};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(v,NS)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=FS++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=R,this}let sy=0;class ry{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new oy(e),t.set(e,i)),i}}class oy{constructor(e){this.id=sy++,this.code=e,this.usedTimes=0}}function ay(n,e,t,i,s,r,o){const a=new nd,l=new ry,c=new Set,d=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return c.add(T),T===0?"uv":`uv${T}`}function x(T,E,z,H,Y){const K=H.fog,Q=Y.geometry,$=T.isMeshStandardMaterial?H.environment:null,k=(T.isMeshStandardMaterial?t:e).get(T.envMap||$),P=k&&k.mapping===Sl?k.image.height:null,O=g[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));const W=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ie=W!==void 0?W.length:0;let xe=0;Q.morphAttributes.position!==void 0&&(xe=1),Q.morphAttributes.normal!==void 0&&(xe=2),Q.morphAttributes.color!==void 0&&(xe=3);let we,Xe,Ne,Z;if(O){const mt=mn[O];we=mt.vertexShader,Xe=mt.fragmentShader}else we=T.vertexShader,Xe=T.fragmentShader,l.update(T),Ne=l.getVertexShaderID(T),Z=l.getFragmentShaderID(T);const ne=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),Le=Y.isInstancedMesh===!0,Te=Y.isBatchedMesh===!0,tt=!!T.map,Lt=!!T.matcap,h=!!k,I=!!T.aoMap,L=!!T.lightMap,V=!!T.bumpMap,q=!!T.normalMap,re=!!T.displacementMap,se=!!T.emissiveMap,ve=!!T.metalnessMap,Fe=!!T.roughnessMap,pt=T.anisotropy>0,C=T.clearcoat>0,y=T.dispersion>0,X=T.iridescence>0,te=T.sheen>0,ae=T.transmission>0,ee=pt&&!!T.anisotropyMap,ke=C&&!!T.clearcoatMap,pe=C&&!!T.clearcoatNormalMap,De=C&&!!T.clearcoatRoughnessMap,Ie=X&&!!T.iridescenceMap,ue=X&&!!T.iridescenceThicknessMap,ye=te&&!!T.sheenColorMap,Ge=te&&!!T.sheenRoughnessMap,ze=!!T.specularMap,Me=!!T.specularColorMap,Je=!!T.specularIntensityMap,F=ae&&!!T.transmissionMap,de=ae&&!!T.thicknessMap,me=!!T.gradientMap,be=!!T.alphaMap,le=T.alphaTest>0,oe=!!T.alphaHash,Pe=!!T.extensions;let Ye=Vi;T.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ye=n.toneMapping);const St={shaderID:O,shaderType:T.type,shaderName:T.name,vertexShader:we,fragmentShader:Xe,defines:T.defines,customVertexShaderID:Ne,customFragmentShaderID:Z,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Te,batchingColor:Te&&Y._colorsTexture!==null,instancing:Le,instancingColor:Le&&Y.instanceColor!==null,instancingMorph:Le&&Y.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:yr,alphaToCoverage:!!T.alphaToCoverage,map:tt,matcap:Lt,envMap:h,envMapMode:h&&k.mapping,envMapCubeUVHeight:P,aoMap:I,lightMap:L,bumpMap:V,normalMap:q,displacementMap:u&&re,emissiveMap:se,normalMapObjectSpace:q&&T.normalMapType===kg,normalMapTangentSpace:q&&T.normalMapType===zg,metalnessMap:ve,roughnessMap:Fe,anisotropy:pt,anisotropyMap:ee,clearcoat:C,clearcoatMap:ke,clearcoatNormalMap:pe,clearcoatRoughnessMap:De,dispersion:y,iridescence:X,iridescenceMap:Ie,iridescenceThicknessMap:ue,sheen:te,sheenColorMap:ye,sheenRoughnessMap:Ge,specularMap:ze,specularColorMap:Me,specularIntensityMap:Je,transmission:ae,transmissionMap:F,thicknessMap:de,gradientMap:me,opaque:T.transparent===!1&&T.blending===ur&&T.alphaToCoverage===!1,alphaMap:be,alphaTest:le,alphaHash:oe,combine:T.combine,mapUv:tt&&v(T.map.channel),aoMapUv:I&&v(T.aoMap.channel),lightMapUv:L&&v(T.lightMap.channel),bumpMapUv:V&&v(T.bumpMap.channel),normalMapUv:q&&v(T.normalMap.channel),displacementMapUv:re&&v(T.displacementMap.channel),emissiveMapUv:se&&v(T.emissiveMap.channel),metalnessMapUv:ve&&v(T.metalnessMap.channel),roughnessMapUv:Fe&&v(T.roughnessMap.channel),anisotropyMapUv:ee&&v(T.anisotropyMap.channel),clearcoatMapUv:ke&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:pe&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&v(T.sheenRoughnessMap.channel),specularMapUv:ze&&v(T.specularMap.channel),specularColorMapUv:Me&&v(T.specularColorMap.channel),specularIntensityMapUv:Je&&v(T.specularIntensityMap.channel),transmissionMapUv:F&&v(T.transmissionMap.channel),thicknessMapUv:de&&v(T.thicknessMap.channel),alphaMapUv:be&&v(T.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(q||pt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!Q.attributes.uv&&(tt||be),fog:!!K,useFog:T.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_e,skinning:Y.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:xe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ye,decodeVideoTexture:tt&&T.map.isVideoTexture===!0&&dt.getTransfer(T.map.colorSpace)===_t,decodeVideoTextureEmissive:se&&T.emissiveMap.isVideoTexture===!0&&dt.getTransfer(T.emissiveMap.colorSpace)===_t,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===ln,flipSided:T.side===un,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Pe&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&T.extensions.multiDraw===!0||Te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return St.vertexUv1s=c.has(1),St.vertexUv2s=c.has(2),St.vertexUv3s=c.has(3),c.clear(),St}function m(T){const E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(const z in T.defines)E.push(z),E.push(T.defines[z]);return T.isRawShaderMaterial===!1&&(S(E,T),M(E,T),E.push(n.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function S(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function M(T,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),T.push(a.mask)}function _(T){const E=g[T.type];let z;if(E){const H=mn[E];z=Tr.clone(H.uniforms)}else z=T.uniforms;return z}function A(T,E){let z;for(let H=0,Y=d.length;H<Y;H++){const K=d[H];if(K.cacheKey===E){z=K,++z.usedTimes;break}}return z===void 0&&(z=new iy(n,E,T,r),d.push(z)),z}function R(T){if(--T.usedTimes===0){const E=d.indexOf(T);d[E]=d[d.length-1],d.pop(),T.destroy()}}function w(T){l.remove(T)}function D(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:_,acquireProgram:A,releaseProgram:R,releaseShaderCache:w,programs:d,dispose:D}}function ly(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function cy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Vf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Wf(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f,u,p,g,v,x){let m=n[e];return m===void 0?(m={id:f.id,object:f,geometry:u,material:p,groupOrder:g,renderOrder:f.renderOrder,z:v,group:x},n[e]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=p,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=v,m.group=x),e++,m}function a(f,u,p,g,v,x){const m=o(f,u,p,g,v,x);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):t.push(m)}function l(f,u,p,g,v,x){const m=o(f,u,p,g,v,x);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function c(f,u){t.length>1&&t.sort(f||cy),i.length>1&&i.sort(u||Vf),s.length>1&&s.sort(u||Vf)}function d(){for(let f=e,u=n.length;f<u;f++){const p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:d,sort:c}}function uy(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new Wf,n.set(i,[o])):s>=r.length?(o=new Wf,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function dy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new $e};break;case"SpotLight":t={position:new N,direction:new N,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function fy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let hy=0;function py(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function my(n){const e=new dy,t=fy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const s=new N,r=new Pt,o=new Pt;function a(c){let d=0,f=0,u=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,g=0,v=0,x=0,m=0,S=0,M=0,_=0,A=0,R=0,w=0;c.sort(py);for(let T=0,E=c.length;T<E;T++){const z=c[T],H=z.color,Y=z.intensity,K=z.distance,Q=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)d+=H.r*Y,f+=H.g*Y,u+=H.b*Y;else if(z.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(z.sh.coefficients[$],Y);w++}else if(z.isDirectionalLight){const $=e.get(z);if($.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const k=z.shadow,P=t.get(z);P.shadowIntensity=k.intensity,P.shadowBias=k.bias,P.shadowNormalBias=k.normalBias,P.shadowRadius=k.radius,P.shadowMapSize=k.mapSize,i.directionalShadow[p]=P,i.directionalShadowMap[p]=Q,i.directionalShadowMatrix[p]=z.shadow.matrix,S++}i.directional[p]=$,p++}else if(z.isSpotLight){const $=e.get(z);$.position.setFromMatrixPosition(z.matrixWorld),$.color.copy(H).multiplyScalar(Y),$.distance=K,$.coneCos=Math.cos(z.angle),$.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),$.decay=z.decay,i.spot[v]=$;const k=z.shadow;if(z.map&&(i.spotLightMap[A]=z.map,A++,k.updateMatrices(z),z.castShadow&&R++),i.spotLightMatrix[v]=k.matrix,z.castShadow){const P=t.get(z);P.shadowIntensity=k.intensity,P.shadowBias=k.bias,P.shadowNormalBias=k.normalBias,P.shadowRadius=k.radius,P.shadowMapSize=k.mapSize,i.spotShadow[v]=P,i.spotShadowMap[v]=Q,_++}v++}else if(z.isRectAreaLight){const $=e.get(z);$.color.copy(H).multiplyScalar(Y),$.halfWidth.set(z.width*.5,0,0),$.halfHeight.set(0,z.height*.5,0),i.rectArea[x]=$,x++}else if(z.isPointLight){const $=e.get(z);if($.color.copy(z.color).multiplyScalar(z.intensity),$.distance=z.distance,$.decay=z.decay,z.castShadow){const k=z.shadow,P=t.get(z);P.shadowIntensity=k.intensity,P.shadowBias=k.bias,P.shadowNormalBias=k.normalBias,P.shadowRadius=k.radius,P.shadowMapSize=k.mapSize,P.shadowCameraNear=k.camera.near,P.shadowCameraFar=k.camera.far,i.pointShadow[g]=P,i.pointShadowMap[g]=Q,i.pointShadowMatrix[g]=z.shadow.matrix,M++}i.point[g]=$,g++}else if(z.isHemisphereLight){const $=e.get(z);$.skyColor.copy(z.color).multiplyScalar(Y),$.groundColor.copy(z.groundColor).multiplyScalar(Y),i.hemi[m]=$,m++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=u;const D=i.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==x||D.hemiLength!==m||D.numDirectionalShadows!==S||D.numPointShadows!==M||D.numSpotShadows!==_||D.numSpotMaps!==A||D.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=x,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+A-R,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=w,D.directionalLength=p,D.pointLength=g,D.spotLength=v,D.rectAreaLength=x,D.hemiLength=m,D.numDirectionalShadows=S,D.numPointShadows=M,D.numSpotShadows=_,D.numSpotMaps=A,D.numLightProbes=w,i.version=hy++)}function l(c,d){let f=0,u=0,p=0,g=0,v=0;const x=d.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){const M=c[m];if(M.isDirectionalLight){const _=i.directional[f];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),f++}else if(M.isSpotLight){const _=i.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),p++}else if(M.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const _=i.point[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(x),u++}else if(M.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(x),v++}}}return{setup:a,setupView:l,state:i}}function Xf(n){const e=new my(n),t=[],i=[];function s(d){c.camera=d,t.length=0,i.length=0}function r(d){t.push(d)}function o(d){i.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function gy(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Xf(n),e.set(s,[a])):r>=o.length?(a=new Xf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vy=`uniform sampler2D shadow_pass;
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
}`;function _y(n,e,t){let i=new Qp;const s=new Ue,r=new Ue,o=new Et,a=new Hx({depthPacking:Ig}),l=new Ox,c={},d=t.maxTextureSize,f={[Wi]:un,[un]:Wi,[ln]:ln},u=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:xy,fragmentShader:vy}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new ht;g.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ut(g,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pp;let m=this.type;this.render=function(R,w,D){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||R.length===0)return;const T=n.getRenderTarget(),E=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Ei),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const Y=m!==_i&&this.type===_i,K=m===_i&&this.type!==_i;for(let Q=0,$=R.length;Q<$;Q++){const k=R[Q],P=k.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);const O=P.getFrameExtents();if(s.multiply(O),r.copy(P.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/O.x),s.x=r.x*O.x,P.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/O.y),s.y=r.y*O.y,P.mapSize.y=r.y)),P.map===null||Y===!0||K===!0){const ie=this.type!==_i?{minFilter:Cn,magFilter:Cn}:{};P.map!==null&&P.map.dispose(),P.map=new wn(s.x,s.y,ie),P.map.texture.name=k.name+".shadowMap",P.camera.updateProjectionMatrix()}n.setRenderTarget(P.map),n.clear();const W=P.getViewportCount();for(let ie=0;ie<W;ie++){const xe=P.getViewport(ie);o.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),H.viewport(o),P.updateMatrices(k,ie),i=P.getFrustum(),_(w,D,P.camera,k,this.type)}P.isPointLightShadow!==!0&&this.type===_i&&S(P,D),P.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(T,E,z)};function S(R,w){const D=e.update(v);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new wn(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(w,null,D,u,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(w,null,D,p,v,null)}function M(R,w,D,T){let E=null;const z=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(z!==void 0)E=z;else if(E=D.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const H=E.uuid,Y=w.uuid;let K=c[H];K===void 0&&(K={},c[H]=K);let Q=K[Y];Q===void 0&&(Q=E.clone(),K[Y]=Q,w.addEventListener("dispose",A)),E=Q}if(E.visible=w.visible,E.wireframe=w.wireframe,T===_i?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:f[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,D.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const H=n.properties.get(E);H.light=D}return E}function _(R,w,D,T,E){if(R.visible===!1)return;if(R.layers.test(w.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&E===_i)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);const Y=e.update(R),K=R.material;if(Array.isArray(K)){const Q=Y.groups;for(let $=0,k=Q.length;$<k;$++){const P=Q[$],O=K[P.materialIndex];if(O&&O.visible){const W=M(R,O,T,E);R.onBeforeShadow(n,R,w,D,Y,W,P),n.renderBufferDirect(D,null,Y,W,R,P),R.onAfterShadow(n,R,w,D,Y,W,P)}}}else if(K.visible){const Q=M(R,K,T,E);R.onBeforeShadow(n,R,w,D,Y,Q,null),n.renderBufferDirect(D,null,Y,Q,R,null),R.onAfterShadow(n,R,w,D,Y,Q,null)}}const H=R.children;for(let Y=0,K=H.length;Y<K;Y++)_(H[Y],w,D,T,E)}function A(R){R.target.removeEventListener("dispose",A);for(const D in c){const T=c[D],E=R.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}const My={[Dc]:Ic,[zc]:Nc,[kc]:Fc,[_r]:Uc,[Ic]:Dc,[Nc]:zc,[Fc]:kc,[Uc]:_r};function Sy(n,e){function t(){let F=!1;const de=new Et;let me=null;const be=new Et(0,0,0,0);return{setMask:function(le){me!==le&&!F&&(n.colorMask(le,le,le,le),me=le)},setLocked:function(le){F=le},setClear:function(le,oe,Pe,Ye,St){St===!0&&(le*=Ye,oe*=Ye,Pe*=Ye),de.set(le,oe,Pe,Ye),be.equals(de)===!1&&(n.clearColor(le,oe,Pe,Ye),be.copy(de))},reset:function(){F=!1,me=null,be.set(-1,0,0,0)}}}function i(){let F=!1,de=!1,me=null,be=null,le=null;return{setReversed:function(oe){if(de!==oe){const Pe=e.get("EXT_clip_control");oe?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),de=oe;const Ye=le;le=null,this.setClear(Ye)}},getReversed:function(){return de},setTest:function(oe){oe?ne(n.DEPTH_TEST):_e(n.DEPTH_TEST)},setMask:function(oe){me!==oe&&!F&&(n.depthMask(oe),me=oe)},setFunc:function(oe){if(de&&(oe=My[oe]),be!==oe){switch(oe){case Dc:n.depthFunc(n.NEVER);break;case Ic:n.depthFunc(n.ALWAYS);break;case zc:n.depthFunc(n.LESS);break;case _r:n.depthFunc(n.LEQUAL);break;case kc:n.depthFunc(n.EQUAL);break;case Uc:n.depthFunc(n.GEQUAL);break;case Nc:n.depthFunc(n.GREATER);break;case Fc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=oe}},setLocked:function(oe){F=oe},setClear:function(oe){le!==oe&&(de&&(oe=1-oe),n.clearDepth(oe),le=oe)},reset:function(){F=!1,me=null,be=null,le=null,de=!1}}}function s(){let F=!1,de=null,me=null,be=null,le=null,oe=null,Pe=null,Ye=null,St=null;return{setTest:function(mt){F||(mt?ne(n.STENCIL_TEST):_e(n.STENCIL_TEST))},setMask:function(mt){de!==mt&&!F&&(n.stencilMask(mt),de=mt)},setFunc:function(mt,fi,ei){(me!==mt||be!==fi||le!==ei)&&(n.stencilFunc(mt,fi,ei),me=mt,be=fi,le=ei)},setOp:function(mt,fi,ei){(oe!==mt||Pe!==fi||Ye!==ei)&&(n.stencilOp(mt,fi,ei),oe=mt,Pe=fi,Ye=ei)},setLocked:function(mt){F=mt},setClear:function(mt){St!==mt&&(n.clearStencil(mt),St=mt)},reset:function(){F=!1,de=null,me=null,be=null,le=null,oe=null,Pe=null,Ye=null,St=null}}}const r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let d={},f={},u=new WeakMap,p=[],g=null,v=!1,x=null,m=null,S=null,M=null,_=null,A=null,R=null,w=new $e(0,0,0),D=0,T=!1,E=null,z=null,H=null,Y=null,K=null;const Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,k=0;const P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(P)[1]),$=k>=1):P.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),$=k>=2);let O=null,W={};const ie=n.getParameter(n.SCISSOR_BOX),xe=n.getParameter(n.VIEWPORT),we=new Et().fromArray(ie),Xe=new Et().fromArray(xe);function Ne(F,de,me,be){const le=new Uint8Array(4),oe=n.createTexture();n.bindTexture(F,oe),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<me;Pe++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(de,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(de+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return oe}const Z={};Z[n.TEXTURE_2D]=Ne(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=Ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=Ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=Ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(n.DEPTH_TEST),o.setFunc(_r),V(!1),q(Hd),ne(n.CULL_FACE),I(Ei);function ne(F){d[F]!==!0&&(n.enable(F),d[F]=!0)}function _e(F){d[F]!==!1&&(n.disable(F),d[F]=!1)}function Le(F,de){return f[F]!==de?(n.bindFramebuffer(F,de),f[F]=de,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=de),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=de),!0):!1}function Te(F,de){let me=p,be=!1;if(F){me=u.get(de),me===void 0&&(me=[],u.set(de,me));const le=F.textures;if(me.length!==le.length||me[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,Pe=le.length;oe<Pe;oe++)me[oe]=n.COLOR_ATTACHMENT0+oe;me.length=le.length,be=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,be=!0);be&&n.drawBuffers(me)}function tt(F){return g!==F?(n.useProgram(F),g=F,!0):!1}const Lt={[ss]:n.FUNC_ADD,[rg]:n.FUNC_SUBTRACT,[og]:n.FUNC_REVERSE_SUBTRACT};Lt[ag]=n.MIN,Lt[lg]=n.MAX;const h={[cg]:n.ZERO,[ug]:n.ONE,[dg]:n.SRC_COLOR,[Pc]:n.SRC_ALPHA,[xg]:n.SRC_ALPHA_SATURATE,[mg]:n.DST_COLOR,[hg]:n.DST_ALPHA,[fg]:n.ONE_MINUS_SRC_COLOR,[Lc]:n.ONE_MINUS_SRC_ALPHA,[gg]:n.ONE_MINUS_DST_COLOR,[pg]:n.ONE_MINUS_DST_ALPHA,[vg]:n.CONSTANT_COLOR,[_g]:n.ONE_MINUS_CONSTANT_COLOR,[Mg]:n.CONSTANT_ALPHA,[Sg]:n.ONE_MINUS_CONSTANT_ALPHA};function I(F,de,me,be,le,oe,Pe,Ye,St,mt){if(F===Ei){v===!0&&(_e(n.BLEND),v=!1);return}if(v===!1&&(ne(n.BLEND),v=!0),F!==sg){if(F!==x||mt!==T){if((m!==ss||_!==ss)&&(n.blendEquation(n.FUNC_ADD),m=ss,_=ss),mt)switch(F){case ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case go:n.blendFunc(n.ONE,n.ONE);break;case Od:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case go:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Od:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}S=null,M=null,A=null,R=null,w.set(0,0,0),D=0,x=F,T=mt}return}le=le||de,oe=oe||me,Pe=Pe||be,(de!==m||le!==_)&&(n.blendEquationSeparate(Lt[de],Lt[le]),m=de,_=le),(me!==S||be!==M||oe!==A||Pe!==R)&&(n.blendFuncSeparate(h[me],h[be],h[oe],h[Pe]),S=me,M=be,A=oe,R=Pe),(Ye.equals(w)===!1||St!==D)&&(n.blendColor(Ye.r,Ye.g,Ye.b,St),w.copy(Ye),D=St),x=F,T=!1}function L(F,de){F.side===ln?_e(n.CULL_FACE):ne(n.CULL_FACE);let me=F.side===un;de&&(me=!me),V(me),F.blending===ur&&F.transparent===!1?I(Ei):I(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const be=F.stencilWrite;a.setTest(be),be&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),se(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):_e(n.SAMPLE_ALPHA_TO_COVERAGE)}function V(F){E!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),E=F)}function q(F){F!==tg?(ne(n.CULL_FACE),F!==z&&(F===Hd?n.cullFace(n.BACK):F===ng?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_e(n.CULL_FACE),z=F}function re(F){F!==H&&($&&n.lineWidth(F),H=F)}function se(F,de,me){F?(ne(n.POLYGON_OFFSET_FILL),(Y!==de||K!==me)&&(n.polygonOffset(de,me),Y=de,K=me)):_e(n.POLYGON_OFFSET_FILL)}function ve(F){F?ne(n.SCISSOR_TEST):_e(n.SCISSOR_TEST)}function Fe(F){F===void 0&&(F=n.TEXTURE0+Q-1),O!==F&&(n.activeTexture(F),O=F)}function pt(F,de,me){me===void 0&&(O===null?me=n.TEXTURE0+Q-1:me=O);let be=W[me];be===void 0&&(be={type:void 0,texture:void 0},W[me]=be),(be.type!==F||be.texture!==de)&&(O!==me&&(n.activeTexture(me),O=me),n.bindTexture(F,de||Z[F]),be.type=F,be.texture=de)}function C(){const F=W[O];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pe(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ie(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ue(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ye(F){we.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),we.copy(F))}function Ge(F){Xe.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Xe.copy(F))}function ze(F,de){let me=c.get(de);me===void 0&&(me=new WeakMap,c.set(de,me));let be=me.get(F);be===void 0&&(be=n.getUniformBlockIndex(de,F.name),me.set(F,be))}function Me(F,de){const be=c.get(de).get(F);l.get(de)!==be&&(n.uniformBlockBinding(de,be,F.__bindingPointIndex),l.set(de,be))}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},O=null,W={},f={},u=new WeakMap,p=[],g=null,v=!1,x=null,m=null,S=null,M=null,_=null,A=null,R=null,w=new $e(0,0,0),D=0,T=!1,E=null,z=null,H=null,Y=null,K=null,we.set(0,0,n.canvas.width,n.canvas.height),Xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:_e,bindFramebuffer:Le,drawBuffers:Te,useProgram:tt,setBlending:I,setMaterial:L,setFlipSided:V,setCullFace:q,setLineWidth:re,setPolygonOffset:se,setScissorTest:ve,activeTexture:Fe,bindTexture:pt,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:X,texImage2D:Ie,texImage3D:ue,updateUBOMapping:ze,uniformBlockBinding:Me,texStorage2D:pe,texStorage3D:De,texSubImage2D:te,texSubImage3D:ae,compressedTexSubImage2D:ee,compressedTexSubImage3D:ke,scissor:ye,viewport:Ge,reset:Je}}function yy(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,d=new WeakMap;let f;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return p?new OffscreenCanvas(C,y):nl("canvas")}function v(C,y,X){let te=1;const ae=pt(C);if((ae.width>X||ae.height>X)&&(te=X/Math.max(ae.width,ae.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ee=Math.floor(te*ae.width),ke=Math.floor(te*ae.height);f===void 0&&(f=g(ee,ke));const pe=y?g(ee,ke):f;return pe.width=ee,pe.height=ke,pe.getContext("2d").drawImage(C,0,0,ee,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ee+"x"+ke+")."),pe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),C;return C}function x(C){return C.generateMipmaps}function m(C){n.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,y,X,te,ae=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ee=y;if(y===n.RED&&(X===n.FLOAT&&(ee=n.R32F),X===n.HALF_FLOAT&&(ee=n.R16F),X===n.UNSIGNED_BYTE&&(ee=n.R8)),y===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.R8UI),X===n.UNSIGNED_SHORT&&(ee=n.R16UI),X===n.UNSIGNED_INT&&(ee=n.R32UI),X===n.BYTE&&(ee=n.R8I),X===n.SHORT&&(ee=n.R16I),X===n.INT&&(ee=n.R32I)),y===n.RG&&(X===n.FLOAT&&(ee=n.RG32F),X===n.HALF_FLOAT&&(ee=n.RG16F),X===n.UNSIGNED_BYTE&&(ee=n.RG8)),y===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RG8UI),X===n.UNSIGNED_SHORT&&(ee=n.RG16UI),X===n.UNSIGNED_INT&&(ee=n.RG32UI),X===n.BYTE&&(ee=n.RG8I),X===n.SHORT&&(ee=n.RG16I),X===n.INT&&(ee=n.RG32I)),y===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),X===n.UNSIGNED_INT&&(ee=n.RGB32UI),X===n.BYTE&&(ee=n.RGB8I),X===n.SHORT&&(ee=n.RGB16I),X===n.INT&&(ee=n.RGB32I)),y===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),X===n.UNSIGNED_INT&&(ee=n.RGBA32UI),X===n.BYTE&&(ee=n.RGBA8I),X===n.SHORT&&(ee=n.RGBA16I),X===n.INT&&(ee=n.RGBA32I)),y===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),y===n.RGBA){const ke=ae?el:dt.getTransfer(te);X===n.FLOAT&&(ee=n.RGBA32F),X===n.HALF_FLOAT&&(ee=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ee=ke===_t?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function _(C,y){let X;return C?y===null||y===ys||y===vo?X=n.DEPTH24_STENCIL8:y===yi?X=n.DEPTH32F_STENCIL8:y===xo&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ys||y===vo?X=n.DEPTH_COMPONENT24:y===yi?X=n.DEPTH_COMPONENT32F:y===xo&&(X=n.DEPTH_COMPONENT16),X}function A(C,y){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==Cn&&C.minFilter!==li?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function R(C){const y=C.target;y.removeEventListener("dispose",R),D(y),y.isVideoTexture&&d.delete(y)}function w(C){const y=C.target;y.removeEventListener("dispose",w),E(y)}function D(C){const y=i.get(C);if(y.__webglInit===void 0)return;const X=C.source,te=u.get(X);if(te){const ae=te[y.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&T(C),Object.keys(te).length===0&&u.delete(X)}i.remove(C)}function T(C){const y=i.get(C);n.deleteTexture(y.__webglTexture);const X=C.source,te=u.get(X);delete te[y.__cacheKey],o.memory.textures--}function E(C){const y=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(y.__webglFramebuffer[te]))for(let ae=0;ae<y.__webglFramebuffer[te].length;ae++)n.deleteFramebuffer(y.__webglFramebuffer[te][ae]);else n.deleteFramebuffer(y.__webglFramebuffer[te]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[te])}else{if(Array.isArray(y.__webglFramebuffer))for(let te=0;te<y.__webglFramebuffer.length;te++)n.deleteFramebuffer(y.__webglFramebuffer[te]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let te=0;te<y.__webglColorRenderbuffer.length;te++)y.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[te]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const X=C.textures;for(let te=0,ae=X.length;te<ae;te++){const ee=i.get(X[te]);ee.__webglTexture&&(n.deleteTexture(ee.__webglTexture),o.memory.textures--),i.remove(X[te])}i.remove(C)}let z=0;function H(){z=0}function Y(){const C=z;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),z+=1,C}function K(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function Q(C,y){const X=i.get(C);if(C.isVideoTexture&&ve(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){const te=C.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(X,C,y);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+y)}function $(C,y){const X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){Z(X,C,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+y)}function k(C,y){const X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){Z(X,C,y);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+y)}function P(C,y){const X=i.get(C);if(C.version>0&&X.__version!==C.version){ne(X,C,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+y)}const O={[Bc]:n.REPEAT,[as]:n.CLAMP_TO_EDGE,[Gc]:n.MIRRORED_REPEAT},W={[Cn]:n.NEAREST,[Lg]:n.NEAREST_MIPMAP_NEAREST,[Oo]:n.NEAREST_MIPMAP_LINEAR,[li]:n.LINEAR,[Il]:n.LINEAR_MIPMAP_NEAREST,[ls]:n.LINEAR_MIPMAP_LINEAR},ie={[Ug]:n.NEVER,[Gg]:n.ALWAYS,[Ng]:n.LESS,[Bp]:n.LEQUAL,[Fg]:n.EQUAL,[Bg]:n.GEQUAL,[Hg]:n.GREATER,[Og]:n.NOTEQUAL};function xe(C,y){if(y.type===yi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===li||y.magFilter===Il||y.magFilter===Oo||y.magFilter===ls||y.minFilter===li||y.minFilter===Il||y.minFilter===Oo||y.minFilter===ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,O[y.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,O[y.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,O[y.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,W[y.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,W[y.minFilter]),y.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ie[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Cn||y.minFilter!==Oo&&y.minFilter!==ls||y.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function we(C,y){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",R));const te=y.source;let ae=u.get(te);ae===void 0&&(ae={},u.set(te,ae));const ee=K(y);if(ee!==C.__cacheKey){ae[ee]===void 0&&(ae[ee]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ae[ee].usedTimes++;const ke=ae[C.__cacheKey];ke!==void 0&&(ae[C.__cacheKey].usedTimes--,ke.usedTimes===0&&T(y)),C.__cacheKey=ee,C.__webglTexture=ae[ee].texture}return X}function Xe(C,y,X){return Math.floor(Math.floor(C/X)/y)}function Ne(C,y,X,te){const ee=C.updateRanges;if(ee.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,X,te,y.data);else{ee.sort((ue,ye)=>ue.start-ye.start);let ke=0;for(let ue=1;ue<ee.length;ue++){const ye=ee[ke],Ge=ee[ue],ze=ye.start+ye.count,Me=Xe(Ge.start,y.width,4),Je=Xe(ye.start,y.width,4);Ge.start<=ze+1&&Me===Je&&Xe(Ge.start+Ge.count-1,y.width,4)===Me?ye.count=Math.max(ye.count,Ge.start+Ge.count-ye.start):(++ke,ee[ke]=Ge)}ee.length=ke+1;const pe=n.getParameter(n.UNPACK_ROW_LENGTH),De=n.getParameter(n.UNPACK_SKIP_PIXELS),Ie=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let ue=0,ye=ee.length;ue<ye;ue++){const Ge=ee[ue],ze=Math.floor(Ge.start/4),Me=Math.ceil(Ge.count/4),Je=ze%y.width,F=Math.floor(ze/y.width),de=Me,me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Je),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,Je,F,de,me,X,te,y.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,De),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ie)}}function Z(C,y,X){let te=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(te=n.TEXTURE_3D);const ae=we(C,y),ee=y.source;t.bindTexture(te,C.__webglTexture,n.TEXTURE0+X);const ke=i.get(ee);if(ee.version!==ke.__version||ae===!0){t.activeTexture(n.TEXTURE0+X);const pe=dt.getPrimaries(dt.workingColorSpace),De=y.colorSpace===Hi?null:dt.getPrimaries(y.colorSpace),Ie=y.colorSpace===Hi||pe===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ue=v(y.image,!1,s.maxTextureSize);ue=Fe(y,ue);const ye=r.convert(y.format,y.colorSpace),Ge=r.convert(y.type);let ze=M(y.internalFormat,ye,Ge,y.colorSpace,y.isVideoTexture);xe(te,y);let Me;const Je=y.mipmaps,F=y.isVideoTexture!==!0,de=ke.__version===void 0||ae===!0,me=ee.dataReady,be=A(y,ue);if(y.isDepthTexture)ze=_(y.format===Mo,y.type),de&&(F?t.texStorage2D(n.TEXTURE_2D,1,ze,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,ze,ue.width,ue.height,0,ye,Ge,null));else if(y.isDataTexture)if(Je.length>0){F&&de&&t.texStorage2D(n.TEXTURE_2D,be,ze,Je[0].width,Je[0].height);for(let le=0,oe=Je.length;le<oe;le++)Me=Je[le],F?me&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Me.width,Me.height,ye,Ge,Me.data):t.texImage2D(n.TEXTURE_2D,le,ze,Me.width,Me.height,0,ye,Ge,Me.data);y.generateMipmaps=!1}else F?(de&&t.texStorage2D(n.TEXTURE_2D,be,ze,ue.width,ue.height),me&&Ne(y,ue,ye,Ge)):t.texImage2D(n.TEXTURE_2D,0,ze,ue.width,ue.height,0,ye,Ge,ue.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){F&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,ze,Je[0].width,Je[0].height,ue.depth);for(let le=0,oe=Je.length;le<oe;le++)if(Me=Je[le],y.format!==Kn)if(ye!==null)if(F){if(me)if(y.layerUpdates.size>0){const Pe=Sf(Me.width,Me.height,y.format,y.type);for(const Ye of y.layerUpdates){const St=Me.data.subarray(Ye*Pe/Me.data.BYTES_PER_ELEMENT,(Ye+1)*Pe/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Ye,Me.width,Me.height,1,ye,St)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Me.width,Me.height,ue.depth,ye,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,ze,Me.width,Me.height,ue.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Me.width,Me.height,ue.depth,ye,Ge,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,ze,Me.width,Me.height,ue.depth,0,ye,Ge,Me.data)}else{F&&de&&t.texStorage2D(n.TEXTURE_2D,be,ze,Je[0].width,Je[0].height);for(let le=0,oe=Je.length;le<oe;le++)Me=Je[le],y.format!==Kn?ye!==null?F?me&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,Me.width,Me.height,ye,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,le,ze,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?me&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Me.width,Me.height,ye,Ge,Me.data):t.texImage2D(n.TEXTURE_2D,le,ze,Me.width,Me.height,0,ye,Ge,Me.data)}else if(y.isDataArrayTexture)if(F){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,ze,ue.width,ue.height,ue.depth),me)if(y.layerUpdates.size>0){const le=Sf(ue.width,ue.height,y.format,y.type);for(const oe of y.layerUpdates){const Pe=ue.data.subarray(oe*le/ue.data.BYTES_PER_ELEMENT,(oe+1)*le/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,ue.width,ue.height,1,ye,Ge,Pe)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,ye,Ge,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,ue.width,ue.height,ue.depth,0,ye,Ge,ue.data);else if(y.isData3DTexture)F?(de&&t.texStorage3D(n.TEXTURE_3D,be,ze,ue.width,ue.height,ue.depth),me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,ye,Ge,ue.data)):t.texImage3D(n.TEXTURE_3D,0,ze,ue.width,ue.height,ue.depth,0,ye,Ge,ue.data);else if(y.isFramebufferTexture){if(de)if(F)t.texStorage2D(n.TEXTURE_2D,be,ze,ue.width,ue.height);else{let le=ue.width,oe=ue.height;for(let Pe=0;Pe<be;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,ze,le,oe,0,ye,Ge,null),le>>=1,oe>>=1}}else if(Je.length>0){if(F&&de){const le=pt(Je[0]);t.texStorage2D(n.TEXTURE_2D,be,ze,le.width,le.height)}for(let le=0,oe=Je.length;le<oe;le++)Me=Je[le],F?me&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ye,Ge,Me):t.texImage2D(n.TEXTURE_2D,le,ze,ye,Ge,Me);y.generateMipmaps=!1}else if(F){if(de){const le=pt(ue);t.texStorage2D(n.TEXTURE_2D,be,ze,le.width,le.height)}me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Ge,ue)}else t.texImage2D(n.TEXTURE_2D,0,ze,ye,Ge,ue);x(y)&&m(te),ke.__version=ee.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function ne(C,y,X){if(y.image.length!==6)return;const te=we(C,y),ae=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+X);const ee=i.get(ae);if(ae.version!==ee.__version||te===!0){t.activeTexture(n.TEXTURE0+X);const ke=dt.getPrimaries(dt.workingColorSpace),pe=y.colorSpace===Hi?null:dt.getPrimaries(y.colorSpace),De=y.colorSpace===Hi||ke===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);const Ie=y.isCompressedTexture||y.image[0].isCompressedTexture,ue=y.image[0]&&y.image[0].isDataTexture,ye=[];for(let oe=0;oe<6;oe++)!Ie&&!ue?ye[oe]=v(y.image[oe],!0,s.maxCubemapSize):ye[oe]=ue?y.image[oe].image:y.image[oe],ye[oe]=Fe(y,ye[oe]);const Ge=ye[0],ze=r.convert(y.format,y.colorSpace),Me=r.convert(y.type),Je=M(y.internalFormat,ze,Me,y.colorSpace),F=y.isVideoTexture!==!0,de=ee.__version===void 0||te===!0,me=ae.dataReady;let be=A(y,Ge);xe(n.TEXTURE_CUBE_MAP,y);let le;if(Ie){F&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,Je,Ge.width,Ge.height);for(let oe=0;oe<6;oe++){le=ye[oe].mipmaps;for(let Pe=0;Pe<le.length;Pe++){const Ye=le[Pe];y.format!==Kn?ze!==null?F?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,0,0,Ye.width,Ye.height,ze,Ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,Je,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,0,0,Ye.width,Ye.height,ze,Me,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,Je,Ye.width,Ye.height,0,ze,Me,Ye.data)}}}else{if(le=y.mipmaps,F&&de){le.length>0&&be++;const oe=pt(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,Je,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(ue){F?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ye[oe].width,ye[oe].height,ze,Me,ye[oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Je,ye[oe].width,ye[oe].height,0,ze,Me,ye[oe].data);for(let Pe=0;Pe<le.length;Pe++){const St=le[Pe].image[oe].image;F?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,0,0,St.width,St.height,ze,Me,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,Je,St.width,St.height,0,ze,Me,St.data)}}else{F?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ze,Me,ye[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Je,ze,Me,ye[oe]);for(let Pe=0;Pe<le.length;Pe++){const Ye=le[Pe];F?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,0,0,ze,Me,Ye.image[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,Je,ze,Me,Ye.image[oe])}}}x(y)&&m(n.TEXTURE_CUBE_MAP),ee.__version=ae.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function _e(C,y,X,te,ae,ee){const ke=r.convert(X.format,X.colorSpace),pe=r.convert(X.type),De=M(X.internalFormat,ke,pe,X.colorSpace),Ie=i.get(y),ue=i.get(X);if(ue.__renderTarget=y,!Ie.__hasExternalTextures){const ye=Math.max(1,y.width>>ee),Ge=Math.max(1,y.height>>ee);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,ee,De,ye,Ge,y.depth,0,ke,pe,null):t.texImage2D(ae,ee,De,ye,Ge,0,ke,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),se(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,ae,ue.__webglTexture,0,re(y)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,ae,ue.__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(C,y,X){if(n.bindRenderbuffer(n.RENDERBUFFER,C),y.depthBuffer){const te=y.depthTexture,ae=te&&te.isDepthTexture?te.type:null,ee=_(y.stencilBuffer,ae),ke=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=re(y);se(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,ee,y.width,y.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,ee,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ee,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ke,n.RENDERBUFFER,C)}else{const te=y.textures;for(let ae=0;ae<te.length;ae++){const ee=te[ae],ke=r.convert(ee.format,ee.colorSpace),pe=r.convert(ee.type),De=M(ee.internalFormat,ke,pe,ee.colorSpace),Ie=re(y);X&&se(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,De,y.width,y.height):se(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,De,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,De,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Te(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=i.get(y.depthTexture);te.__renderTarget=y,(!te.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Q(y.depthTexture,0);const ae=te.__webglTexture,ee=re(y);if(y.depthTexture.format===_o)se(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0);else if(y.depthTexture.format===Mo)se(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function tt(C){const y=i.get(C),X=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const te=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),te){const ae=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,te.removeEventListener("dispose",ae)};te.addEventListener("dispose",ae),y.__depthDisposeCallback=ae}y.__boundDepthTexture=te}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");const te=C.texture.mipmaps;te&&te.length>0?Te(y.__webglFramebuffer[0],C):Te(y.__webglFramebuffer,C)}else if(X){y.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[te]),y.__webglDepthbuffer[te]===void 0)y.__webglDepthbuffer[te]=n.createRenderbuffer(),Le(y.__webglDepthbuffer[te],C,!1);else{const ae=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ee)}}else{const te=C.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Le(y.__webglDepthbuffer,C,!1);else{const ae=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ee)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(C,y,X){const te=i.get(C);y!==void 0&&_e(te.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&tt(C)}function h(C){const y=C.texture,X=i.get(C),te=i.get(y);C.addEventListener("dispose",w);const ae=C.textures,ee=C.isWebGLCubeRenderTarget===!0,ke=ae.length>1;if(ke||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=y.version,o.memory.textures++),ee){X.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(y.mipmaps&&y.mipmaps.length>0){X.__webglFramebuffer[pe]=[];for(let De=0;De<y.mipmaps.length;De++)X.__webglFramebuffer[pe][De]=n.createFramebuffer()}else X.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){X.__webglFramebuffer=[];for(let pe=0;pe<y.mipmaps.length;pe++)X.__webglFramebuffer[pe]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(ke)for(let pe=0,De=ae.length;pe<De;pe++){const Ie=i.get(ae[pe]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&se(C)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let pe=0;pe<ae.length;pe++){const De=ae[pe];X.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[pe]);const Ie=r.convert(De.format,De.colorSpace),ue=r.convert(De.type),ye=M(De.internalFormat,Ie,ue,De.colorSpace,C.isXRRenderTarget===!0),Ge=re(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,ye,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,X.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Le(X.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),xe(n.TEXTURE_CUBE_MAP,y);for(let pe=0;pe<6;pe++)if(y.mipmaps&&y.mipmaps.length>0)for(let De=0;De<y.mipmaps.length;De++)_e(X.__webglFramebuffer[pe][De],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De);else _e(X.__webglFramebuffer[pe],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);x(y)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let pe=0,De=ae.length;pe<De;pe++){const Ie=ae[pe],ue=i.get(Ie);let ye=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ye=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ye,ue.__webglTexture),xe(ye,Ie),_e(X.__webglFramebuffer,C,Ie,n.COLOR_ATTACHMENT0+pe,ye,0),x(Ie)&&m(ye)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,te.__webglTexture),xe(pe,y),y.mipmaps&&y.mipmaps.length>0)for(let De=0;De<y.mipmaps.length;De++)_e(X.__webglFramebuffer[De],C,y,n.COLOR_ATTACHMENT0,pe,De);else _e(X.__webglFramebuffer,C,y,n.COLOR_ATTACHMENT0,pe,0);x(y)&&m(pe),t.unbindTexture()}C.depthBuffer&&tt(C)}function I(C){const y=C.textures;for(let X=0,te=y.length;X<te;X++){const ae=y[X];if(x(ae)){const ee=S(C),ke=i.get(ae).__webglTexture;t.bindTexture(ee,ke),m(ee),t.unbindTexture()}}}const L=[],V=[];function q(C){if(C.samples>0){if(se(C)===!1){const y=C.textures,X=C.width,te=C.height;let ae=n.COLOR_BUFFER_BIT;const ee=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=i.get(C),pe=y.length>1;if(pe)for(let Ie=0;Ie<y.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);const De=C.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Ie=0;Ie<y.length;Ie++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ke.__webglColorRenderbuffer[Ie]);const ue=i.get(y[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,X,te,0,0,X,te,ae,n.NEAREST),l===!0&&(L.length=0,V.length=0,L.push(n.COLOR_ATTACHMENT0+Ie),C.depthBuffer&&C.resolveDepthBuffer===!1&&(L.push(ee),V.push(ee),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,V)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,L))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let Ie=0;Ie<y.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,ke.__webglColorRenderbuffer[Ie]);const ue=i.get(y[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function re(C){return Math.min(s.maxSamples,C.samples)}function se(C){const y=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ve(C){const y=o.render.frame;d.get(C)!==y&&(d.set(C,y),C.update())}function Fe(C,y){const X=C.colorSpace,te=C.format,ae=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==yr&&X!==Hi&&(dt.getTransfer(X)===_t?(te!==Kn||ae!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),y}function pt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=H,this.setTexture2D=Q,this.setTexture2DArray=$,this.setTexture3D=k,this.setTextureCube=P,this.rebindTextures=Lt,this.setupRenderTarget=h,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=se}function Ey(n,e){function t(i,s=Hi){let r;const o=dt.getTransfer(s);if(i===Jn)return n.UNSIGNED_BYTE;if(i===Ku)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$u)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Up)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ip)return n.BYTE;if(i===zp)return n.SHORT;if(i===xo)return n.UNSIGNED_SHORT;if(i===Yu)return n.INT;if(i===ys)return n.UNSIGNED_INT;if(i===yi)return n.FLOAT;if(i===Ti)return n.HALF_FLOAT;if(i===Np)return n.ALPHA;if(i===Fp)return n.RGB;if(i===Kn)return n.RGBA;if(i===_o)return n.DEPTH_COMPONENT;if(i===Mo)return n.DEPTH_STENCIL;if(i===Hp)return n.RED;if(i===Zu)return n.RED_INTEGER;if(i===Op)return n.RG;if(i===ju)return n.RG_INTEGER;if(i===Ju)return n.RGBA_INTEGER;if(i===ka||i===Ua||i===Na||i===Fa)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vc||i===Wc||i===Xc||i===qc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yc||i===Kc||i===$c)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yc||i===Kc)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$c)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Zc||i===jc||i===Jc||i===Qc||i===eu||i===tu||i===nu||i===iu||i===su||i===ru||i===ou||i===au||i===lu||i===cu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Zc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===eu)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tu)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nu)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===iu)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===su)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ru)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ou)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===au)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lu)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cu)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uu||i===du||i===fu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===uu)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===du)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hu||i===pu||i===mu||i===gu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===hu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,by=`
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

}`;class Ay{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new nm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new cn({vertexShader:Ty,fragmentShader:by,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new Io(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ry extends Lr{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,f=null,u=null,p=null,g=null;const v=typeof XRWebGLBinding<"u",x=new Ay,m={},S=t.getContextAttributes();let M=null,_=null;const A=[],R=[],w=new Ue;let D=null;const T=new Fn;T.viewport=new Et;const E=new Fn;E.viewport=new Et;const z=[T,E],H=new Gx;let Y=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ne=A[Z];return ne===void 0&&(ne=new ec,A[Z]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Z){let ne=A[Z];return ne===void 0&&(ne=new ec,A[Z]=ne),ne.getGripSpace()},this.getHand=function(Z){let ne=A[Z];return ne===void 0&&(ne=new ec,A[Z]=ne),ne.getHandSpace()};function Q(Z){const ne=R.indexOf(Z.inputSource);if(ne===-1)return;const _e=A[ne];_e!==void 0&&(_e.update(Z.inputSource,Z.frame,c||o),_e.dispatchEvent({type:Z.type,data:Z.inputSource}))}function $(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",k);for(let Z=0;Z<A.length;Z++){const ne=R[Z];ne!==null&&(R[Z]=null,A[Z].disconnect(ne))}Y=null,K=null,x.reset();for(const Z in m)delete m[Z];e.setRenderTarget(M),p=null,u=null,f=null,s=null,_=null,Ne.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",$),s.addEventListener("inputsourceschange",k),S.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Le=null,Te=null;S.depth&&(Te=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=S.stencil?Mo:_o,Le=S.stencil?vo:ys);const tt={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(tt),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new wn(u.textureWidth,u.textureHeight,{format:Kn,type:Jn,depthTexture:new tm(u.textureWidth,u.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const _e={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new wn(p.framebufferWidth,p.framebufferHeight,{format:Kn,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ne.setContext(s),Ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(Z){for(let ne=0;ne<Z.removed.length;ne++){const _e=Z.removed[ne],Le=R.indexOf(_e);Le>=0&&(R[Le]=null,A[Le].disconnect(_e))}for(let ne=0;ne<Z.added.length;ne++){const _e=Z.added[ne];let Le=R.indexOf(_e);if(Le===-1){for(let tt=0;tt<A.length;tt++)if(tt>=R.length){R.push(_e),Le=tt;break}else if(R[tt]===null){R[tt]=_e,Le=tt;break}if(Le===-1)break}const Te=A[Le];Te&&Te.connect(_e)}}const P=new N,O=new N;function W(Z,ne,_e){P.setFromMatrixPosition(ne.matrixWorld),O.setFromMatrixPosition(_e.matrixWorld);const Le=P.distanceTo(O),Te=ne.projectionMatrix.elements,tt=_e.projectionMatrix.elements,Lt=Te[14]/(Te[10]-1),h=Te[14]/(Te[10]+1),I=(Te[9]+1)/Te[5],L=(Te[9]-1)/Te[5],V=(Te[8]-1)/Te[0],q=(tt[8]+1)/tt[0],re=Lt*V,se=Lt*q,ve=Le/(-V+q),Fe=ve*-V;if(ne.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Fe),Z.translateZ(ve),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Te[10]===-1)Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const pt=Lt+ve,C=h+ve,y=re-Fe,X=se+(Le-Fe),te=I*h/C*pt,ae=L*h/C*pt;Z.projectionMatrix.makePerspective(y,X,te,ae,pt,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ie(Z,ne){ne===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ne.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ne=Z.near,_e=Z.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(_e=x.depthFar)),H.near=E.near=T.near=ne,H.far=E.far=T.far=_e,(Y!==H.near||K!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),Y=H.near,K=H.far),H.layers.mask=Z.layers.mask|6,T.layers.mask=H.layers.mask&3,E.layers.mask=H.layers.mask&5;const Le=Z.parent,Te=H.cameras;ie(H,Le);for(let tt=0;tt<Te.length;tt++)ie(Te[tt],Le);Te.length===2?W(H,T,E):H.projectionMatrix.copy(T.projectionMatrix),xe(Z,H,Le)};function xe(Z,ne,_e){_e===null?Z.matrix.copy(ne.matrixWorld):(Z.matrix.copy(_e.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ne.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=So*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(H)},this.getCameraTexture=function(Z){return m[Z]};let we=null;function Xe(Z,ne){if(d=ne.getViewerPose(c||o),g=ne,d!==null){const _e=d.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Le=!1;_e.length!==H.cameras.length&&(H.cameras.length=0,Le=!0);for(let h=0;h<_e.length;h++){const I=_e[h];let L=null;if(p!==null)L=p.getViewport(I);else{const q=f.getViewSubImage(u,I);L=q.viewport,h===0&&(e.setRenderTargetTextures(_,q.colorTexture,q.depthStencilTexture),e.setRenderTarget(_))}let V=z[h];V===void 0&&(V=new Fn,V.layers.enable(h),V.viewport=new Et,z[h]=V),V.matrix.fromArray(I.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(I.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(L.x,L.y,L.width,L.height),h===0&&(H.matrix.copy(V.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Le===!0&&H.cameras.push(V)}const Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const h=f.getDepthInformation(_e[0]);h&&h.isValid&&h.texture&&x.init(h,s.renderState)}if(Te&&Te.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let h=0;h<_e.length;h++){const I=_e[h].camera;if(I){let L=m[I];L||(L=new nm,m[I]=L);const V=f.getCameraImage(I);L.sourceTexture=V}}}}for(let _e=0;_e<A.length;_e++){const Le=R[_e],Te=A[_e];Le!==null&&Te!==void 0&&Te.update(Le,ne,c||o)}we&&we(Z,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}const Ne=new sm;Ne.setAnimationLoop(Xe),this.setAnimationLoop=function(Z){we=Z},this.dispose=function(){}}}const ts=new Qn,Cy=new Pt;function wy(n,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,Yp(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,S,M,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),f(x,m)):m.isMeshPhongMaterial?(r(x,m),d(x,m)):m.isMeshStandardMaterial?(r(x,m),u(x,m),m.isMeshPhysicalMaterial&&p(x,m,_)):m.isMeshMatcapMaterial?(r(x,m),g(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),v(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,S,M):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===un&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===un&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);const S=e.get(m),M=S.envMap,_=S.envMapRotation;M&&(x.envMap.value=M,ts.copy(_),ts.x*=-1,ts.y*=-1,ts.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),x.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(ts)),x.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,S,M){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*S,x.scale.value=M*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function d(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function f(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function u(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,S){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===un&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,m){m.matcap&&(x.matcap.value=m.matcap)}function v(x,m){const S=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Py(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){const _=M.program;i.uniformBlockBinding(S,_)}function c(S,M){let _=s[S.id];_===void 0&&(g(S),_=d(S),s[S.id]=_,S.addEventListener("dispose",x));const A=M.program;i.updateUBOMapping(S,A);const R=e.render.frame;r[S.id]!==R&&(u(S),r[S.id]=R)}function d(S){const M=f();S.__bindingPointIndex=M;const _=n.createBuffer(),A=S.__size,R=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,A,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){const M=s[S.id],_=S.uniforms,A=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let R=0,w=_.length;R<w;R++){const D=Array.isArray(_[R])?_[R]:[_[R]];for(let T=0,E=D.length;T<E;T++){const z=D[T];if(p(z,R,T,A)===!0){const H=z.__offset,Y=Array.isArray(z.value)?z.value:[z.value];let K=0;for(let Q=0;Q<Y.length;Q++){const $=Y[Q],k=v($);typeof $=="number"||typeof $=="boolean"?(z.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,H+K,z.__data)):$.isMatrix3?(z.__data[0]=$.elements[0],z.__data[1]=$.elements[1],z.__data[2]=$.elements[2],z.__data[3]=0,z.__data[4]=$.elements[3],z.__data[5]=$.elements[4],z.__data[6]=$.elements[5],z.__data[7]=0,z.__data[8]=$.elements[6],z.__data[9]=$.elements[7],z.__data[10]=$.elements[8],z.__data[11]=0):($.toArray(z.__data,K),K+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,z.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(S,M,_,A){const R=S.value,w=M+"_"+_;if(A[w]===void 0)return typeof R=="number"||typeof R=="boolean"?A[w]=R:A[w]=R.clone(),!0;{const D=A[w];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return A[w]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function g(S){const M=S.uniforms;let _=0;const A=16;for(let w=0,D=M.length;w<D;w++){const T=Array.isArray(M[w])?M[w]:[M[w]];for(let E=0,z=T.length;E<z;E++){const H=T[E],Y=Array.isArray(H.value)?H.value:[H.value];for(let K=0,Q=Y.length;K<Q;K++){const $=Y[K],k=v($),P=_%A,O=P%k.boundary,W=P+O;_+=O,W!==0&&A-W<k.storage&&(_+=A-W),H.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=k.storage}}}const R=_%A;return R>0&&(_+=A-R),S.__size=_,S.__cache={},this}function v(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function x(S){const M=S.target;M.removeEventListener("dispose",x);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(const S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class Ly{constructor(e={}){const{canvas:t=ox(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),v=new Int32Array(4);let x=null,m=null;const S=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let A=!1;this._outputColorSpace=An;let R=0,w=0,D=null,T=-1,E=null;const z=new Et,H=new Et;let Y=null;const K=new $e(0);let Q=0,$=t.width,k=t.height,P=1,O=null,W=null;const ie=new Et(0,0,$,k),xe=new Et(0,0,$,k);let we=!1;const Xe=new Qp;let Ne=!1,Z=!1;const ne=new Pt,_e=new N,Le=new Et,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function Lt(){return D===null?P:1}let h=i;function I(b,B){return t.getContext(b,B)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qu}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",le,!1),h===null){const B="webgl2";if(h=I(B,b),h===null)throw I(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let L,V,q,re,se,ve,Fe,pt,C,y,X,te,ae,ee,ke,pe,De,Ie,ue,ye,Ge,ze,Me,Je;function F(){L=new BM(h),L.init(),ze=new Ey(h,L),V=new zM(h,L,e,ze),q=new Sy(h,L),V.reversedDepthBuffer&&u&&q.buffers.depth.setReversed(!0),re=new WM(h),se=new ly,ve=new yy(h,L,q,se,V,ze,re),Fe=new UM(_),pt=new OM(_),C=new Zx(h),Me=new DM(h,C),y=new GM(h,C,re,Me),X=new qM(h,y,C,re),ue=new XM(h,V,ve),pe=new kM(se),te=new ay(_,Fe,pt,L,V,Me,pe),ae=new wy(_,se),ee=new uy,ke=new gy(L),Ie=new LM(_,Fe,pt,q,X,p,l),De=new _y(_,X,V),Je=new Py(h,re,V,q),ye=new IM(h,L,re),Ge=new VM(h,L,re),re.programs=te.programs,_.capabilities=V,_.extensions=L,_.properties=se,_.renderLists=ee,_.shadowMap=De,_.state=q,_.info=re}F();const de=new Ry(_,h);this.xr=de,this.getContext=function(){return h},this.getContextAttributes=function(){return h.getContextAttributes()},this.forceContextLoss=function(){const b=L.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=L.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(b){b!==void 0&&(P=b,this.setSize($,k,!1))},this.getSize=function(b){return b.set($,k)},this.setSize=function(b,B,j=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=b,k=B,t.width=Math.floor(b*P),t.height=Math.floor(B*P),j===!0&&(t.style.width=b+"px",t.style.height=B+"px"),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set($*P,k*P).floor()},this.setDrawingBufferSize=function(b,B,j){$=b,k=B,P=j,t.width=Math.floor(b*j),t.height=Math.floor(B*j),this.setViewport(0,0,b,B)},this.getCurrentViewport=function(b){return b.copy(z)},this.getViewport=function(b){return b.copy(ie)},this.setViewport=function(b,B,j,J){b.isVector4?ie.set(b.x,b.y,b.z,b.w):ie.set(b,B,j,J),q.viewport(z.copy(ie).multiplyScalar(P).round())},this.getScissor=function(b){return b.copy(xe)},this.setScissor=function(b,B,j,J){b.isVector4?xe.set(b.x,b.y,b.z,b.w):xe.set(b,B,j,J),q.scissor(H.copy(xe).multiplyScalar(P).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(b){q.setScissorTest(we=b)},this.setOpaqueSort=function(b){O=b},this.setTransparentSort=function(b){W=b},this.getClearColor=function(b){return b.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,j=!0){let J=0;if(b){let G=!1;if(D!==null){const ce=D.texture.format;G=ce===Ju||ce===ju||ce===Zu}if(G){const ce=D.texture.type,Se=ce===Jn||ce===ys||ce===xo||ce===vo||ce===Ku||ce===$u,Ce=Ie.getClearColor(),Ee=Ie.getClearAlpha(),Be=Ce.r,We=Ce.g,He=Ce.b;Se?(g[0]=Be,g[1]=We,g[2]=He,g[3]=Ee,h.clearBufferuiv(h.COLOR,0,g)):(v[0]=Be,v[1]=We,v[2]=He,v[3]=Ee,h.clearBufferiv(h.COLOR,0,v))}else J|=h.COLOR_BUFFER_BIT}B&&(J|=h.DEPTH_BUFFER_BIT),j&&(J|=h.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),h.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ie.dispose(),ee.dispose(),ke.dispose(),se.dispose(),Fe.dispose(),pt.dispose(),X.dispose(),Me.dispose(),Je.dispose(),te.dispose(),de.dispose(),de.removeEventListener("sessionstart",ei),de.removeEventListener("sessionend",Dd),Ki.stop()};function me(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const b=re.autoReset,B=De.enabled,j=De.autoUpdate,J=De.needsUpdate,G=De.type;F(),re.autoReset=b,De.enabled=B,De.autoUpdate=j,De.needsUpdate=J,De.type=G}function le(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function oe(b){const B=b.target;B.removeEventListener("dispose",oe),Pe(B)}function Pe(b){Ye(b),se.remove(b)}function Ye(b){const B=se.get(b).programs;B!==void 0&&(B.forEach(function(j){te.releaseProgram(j)}),b.isShaderMaterial&&te.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,j,J,G,ce){B===null&&(B=Te);const Se=G.isMesh&&G.matrixWorld.determinant()<0,Ce=Y0(b,B,j,J,G);q.setMaterial(J,Se);let Ee=j.index,Be=1;if(J.wireframe===!0){if(Ee=y.getWireframeAttribute(j),Ee===void 0)return;Be=2}const We=j.drawRange,He=j.attributes.position;let ot=We.start*Be,vt=(We.start+We.count)*Be;ce!==null&&(ot=Math.max(ot,ce.start*Be),vt=Math.min(vt,(ce.start+ce.count)*Be)),Ee!==null?(ot=Math.max(ot,0),vt=Math.min(vt,Ee.count)):He!=null&&(ot=Math.max(ot,0),vt=Math.min(vt,He.count));const Dt=vt-ot;if(Dt<0||Dt===1/0)return;Me.setup(G,J,Ce,j,Ee);let Tt,Mt=ye;if(Ee!==null&&(Tt=C.get(Ee),Mt=Ge,Mt.setIndex(Tt)),G.isMesh)J.wireframe===!0?(q.setLineWidth(J.wireframeLinewidth*Lt()),Mt.setMode(h.LINES)):Mt.setMode(h.TRIANGLES);else if(G.isLine){let Oe=J.linewidth;Oe===void 0&&(Oe=1),q.setLineWidth(Oe*Lt()),G.isLineSegments?Mt.setMode(h.LINES):G.isLineLoop?Mt.setMode(h.LINE_LOOP):Mt.setMode(h.LINE_STRIP)}else G.isPoints?Mt.setMode(h.POINTS):G.isSprite&&Mt.setMode(h.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)yo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(L.get("WEBGL_multi_draw"))Mt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Oe=G._multiDrawStarts,Ct=G._multiDrawCounts,ct=G._multiDrawCount,gn=Ee?C.get(Ee).bytesPerElement:1,Rs=se.get(J).currentProgram.getUniforms();for(let xn=0;xn<ct;xn++)Rs.setValue(h,"_gl_DrawID",xn),Mt.render(Oe[xn]/gn,Ct[xn])}else if(G.isInstancedMesh)Mt.renderInstances(ot,Dt,G.count);else if(j.isInstancedBufferGeometry){const Oe=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ct=Math.min(j.instanceCount,Oe);Mt.renderInstances(ot,Dt,Ct)}else Mt.render(ot,Dt)};function St(b,B,j){b.transparent===!0&&b.side===ln&&b.forceSinglePass===!1?(b.side=un,b.needsUpdate=!0,Ho(b,B,j),b.side=Wi,b.needsUpdate=!0,Ho(b,B,j),b.side=ln):Ho(b,B,j)}this.compile=function(b,B,j=null){j===null&&(j=b),m=ke.get(j),m.init(B),M.push(m),j.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),b!==j&&b.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();const J=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ce=G.material;if(ce)if(Array.isArray(ce))for(let Se=0;Se<ce.length;Se++){const Ce=ce[Se];St(Ce,j,G),J.add(Ce)}else St(ce,j,G),J.add(ce)}),m=M.pop(),J},this.compileAsync=function(b,B,j=null){const J=this.compile(b,B,j);return new Promise(G=>{function ce(){if(J.forEach(function(Se){se.get(Se).currentProgram.isReady()&&J.delete(Se)}),J.size===0){G(b);return}setTimeout(ce,10)}L.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let mt=null;function fi(b){mt&&mt(b)}function ei(){Ki.stop()}function Dd(){Ki.start()}const Ki=new sm;Ki.setAnimationLoop(fi),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(b){mt=b,de.setAnimationLoop(b),b===null?Ki.stop():Ki.start()},de.addEventListener("sessionstart",ei),de.addEventListener("sessionend",Dd),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(B),B=de.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,B,D),m=ke.get(b,M.length),m.init(B),M.push(m),ne.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Xe.setFromProjectionMatrix(ne,ci,B.reversedDepth),Z=this.localClippingEnabled,Ne=pe.init(this.clippingPlanes,Z),x=ee.get(b,S.length),x.init(),S.push(x),de.enabled===!0&&de.isPresenting===!0){const ce=_.xr.getDepthSensingMesh();ce!==null&&Ll(ce,B,-1/0,_.sortObjects)}Ll(b,B,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(O,W),tt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,tt&&Ie.addToRenderList(x,b),this.info.render.frame++,Ne===!0&&pe.beginShadows();const j=m.state.shadowsArray;De.render(j,b,B),Ne===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=x.opaque,G=x.transmissive;if(m.setupLights(),B.isArrayCamera){const ce=B.cameras;if(G.length>0)for(let Se=0,Ce=ce.length;Se<Ce;Se++){const Ee=ce[Se];zd(J,G,b,Ee)}tt&&Ie.render(b);for(let Se=0,Ce=ce.length;Se<Ce;Se++){const Ee=ce[Se];Id(x,b,Ee,Ee.viewport)}}else G.length>0&&zd(J,G,b,B),tt&&Ie.render(b),Id(x,b,B);D!==null&&w===0&&(ve.updateMultisampleRenderTarget(D),ve.updateRenderTargetMipmap(D)),b.isScene===!0&&b.onAfterRender(_,b,B),Me.resetDefaultState(),T=-1,E=null,M.pop(),M.length>0?(m=M[M.length-1],Ne===!0&&pe.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function Ll(b,B,j,J){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)j=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Xe.intersectsSprite(b)){J&&Le.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ne);const Se=X.update(b),Ce=b.material;Ce.visible&&x.push(b,Se,Ce,j,Le.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Xe.intersectsObject(b))){const Se=X.update(b),Ce=b.material;if(J&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Le.copy(b.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Le.copy(Se.boundingSphere.center)),Le.applyMatrix4(b.matrixWorld).applyMatrix4(ne)),Array.isArray(Ce)){const Ee=Se.groups;for(let Be=0,We=Ee.length;Be<We;Be++){const He=Ee[Be],ot=Ce[He.materialIndex];ot&&ot.visible&&x.push(b,Se,ot,j,Le.z,He)}}else Ce.visible&&x.push(b,Se,Ce,j,Le.z,null)}}const ce=b.children;for(let Se=0,Ce=ce.length;Se<Ce;Se++)Ll(ce[Se],B,j,J)}function Id(b,B,j,J){const G=b.opaque,ce=b.transmissive,Se=b.transparent;m.setupLightsView(j),Ne===!0&&pe.setGlobalState(_.clippingPlanes,j),J&&q.viewport(z.copy(J)),G.length>0&&Fo(G,B,j),ce.length>0&&Fo(ce,B,j),Se.length>0&&Fo(Se,B,j),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function zd(b,B,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new wn(1,1,{generateMipmaps:!0,type:L.has("EXT_color_buffer_half_float")||L.has("EXT_color_buffer_float")?Ti:Jn,minFilter:ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));const ce=m.state.transmissionRenderTarget[J.id],Se=J.viewport||z;ce.setSize(Se.z*_.transmissionResolutionScale,Se.w*_.transmissionResolutionScale);const Ce=_.getRenderTarget(),Ee=_.getActiveCubeFace(),Be=_.getActiveMipmapLevel();_.setRenderTarget(ce),_.getClearColor(K),Q=_.getClearAlpha(),Q<1&&_.setClearColor(16777215,.5),_.clear(),tt&&Ie.render(j);const We=_.toneMapping;_.toneMapping=Vi;const He=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),Ne===!0&&pe.setGlobalState(_.clippingPlanes,J),Fo(b,j,J),ve.updateMultisampleRenderTarget(ce),ve.updateRenderTargetMipmap(ce),L.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let vt=0,Dt=B.length;vt<Dt;vt++){const Tt=B[vt],Mt=Tt.object,Oe=Tt.geometry,Ct=Tt.material,ct=Tt.group;if(Ct.side===ln&&Mt.layers.test(J.layers)){const gn=Ct.side;Ct.side=un,Ct.needsUpdate=!0,kd(Mt,j,J,Oe,Ct,ct),Ct.side=gn,Ct.needsUpdate=!0,ot=!0}}ot===!0&&(ve.updateMultisampleRenderTarget(ce),ve.updateRenderTargetMipmap(ce))}_.setRenderTarget(Ce,Ee,Be),_.setClearColor(K,Q),He!==void 0&&(J.viewport=He),_.toneMapping=We}function Fo(b,B,j){const J=B.isScene===!0?B.overrideMaterial:null;for(let G=0,ce=b.length;G<ce;G++){const Se=b[G],Ce=Se.object,Ee=Se.geometry,Be=Se.group;let We=Se.material;We.allowOverride===!0&&J!==null&&(We=J),Ce.layers.test(j.layers)&&kd(Ce,B,j,Ee,We,Be)}}function kd(b,B,j,J,G,ce){b.onBeforeRender(_,B,j,J,G,ce),b.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(_,B,j,J,b,ce),G.transparent===!0&&G.side===ln&&G.forceSinglePass===!1?(G.side=un,G.needsUpdate=!0,_.renderBufferDirect(j,B,J,G,b,ce),G.side=Wi,G.needsUpdate=!0,_.renderBufferDirect(j,B,J,G,b,ce),G.side=ln):_.renderBufferDirect(j,B,J,G,b,ce),b.onAfterRender(_,B,j,J,G,ce)}function Ho(b,B,j){B.isScene!==!0&&(B=Te);const J=se.get(b),G=m.state.lights,ce=m.state.shadowsArray,Se=G.state.version,Ce=te.getParameters(b,G.state,ce,B,j),Ee=te.getProgramCacheKey(Ce);let Be=J.programs;J.environment=b.isMeshStandardMaterial?B.environment:null,J.fog=B.fog,J.envMap=(b.isMeshStandardMaterial?pt:Fe).get(b.envMap||J.environment),J.envMapRotation=J.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,Be===void 0&&(b.addEventListener("dispose",oe),Be=new Map,J.programs=Be);let We=Be.get(Ee);if(We!==void 0){if(J.currentProgram===We&&J.lightsStateVersion===Se)return Nd(b,Ce),We}else Ce.uniforms=te.getUniforms(b),b.onBeforeCompile(Ce,_),We=te.acquireProgram(Ce,Ee),Be.set(Ee,We),J.uniforms=Ce.uniforms;const He=J.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(He.clippingPlanes=pe.uniform),Nd(b,Ce),J.needsLights=$0(b),J.lightsStateVersion=Se,J.needsLights&&(He.ambientLightColor.value=G.state.ambient,He.lightProbe.value=G.state.probe,He.directionalLights.value=G.state.directional,He.directionalLightShadows.value=G.state.directionalShadow,He.spotLights.value=G.state.spot,He.spotLightShadows.value=G.state.spotShadow,He.rectAreaLights.value=G.state.rectArea,He.ltc_1.value=G.state.rectAreaLTC1,He.ltc_2.value=G.state.rectAreaLTC2,He.pointLights.value=G.state.point,He.pointLightShadows.value=G.state.pointShadow,He.hemisphereLights.value=G.state.hemi,He.directionalShadowMap.value=G.state.directionalShadowMap,He.directionalShadowMatrix.value=G.state.directionalShadowMatrix,He.spotShadowMap.value=G.state.spotShadowMap,He.spotLightMatrix.value=G.state.spotLightMatrix,He.spotLightMap.value=G.state.spotLightMap,He.pointShadowMap.value=G.state.pointShadowMap,He.pointShadowMatrix.value=G.state.pointShadowMatrix),J.currentProgram=We,J.uniformsList=null,We}function Ud(b){if(b.uniformsList===null){const B=b.currentProgram.getUniforms();b.uniformsList=Ha.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function Nd(b,B){const j=se.get(b);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function Y0(b,B,j,J,G){B.isScene!==!0&&(B=Te),ve.resetTextureUnits();const ce=B.fog,Se=J.isMeshStandardMaterial?B.environment:null,Ce=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:yr,Ee=(J.isMeshStandardMaterial?pt:Fe).get(J.envMap||Se),Be=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,We=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),He=!!j.morphAttributes.position,ot=!!j.morphAttributes.normal,vt=!!j.morphAttributes.color;let Dt=Vi;J.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Dt=_.toneMapping);const Tt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Mt=Tt!==void 0?Tt.length:0,Oe=se.get(J),Ct=m.state.lights;if(Ne===!0&&(Z===!0||b!==E)){const nn=b===E&&J.id===T;pe.setState(J,b,nn)}let ct=!1;J.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Ct.state.version||Oe.outputColorSpace!==Ce||G.isBatchedMesh&&Oe.batching===!1||!G.isBatchedMesh&&Oe.batching===!0||G.isBatchedMesh&&Oe.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Oe.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Oe.instancing===!1||!G.isInstancedMesh&&Oe.instancing===!0||G.isSkinnedMesh&&Oe.skinning===!1||!G.isSkinnedMesh&&Oe.skinning===!0||G.isInstancedMesh&&Oe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Oe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Oe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Oe.instancingMorph===!1&&G.morphTexture!==null||Oe.envMap!==Ee||J.fog===!0&&Oe.fog!==ce||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==pe.numPlanes||Oe.numIntersection!==pe.numIntersection)||Oe.vertexAlphas!==Be||Oe.vertexTangents!==We||Oe.morphTargets!==He||Oe.morphNormals!==ot||Oe.morphColors!==vt||Oe.toneMapping!==Dt||Oe.morphTargetsCount!==Mt)&&(ct=!0):(ct=!0,Oe.__version=J.version);let gn=Oe.currentProgram;ct===!0&&(gn=Ho(J,B,G));let Rs=!1,xn=!1,Ur=!1;const wt=gn.getUniforms(),Ln=Oe.uniforms;if(q.useProgram(gn.program)&&(Rs=!0,xn=!0,Ur=!0),J.id!==T&&(T=J.id,xn=!0),Rs||E!==b){q.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),wt.setValue(h,"projectionMatrix",b.projectionMatrix),wt.setValue(h,"viewMatrix",b.matrixWorldInverse);const fn=wt.map.cameraPosition;fn!==void 0&&fn.setValue(h,_e.setFromMatrixPosition(b.matrixWorld)),V.logarithmicDepthBuffer&&wt.setValue(h,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&wt.setValue(h,"isOrthographic",b.isOrthographicCamera===!0),E!==b&&(E=b,xn=!0,Ur=!0)}if(G.isSkinnedMesh){wt.setOptional(h,G,"bindMatrix"),wt.setOptional(h,G,"bindMatrixInverse");const nn=G.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),wt.setValue(h,"boneTexture",nn.boneTexture,ve))}G.isBatchedMesh&&(wt.setOptional(h,G,"batchingTexture"),wt.setValue(h,"batchingTexture",G._matricesTexture,ve),wt.setOptional(h,G,"batchingIdTexture"),wt.setValue(h,"batchingIdTexture",G._indirectTexture,ve),wt.setOptional(h,G,"batchingColorTexture"),G._colorsTexture!==null&&wt.setValue(h,"batchingColorTexture",G._colorsTexture,ve));const Dn=j.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&ue.update(G,j,gn),(xn||Oe.receiveShadow!==G.receiveShadow)&&(Oe.receiveShadow=G.receiveShadow,wt.setValue(h,"receiveShadow",G.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Ln.envMap.value=Ee,Ln.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&B.environment!==null&&(Ln.envMapIntensity.value=B.environmentIntensity),xn&&(wt.setValue(h,"toneMappingExposure",_.toneMappingExposure),Oe.needsLights&&K0(Ln,Ur),ce&&J.fog===!0&&ae.refreshFogUniforms(Ln,ce),ae.refreshMaterialUniforms(Ln,J,P,k,m.state.transmissionRenderTarget[b.id]),Ha.upload(h,Ud(Oe),Ln,ve)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ha.upload(h,Ud(Oe),Ln,ve),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&wt.setValue(h,"center",G.center),wt.setValue(h,"modelViewMatrix",G.modelViewMatrix),wt.setValue(h,"normalMatrix",G.normalMatrix),wt.setValue(h,"modelMatrix",G.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const nn=J.uniformsGroups;for(let fn=0,Dl=nn.length;fn<Dl;fn++){const $i=nn[fn];Je.update($i,gn),Je.bind($i,gn)}}return gn}function K0(b,B){b.ambientLightColor.needsUpdate=B,b.lightProbe.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function $0(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(b,B,j){const J=se.get(b);J.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),se.get(b.texture).__webglTexture=B,se.get(b.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:j,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,B){const j=se.get(b);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0};const Z0=h.createFramebuffer();this.setRenderTarget=function(b,B=0,j=0){D=b,R=B,w=j;let J=!0,G=null,ce=!1,Se=!1;if(b){const Ee=se.get(b);if(Ee.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(h.FRAMEBUFFER,null),J=!1;else if(Ee.__webglFramebuffer===void 0)ve.setupRenderTarget(b);else if(Ee.__hasExternalTextures)ve.rebindTextures(b,se.get(b.texture).__webglTexture,se.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const He=b.depthTexture;if(Ee.__boundDepthTexture!==He){if(He!==null&&se.has(He)&&(b.width!==He.image.width||b.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(b)}}const Be=b.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Se=!0);const We=se.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(We[B])?G=We[B][j]:G=We[B],ce=!0):b.samples>0&&ve.useMultisampledRTT(b)===!1?G=se.get(b).__webglMultisampledFramebuffer:Array.isArray(We)?G=We[j]:G=We,z.copy(b.viewport),H.copy(b.scissor),Y=b.scissorTest}else z.copy(ie).multiplyScalar(P).floor(),H.copy(xe).multiplyScalar(P).floor(),Y=we;if(j!==0&&(G=Z0),q.bindFramebuffer(h.FRAMEBUFFER,G)&&J&&q.drawBuffers(b,G),q.viewport(z),q.scissor(H),q.setScissorTest(Y),ce){const Ee=se.get(b.texture);h.framebufferTexture2D(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ee.__webglTexture,j)}else if(Se){const Ee=B;for(let Be=0;Be<b.textures.length;Be++){const We=se.get(b.textures[Be]);h.framebufferTextureLayer(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0+Be,We.__webglTexture,j,Ee)}}else if(b!==null&&j!==0){const Ee=se.get(b.texture);h.framebufferTexture2D(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,Ee.__webglTexture,j)}T=-1},this.readRenderTargetPixels=function(b,B,j,J,G,ce,Se,Ce=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=se.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Se!==void 0&&(Ee=Ee[Se]),Ee){q.bindFramebuffer(h.FRAMEBUFFER,Ee);try{const Be=b.textures[Ce],We=Be.format,He=Be.type;if(!V.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!V.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-J&&j>=0&&j<=b.height-G&&(b.textures.length>1&&h.readBuffer(h.COLOR_ATTACHMENT0+Ce),h.readPixels(B,j,J,G,ze.convert(We),ze.convert(He),ce))}finally{const Be=D!==null?se.get(D).__webglFramebuffer:null;q.bindFramebuffer(h.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(b,B,j,J,G,ce,Se,Ce=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=se.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Se!==void 0&&(Ee=Ee[Se]),Ee)if(B>=0&&B<=b.width-J&&j>=0&&j<=b.height-G){q.bindFramebuffer(h.FRAMEBUFFER,Ee);const Be=b.textures[Ce],We=Be.format,He=Be.type;if(!V.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!V.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=h.createBuffer();h.bindBuffer(h.PIXEL_PACK_BUFFER,ot),h.bufferData(h.PIXEL_PACK_BUFFER,ce.byteLength,h.STREAM_READ),b.textures.length>1&&h.readBuffer(h.COLOR_ATTACHMENT0+Ce),h.readPixels(B,j,J,G,ze.convert(We),ze.convert(He),0);const vt=D!==null?se.get(D).__webglFramebuffer:null;q.bindFramebuffer(h.FRAMEBUFFER,vt);const Dt=h.fenceSync(h.SYNC_GPU_COMMANDS_COMPLETE,0);return h.flush(),await ax(h,Dt,4),h.bindBuffer(h.PIXEL_PACK_BUFFER,ot),h.getBufferSubData(h.PIXEL_PACK_BUFFER,0,ce),h.deleteBuffer(ot),h.deleteSync(Dt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,B=null,j=0){const J=Math.pow(2,-j),G=Math.floor(b.image.width*J),ce=Math.floor(b.image.height*J),Se=B!==null?B.x:0,Ce=B!==null?B.y:0;ve.setTexture2D(b,0),h.copyTexSubImage2D(h.TEXTURE_2D,j,0,0,Se,Ce,G,ce),q.unbindTexture()};const j0=h.createFramebuffer(),J0=h.createFramebuffer();this.copyTextureToTexture=function(b,B,j=null,J=null,G=0,ce=null){ce===null&&(G!==0?(yo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=G,G=0):ce=0);let Se,Ce,Ee,Be,We,He,ot,vt,Dt;const Tt=b.isCompressedTexture?b.mipmaps[ce]:b.image;if(j!==null)Se=j.max.x-j.min.x,Ce=j.max.y-j.min.y,Ee=j.isBox3?j.max.z-j.min.z:1,Be=j.min.x,We=j.min.y,He=j.isBox3?j.min.z:0;else{const Dn=Math.pow(2,-G);Se=Math.floor(Tt.width*Dn),Ce=Math.floor(Tt.height*Dn),b.isDataArrayTexture?Ee=Tt.depth:b.isData3DTexture?Ee=Math.floor(Tt.depth*Dn):Ee=1,Be=0,We=0,He=0}J!==null?(ot=J.x,vt=J.y,Dt=J.z):(ot=0,vt=0,Dt=0);const Mt=ze.convert(B.format),Oe=ze.convert(B.type);let Ct;B.isData3DTexture?(ve.setTexture3D(B,0),Ct=h.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ve.setTexture2DArray(B,0),Ct=h.TEXTURE_2D_ARRAY):(ve.setTexture2D(B,0),Ct=h.TEXTURE_2D),h.pixelStorei(h.UNPACK_FLIP_Y_WEBGL,B.flipY),h.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),h.pixelStorei(h.UNPACK_ALIGNMENT,B.unpackAlignment);const ct=h.getParameter(h.UNPACK_ROW_LENGTH),gn=h.getParameter(h.UNPACK_IMAGE_HEIGHT),Rs=h.getParameter(h.UNPACK_SKIP_PIXELS),xn=h.getParameter(h.UNPACK_SKIP_ROWS),Ur=h.getParameter(h.UNPACK_SKIP_IMAGES);h.pixelStorei(h.UNPACK_ROW_LENGTH,Tt.width),h.pixelStorei(h.UNPACK_IMAGE_HEIGHT,Tt.height),h.pixelStorei(h.UNPACK_SKIP_PIXELS,Be),h.pixelStorei(h.UNPACK_SKIP_ROWS,We),h.pixelStorei(h.UNPACK_SKIP_IMAGES,He);const wt=b.isDataArrayTexture||b.isData3DTexture,Ln=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){const Dn=se.get(b),nn=se.get(B),fn=se.get(Dn.__renderTarget),Dl=se.get(nn.__renderTarget);q.bindFramebuffer(h.READ_FRAMEBUFFER,fn.__webglFramebuffer),q.bindFramebuffer(h.DRAW_FRAMEBUFFER,Dl.__webglFramebuffer);for(let $i=0;$i<Ee;$i++)wt&&(h.framebufferTextureLayer(h.READ_FRAMEBUFFER,h.COLOR_ATTACHMENT0,se.get(b).__webglTexture,G,He+$i),h.framebufferTextureLayer(h.DRAW_FRAMEBUFFER,h.COLOR_ATTACHMENT0,se.get(B).__webglTexture,ce,Dt+$i)),h.blitFramebuffer(Be,We,Se,Ce,ot,vt,Se,Ce,h.DEPTH_BUFFER_BIT,h.NEAREST);q.bindFramebuffer(h.READ_FRAMEBUFFER,null),q.bindFramebuffer(h.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||se.has(b)){const Dn=se.get(b),nn=se.get(B);q.bindFramebuffer(h.READ_FRAMEBUFFER,j0),q.bindFramebuffer(h.DRAW_FRAMEBUFFER,J0);for(let fn=0;fn<Ee;fn++)wt?h.framebufferTextureLayer(h.READ_FRAMEBUFFER,h.COLOR_ATTACHMENT0,Dn.__webglTexture,G,He+fn):h.framebufferTexture2D(h.READ_FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,Dn.__webglTexture,G),Ln?h.framebufferTextureLayer(h.DRAW_FRAMEBUFFER,h.COLOR_ATTACHMENT0,nn.__webglTexture,ce,Dt+fn):h.framebufferTexture2D(h.DRAW_FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,nn.__webglTexture,ce),G!==0?h.blitFramebuffer(Be,We,Se,Ce,ot,vt,Se,Ce,h.COLOR_BUFFER_BIT,h.NEAREST):Ln?h.copyTexSubImage3D(Ct,ce,ot,vt,Dt+fn,Be,We,Se,Ce):h.copyTexSubImage2D(Ct,ce,ot,vt,Be,We,Se,Ce);q.bindFramebuffer(h.READ_FRAMEBUFFER,null),q.bindFramebuffer(h.DRAW_FRAMEBUFFER,null)}else Ln?b.isDataTexture||b.isData3DTexture?h.texSubImage3D(Ct,ce,ot,vt,Dt,Se,Ce,Ee,Mt,Oe,Tt.data):B.isCompressedArrayTexture?h.compressedTexSubImage3D(Ct,ce,ot,vt,Dt,Se,Ce,Ee,Mt,Tt.data):h.texSubImage3D(Ct,ce,ot,vt,Dt,Se,Ce,Ee,Mt,Oe,Tt):b.isDataTexture?h.texSubImage2D(h.TEXTURE_2D,ce,ot,vt,Se,Ce,Mt,Oe,Tt.data):b.isCompressedTexture?h.compressedTexSubImage2D(h.TEXTURE_2D,ce,ot,vt,Tt.width,Tt.height,Mt,Tt.data):h.texSubImage2D(h.TEXTURE_2D,ce,ot,vt,Se,Ce,Mt,Oe,Tt);h.pixelStorei(h.UNPACK_ROW_LENGTH,ct),h.pixelStorei(h.UNPACK_IMAGE_HEIGHT,gn),h.pixelStorei(h.UNPACK_SKIP_PIXELS,Rs),h.pixelStorei(h.UNPACK_SKIP_ROWS,xn),h.pixelStorei(h.UNPACK_SKIP_IMAGES,Ur),ce===0&&B.generateMipmaps&&h.generateMipmap(Ct),q.unbindTexture()},this.initRenderTarget=function(b){se.get(b).__webglFramebuffer===void 0&&ve.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ve.setTextureCube(b,0):b.isData3DTexture?ve.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ve.setTexture2DArray(b,0):ve.setTexture2D(b,0),q.unbindTexture()},this.resetState=function(){R=0,w=0,D=null,q.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}const qf=new Yi,ha=new N;class cd extends Bx{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new lt(e,3)),this.setAttribute("uv",new lt(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new vu(t,6,1);return this.setAttribute("instanceStart",new ui(i,3,0)),this.setAttribute("instanceEnd",new ui(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new vu(t,6,1);return this.setAttribute("instanceColorStart",new ui(i,3,0)),this.setAttribute("instanceColorEnd",new ui(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Fx(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),qf.setFromBufferAttribute(t),this.boundingBox.union(qf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dr),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)ha.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ha)),ha.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ha));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}ge.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ue(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};mn.line={uniforms:Tr.merge([ge.common,ge.fog,ge.line]),vertexShader:`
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
		`};class cm extends cn{constructor(e){super({type:"LineMaterial",uniforms:Tr.clone(mn.line.uniforms),vertexShader:mn.line.vertexShader,fragmentShader:mn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const dc=new Et,Yf=new N,Kf=new N,Yt=new Et,Kt=new Et,ti=new Et,fc=new N,hc=new Pt,Zt=new Yx,$f=new N,pa=new Yi,ma=new Dr,ni=new Et;let oi,vs;function Zf(n,e,t){return ni.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),ni.multiplyScalar(1/ni.w),ni.x=vs/t.width,ni.y=vs/t.height,ni.applyMatrix4(n.projectionMatrixInverse),ni.multiplyScalar(1/ni.w),Math.abs(Math.max(ni.x,ni.y))}function Dy(n,e){const t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,l=o;a<l;a++){Zt.start.fromBufferAttribute(s,a),Zt.end.fromBufferAttribute(r,a),Zt.applyMatrix4(t);const c=new N,d=new N;oi.distanceSqToSegment(Zt.start,Zt.end,d,c),d.distanceTo(c)<vs*.5&&e.push({point:d,pointOnLine:c,distance:oi.origin.distanceTo(d),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function Iy(n,e,t){const i=e.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,d=Math.min(a.instanceCount,l.count),f=-e.near;oi.at(1,ti),ti.w=1,ti.applyMatrix4(e.matrixWorldInverse),ti.applyMatrix4(i),ti.multiplyScalar(1/ti.w),ti.x*=r.x/2,ti.y*=r.y/2,ti.z=0,fc.copy(ti),hc.multiplyMatrices(e.matrixWorldInverse,o);for(let u=0,p=d;u<p;u++){if(Yt.fromBufferAttribute(l,u),Kt.fromBufferAttribute(c,u),Yt.w=1,Kt.w=1,Yt.applyMatrix4(hc),Kt.applyMatrix4(hc),Yt.z>f&&Kt.z>f)continue;if(Yt.z>f){const M=Yt.z-Kt.z,_=(Yt.z-f)/M;Yt.lerp(Kt,_)}else if(Kt.z>f){const M=Kt.z-Yt.z,_=(Kt.z-f)/M;Kt.lerp(Yt,_)}Yt.applyMatrix4(i),Kt.applyMatrix4(i),Yt.multiplyScalar(1/Yt.w),Kt.multiplyScalar(1/Kt.w),Yt.x*=r.x/2,Yt.y*=r.y/2,Kt.x*=r.x/2,Kt.y*=r.y/2,Zt.start.copy(Yt),Zt.start.z=0,Zt.end.copy(Kt),Zt.end.z=0;const v=Zt.closestPointToPointParameter(fc,!0);Zt.at(v,$f);const x=rx.lerp(Yt.z,Kt.z,v),m=x>=-1&&x<=1,S=fc.distanceTo($f)<vs*.5;if(m&&S){Zt.start.fromBufferAttribute(l,u),Zt.end.fromBufferAttribute(c,u),Zt.start.applyMatrix4(o),Zt.end.applyMatrix4(o);const M=new N,_=new N;oi.distanceSqToSegment(Zt.start,Zt.end,_,M),t.push({point:_,pointOnLine:M,distance:oi.origin.distanceTo(_),object:n,face:null,faceIndex:u,uv:null,uv1:null})}}}class um extends Ut{constructor(e=new cd,t=new cm({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,l=t.count;o<l;o++,a+=2)Yf.fromBufferAttribute(t,o),Kf.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Yf.distanceTo(Kf);const r=new vu(s,2,1);return e.setAttribute("instanceDistanceStart",new ui(r,1,0)),e.setAttribute("instanceDistanceEnd",new ui(r,1,1)),this}raycast(e,t){const i=this.material.worldUnits,s=e.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;oi=e.ray;const o=this.matrixWorld,a=this.geometry,l=this.material;vs=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),ma.copy(a.boundingSphere).applyMatrix4(o);let c;if(i)c=vs*.5;else{const f=Math.max(s.near,ma.distanceToPoint(oi.origin));c=Zf(s,f,l.resolution)}if(ma.radius+=c,oi.intersectsSphere(ma)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),pa.copy(a.boundingBox).applyMatrix4(o);let d;if(i)d=vs*.5;else{const f=Math.max(s.near,pa.distanceToPoint(oi.origin));d=Zf(s,f,l.resolution)}pa.expandByScalar(d),oi.intersectsBox(pa)!==!1&&(i?Dy(this,t):Iy(this,s,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(dc),this.material.uniforms.resolution.value.set(dc.z,dc.w))}}const dm=[];function ft(n,e,t={}){const i=new cm({color:n,linewidth:e,transparent:t.transparent??!1,opacity:t.opacity??1,fog:t.fog??!0,depthWrite:!1,alphaToCoverage:!0});return i.userData.baseWidth=e,dm.push(i),i}function fm(n){return n.attributes.position.array}function co(n,e){const t=new cd,i=fm(n);i.length<6?t.setPositions([0,0,0,0,0,0]):t.setPositions(i);const s=new um(t,e);return s.frustumCulled=!1,s.visible=i.length>=6,s}function jt(n,e){const t=new cd;t.setPositions(n);const i=new um(t,e);return i.frustumCulled=!1,i}function ud(n,e){const t=fm(e);if(t.length<6){n.visible=!1;return}n.visible=!0,n.geometry.setPositions(t)}function Xr(n,e){if(e.length<6){n.visible=!1;return}n.visible=!0,n.geometry.setPositions(e)}function hm(n,e,t=1){for(const i of dm)i.resolution.set(n,e),i.linewidth=i.userData.baseWidth*t}const zy=["mines","scanner","shield","caltrops"],br=["mines","caltrops","scanner","shield"],ky=3,pm=90,Uy=60,Ny=3600,Fy=1.6,mm=2.2,gm=3,Hy=2,xm=120,Oy=2.2,By=1800,Gy=2,Vy=5,Wy=.97,Xy=1,qy=1800,Yy=90,Ky=90,$y=1,Zy=3,jy=1200,Jy=6,Qy=2,jf=5.5;function eE(n){return n==="mines"?ky:n==="caltrops"?Hy:n==="scanner"?Xy:n==="shield"?$y:0}function tE(n){return n==="mines"?pm:n==="caltrops"?xm:0}function Ar(n){return{id:n,charges:eE(n),cooldownUntil:0}}const dd=[{id:"mines",label:"Mine Layer",code:"MINE",description:"Deploy limited pressure mines with an arming delay."},{id:"scanner",label:"Scanner Beacon",code:"SCAN",description:"Deploy a destructible team scanner pulse that reveals enemies through cover."},{id:"shield",label:"Shield Emitter",code:"SHLD",description:"Raise a small temporary shell barrier."},{id:"caltrops",label:"Caltrops",code:"CAL",description:"Scatter ground hazards that slow and damage treads."}];function vm(n){let e=n>>>0;const t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:t,int:(i,s)=>i+Math.floor(t()*(s-i+1)),state:()=>e}}const he=.3,El={hull:3,tread:2,gun:2,engine:2,core:1,ammo:1,scanner:6},nE={hull:1,tread:1.2,gun:.8,engine:1.5,core:1,ammo:1,scanner:3},iE={H:"hull",T:"tread",G:"gun",E:"engine",C:"core",A:"ammo",S:"scanner"};function fd(n){return{size:n,cells:new Array(n.x*n.y*n.z).fill(null),rev:0}}function hd(n,e,t,i){return e>=0&&t>=0&&i>=0&&e<n.size.x&&t<n.size.y&&i<n.size.z}function pd(n,e,t,i){return e+t*n.size.x+i*n.size.x*n.size.y}function Gt(n,e,t,i){return hd(n,e,t,i)?n.cells[pd(n,e,t,i)]:null}function Es(n,e,t,i,s){hd(n,e,t,i)&&(n.cells[pd(n,e,t,i)]=s,n.rev++)}function md(n,e){let t=0;for(const i of n.cells)i&&i.type===e&&t++;return t}function gt(n){const e=n.length,t=Math.max(...n.map(r=>r.length)),i=Math.max(...n.map(r=>Math.max(...r.map(o=>o.length)))),s=fd({x:i,y:e,z:t});for(let r=0;r<e;r++)for(let o=0;o<t;o++){const a=n[r][o]??"";for(let l=0;l<i;l++){const c=iE[a[l]??"."];c&&(s.cells[pd(s,l,r,o)]={type:c,hp:El[c]})}}return s.rev=1,s}function Hn(n,e){let t=0;for(const i of n.cells)i&&i.type===e&&(t+=i.hp);return t}function gd(n,e){return{hull:Hn(n,"hull")+Hn(e,"hull"),core:Hn(n,"core"),tread:Hn(n,"tread"),gun:Hn(e,"gun"),engine:Hn(n,"engine")}}function pc(n,e){return e<=0?0:Math.max(0,Math.min(1,n/e))}function rl(n){if(n.systems)return n.systems;const e=pc(Hn(n.hull,"tread"),n.maxHp.tread),t=pc(Hn(n.hull,"engine"),n.maxHp.engine),i=pc(Hn(n.turret,"gun"),n.maxHp.gun);return n.systems={drive:Math.max(0,Math.min(1,e*(.8+.2*t))),weapon:Math.max(0,Math.min(1,i))},n.systems}function sE(n){return Math.max(0,Math.min(1,n))}function rE(n){return Math.max(0,Math.min(1,n))}function oE(n){return .3+.7*Math.max(0,Math.min(1,n))}function aE(n){return .4+.6*Math.max(0,Math.min(1,n))}function lE(n){return 1+1.5*(1-Math.max(0,Math.min(1,n)))}const Oi=()=>({throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1,firePressed:!1,deploy:!1,deployPressed:!1}),Su=[Array(10).fill("TT.......TT"),["TTHHEEEHHTT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHCHHHHT","TTHHHHCHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TT.HHHHH.TT","TT..HHH..TT"],["....E.E....",".TTEEEEETT.",".TTHHHHHTT.",".TTHHHHHTT.",".TTHHHHHTT.",".TTHHHHHTT.",".TT.HHH.TT.",".TT..H..TT.","...........","..........."]],yu=[[".HHH.","HHHHH","HHGHH",".GGG.",".GGG.",".GGG."],[".....",".HHH.",".HHH.","..G..","..G..","..G.."]],_m=-.09,Mm=1.05,cE=1.4,Mi=(n,e,t)=>n<e?e:n>t?t:n;function Sm(n,e){let t=0;for(const r of[n,e])for(const o of r.cells)o&&(t+=nE[o.type]);const i=90/Math.sqrt(t),s=md(n,"tread");return{mass:t,topSpeed:i,accel:i/2.5,turnRate:1.8*Mi(s/72,.5,1.5),turretSlew:2.2,fireRateMul:1,damageTakenMul:1}}function tr(n,e,t,i,s=0,r=n===0){const o=gt(Su),a=gt(yu);return{id:n,team:s,hull:o,turret:a,hullBlueprint:gt(Su),turretBlueprint:gt(yu),x:e,z:t,heading:i,speed:0,turretYaw:0,gunPitch:0,stats:Sm(o,a),maxHp:gd(o,a),turretPivot:{x:0,y:o.size.y*he,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,pointDefense:!1,human:r,variant:"player"}}const uE=Su,dE=yu,fE=[Array(14).fill("TT.........TT"),["TTHHEEEEEHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TT.HHHHHHH.TT","TT..HHHHH..TT","TT...HHH...TT"],[".............",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHCHHHTT.",".TTHHHCHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TT.HHHHH.TT.",".TT..HHH..TT.",".TT...H...TT.","............."]],hE=[[".HHHH.","HHHHHH","HHGGHH",".HGGH.",".GGGG.",".GGGG.",".GGGG.",".GGGG.",".GGGG."],["......",".HHHH.",".HGGH.","..GG..","..GG..","..GG..","..GG..","..GG..","..GG.."]];function xd(n,e,t,i,s,r=1,o=!1){const a=e==="slow"?uE:fE,l=e==="slow"?dE:hE,c=gt(a),d=gt(l),f=Sm(c,d),u=e==="super",p=u?1.8:1;return f.topSpeed*=p,f.accel=f.topSpeed/(u?1.8:2.5),f.turretSlew=u?2.8:1.4,u&&(f.turnRate*=1.12,f.fireRateMul=.5,f.damageTakenMul=.5),{id:n,team:r,hull:c,turret:d,hullBlueprint:gt(a),turretBlueprint:gt(l),x:t,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:f,maxHp:gd(c,d),turretPivot:{x:0,y:c.size.y*he,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,pointDefense:u,human:o,variant:e}}function ym(n,e){const t=Math.cos(n.heading),i=Math.sin(n.heading);return[n.x+e[0]*t+e[2]*i,e[1],n.z-e[0]*i+e[2]*t]}function Tl(n,e){const t=Math.cos(n.heading),i=Math.sin(n.heading),s=e[0]-n.x,r=e[2]-n.z;return[s*t-r*i,e[1],s*i+r*t]}function kr(n,e){const t=Math.cos(n.gunPitch),i=Math.sin(n.gunPitch),s=e[1]*t+e[2]*i,r=-e[1]*i+e[2]*t,o=Math.cos(n.turretYaw),a=Math.sin(n.turretYaw),l=e[0]*o+r*a,c=-e[0]*a+r*o;return ym(n,[l+n.turretPivot.x,s+n.turretPivot.y,c+n.turretPivot.z])}function Em(n,e){const t=Tl(n,e),i=t[0]-n.turretPivot.x,s=t[1]-n.turretPivot.y,r=t[2]-n.turretPivot.z,o=Math.cos(n.turretYaw),a=Math.sin(n.turretYaw),l=i*o-r*a,c=i*a+r*o,d=Math.cos(n.gunPitch),f=Math.sin(n.gunPitch);return[l,s*d-c*f,s*f+c*d]}function Eu(n){const e=n.heading+n.turretYaw,t=Math.cos(n.gunPitch);return[t*Math.sin(e),Math.sin(n.gunPitch),t*Math.cos(e)]}function Tm(n,e,t,i){const s=rl(n),r=Mi(e.throttle,-1,1)*n.stats.topSpeed*sE(s.drive),o=n.stats.accel*oE(s.drive)*t;n.speed+=Mi(r-n.speed,-o,o),n.heading+=Mi(e.turn,-1,1)*n.stats.turnRate*rE(s.drive)*t,n.x+=Math.sin(n.heading)*n.speed*t,n.z+=Math.cos(n.heading)*n.speed*t;const a=i-1.5;n.x=Mi(n.x,-a,a),n.z=Mi(n.z,-a,a),n.turretYaw+=Mi(e.turretYaw,-1,1)*n.stats.turretSlew*aE(s.weapon)*t,n.gunPitch=Mi(n.gunPitch+Mi(e.gunPitch,-1,1)*cE*t,_m,Mm)}const Jf=[[".HHH.","HHHHH","HHCHH","HHHHH",".HHH."],["HHHHH","HHHHH","HHHHH","HHHHH","HHHHH"],[".HHH.","HHHHH","HHHHH","HHHHH",".HHH."]],Qf=[["..G..",".GGG.","GGGGG",".GGG.","..G..","..G..","..G..","..G..","..G.."],[".....","..G..","..G..","..G..","..G..","..G..","..G..","..G..","....."]];function bm(n,e,t,i,s){const r=gt(Jf),o=gt(Qf);return{id:n,team:e,hull:r,turret:o,hullBlueprint:gt(Jf),turretBlueprint:gt(Qf),x:t,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:{mass:1,topSpeed:0,accel:0,turnRate:0,turretSlew:1.6,fireRateMul:1,damageTakenMul:1},maxHp:gd(r,o),turretPivot:{x:0,y:r.size.y*he,z:0},alive:!0,cooldown:0,spawnTick:-1e3,selfDestructTick:null,stationary:!0}}const fr=17,mc=5;function pE(n,e,t){const i=(fr-1)/2;for(let s=0;s<fr;s++)for(let r=0;r<fr;r++){const o=r-i,a=s-i;o*o+a*a<=t*t&&Es(n,r,e,s,{type:"hull",hp:El.hull})}}function mE(){const n=fd({x:fr,y:40,z:fr}),e=Math.floor((fr-mc)/2);for(let t=e;t<e+mc;t++)for(let i=e;i<e+mc;i++)for(let s=0;s<=18;s++)Es(n,i,s,t,{type:"hull",hp:El.hull});for(let t=14;t<40;t++){const i=(t-14)/25;pE(n,t,Math.max(1,Math.round(8*(1-i))))}return n.rev=1,n}function gE(n){return mE()}const Am=[{kind:"pine",x:24,z:30},{kind:"pine",x:-38,z:12},{kind:"pine",x:60,z:-45},{kind:"pine",x:-70,z:-60},{kind:"pine",x:10,z:-90},{kind:"pine",x:95,z:70},{kind:"pine",x:-110,z:85},{kind:"pine",x:-15,z:55},{kind:"pine",x:45,z:80},{kind:"pine",x:-60,z:-20},{kind:"pine",x:80,z:-10},{kind:"pine",x:-95,z:-105},{kind:"pine",x:130,z:20}],xE=[["HHHHHHHHHH"],["HHHHHHHHHH"],["HHHHHHHHHH"]],vE=[["H","H","H","H","H","H","H","H","H","H"],["H","H","H","H","H","H","H","H","H","H"],["H","H","H","H","H","H","H","H","H","H"]],_E=[["HHHHHHHHHHHHHHHHHHHH"],["HHHHHHHHHHHHHHHHHHHH"],["HHHHHHHHHHHHHHHHHHHH"]],ME=[Array(20).fill("H"),Array(20).fill("H"),Array(20).fill("H")],SE=Array.from({length:12},()=>["H".repeat(40),"H".repeat(40),"H".repeat(40)]),yE=Array.from({length:12},()=>Array(40).fill("HHH")),EE=[["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH"]],TE=[["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"]],bE=[["HHHH","HAAH","HAAH","HHHH"],["HHHH","HAAH","HAAH","HHHH"]],AE=[["HH.","HHH",".HH"],["HH.",".H.","..."]],RE=[["SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS"],["SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS"],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG"],["..GGG..","..GGG..","..GGG..","..GGG..","..GGG..","..GGG..","..GGG.."],["...G...","...G...","...G...","...G...","...G...","...G...","...G..."],["...G...","...G...","...G...","...G...","...G...","...G...","...G..."]],CE=[["H"],["H"],["H"],["G"]],wE=[["SSS","SSS","SSS"],[".S.","SSS",".S."],["...",".S.","..."],["...",".S.","..."],["...",".S.","..."],["...",".G.","..."]],PE=Array.from({length:12},()=>["H".repeat(60),"H".repeat(60),"H".repeat(60)]),LE=Array.from({length:12},()=>Array(60).fill("HHH")),DE=Array.from({length:12},()=>["H".repeat(100),"H".repeat(100),"H".repeat(100)]),IE=Array.from({length:12},()=>Array(100).fill("HHH"));function zE(n){switch(n){case"mazeWallX":return gt(PE);case"mazeWallZ":return gt(LE);case"mazeWallX30":return gt(DE);case"mazeWallZ30":return gt(IE);case"wall":return gt(xE);case"wallZ":return gt(vE);case"wallLong":return gt(_E);case"wallZLong":return gt(ME);case"baseWallX":return gt(SE);case"baseWallZ":return gt(yE);case"bunker":return gt(EE);case"tower":return gt(TE);case"depot":return gt(bE);case"rocks":return gt(AE);case"scan":return gt(RE);case"beacon":return gt(wE);case"pylon":return gt(CE);case"pine":return gE()}}function Ot(n,e,t,i,s,r=!1){return{id:n,kind:e,grid:zE(e),x:t,z:i,owner:s,indestructible:r}}[Ot(100,"wall",-20,-35),Ot(101,"wall",35,55),Ot(102,"bunker",-55,40),Ot(103,"tower",70,-70),Ot(104,"depot",15,-55),Ot(105,"scan",-40,-80),Ot(106,"pylon",-6,70),Ot(107,"pylon",6,70),...Am.map((n,e)=>Ot(200+e,n.kind,n.x,n.z))];function Rm(n,e){const t=[];for(let i=0;i<n.size.z;i++)for(let s=0;s<n.size.y;s++)for(let r=0;r<n.size.x;r++){const o=Gt(n,r,s,i);if(!o)continue;(e==="hull"?o.type==="core":e==="turret"?o.type==="gun":s===0)&&t.push([r,s,i])}return t}const kE=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function Oa(n,e,t,i=1/0){if(e.length===0){const f=[];for(let u=0;u<n.size.z;u++)for(let p=0;p<n.size.y;p++)for(let g=0;g<n.size.x;g++){const v=Gt(n,g,p,u);v&&(f.length<i&&(f.push([g,p,u]),t&&t.push(v.type)),Es(n,g,p,u,null))}return f}const s=n.size.x,r=n.size.y,o=n.size.z,a=new Uint8Array(s*r*o),l=(f,u,p)=>f+u*s+p*s*r,c=[];for(const f of e){const u=f[0],p=f[1],g=f[2];if(u<0||p<0||g<0||u>=s||p>=r||g>=o)continue;const v=l(u,p,g);a[v]||(a[v]=1,c.push(v))}for(;c.length;){const f=c.pop(),u=f%s,p=Math.floor(f/s)%r,g=Math.floor(f/(s*r));for(const v of kE){const x=u+v[0],m=p+v[1],S=g+v[2];if(x<0||m<0||S<0||x>=s||m>=r||S>=o)continue;const M=l(x,m,S);a[M]||!n.cells[M]||(a[M]=1,c.push(M))}}const d=[];for(let f=0;f<o;f++)for(let u=0;u<r;u++)for(let p=0;p<s;p++){const g=l(p,u,f);!n.cells[g]||a[g]||(d.length<i&&(d.push([p,u,f]),t&&t.push(n.cells[g].type)),Es(n,p,u,f,null))}return d}function Eo(n,e,t,i,s=!1){const r=he,o=[e[0]/r+n.size.x/2,e[1]/r,e[2]/r+n.size.z/2],a=[t[0]/r,t[1]/r,t[2]/r];if(a[0]===0&&a[1]===0&&a[2]===0)return[];let l=0,c=i;for(let m=0;m<3;m++){const M=m===0?n.size.x:m===1?n.size.y:n.size.z;if(Math.abs(a[m])<1e-12){if(o[m]<0||o[m]>M)return[];continue}let _=(0-o[m])/a[m],A=(M-o[m])/a[m];if(_>A&&([_,A]=[A,_]),_>l&&(l=_),A<c&&(c=A),l>c)return[]}if(c<0)return[];const d=Math.min(i,c),f=[Math.floor(o[0]),Math.floor(o[1]),Math.floor(o[2])],u=[a[0]>0?1:a[0]<0?-1:0,a[1]>0?1:a[1]<0?-1:0,a[2]>0?1:a[2]<0?-1:0],p=[a[0]!==0?Math.abs(1/a[0]):1/0,a[1]!==0?Math.abs(1/a[1]):1/0,a[2]!==0?Math.abs(1/a[2]):1/0],g=[0,1,2].map(m=>a[m]===0?1/0:((u[m]>0?f[m]+1:f[m])-o[m])/a[m]),v=[];let x=0;for(let m=0;m<1024&&!(x>d||hd(n,f[0],f[1],f[2])&&Gt(n,f[0],f[1],f[2])&&(v.push({cell:[f[0],f[1],f[2]],t:x}),s));m++){const S=g[0]<=g[1]?g[0]<=g[2]?0:2:g[1]<=g[2]?1:2;x=g[S],f[S]+=u[S],g[S]+=p[S]}return v}const Cm=120,wm=.9,UE=6,NE=1,Pm=2.5,Lm=3,Dm=400,FE=72,Ba=4096,ol=36e3,Im=7200,HE=45,OE={hull:2,tread:2,gun:1.5,engine:2,core:3,ammo:1,scanner:5},zm=7,BE=6,gc=4,_s=9,To=6.5,GE=7,eh=100,th=12,VE=6,WE=2400,XE=3,qE=8,km=600,YE=8,KE=8,$E=180,ZE=60,jE=5;function Tu(n){const e=Math.max(0,Math.min(n,jE));return $E+e*ZE}const JE=30,Um=150,QE=300,bu=180,e1=120;function us(n,e){const t=e.human===!0&&n.bomber?.playerControlled===!0&&n.bomber.owner===e.id;return e.alive&&n.tick-e.spawnTick>=e1&&!t}function vd(n,e,t){let i=n.incomingFire.get(e);i||(i=new Map,n.incomingFire.set(e,i)),i.set(t,n.tick)}function Nm(n,e,t=bu){const i=n.incomingFire.get(e);return i?[...i.entries()].filter(([,s])=>n.tick-s<=t).map(([s])=>s):[]}function Ts(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return!0;const r=[i[0]/s,i[1]/s,i[2]/s];for(const o of n.structures){if(o.grid.cells.every(l=>!l))continue;const a=[e[0]-o.x,e[1],e[2]-o.z];if(Eo(o.grid,a,r,s,!0).length)return!1}return!0}function t1(n,e,t,i,s){let r=i,o="max";if(t[1]<-1e-6){const a=-e[1]/t[1];a>=0&&a<r&&(r=a,o="ground")}for(const a of n.structures){if(a.grid.cells.every(d=>!d))continue;const l=[e[0]-a.x,e[1],e[2]-a.z],c=Eo(a.grid,l,t,r,!0);c.length&&c[0].t<r&&(r=c[0].t,o="grid")}for(const a of n.tanks)if(!(!a.alive||a.id===s))for(const l of["hull","turret"]){const c=l==="hull"?a.hull:a.turret,d=l==="hull"?Tl:Em,f=d(a,e),u=n1(d(a,[e[0]+t[0],e[1]+t[1],e[2]+t[2]]),f),p=Eo(c,f,u,r,!0);p.length&&p[0].t<r&&(r=p[0].t,o="grid")}return{pos:[e[0]+t[0]*r,e[1]+t[1]*r,e[2]+t[2]*r],hit:o}}const n1=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]];function qr(n,e,t,i){let s=n.awareness.get(e.id);s||(s=new Map,n.awareness.set(e.id,s)),s.set(t.id,{x:t.x,z:t.z,heading:t.heading,turretYaw:t.turretYaw,tick:n.tick,source:i})}function Fm(n){for(const s of n.structures)s.untilTick===void 0||n.tick<s.untilTick||s.grid.cells.some(Boolean)&&(s.grid.cells.fill(null),s.grid.rev++);for(const[s,r]of n.incomingFire){for(const[o,a]of r)n.tick-a>bu&&r.delete(o);r.size||n.incomingFire.delete(s)}const e=n.tanks.filter(s=>s.alive),t=(s,r)=>n.mode!=="tdm"||s.team!==r.team,i=n.tick%6===0;for(const s of e){let r=n.awareness.get(s.id);r||(r=new Map,n.awareness.set(s.id,r));for(const[o,a]of r){const l=a.source==="gunfire"||a.source==="ping"?bu:QE;n.tick-a.tick>l&&r.delete(o)}if(!(n.stormUntil>n.tick))for(const o of n.tanks){if(o.id===s.id||!t(s,o)||!us(n,o))continue;const a=Math.hypot(o.x-s.x,o.z-s.z);a<=JE?qr(n,s,o,"proximity"):i&&a<=Um&&Ts(n,[s.x,1.2,s.z],[o.x,1.2,o.z])&&qr(n,s,o,"los")}}for(const s of n.events)if(s.kind==="fire"){const r=n.tanks.find(o=>o.id===s.owner);if(!r||!us(n,r))continue;for(const o of e){if(o.id===r.id||!t(o,r))continue;qr(n,o,r,"gunfire");const a=[o.x-s.pos[0],1.2-s.pos[1],o.z-s.pos[2]],l=Math.max(0,Math.min(120,a[0]*s.dir[0]+a[1]*s.dir[1]+a[2]*s.dir[2]));Math.hypot(a[0]-s.dir[0]*l,a[1]-s.dir[1]*l,a[2]-s.dir[2]*l)<3.5&&(n.threats.set(o.id,{tick:n.tick,from:r.id}),vd(n,o.id,r.id))}}else if(s.kind==="scanPing"&&s.owner===void 0)for(const r of e)for(const o of n.tanks)o.id!==r.id&&t(r,o)&&us(n,o)&&qr(n,r,o,"ping");if(n.tick%Ky===0)for(const s of n.structures){if(s.kind!=="beacon"||s.owner===void 0||!s.grid.cells.some(Boolean))continue;const r=n.tanks.find(a=>a.id===s.owner&&a.alive);if(!r)continue;const o=n.mode==="tdm"?n.tanks.filter(a=>a.alive&&a.team===r.team):[r];for(const a of n.tanks)if(us(n,a)&&!(Math.hypot(a.x-s.x,a.z-s.z)>Yy))for(const l of o)l.id===a.id||!t(l,a)||qr(n,l,a,"ping");n.events.push({kind:"scanPing",owner:s.owner,pos:[s.x,.5,s.z]})}}function Hm(n,e){const t=n.bases.find(r=>r.team===e)??n.bases[0];if(!t)return{x:0,z:0,heading:0};const i=t.stages[0],s=i?Math.atan2(i.x-t.spawnX,i.z-t.spawnZ):0;for(let r=0;r<30;r++){const o=n.rng.next()*Math.PI*2,a=1+n.rng.next()*6,l=Math.max(-190,Math.min(190,t.spawnX+Math.sin(o)*a)),c=Math.max(-190,Math.min(190,t.spawnZ+Math.cos(o)*a));let d=!0;for(const f of n.structures){if(!f.grid.cells.some(g=>g))continue;const u=f.grid.size.x*he/2+2.5,p=f.grid.size.z*he/2+2.5;if(Math.abs(l-f.x)<u&&Math.abs(c-f.z)<p){d=!1;break}}if(d&&!n.tanks.some(f=>f.alive&&Math.hypot(f.x-l,f.z-c)<4))return{x:l,z:c,heading:s}}return{x:t.spawnX,z:t.spawnZ,heading:s}}const Om=[{x:-170,z:0},{x:170,z:0},{x:0,z:-170},{x:0,z:170},{x:-120,z:-120},{x:120,z:-120},{x:-120,z:120},{x:120,z:120}];function Bm(n){let e=null,t=-1/0;for(const s of n.spawns){let r=!0;for(const a of n.structures){if(!a.grid.cells.some(d=>d))continue;const l=a.grid.size.x*he/2+3,c=a.grid.size.z*he/2+3;if(Math.abs(s.x-a.x)<l&&Math.abs(s.z-a.z)<c){r=!1;break}}if(!r)continue;for(const a of n.mines)if(Math.hypot(s.x-a.x,s.z-a.z)<7){r=!1;break}if(!r)continue;for(const a of n.caltrops)if(Math.hypot(s.x-a.x,s.z-a.z)<a.radius+2){r=!1;break}if(!r)continue;let o=1/0;for(const a of n.tanks)a.alive&&(o=Math.min(o,Math.hypot(a.x-s.x,a.z-s.z)));o>t&&(t=o,e={x:s.x,z:s.z,heading:s.heading})}const i=n.spawns[0]??{x:0,z:0,heading:0};return e??i}function Ri(n,e){if(e.untilTick!==void 0&&n.tick>=e.untilTick||e.charges!==void 0&&e.charges<=0)return!1;if(e.kind==="shield")return!0;const t=n.structures.find(s=>s.id===e.pylonA),i=n.structures.find(s=>s.id===e.pylonB);return!!t&&!!i&&t.grid.cells.some(s=>s)&&i.grid.cells.some(s=>s)}function i1(n,e,t,i){if(e[1]>n.height||e[1]+t[1]*i<0)return null;const s=n.bx-n.ax,r=n.bz-n.az,o=t[0]*r-t[2]*s;if(Math.abs(o)<1e-9)return null;const a=n.ax-e[0],l=n.az-e[2],c=(a*r-l*s)/o,d=(a*t[2]-l*t[0])/o;return c<0||c>i||d<0||d>1?null:c}function s1(n,e,t,i){const s=n.bx-n.ax,r=n.bz-n.az,o=s*s+r*r;let a=((e-n.ax)*s+(t-n.az)*r)/o;a=Math.max(0,Math.min(1,a));const l=n.ax+s*a,c=n.az+r*a,d=e-l,f=t-c,u=Math.hypot(d,f);if(u>=i||u<1e-9)return null;const p=(i-u)/u;return{x:d*p,z:f*p}}const Xi={slow:{speedMul:.9,slew:1.4,thinkTicks:24,err:.105,cooldown:[.9,1.2],range:[60,100],turretShotChance:.1},super:{speedMul:1.2,slew:2.094,thinkTicks:15,err:.035,cooldown:[.6,.9],range:[40,80],turretShotChance:.15},turret:{speedMul:0,slew:1.6,thinkTicks:15,err:.03,cooldown:[.9,1.3],range:[0,50],turretShotChance:.2}};function bl(n,e=!1){return{kind:n,mode:"patrol",targetId:null,playerTracker:e,aim:null,aimY:.45,patrolGoal:null,investigateGoal:null,searchCenter:null,searchUntilTick:0,coverGoal:null,coverStructureId:null,nextCoverSeekTick:0,orbitAngle:null,orbitDirection:1,nextOrbitTick:0,fleeGoal:null,nextFleeSeekTick:0,avoidGoal:null,reposition:null,objective:null,path:[],pathGoal:null,pathTick:-9999,nextThink:0,lastTargetSwitchTick:-9999,stuckTicks:0,lastThrottle:0,lastShotTick:-9999,shotsAtContact:0,lastX:0,lastZ:0,debug:{intent:null,los:!1,err:0,evading:!1,outnumbered:!1,leash:!1}}}const at=(n,e,t)=>n<e?e:n>t?t:n,no=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),Bi=n=>{for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n},At=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Ga=n=>n.id*37%9-4,jn=2.4,ds=24,ii=Math.ceil(380/ds),nh=new WeakMap;function zo(n){const e=nh.get(n);if(e&&e.tick===n.tick)return e.list;const t=n.structures.filter(i=>i.grid.cells.some(s=>s));return nh.set(n,{tick:n.tick,list:t}),t}const ih=new WeakMap;function r1(n){const e=ih.get(n);if(e&&e.tick===n.tick)return e.buckets;const t=Array.from({length:ii*ii},()=>[]);for(const i of zo(n)){const s=i.grid.size.x*he/2+jn,r=i.grid.size.z*he/2+jn,o=at(Math.floor((i.x-s+190)/ds),0,ii-1),a=at(Math.floor((i.x+s+190)/ds),0,ii-1),l=at(Math.floor((i.z-r+190)/ds),0,ii-1),c=at(Math.floor((i.z+r+190)/ds),0,ii-1);for(let d=l;d<=c;d++)for(let f=o;f<=a;f++)t[d*ii+f].push(i)}return ih.set(n,{tick:n.tick,buckets:t}),t}function _d(n,e,t,i,s){if(Math.abs(t)>n.arenaHalf-s||Math.abs(i)>n.arenaHalf-s)return!0;const r=s===jn?r1(n)[at(Math.floor((i+190)/ds),0,ii-1)*ii+at(Math.floor((t+190)/ds),0,ii-1)]:e;for(const o of r){const a=o.grid.size.x*he/2+s,l=o.grid.size.z*he/2+s;if(Math.abs(t-o.x)<a&&Math.abs(i-o.z)<l)return!0}return!1}function Gm(n,e,t,i=jn){return _d(n,zo(n),e,t,i)}function bs(n,e,t,i=jn,s=zo(n)){const r=At(e,t),o=Math.max(1,Math.ceil(r/2));for(let a=1;a<=o;a++){const l=a/o;if(_d(n,s,e.x+(t.x-e.x)*l,e.z+(t.z-e.z)*l,i))return!1}return!0}function o1(n,e,t,i){const s=i.x-t.x,r=i.z-t.z,o=Math.hypot(s,r);if(o<.001)return i;const a=Ga(e)*1.1,l={x:i.x+-r/o*a,z:i.z+s/o*a};return bs(n,t,l)?l:i}function a1(n,e){let t=0;for(const i of n.tanks){if(i.id===e.id||!i.alive||i.team!==e.team)continue;const s=i.x-e.x,r=i.z-e.z,o=Math.hypot(s,r);if(o<.1||o>7)continue;const a=Bi(Math.atan2(s,r)-e.heading);Math.abs(a)>=.8||(t+=a>0?-.35:.35)}return at(t,-.5,.5)}function sh(n,e,t,i,s){const r=no(e,t),o=zo(n);if(bs(n,e,t,jn,o)){const d=Bi(r+a1(n,e)-e.heading);s.turn=Math.abs(d)<.025?0:at(d*1.6,-1,1),s.throttle=Math.abs(d)>1.1?Math.min(i,.2):i;return}let a=null;const l=[0,.35,-.35,.7,-.7,1.05,-1.05,1.4,-1.4,1.75,-1.75,2.1,-2.1];for(const d of l){const f=r+d,u={x:e.x+Math.sin(f)*7,z:e.z+Math.cos(f)*7};if(_d(n,o,u.x,u.z,jn)||!bs(n,e,u,jn,o))continue;const p=Math.abs(d)*1.4-Math.cos(Bi(f-r))*.5;(!a||p<a.score)&&(a={angle:f,score:p})}if(!a){const d=Bi(r+Math.PI-e.heading);s.turn=at(d*1.6,-1,1),s.throttle=-.35;return}const c=Bi(a.angle-e.heading);s.turn=Math.abs(c)<.025?0:at(c*1.6,-1,1),s.throttle=Math.abs(c)>1.1?Math.min(i*.7,.2):i*.75}function l1(n,e,t){const i=n.awareness.get(e.id);if(!i)return null;const s=[];for(const[f,u]of i){const p=n.tanks.find(x=>x.id===f);if(!p||!us(n,p))continue;const g=At(e,p)<=Um&&Ts(n,[e.x,1.2,e.z],[p.x,1.2,p.z]),v=g?At(e,p):At(e,u);t.kind==="turret"&&v>Xi.turret.range[1]||s.push({id:f,k:u,target:p,visual:g,distance:v})}const r=s.find(f=>f.id===t.targetId),o=s.filter(f=>f.visual),a=n.threats.get(e.id);if(a&&n.tick-a.tick<360){const f=s.find(u=>u.id===a.from);if(f&&(f.visual||!o.length))return f}const l=new Set(Nm(n,e.id));if(l.size>1){t.debug.outnumbered=!0;const f=s.filter(g=>l.has(g.id)),u=f.filter(g=>g.visual);if(r?.visual&&!u.length)return r;if(r?.visual&&u.some(g=>g.id===r.id)){const g=[...u].sort((x,m)=>x.distance-m.distance)[0],v=n.tick-t.lastTargetSwitchTick<60;return!g||v||g.distance+12>=r.distance?r:g}const p=[...u.length?u:f].sort((g,v)=>g.distance-v.distance)[0];if(p)return p}t.debug.outnumbered=!1;const c=f=>n.tanks.find(u=>u.id===f)?.human===!0;if(t.playerTracker){const f=s.find(u=>c(u.id));if(f)return f}return r&&n.tick-t.lastTargetSwitchTick<180?r:s.filter(f=>!c(f.id)).sort((f,u)=>u.k.tick-f.k.tick)[0]??s.sort((f,u)=>u.k.tick-f.k.tick)[0]??null}const En=4,Tn=-190,it=Math.ceil((190-Tn)/En),rh=new WeakMap;function c1(n){const e=rh.get(n);if(e&&n.tick-e.tick<60)return e.blocked;const t=new Uint8Array(it*it),i=zo(n),s=n.arenaHalf-jn;for(let r=0;r<it;r++){const o=Tn+(r+.5)*En,a=Math.abs(o)>s;for(let l=0;l<it;l++){const c=Tn+(l+.5)*En;(a||Math.abs(c)>s)&&(t[r*it+l]=1)}}for(const r of i){const o=r.grid.size.x*he/2+jn,a=r.grid.size.z*he/2+jn,l=at(Math.floor((r.x-o-Tn)/En),0,it-1),c=at(Math.floor((r.x+o-Tn)/En),0,it-1),d=at(Math.floor((r.z-a-Tn)/En),0,it-1),f=at(Math.floor((r.z+a-Tn)/En),0,it-1);for(let u=d;u<=f;u++){const p=Tn+(u+.5)*En;if(!(Math.abs(p-r.z)>=a))for(let g=l;g<=c;g++){const v=Tn+(g+.5)*En;Math.abs(v-r.x)<o&&(t[u*it+g]=1)}}}return rh.set(n,{tick:n.tick,blocked:t}),t}function oh(n,e){const t=at(Math.floor((n-Tn)/En),0,it-1);return at(Math.floor((e-Tn)/En),0,it-1)*it+t}function ah(n,e){if(!n[e])return e;const t=e%it,i=Math.floor(e/it);for(let s=1;s<=6;s++)for(let r=-s;r<=s;r++)for(let o=-s;o<=s;o++){if(Math.abs(o)!==s&&Math.abs(r)!==s)continue;const a=t+o,l=i+r;if(a<0||l<0||a>=it||l>=it)continue;const c=l*it+a;if(!n[c])return c}return null}const u1=new Float32Array(it*it),d1=new Float32Array(it*it),f1=new Int32Array(it*it),h1=new Uint8Array(it*it);let p1=[];function m1(n,e,t){const i=c1(n),s=ah(i,oh(e.x,e.z)),r=ah(i,oh(t.x,t.z));if(s===null||r===null)return[];if(s===r)return[t];const o=u1.fill(1/0),a=d1.fill(1/0),l=f1.fill(-1),c=h1.fill(0),d=p1;d.length=0;const f=r%it,u=Math.floor(r/it),p=m=>{const S=Math.abs(m%it-f),M=Math.abs(Math.floor(m/it)-u);return Math.max(S,M)+.4142*Math.min(S,M)},g=m=>{d.push(m);let S=d.length-1;for(;S>0;){const M=S-1>>1;if(a[d[M]]<=a[d[S]])break;[d[M],d[S]]=[d[S],d[M]],S=M}},v=()=>{const m=d[0],S=d.pop();if(d.length){d[0]=S;let M=0;for(;;){const _=M*2+1,A=_+1;let R=M;if(_<d.length&&a[d[_]]<a[d[R]]&&(R=_),A<d.length&&a[d[A]]<a[d[R]]&&(R=A),R===M)break;[d[M],d[R]]=[d[R],d[M]],M=R}}return m};o[s]=0,a[s]=p(s),g(s);let x=0;for(;d.length&&x++<18e3;){const m=v();if(c[m])continue;if(c[m]=1,m===r){const _=[];for(let D=m;D!==-1;D=l[D])_.push(D);_.reverse();const A=_.map(D=>({x:Tn+(D%it+.5)*En,z:Tn+(Math.floor(D/it)+.5)*En})),R=[];let w=0;for(;w<A.length-1;){let D=w+1;const T=Math.min(A.length-1,w+12);for(let E=T;E>w;E--)if(bs(n,A[w],A[E])){D=E;break}R.push(A[D]),w=D}return R}const S=m%it,M=Math.floor(m/it);for(let _=-1;_<=1;_++)for(let A=-1;A<=1;A++){if(A===0&&_===0)continue;const R=S+A,w=M+_;if(R<0||w<0||R>=it||w>=it)continue;const D=w*it+R;if(i[D]||c[D]||A!==0&&_!==0&&(i[M*it+R]||i[w*it+S]))continue;const T=A!==0&&_!==0?1.4142:1;o[m]+T>=o[D]||(l[D]=m,o[D]=o[m]+T,a[D]=o[D]+p(D),g(D))}}return[]}function g1(n,e,t,i,s,r){if((!t.path.length||n.tick-t.pathTick>15)&&bs(n,e,i)){t.path=[],t.pathGoal=null,sh(n,e,i,s,r);return}for((!t.pathGoal||At(t.pathGoal,i)>4||n.tick-t.pathTick>120)&&(t.path=m1(n,e,i),t.pathGoal={x:i.x,z:i.z},t.pathTick=n.tick);t.path.length&&At(e,t.path[0])<2.5;)t.path.shift();sh(n,e,o1(n,e,e,t.path[0]??i),s,r)}function Au(n,e){let t={x:e.x,z:e.z};for(let i=0;i<12;i++){const s=n.rng.next()*Math.PI*2,r=45+n.rng.next()*65;if(t={x:at(e.x+Math.sin(s)*r,-190,190),z:at(e.z+Math.cos(s)*r,-190,190)},!Gm(n,t.x,t.z)&&bs(n,e,t))break}return t}function x1(n,e){let t={x:e.x,z:e.z};for(let i=0;i<5;i++){const s=n.rng.next()*Math.PI*2,r=18+n.rng.next()*22;if(t={x:at(e.x+Math.sin(s)*r,-190,190),z:at(e.z+Math.cos(s)*r,-190,190)},!Gm(n,t.x,t.z))break}return t}function v1(n){const e=n.kind==="pine",t=(e?1.5:n.grid.size.x*he)/2+2.2,i=(e?1.5:n.grid.size.z*he)/2+2.2,s=at(Math.ceil(n.grid.size.x*he/4),2,4),r=at(Math.ceil(n.grid.size.z*he/4),2,4),o=[];for(let a=0;a<=s;a++){const l=-t+2*t*a/s;o.push({x:n.x+l,z:n.z-i},{x:n.x+l,z:n.z+i})}for(let a=1;a<r;a++){const l=-i+2*i*a/r;o.push({x:n.x-t,z:n.z+l},{x:n.x+t,z:n.z+l})}return o.map(a=>({x:at(a.x,-190,190),z:at(a.z,-190,190)}))}function Vm(n,e,t){return n.structures.some(i=>{if(i.id===t||!i.grid.cells.some(o=>o))return!1;const s=i.grid.size.x*he/2+1.7,r=i.grid.size.z*he/2+1.7;return Math.abs(e.x-i.x)<s&&Math.abs(e.z-i.z)<r})}function lh(n,e,t){return!Ts(n,[t.x,1.2,t.z],[e.x,.45,e.z])}function _1(n,e,t){for(const[i,s]of n.brains){if(i===e.id||s.coverStructureId!==t)continue;const r=n.tanks.find(o=>o.id===i);if(r?.alive&&(n.mode!=="tdm"||r.team===e.team))return!0}return!1}function M1(n,e,t,i,s){const r=(i[0]+i[1])/2,o=s.length?s:[t];let a=null,l=1/0;for(const c of n.structures)if(!(!c.grid.cells.some(d=>d)||At(e,c)>55||_1(n,e,c.id)))for(const d of v1(c)){const f=At(e,d),u=At(t,d);if(f>45||u<i[0]-15||u>i[1]+15||Vm(n,d,c.id)||!Ts(n,[d.x,1.2,d.z],[t.x,.45,t.z])||!lh(n,d,t))continue;const p=o.filter(v=>lh(n,d,v)).length,g=f+Math.abs(u-r)*.7-p*4;g<l&&(l=g,a={x:d.x,z:d.z,structureId:c.id})}return a}function S1(n,e,t){const s=Xi[e.kind].turretShotChance*(n.tanks.find(r=>r.id===t)?.human?.5:1);e.aimY=n.rng.next()<s?1.2:.45+n.rng.next()*.12}function ch(n,e,t){return n.mapId!=="maze"?480:Math.min(5e3,Math.max(900,Math.ceil(At(e,t)*24)))}function y1(n){const{x:e,y:t,z:i}=n.grid.size;for(let s=0;s<t;s++)for(let r=0;r<i;r++)for(let o=0;o<e;o++)if(Gt(n.grid,o,s,r))return{x:n.x+(o-e/2+.5)*he,z:n.z+(r-i/2+.5)*he,y:(s+.5)*he};return{x:n.x,z:n.z,y:1.2}}function E1(n,e){if(n.mode!=="tdm"||e.team<0||e.team>1)return null;const t=n.teamOrders.get(e.team);if(t?.order==="follow"){const l=n.tanks.find(c=>c.id===t.sourceId&&c.alive);if(l){const c=Ga(e)*1.4,d=9;return{x:at(l.x-Math.sin(l.heading)*d+Math.cos(l.heading)*c,-190,190),z:at(l.z-Math.cos(l.heading)*d-Math.sin(l.heading)*c,-190,190),holdRadius:4,siegeId:null,aim:null}}}if(t?.order==="defend"){const l=n.bases.find(d=>d.team===e.team),c=l?n.captures.find(d=>d.baseTeam===l.team):void 0;if(l&&c&&c.stage<l.stages.length){const d=l.stages[c.stage];return{x:d.x,z:d.z+Ga(e)*.8,holdRadius:5,siegeId:null,aim:null}}}const i=n.bases.find(l=>l.team!==e.team);if(!i)return null;const s=n.captures.find(l=>l.baseTeam===i.team);if(!s||s.stage>=i.stages.length)return null;const r=i.stages[s.stage],o=n.fences.find(l=>l.kind==="gate"&&l.passTeam===i.team);if(o&&Ri(n,o)){const l=[o.pylonA,o.pylonB].map(c=>n.structures.find(d=>d.id===c)).filter(c=>!!c&&c.grid.cells.some(Boolean));if(l.length){const c=l.sort((g,v)=>At(e,g)-At(e,v))[0],d=-c.x,f=-c.z,u=Math.hypot(d,f)||1,p=12;return{x:c.x+d/u*p,z:c.z+f/u*p,holdRadius:2.5,siegeId:c.id,aim:y1(c)}}}const a=Ga(e)*1.2;return{x:r.x,z:r.z+a,holdRadius:Math.max(2.5,r.radius*.6),siegeId:null,aim:null}}function uh(n,e,t,i,s){n.aim={x:n.aim?n.aim.x+(e-n.aim.x)*s:e,z:n.aim?n.aim.z+(t-n.aim.z)*s:t,y:i}}function Wm(n,e,t){const i={throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1};if(n.tick<e.nextThink)return Ks(n,e,t,i);e.nextThink=n.tick+Xi[e.kind].thinkTicks;const s=At(t,{x:e.lastX,z:e.lastZ});if(e.stuckTicks=e.lastThrottle>.25&&s<.2?e.stuckTicks+Xi[e.kind].thinkTicks:0,e.lastX=t.x,e.lastZ=t.z,e.stuckTicks>180){e.stuckTicks=0;const f=n.rng.next()*Math.PI*2;let u={x:at(t.x+Math.sin(f)*30,-190,190),z:at(t.z+Math.cos(f)*30,-190,190)};for(let p=0;p<12&&(Vm(n,u,-1)||!bs(n,t,u));p++){const g=n.rng.next()*Math.PI*2;u={x:at(t.x+Math.sin(g)*30,-190,190),z:at(t.z+Math.cos(g)*30,-190,190)}}e.mode==="engage"?e.avoidGoal=u:(e.mode="reposition",e.reposition=u)}e.objective=e.kind==="turret"?null:E1(n,t);const r=n.tanks.find(f=>f.id===e.targetId);e.targetId!==null&&(!r||!r.alive)&&(e.targetId=null,e.aim=null,e.mode="patrol",e.patrolGoal=null,e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.shotsAtContact=0);const o=l1(n,t,e);if(!o)return e.mode==="investigate"&&e.investigateGoal&&n.tick<=e.searchUntilTick?(e.targetId=null,e.aim=null,e.debug.los=!1,e.debug.intent=[e.investigateGoal.x,.8,e.investigateGoal.z],Ks(n,e,t,i)):(e.targetId=null,e.aim=null,e.mode="patrol",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,(!e.patrolGoal||At(t,e.patrolGoal)<8)&&(e.patrolGoal=Au(n,t)),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],e.debug.los=!1,Ks(n,e,t,i));const a=e.targetId!==o.id;a&&(e.lastTargetSwitchTick=n.tick,e.shotsAtContact=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null),e.targetId=o.id;const l=o.target,c=o.k,d=o.visual;if(e.debug.los=d,d){e.mode="engage",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.reposition=null,(a||e.shotsAtContact===0||e.shotsAtContact%8===0)&&S1(n,e,l.id);const u=At(t,l)/Cm*(e.kind==="super"?.85:.65),p=l.x+Math.sin(l.heading)*l.speed*u,g=l.z+Math.cos(l.heading)*l.speed*u;return uh(e,p,g,e.aimY,e.aim?.35:1),e.debug.intent=[p,g,e.aimY],Ks(n,e,t,i)}return e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.mode!=="investigate"&&e.mode!=="reposition"?(e.mode="investigate",e.searchCenter={x:c.x,z:c.z},e.searchUntilTick=n.tick+ch(n,t,c),e.investigateGoal={x:c.x,z:c.z},e.reposition=null):(e.searchCenter={x:c.x,z:c.z},e.searchUntilTick=Math.max(e.searchUntilTick,n.tick+ch(n,t,c)),(!e.investigateGoal||At(t,e.investigateGoal)<6)&&(e.investigateGoal=x1(n,e.searchCenter))),n.tick>e.searchUntilTick?(e.mode="patrol",e.targetId=null,e.aim=null,e.investigateGoal=null,e.searchCenter=null,e.patrolGoal=Au(n,t),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],Ks(n,e,t,i)):(uh(e,e.investigateGoal.x,e.investigateGoal.z,.8,e.aim?.25:1),e.debug.intent=[e.investigateGoal.x,.8,e.investigateGoal.z],Ks(n,e,t,i))}function T1(n,e){const t=n.awareness.get(e.id);return t?Nm(n,e.id).map(i=>t.get(i)).filter(i=>!!i).map(i=>({x:i.x,z:i.z})):[]}function Ks(n,e,t,i){const s=b1(n,e,t,i);return e.lastThrottle=s.throttle,s}function b1(n,e,t,i){const s=Xi[e.kind];e.debug.leash=!1;const r=n.tanks.find(S=>S.id===e.targetId);e.mode==="engage"&&(!r||!r.alive)&&(e.mode="patrol",e.targetId=null,e.aim=null,e.patrolGoal=null);const o=e.objective&&e.objective.siegeId!==null?e.objective.aim:null,a=e.mode==="patrol"&&!!e.objective&&e.objective.siegeId!==null,l=md(t.turret,"gun")===0,c=T1(n,t),d=c.length>1,f=n.threats.get(t.id),u=f!==void 0&&n.tick-f.tick<90;e.debug.outnumbered=d,e.debug.evading=u;let p=null,g=0;const v=n.mode==="tdm"?n.teamOrders.get(t.team)?.order:void 0,x=(v==="follow"||v==="defend")&&e.mode==="engage"?e.objective:null,m=!!x&&At(t,x)>(v==="follow"?20:18);if(e.debug.leash=m,l)p=e.aim??e.investigateGoal??e.patrolGoal,g=1;else if(e.avoidGoal)p=e.avoidGoal,g=.8,At(t,p)<3&&(e.avoidGoal=null);else if(m&&x)e.fleeGoal=null,e.coverGoal=null,e.coverStructureId=null,p=x,g=.95;else if(d){if(e.fleeGoal=null,p=null,i.throttle=-.8,r){const S=Bi(no(t,r)-t.heading);i.turn=Math.abs(S)>1.2?at(S*.8,-.35,.35):0}e.coverGoal=null,e.coverStructureId=null}else if(e.mode==="patrol"&&e.objective)e.fleeGoal=null,p=At(t,e.objective)<=e.objective.holdRadius?null:e.objective,g=.7,e.objective.siegeId!==null&&e.objective.aim&&(e.aim=e.objective.aim,e.aimY=e.objective.aim.y);else if(e.mode==="patrol")e.fleeGoal=null,(!e.patrolGoal||At(t,e.patrolGoal)<8)&&(e.patrolGoal=Au(n,t)),p=e.patrolGoal,g=.85;else if(e.mode==="investigate")e.fleeGoal=null,p=e.investigateGoal,g=.95;else if(e.mode==="reposition")e.fleeGoal=null,p=e.reposition,g=.75,p&&At(t,p)<6&&(e.reposition=null,e.mode=e.targetId?"investigate":"patrol");else if(e.mode==="engage"&&r){e.fleeGoal=null;const S=At(t,r);if(e.coverStructureId!==null&&!n.structures.some(_=>_.id===e.coverStructureId&&_.grid.cells.some(A=>A))||n.tick>=e.nextCoverSeekTick){const _=M1(n,t,r,s.range,c);e.coverGoal=_?{x:_.x,z:_.z}:null,e.coverStructureId=_?.structureId??null,e.nextCoverSeekTick=n.tick+(u?45:90)}if(u&&S<s.range[1]+20&&(!e.coverGoal||At(t,e.coverGoal)>18))p=null,i.throttle=-.8,i.turn=0;else if(S<s.range[0])e.coverGoal=null,p=null,i.throttle=-.65,i.turn=0;else if(e.coverGoal&&At(t,e.coverGoal)<3)p=e.coverGoal,g=0;else if(e.coverGoal)p=e.coverGoal,g=.55;else if(S>s.range[1])e.coverGoal=null,p=r,g=.95;else if(e.coverGoal)p=e.coverGoal,g=.45;else{e.orbitAngle===null&&(e.orbitAngle=no(r,t)),n.tick>=e.nextOrbitTick&&(e.orbitAngle+=e.orbitDirection*.16,e.nextOrbitTick=n.tick+30);const _=(s.range[0]+s.range[1])/2;p={x:at(r.x+Math.sin(e.orbitAngle)*_,-190,190),z:at(r.z+Math.cos(e.orbitAngle)*_,-190,190)},g=u?.5:.35}}if(p&&g1(n,t,e,p,g,i),l||e.mode==="patrol"&&(i.turretYaw=Math.sin(n.tick*.01+t.id)*.35,!a))return i;if(e.aim){const S=Bi(no(t,e.aim)-t.heading),M=Bi(S-t.turretYaw);i.turretYaw=Math.abs(M)<.015?0:at(M*3,-1,1);const _=Math.hypot(e.aim.x-t.x,e.aim.z-t.z),A=t.turretPivot.y+he,R=Math.atan2(e.aim.y-A,_);i.gunPitch=at((R-t.gunPitch)*3,-1,1);const w=s.range[1]+(e.kind==="turret"?0:40),D=!!r&&e.debug.los&&Ts(n,[t.x,1.2,t.z],[r.x,1.2,r.z]);let T=!1;if(a&&o){const E=t.x-o.x,z=t.z-o.z,H=Math.hypot(E,z)||1,Y=[o.x+E/H*1.2,o.y,o.z+z/H*1.2];T=Ts(n,[t.x,1.2,t.z],Y)}if((D||T)&&Math.abs(M)<.1&&_<w&&t.cooldown===0){const E=1+_/100+(r?r.speed*Math.abs(Math.sin(r.heading-no(t,r)))/10:0),z=e.shotsAtContact===0?2:1,H=a?s.err*.2:s.err*E*z;e.debug.err=H,t.turretYaw+=(n.rng.next()-.5)*2*H,i.fire=!0,e.shotsAtContact++,e.lastShotTick=n.tick}}return i}function A1(n=ol){return{state:"dormant",untilTick:n-Im,nextBomb:0,bombsLeft:0}}function R1(n){const e=n.volcano;if(n.sky.volcano&&!(n.tick<n.matchTicks-Im))if(e.state==="dormant")e.state="rumble",e.untilTick=n.tick+600,n.events.push({kind:"volcanoRumble"});else if(e.state==="rumble")n.tick>=e.untilTick&&(e.state="erupt",e.untilTick=n.tick+600,e.bombsLeft=10+Math.floor(n.rng.next()*7),e.nextBomb=n.tick+30,n.events.push({kind:"volcanoErupt"}));else if(e.state==="erupt"){if(e.bombsLeft>0&&n.tick>=e.nextBomb){const t=(n.rng.next()-.5)*320,i=(n.rng.next()-.5)*320;n.telegraphs.push({x:t,z:i,impactTick:n.tick+90,radius:zm,kind:"volcano"}),n.events.push({kind:"bombTelegraph",pos:[t,0,i]}),e.bombsLeft--,e.nextBomb=n.tick+45}n.tick>=e.untilTick&&(e.state="cooldown",e.untilTick=n.tick+1200)}else e.state==="cooldown"&&n.tick>=e.untilTick&&(e.state="rumble",e.untilTick=n.tick+600,n.events.push({kind:"volcanoRumble"}))}function C1(n,e,t,i="volcano"){if(i==="volcano"){if(n.lavaPools.push({x:e,z:t,radius:VE+n.rng.next()*2,markerRadius:zm,untilTick:n.tick+WE}),n.rng.next()<.35){const s=Math.max(-190,Math.min(190,e+8)),r=Math.max(-190,Math.min(190,t+8));n.structures.push(Ot(n.nextId++,"rocks",s,r))}}else{const s=Math.max(-190,Math.min(190,e+3.5)),r=Math.max(-190,Math.min(190,t+3.5));n.structures.push(Ot(n.nextId++,"rocks",s,r))}}const dh=3,fh=4,uo={slow:100,missile:250,super:500,bomber:1e3,block:5},Xm=7200,hh=90,w1=4,P1=1200,L1=3e3,ph=280,mh=240,D1=.45,ga=1/60,xa={player:2,light:1,super:6,bomber:5},Ci=(n,e,t)=>n<e?e:n>t?t:n,Rr=n=>{const e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]};function Ru(n,e,t){const i=Ci(n[0]*e[0]+n[1]*e[1]+n[2]*e[2],-1,1),s=Math.acos(i);if(s<=t||s<1e-6)return e;const r=t/s;return Rr([n[0]+(e[0]-n[0])*r,n[1]+(e[1]-n[1])*r,n[2]+(e[2]-n[2])*r])}function qm(n){const e=n.tanks.filter(t=>t.human&&t.alive);return e.length<=1?e[0]??n.tanks.find(t=>t.human):e[Math.floor(n.rng.next()*e.length)]}function I1(n,e){for(let i=0;i<24;i++){const s=n.rng.next()*Math.PI*2,r=100+n.rng.next()*40,o=Ci(e.x+Math.sin(s)*r,-190,190),a=Ci(e.z+Math.cos(s)*r,-190,190);let l=!0;for(const c of n.structures){if(!c.grid.cells.some(u=>u))continue;const d=c.grid.size.x*he/2+5,f=c.grid.size.z*he/2+5;if(Math.abs(o-c.x)<d&&Math.abs(a-c.z)<f){l=!1;break}}if(l&&n.tanks.every(c=>!c.alive||Math.hypot(c.x-o,c.z-a)>14))return{x:o,z:a}}const t=n.rng.next()*Math.PI*2;return{x:Math.sin(t)*170,z:Math.cos(t)*170}}function nr(n,e,t=1,i){const s=qm(n)??n.tanks[0];let r;if(n.mode==="tdm")r=Hm(n,t);else if(n.ffaEdgeSpawns)r=Bm(n);else{const c=I1(n,s);r={...c,heading:Math.atan2(s.x-c.x,s.z-c.z)}}const o=r.heading??Math.atan2(s.x-r.x,s.z-r.z),a=xd(n.nextId++,e,r.x,r.z,o,t);a.spawnTick=n.tick,n.tanks.push(a);const l=bl(e);if(l.nextThink=a.id*13%Xi[e].thinkTicks,n.brains.set(a.id,l),e==="slow"){const c=["scanner","mines","shield"][(a.id-1)%3];n.abilities.set(a.id,Ar(c))}else e==="super"&&n.abilities.set(a.id,Ar("caltrops"));e==="super"&&(n.events.push({kind:"superSpawn",pos:[r.x,1,r.z]}),n.nextSuperVolleyTick=n.tick+480)}function z1(n){const e=n.tanks.filter(s=>!s.human&&s.alive&&n.brains.has(s.id));if(!e.length||e.filter(s=>n.brains.get(s.id).playerTracker).length===1)return;for(const s of e)n.brains.get(s.id).playerTracker=!1;const i=e.find(s=>n.brains.get(s.id).kind==="slow")??e[0];n.brains.get(i.id).playerTracker=!0}function k1(n){const e=[];for(const t of n.tanks){if(!t.alive)continue;const i=n.brains.get(t.id)?.kind;e.push({kind:"tank",id:t.id,weight:t.human?xa.player:i==="super"?xa.super:xa.light,pos:[t.x,1,t.z]})}return n.bomber?.alive&&e.push({kind:"bomber",id:n.bomber.id,weight:xa.bomber,pos:[...n.bomber.pos]}),e}function U1(n,e){const t=e.reduce((s,r)=>s+r.weight,0);let i=n.rng.next()*t;for(const s of e)if(i-=s.weight,i<=0)return s;return e[e.length-1]}function Md(n,e={}){const t=k1(n);if(!t.length&&!e.target)return;const i=t.filter(m=>m.kind==="tank"&&n.tanks.find(S=>S.id===m.id)?.human===!0),s=i.length?i[Math.floor(n.rng.next()*i.length)]:void 0,r=e.target??(s&&n.rng.next()<.55?s:U1(n,t)),o=n.rng.next()*Math.PI*2,a=e.small?20+n.rng.next()*4:18+n.rng.next()*6,l=e.standOff?e.standOff[0]+n.rng.next()*(e.standOff[1]-e.standOff[0]):205,c=e.standOff?{x:r.pos[0],z:r.pos[2]}:{x:0,z:0},d=[Ci(c.x+Math.sin(o)*l,-250,250),a,Ci(c.z+Math.cos(o)*l,-250,250)],f=e.small?!0:n.rng.next()<.6,u=e.speed??[14,18],p=u[0]+n.rng.next()*(u[1]-u[0]),g=Math.hypot(r.pos[0]-d[0],r.pos[1]-d[1],r.pos[2]-d[2]),v=Ci(Math.ceil(g/p*60*1.6)+240,P1,L1),x=n.nextId++;n.missiles.push({id:x,pos:d,dir:Rr([r.pos[0]-d[0],0,r.pos[2]-d[2]]),speed:p,age:0,maxAge:v,alive:!0,targetKind:r.kind,targetId:r.id,owner:e.owner,mode:"cruise",acquireRange:e.small?70:80,scale:e.small?.62:1,tracking:f,turnRate:f?.45:.25,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:-9999}),r.kind==="tank"&&n.tanks.find(m=>m.id===r.id)?.human&&n.events.push({kind:"missileLock",id:x,pos:d,targetId:r.id})}function gh(n,e){const t=e.kind==="bomber",i=t?3+Math.floor(n.rng.next()*3):3+Math.floor(n.rng.next()*2);for(let r=0;r<i;r++)Md(n,{target:e,small:!0,speed:[24,30],standOff:[90,140]});const s=t?540+Math.floor(n.rng.next()*300):720+Math.floor(n.rng.next()*360);t?n.nextBomberVolleyTick=n.tick+s:n.nextSuperVolleyTick=n.tick+s,n.events.push({kind:"defenseVolley",defenderId:e.id,count:i,pos:[...e.pos]})}function xh(n,e){return n.tanks.filter(t=>t.alive&&!t.human&&!t.stationary&&n.brains.has(t.id)&&t.team===e).length}function N1(n){if(n.phase!=="play")return;if(n.tick===1){for(let t=0;t<dh;t++)nr(n,"slow",0);for(let t=0;t<fh;t++)nr(n,"slow",1);n.nextSpawnTick=n.tick+90;return}if(n.tick<n.nextSpawnTick)return;let e=!1;xh(n,0)<dh&&n.tick>=n.aiRespawnTick[0]&&(nr(n,"slow",0),n.aiRespawnTick[0]=n.tick+90,e=!0),xh(n,1)<fh&&n.tick>=n.aiRespawnTick[1]&&(nr(n,"slow",1),n.aiRespawnTick[1]=n.tick+90,e=!0),e&&(n.nextSpawnTick=n.tick+90)}function F1(n){if(n.mode==="tdm"){N1(n),_h(n),vh(n),Mh(n),Sh(n);return}if(n.phase==="play"){let e=n.tanks.filter(o=>o.alive&&n.brains.get(o.id)?.kind==="slow").length;for(;e<w1&&n.tick>=n.nextSpawnTick&&n.tick>=n.aiRespawnTick[1];)nr(n,"slow"),e++,n.nextSpawnTick=n.tick+90;!n.tanks.some(o=>o.alive&&n.brains.get(o.id)?.kind==="super")&&n.tick>=n.nextSuperTick&&(nr(n,"super"),n.nextSuperTick=n.tick+7200+Math.floor(n.rng.next()*3600)),z1(n);const i=n.missiles.filter(o=>o.alive&&o.scale>=1).length;if(n.tick>=n.nextMissileTick&&i<3&&n.missiles.length<12&&(Md(n),n.nextMissileTick=n.tick+1500+Math.floor(n.rng.next()*1800)),!n.bomber&&n.tick>=n.nextBomberTick){const o=qm(n)??n.tanks.find(g=>g.alive)??n.tanks[0],a=o.x,l=o.z,d=Math.hypot(a,l)<1e-6?n.rng.next()*Math.PI*2:Math.atan2(a,l),f=[Math.sin(d),0,Math.cos(d)],u=o.x-f[0]*205,p=o.z-f[2]*205;n.bomber={id:n.nextId++,pos:[u,15,p],dir:f,speed:8,hp:3,alive:!0,nextBomb:n.tick+60,targetId:o.id},n.nextBomberTick=n.tick+Xm,n.nextBomberVolleyTick=n.tick+360,n.events.push({kind:"bomberInbound",pos:[u,15,p]})}const s=n.bomber?.alive?{kind:"bomber",id:n.bomber.id,weight:0,pos:[...n.bomber.pos]}:null;s&&(n.nextBomberVolleyTick>=1e9&&(n.nextBomberVolleyTick=n.tick+360),n.tick>=n.nextBomberVolleyTick&&(n.missiles.length<10?gh(n,s):n.nextBomberVolleyTick=n.tick+120));const r=n.tanks.find(o=>o.alive&&n.brains.get(o.id)?.kind==="super");if(r&&(n.nextSuperVolleyTick>=1e9&&(n.nextSuperVolleyTick=n.tick+480),n.tick>=n.nextSuperVolleyTick)){const o={kind:"tank",id:r.id,weight:0,pos:[r.x,1,r.z]};n.missiles.length<10?gh(n,o):n.nextSuperVolleyTick=n.tick+120}}_h(n),vh(n),Mh(n),Sh(n)}function H1(n,e){if(e.targetKind==="bomber"){const i=n.bomber;return i?.alive&&i.id===e.targetId?[...i.pos]:null}const t=n.tanks.find(i=>i.id===e.targetId);return t?.alive?[t.x,1,t.z]:null}function Cu(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=i[0]*i[0]+i[1]*i[1]+i[2]*i[2];if(s<1e-9)return Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]);const r=Ci(((n[0]-e[0])*i[0]+(n[1]-e[1])*i[1]+(n[2]-e[2])*i[2])/s,0,1);return Math.hypot(n[0]-e[0]-i[0]*r,n[1]-e[1]-i[1]*r,n[2]-e[2]-i[2]*r)}function O1(n,e){const t=n.bomber;if(t?.alive&&t.id===e)return[t.pos[0],t.pos[1]-.2,t.pos[2]];const i=n.tanks.find(s=>s.id===e&&s.alive);return i?kr(i,[0,he,i.turret.size.z/2*he+.15]):null}function B1(n,e){if(e.interceptTick!==null||e.targetId===null)return;if(e.targetKind==="bomber"){const i=n.bomber;i?.alive&&i.id===e.targetId&&Math.hypot(i.pos[0]-e.pos[0],i.pos[1]-e.pos[1],i.pos[2]-e.pos[2])<(e.scale<1?32:26)&&(e.interceptorId=i.id,e.interceptTick=n.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=n.tick,e.lastDefenseTick=-9999);return}const t=n.tanks.find(i=>i.id===e.targetId&&i.alive);!t||t.pointDefense!==!0||Math.hypot(t.x-e.pos[0],1-e.pos[1],t.z-e.pos[2])<(e.scale<1?26:18)&&(e.interceptorId=t.id,e.interceptTick=n.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=n.tick,e.lastDefenseTick=-9999)}function G1(n,e,t){const s=Math.hypot(e.pos[0]-t[0],e.pos[1]-t[1],e.pos[2]-t[2])/mh,r=[e.pos[0]+e.dir[0]*s,e.pos[1]+e.dir[1]*s,e.pos[2]+e.dir[2]*s],o=e.defenseShotsFired+1,a=o>=4;if(!a){const c=Rr([e.dir[2],0,-e.dir[0]]),d=4-o;r[0]+=c[0]*d*.9,r[1]+=d*.35,r[2]+=c[2]*d*.9}const l=Rr([r[0]-t[0],r[1]-t[1],r[2]-t[2]]);n.defenseShots.push({id:n.nextId++,ownerId:e.interceptorId,missileId:e.id,pos:[...t],dir:l,speed:mh,life:D1,canHit:a}),n.events.push({kind:"defenseFire",pos:t,dir:l,owner:e.interceptorId,missileId:e.id,shotNumber:o,canHit:a}),e.defenseShotsFired=o,e.nextDefenseShotTick=n.tick+4,e.lastDefenseTick=n.tick}function V1(n,e){if(B1(n,e),e.interceptTick===null||e.interceptorId===null)return;const t=O1(n,e.interceptorId);if(!t){e.interceptTick=null,e.interceptorId=null;return}if(e.defenseShotsFired<4&&n.tick>=e.nextDefenseShotTick){G1(n,e,t);return}n.tick>=e.interceptTick&&(e.alive=!1,n.events.push({kind:"kill",id:e.id,what:"missile",by:e.interceptorId}),n.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:0,source:"airburst"}))}function vh(n){for(const e of n.defenseShots){if(e.life<=0)continue;e.life-=ga;const t=[...e.pos];if(e.pos[0]+=e.dir[0]*e.speed*ga,e.pos[1]+=e.dir[1]*e.speed*ga,e.pos[2]+=e.dir[2]*e.speed*ga,!e.canHit)continue;const i=n.missiles.find(s=>s.id===e.missileId&&s.alive);i&&Cu(i.pos,t,e.pos)<2.2&&(i.alive=!1,e.life=0,n.events.push({kind:"kill",id:i.id,what:"missile",by:e.ownerId}),n.events.push({kind:"explosion",pos:[...i.pos],radius:1.5,damage:0,source:"airburst"}))}n.defenseShots=n.defenseShots.filter(e=>e.life>0),n.missiles=n.missiles.filter(e=>e.alive)}function W1(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return null;const r=[i[0]/s,i[1]/s,i[2]/s];let o=s,a=null;for(const l of n.structures){if(!l.grid.cells.some(f=>f))continue;const c=[e[0]-l.x,e[1],e[2]-l.z],d=Eo(l.grid,c,r,o,!0);d.length&&d[0].t<o&&(o=d[0].t,a=[e[0]+r[0]*o,e[1]+r[1]*o,e[2]+r[2]*o])}return a}function _h(n){for(const e of n.missiles){if(!e.alive||(e.age++,V1(n,e),!e.alive))continue;const t=H1(n,e);if(t){const a=Math.hypot(t[0]-e.pos[0],t[2]-e.pos[2]);if(e.mode==="cruise")if(a<=e.acquireRange)e.mode="attack";else{const l=Rr([t[0]-e.pos[0],0,t[2]-e.pos[2]]);e.dir=Ru(e.dir,l,(e.tracking?.16:.08)/60)}if(e.mode==="attack"){const l=Rr([t[0]-e.pos[0],t[1]-e.pos[1],t[2]-e.pos[2]]);e.dir=Ru(e.dir,l,e.turnRate/60)}}const i=[...e.pos];e.pos[0]+=e.dir[0]*e.speed/60,e.pos[1]+=e.dir[1]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;for(const a of n.shells)if(Math.hypot(a.pos[0]-e.pos[0],a.pos[1]-e.pos[1],a.pos[2]-e.pos[2])<1.8*e.scale){e.alive=!1,a.alive=!1,n.events.push({kind:"kill",id:e.id,what:"missile",by:a.owner}),n.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:2,source:"airburst"});break}if(!e.alive)continue;const s=W1(n,i,e.pos);if(s){e.alive=!1,n.pendingExplosions.push({pos:[s[0],Math.max(.5,s[1]),s[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}let r=!1;for(const a of n.tanks)if(a.alive&&Cu([a.x,1,a.z],i,e.pos)<2.4*e.scale){r=!0;break}if(r){e.alive=!1,n.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}const o=n.bomber;if(o?.alive&&Cu(o.pos,i,e.pos)<2.8*e.scale){e.alive=!1,o.alive=!1,n.events.push({kind:"kill",id:o.id,what:"bomber",by:null}),n.events.push({kind:"explosion",pos:[...o.pos],radius:3,damage:0,source:"airburst"});continue}e.pos[1]<=.35?(e.alive=!1,n.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null})):(e.age>e.maxAge||Math.abs(e.pos[0])>ph||Math.abs(e.pos[2])>ph)&&(e.alive=!1)}n.missiles=n.missiles.filter(e=>e.alive)}function Mh(n){const e=n.bomber;if(!e||!e.alive){e&&!e.alive&&(n.bomber=null),n.bomberAim=null;return}const t=(i,s)=>{n.telegraphs.push({x:i,z:s,impactTick:n.tick+hh,radius:2,kind:"bomb",ownerId:e.owner??e.id,sx:e.pos[0],sy:e.pos[1],sz:e.pos[2],startTick:n.tick}),n.events.push({kind:"bombTelegraph",pos:[i,0,s]}),e.nextBomb=n.tick+HE};if(e.playerControlled){const i=n.bomberCommand??Oi(),s=Math.atan2(e.dir[0],e.dir[2])+Ci(i.turn,-1,1)*1/60;e.dir=[Math.sin(s),0,Math.cos(s)];const r=Math.max(6,20+22*Ci(i.throttle,-1,1));e.speed+=Math.max(-.7,Math.min(.6,r-e.speed)),e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;const o=e.speed*(hh/60);n.bomberAim={x:e.pos[0]+e.dir[0]*o,z:e.pos[2]+e.dir[2]*o},i.fire&&n.tick>=e.nextBomb&&t(n.bomberAim.x,n.bomberAim.z)}else{n.bomberAim=null;const i=n.tanks.find(s=>s.id===e.targetId&&s.alive)??n.tanks.find(s=>s.alive)??n.tanks[0];if(i.alive){const s=[i.x-e.pos[0],0,i.z-e.pos[2]],r=Math.hypot(s[0],s[2])||1;e.dir=Ru(e.dir,[s[0]/r,0,s[2]/r],.0025)}if(e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60,n.tick>=e.nextBomb){let s=e.pos[0],r=e.pos[2];for(const o of n.tanks)if(o.alive&&Math.hypot(o.x-e.pos[0],o.z-e.pos[2])<4){s=o.x,r=o.z;break}t(s,r)}}for(const i of n.shells)if(i.pos[1]>10&&Math.abs(i.pos[1]-e.pos[1])<3.5&&Math.hypot(i.pos[0]-e.pos[0],i.pos[2]-e.pos[2])<5.5){e.hp--,i.alive=!1,e.hp<=0&&(e.alive=!1,n.events.push({kind:"kill",id:e.id,what:"bomber",by:i.owner}),n.events.push({kind:"explosion",pos:[e.pos[0],e.pos[1],e.pos[2]],radius:3,damage:0,source:"airburst"}));break}e.playerControlled&&e.runUntilTick!==void 0&&n.tick>=e.runUntilTick&&(e.alive=!1),(Math.abs(e.pos[0])>220||Math.abs(e.pos[2])>220)&&(e.alive=!1),e.alive||(n.bomber=null,n.bomberAim=null)}function Sh(n){const e=n.telegraphs.filter(t=>n.tick>=t.impactTick);if(e.length){n.telegraphs=n.telegraphs.filter(t=>n.tick<t.impactTick);for(const t of e){const i=t.kind==="volcano",s=t.kind==="meteor",r=t.kind==="artillery";n.pendingExplosions.push({pos:[t.x,.5,t.z],radius:i||r?t.radius:s?4:t.radius,damage:i?BE:r?GE:s?5:3,source:i?"volcano":r?"artillery":s?"meteor":"bomb",by:t.ownerId??null}),(t.kind==="volcano"||t.kind==="meteor")&&C1(n,t.x,t.z,t.kind)}}}const X1={missile:3,supertank:5,bomber:7,artillery:9};function yh(){return{missile:!1,supertank:!1,bomber:!1,artillery:!1}}const Eh=[{dc:0,dr:1,from:"n",to:"s"},{dc:1,dr:0,from:"e",to:"w"},{dc:0,dr:-1,from:"s",to:"n"},{dc:-1,dr:0,from:"w",to:"e"}],q1=()=>({n:!1,e:!1,s:!1,w:!1}),Y1=n=>(n.n?1:0)+(n.e?1:0)+(n.s?1:0)+(n.w?1:0);function Ym(n=7,e=334542){if(n<2)throw new Error("maze needs at least 2 cells per side");const t=vm(e),i=Array.from({length:n*n},q1),s=(l,c)=>c*n+l,r=(l,c)=>l>=0&&c>=0&&l<n&&c<n,o=new Uint8Array(n*n),a=[s(0,0)];for(o[0]=1;a.length;){const l=a[a.length-1],c=l%n,d=Math.floor(l/n),f=Eh.filter(g=>r(c+g.dc,d+g.dr)&&!o[s(c+g.dc,d+g.dr)]);if(!f.length){a.pop();continue}const u=f[Math.floor(t.next()*f.length)],p=s(c+u.dc,d+u.dr);i[l][u.from]=!0,i[p][u.to]=!0,o[p]=1,a.push(p)}for(;;){const l=i.findIndex(g=>Y1(g)<=1);if(l<0)break;const c=l%n,d=Math.floor(l/n),f=Eh.filter(g=>r(c+g.dc,d+g.dr)&&!i[l][g.from]);if(!f.length)break;const u=f[Math.floor(t.next()*f.length)],p=s(c+u.dc,d+u.dr);i[l][u.from]=!0,i[p][u.to]=!0}return{n,cells:i}}const Sd=Ym(7),K1=Ym(7,1217),$1=()=>Am.map(n=>({kind:n.kind,x:n.x,z:n.z})),Z1=(n,e,t,i,s,r,o)=>({id:n,ax:e,az:t,bx:i,bz:s,pylonA:r,pylonB:o,height:2.4}),Al=18,Km=30,Rl=Sd.n,$m=Rl*Al/2,j1=Rl*Km/2,Zm=(n,e=Al)=>(n-(Rl-1)/2)*e,J1=(n,e=Al)=>(n+.5-(Rl-1)/2)*e,wu=[{side:"w",index:5},{side:"e",index:1},{side:"w",index:1},{side:"e",index:5},{side:"s",index:5},{side:"n",index:1},{side:"s",index:1},{side:"n",index:5},{side:"w",index:3},{side:"e",index:3},{side:"s",index:3},{side:"n",index:3}],Q1=[{side:"w",index:3},{side:"e",index:3}],Th=n=>{const e=Sd.n-1;return n.side==="w"?{c:0,r:n.index}:n.side==="e"?{c:e,r:n.index}:n.side==="s"?{c:n.index,r:0}:{c:n.index,r:e}},eT=n=>{const e=$m+12,t=Zm(n.index);return n.side==="w"?{x:-e,z:t,heading:Math.PI/2}:n.side==="e"?{x:e,z:t,heading:-Math.PI/2}:n.side==="s"?{x:t,z:-e,heading:0}:{x:t,z:e,heading:Math.PI}},tT=wu.map(eT),bh=n=>{const e=[],t=(g,v,x)=>{e.push({kind:g,x:v,z:x,indestructible:!0})},i=n==="ffa"?Sd:K1,s=i.n,r=n==="ffa"?Al:Km,o=n==="ffa"?$m:j1,a=n==="ffa"?"mazeWallX":"mazeWallX30",l=n==="ffa"?"mazeWallZ":"mazeWallZ30",c=g=>Zm(g,r),d=g=>J1(g,r),f=n==="ffa"?wu:Q1,u=new Set(f.map(g=>{const{c:v,r:x}=Th(g);return`${v},${x}`})),p=(g,v)=>u.has(`${g},${v}`);for(let g=0;g<s;g++)for(let v=0;v<s;v++){const x=i.cells[g*s+v];v<s-1&&!x.e&&t(l,d(v),c(g)),g<s-1&&!x.n&&t(a,c(v),d(g)),v===0&&!x.w&&!p(v,g)&&t(l,-o,c(g)),v===s-1&&!x.e&&!p(v,g)&&t(l,o,c(g)),g===0&&!x.s&&!p(v,g)&&t(a,c(v),-o),g===s-1&&!x.n&&!p(v,g)&&t(a,c(v),o)}if(n==="ffa")for(const g of wu){const{c:v,r:x}=Th(g);if(g.side==="w"||g.side==="e"){const m=g.side==="w"?-1:1,S=c(x);t(a,m*(o+9),S-9),t(a,m*(o+9),S+9),t(l,m*(o+18),S)}else{const m=g.side==="s"?-1:1,S=c(v);t(l,S-9,m*(o+9)),t(l,S+9,m*(o+9)),t(a,S,m*(o+18))}}else for(const g of[-1,1])t(a,g*(o+15),-12),t(a,g*(o+15),12);return e},nT=()=>{const n=[];for(let e=-60;e<=60;e+=30)for(let t=-60;t<=60;t+=30)e===0&&t===0||n.push({kind:"pine",x:e,z:t});for(const e of[-150,150])for(const t of[-150,150])n.push({kind:"pine",x:e,z:t});return n},al={classic:{id:"classic",label:"FOREST",placements:[{kind:"wall",x:-20,z:-35},{kind:"wall",x:35,z:55},{kind:"bunker",x:-55,z:40},{kind:"tower",x:70,z:-70},{kind:"depot",x:15,z:-55},{kind:"scan",x:-40,z:-80},{kind:"pylon",x:-6,z:70},{kind:"pylon",x:6,z:70},...$1(),{kind:"pine",x:-130,z:20},{kind:"pine",x:130,z:-60},{kind:"pine",x:-20,z:125},{kind:"pine",x:110,z:125},{kind:"pine",x:-140,z:120}],tdmPlacements:nT(),fences:[Z1(300,-6,70,6,70,106,107)],sky:{storm:!1,meteors:!1,volcano:!0}},battleground:{id:"battleground",label:"BATTLEGROUND",placements:[],fences:[],sky:{storm:!1,meteors:!1,volcano:!0}},maze:{id:"maze",label:"MAZE",placements:bh("ffa"),tdmPlacements:bh("tdm"),fences:[],sky:{storm:!1,meteors:!1,volcano:!1},spawns:tT}},yd=["classic","battleground","maze"],iT=420,sT=9e3;function rT(n){const e=n.sky;if(e.storm&&n.tick>=n.nextStormTick&&n.stormUntil<=n.tick&&(n.stormUntil=n.tick+iT,n.nextStormTick=n.tick+24e3+Math.floor(n.rng.next()*12e3),n.events.push({kind:"ionStorm"})),e.meteors&&n.tick>=n.nextMeteorTick){const t=(n.rng.next()-.5)*300,i=(n.rng.next()-.5)*300;n.telegraphs.push({x:t,z:i,impactTick:n.tick+90,radius:2,kind:"meteor"}),n.events.push({kind:"meteorInbound",pos:[t,0,i]}),n.nextMeteorTick=n.tick+sT+Math.floor(n.rng.next()*3e3)}}const Va=[{x:-140,z:0,radius:8,turrets:2,drones:0},{x:-160,z:0,radius:8,turrets:4,drones:2},{x:-184,z:-18,radius:8,turrets:4,drones:4}],xc=Va.map(n=>({...n,x:-n.x})),oT=[{team:0,x:Va[0].x,z:0,radius:Va[0].radius,stages:Va,spawnX:-186,spawnZ:20,repairX:-186,repairZ:28,repairRadius:3.5},{team:1,x:xc[0].x,z:0,radius:xc[0].radius,stages:xc,spawnX:186,spawnZ:20,repairX:186,repairZ:28,repairRadius:3.5}],jm=60,an=1/jm,Ah=30,vc=4;function aT(n,e,t,i=3){for(const s of n.structures){if(!s.grid.cells.some(a=>a))continue;const r=s.grid.size.x*he/2+i,o=s.grid.size.z*he/2+i;if(Math.abs(e-s.x)<r&&Math.abs(t-s.z)<o)return!0}return!1}function lT(n){for(const t of n.bases){const i=t.team===0?-1:1,s=-i,r=t.stages,o=r[0],a=r[r.length-1],l=12,c=36,d=a.x+i*12,f=a.x-i*12;for(let m=-30;m<=30;m+=12)n.structures.push(Ot(n.nextId++,"baseWallZ",d,m));for(const m of[-c,c])for(const S of[6,18])n.structures.push(Ot(n.nextId++,"baseWallX",d+s*S,m));for(const m of[-30,-18,18,30])n.structures.push(Ot(n.nextId++,"baseWallZ",f,m));for(const m of[-l,l])for(const S of[6,18,30,42])n.structures.push(Ot(n.nextId++,"baseWallX",f+s*S,m));const u=o.x-i*16,p=Ot(n.nextId++,"pylon",u,-l),g=Ot(n.nextId++,"pylon",u,l);n.structures.push(p,g),n.fences.push({id:n.nextId++,ax:u,az:-l,bx:u,bz:l,pylonA:p.id,pylonB:g.id,height:3,kind:"gate",charges:300,passTeam:t.team});const v=(m,S,M)=>{const _=n.nextId++,A=bm(_,t.team,S,M,s*Math.PI/2);A.defenseStage=m,A.defenseBaseTeam=t.team,A.dormant=m>0,n.tanks.push(A);const R=bl("turret");R.nextThink=_*7%Xi.turret.thinkTicks,n.brains.set(_,R)},x=[[{x:o.x+i*2,z:-9.5},{x:o.x+i*2,z:9.5}],[{x:r[1].x+i*7,z:-7},{x:r[1].x+i*7,z:7},{x:r[1].x-i*7,z:-7},{x:r[1].x-i*7,z:7}],[{x:a.x+i*7,z:a.z-7},{x:a.x+i*7,z:a.z+7},{x:a.x-i*7,z:a.z-7},{x:a.x-i*7,z:a.z+7}]];for(let m=0;m<x.length;m++)for(const S of x[m])v(m,S.x,S.z);for(let m=0;m<r.length;m++){const S=r[m];if(S.drones<=0)continue;const M=S.x+i*9.5,_=S.z;for(let A=0;A<S.drones;A++){const R=(A+.5)/Math.max(1,S.drones)*Math.PI*2;n.drones.push({id:n.nextId++,team:t.team,baseTeam:t.team,stage:m,x:M+i*Math.sin(R)*.7,y:1.2,z:_+Math.cos(R)*.7,dirX:i*Math.sin(R),dirZ:Math.cos(R),hp:3,alive:!0,active:!1,cooldown:0,angle:R*i,orbitDir:A%2===0?1:-1,targetId:null})}}}}const cT=[{x:-30,z:0},{x:30,z:0},{x:0,z:58}],uT=[{x:-52,z:30},{x:52,z:30},{x:0,z:-46}],dT=[{x:-40,z:0},{x:40,z:0},{x:0,z:40},{x:0,z:-40},{x:-70,z:0},{x:70,z:0},{x:0,z:70},{x:0,z:-70},{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130},{x:-80,z:-80},{x:80,z:80},{x:-80,z:80},{x:80,z:-80}],fT=[{x:-90,z:0},{x:90,z:0},{x:25,z:90},{x:-25,z:-90},{x:-25,z:25},{x:25,z:-25},{x:-55,z:55},{x:55,z:-55},{x:-55,z:-55},{x:55,z:55}],hT=[{x:0,z:150},{x:0,z:-150},{x:120,z:130},{x:-120,z:130},{x:120,z:-130},{x:-120,z:-130},{x:160,z:80},{x:-160,z:80},{x:160,z:-80},{x:-160,z:-80}],pT=[{x:80,z:150},{x:-80,z:150},{x:80,z:-150},{x:-80,z:-150},{x:150,z:150},{x:-150,z:150},{x:150,z:-150},{x:-150,z:-150}],Jm=[{x:0,z:20},{x:20,z:0},{x:0,z:-20},{x:-20,z:0},{x:14,z:14},{x:-14,z:14},{x:14,z:-14},{x:-14,z:-14},{x:0,z:50},{x:50,z:0},{x:0,z:-50},{x:-50,z:0}],Qm=[{x:0,z:32},{x:32,z:0},{x:0,z:-32},{x:-32,z:0},{x:24,z:24},{x:-24,z:24},{x:24,z:-24},{x:-24,z:-24},{x:0,z:72},{x:0,z:-72}],mT=[...Jm,{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-75,z:-75},{x:75,z:-75},{x:-75,z:75},{x:75,z:75}],gT=[...Qm,{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130}];function xT(n,e,t){const i=e==="battleground",s=i&&t==="ffa",r=!i&&t==="ffa",o=e==="classic"&&t==="tdm",a=s?mT:i?Jm:o?hT:r?dT:cT,l=s?gT:i?Qm:o?pT:r?fT:uT,c=i?5:4,d=(f,u,p)=>t!=="ffa"||Om.every(g=>Math.hypot(f-g.x,u-g.z)>p);for(const f of a)if(d(f.x,f.z,30))for(let u=0;u<c;u++){const p=u/c*Math.PI*2;n.mines.push({id:n.nextId++,owner:-1,x:f.x+Math.sin(p)*2.2,z:f.z+Math.cos(p)*2.2,armedTick:0,untilTick:ol+600,armed:!0})}for(const f of l)d(f.x,f.z,28)&&n.caltrops.push({id:n.nextId++,owner:-1,x:f.x,z:f.z,radius:i?4.5:4,untilTick:ol+600})}function vT(n){const e=n.bases;for(let t=0;t<28;t++)for(let i=0;i<40;i++){const s=(n.rng.next()*2-1)*185,r=(n.rng.next()*2-1)*185;if(!(Math.abs(s)<18&&Math.abs(r)<18)&&!e.some(o=>{const a=Math.min(o.spawnX,o.stages[o.stages.length-1].x)-8,l=Math.max(o.spawnX,o.stages[0].x)+8;return s>a&&s<l&&Math.abs(r)<44})&&!n.tanks.some(o=>o.alive&&Math.hypot(o.x-s,o.z-r)<12)&&!aT(n,s,r,3)){n.structures.push(Ot(n.nextId++,"pine",s,r));break}}}function _c(n,e="classic",t="mines",i="ffa",s={}){const r=al[e],o=Math.max(60,Math.floor(s.matchTicks??ol)),a=r.spawns??Om.map(A=>({x:A.x,z:A.z,heading:Math.atan2(-A.x,-A.z)})),l=Math.max(1,Math.min(a.length,Math.floor(s.humanCount??1))),c=l>1,d=i==="tdm"&&e==="classic",f=i==="ffa"&&(e==="battleground"||e==="maze"||s.ffaEdgeSpawns===!0||c),u=i==="tdm"&&r.tdmPlacements?r.tdmPlacements:r.placements,p=d?u.filter(A=>A.kind==="pine"):u,g=i==="tdm"?oT.map(A=>({...A})):[],v=g[0],x=a[0],m=v?v.spawnX:f?x.x:0,S=v?v.spawnZ:f?x.z:0,M=v?Math.atan2(v.stages[0].x-v.spawnX,v.stages[0].z-v.spawnZ):f?x.heading:0,_={seed:n,mapId:e,matchTicks:o,spawns:a,teamOrders:new Map,mode:i,tick:0,rng:vm(n),arenaHalf:200,ffaEdgeSpawns:f,tanks:Array.from({length:l},(A,R)=>{if(i==="tdm"){if(l===1)return tr(0,m,S,M,0,!0);const D=R%2,T=g[D],E=Math.floor(R/2),z=Math.max(-195,Math.min(195,T.spawnX+(D===0?-1:1)*E*5)),H=T.spawnZ+(E===0?0:(E%2===0?1:-1)*Math.ceil(E/2)*5);return tr(R,z,H,D===0?Math.PI/2:-Math.PI/2,D,!0)}if(R===0)return tr(0,m,S,M,0,!0);const w=a[R];return tr(R,w.x,w.z,w.heading,0,!0)}),players:new Map,multiplayer:c,bases:g,structures:p.map((A,R)=>Ot(100+R,A.kind,A.x,A.z,void 0,A.indestructible)),shells:[],chunks:[],rubble:[],rubbleRev:0,events:[],pendingExplosions:[],nextId:100+Math.max(r.placements.length,r.tdmPlacements?.length??0),awareness:new Map,brains:new Map,threats:new Map,incomingFire:new Map,missiles:[],defenseShots:[],mines:[],caltrops:[],drones:[],droneShots:[],abilities:new Map(Array.from({length:l},(A,R)=>[R,Ar(t)])),bomber:null,bomberAim:null,bomberCommand:null,artilleryAim:null,artilleryUsed:!1,artilleryWatchUntil:0,telegraphs:[],fences:d?[]:r.fences.map(A=>({...A})),sky:r.sky,nextStormTick:15e3,nextMeteorTick:6e3,volcano:A1(o),lavaPools:[],stormUntil:0,score:0,lives:3,teamScores:[0,0],aiDeaths:[0,0],aiRespawnTick:[0,0],playerStreak:0,powerups:yh(),captures:g.map(A=>({baseTeam:A.team,stage:0,progress:0,attackers:0,defenders:0})),matchWinner:null,phase:"play",nextSpawnTick:i==="tdm"?1:120,nextSuperTick:i==="tdm"?1e9:9e3,nextMissileTick:i==="tdm"?1e9:1800,nextBomberVolleyTick:1e9,nextSuperVolleyTick:1e9,nextBomberTick:i==="tdm"?1e9:Xm,respawnTick:0,nextLifeAt:1e4,lastHitBy:new Map,lastHitSource:new Map};for(const A of _.tanks)A.human&&_.players.set(A.id,{tankId:A.id,human:!0,score:0,lives:3,streak:0,powerups:A.id===0?_.powerups:yh(),respawnTick:0,nextLifeAt:1e4,kills:0,deaths:0,artilleryAim:null,artilleryWatchUntil:0});return i==="tdm"&&lT(_),s.denseForest&&e==="classic"&&vT(_),e!=="maze"&&(d||e==="battleground"||i==="ffa"&&f)&&xT(_,e,i),_}function ll(n,e){return e==null?!1:n.tanks.find(t=>t.id===e)?.human===!0}function _T(n,e,t){return n.mode==="ffa"?e.id!==t.id:e.team!==t.team}function hr(n,e){return e.human===!0&&n.bomber?.playerControlled===!0&&n.bomber.owner===e.id}function e0(n,e){return e===0?n.powerups:n.players.get(e)?.powerups}function t0(n,e){return e===0?n.playerStreak:n.players.get(e)?.streak??0}function n0(n,e,t){const i=n.players.get(e);i&&(i.streak=t),e===0&&(n.playerStreak=t)}function MT(n,e){return e===0?n.score:n.players.get(e)?.score??0}function Pu(n,e,t){const i=n.players.get(e);i&&(i.score+=t),e===0&&(n.score+=t)}function ST(n,e){return e===0?n.lives:n.players.get(e)?.lives??0}function yT(n,e,t){const i=n.players.get(e);i&&(i.lives=t),e===0&&(n.lives=t)}function ET(n,e){return e===0?n.respawnTick:n.players.get(e)?.respawnTick??0}function Lu(n,e,t){const i=n.players.get(e);i&&(i.respawnTick=t),e===0&&(n.respawnTick=t)}function Rh(n,e){return e===0?n.nextLifeAt:n.players.get(e)?.nextLifeAt??1e4}function TT(n,e,t){const i=n.players.get(e);i&&(i.nextLifeAt=t),e===0&&(n.nextLifeAt=t)}function Wa(n,e){return e===0?n.artilleryAim:n.players.get(e)?.artilleryAim??null}function cl(n,e,t){const i=n.players.get(e);i&&(i.artilleryAim=t),e===0&&(n.artilleryAim=t)}function Ch(n,e){return e===0?n.artilleryWatchUntil:n.players.get(e)?.artilleryWatchUntil??0}function i0(n,e,t){const i=n.players.get(e);i&&(i.artilleryWatchUntil=t),e===0&&(n.artilleryWatchUntil=t)}function bT(n,e,t,i,s){const r=n.bounds;if(r.r=Math.hypot(e.size.x*he/2,e.size.y*he/2,e.size.z*he/2)+he/2,r.cy=e.size.y*he/2,s)r.cx=s.x,r.cz=s.z;else if(i==="turret"&&t){const o=kr(t,[0,0,0]);r.cx=o[0],r.cy=o[1],r.cz=o[2]}else r.cx=t.x,r.cz=t.z}const wh=new WeakMap;function Ed(n){const e=wh.get(n);if(e&&e.tick===n.tick&&e.structureCount===n.structures.length)return e.ctxs;const t=e?.ctxs??[];let i=0;const s=(r,o,a,l)=>{let c=t[i];c||(c={g:r,bounds:{cx:0,cy:0,cz:0,r:0}},t[i]=c),c.g=r,c.tank=o,c.part=a,c.structure=l,bT(c,r,o,a,l),i++};for(const r of n.structures)s(r.grid,void 0,void 0,r);for(const r of n.tanks)r.alive&&(s(r.hull,r,"hull"),s(r.turret,r,"turret"));return t.length=i,wh.set(n,{tick:n.tick,structureCount:n.structures.length,ctxs:t}),t}function AT(n,e,t,i,s,r,o){const a=i-n,l=s-e,c=r-t,d=n-o.cx,f=e-o.cy,u=t-o.cz,p=a*a+l*l+c*c;let g=p>1e-9?-(d*a+f*l+u*c)/p:0;g=g<0?0:g>1?1:g;const v=d+a*g,x=f+l*g,m=u+c*g;return v*v+x*x+m*m<=o.r*o.r}function RT(n,e){return[(e[0]-n.size.x/2+.5)*he,(e[1]+.5)*he,(e[2]-n.size.z/2+.5)*he]}function ko(n,e){const t=RT(n.g,e);return n.structure?[n.structure.x+t[0],t[1],n.structure.z+t[2]]:n.part==="turret"?kr(n.tank,t):ym(n.tank,t)}const io=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],s0=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],Xa=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],CT=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]);function r0(n){return n.tank?"metal":n.structure?.kind==="pine"?"wood":"stone"}function wT(n){return n.tank?"tank":n.structure?"structure":"ground"}function Td(n,e,t,i,s,r="shell"){const o=Gt(e.g,t[0],t[1],t[2]);if(!o)return;const a=ko(e,t);Es(e.g,t[0],t[1],t[2],null),i.set(e.g,e),e.tank&&(n.lastHitSource.set(e.tank.id,r),s!==null?(n.threats.set(e.tank.id,{tick:n.tick,from:s}),n.lastHitBy.set(e.tank.id,s),vd(n,e.tank.id,s)):n.lastHitBy.set(e.tank.id,null)),n.events.push({kind:"blockDestroyed",pos:a,by:s,material:r0(e)}),o.type==="ammo"&&n.pendingExplosions.push({pos:a,radius:Pm,damage:Lm,source:"ammo",by:s});for(const l of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const c=[t[0]+l[0],t[1]+l[1],t[2]+l[2]],d=Gt(e.g,c[0],c[1],c[2]);d&&(d.hp-=NE*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),d.hp<=0&&Td(n,e,c,i,s,r))}}function Uo(n,e,t,i,s,r,o="shell"){if(e.structure?.indestructible||e.tank&&hr(n,e.tank))return;const a=Gt(e.g,t[0],t[1],t[2]);a&&(a.hp-=i*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),e.tank&&(n.lastHitSource.set(e.tank.id,o),r!==null?(n.threats.set(e.tank.id,{tick:n.tick,from:r}),n.lastHitBy.set(e.tank.id,r),vd(n,e.tank.id,r)):n.lastHitBy.set(e.tank.id,null)),a.hp<=0&&Td(n,e,t,s,r,o))}function Ph(n,e,t,i,s,r,o){const a=t-n,l=i-e,c=a*a+l*l,d=c>1e-9?Math.max(0,Math.min(1,((s-n)*a+(r-e)*l)/c)):1,f=n+a*d,u=e+l*d;return Math.hypot(s-f,r-u)<=o}function PT(n,e){const t=Cm*an,i=Ed(n);for(const r of n.shells){if(!r.alive||r.spawnedTick===n.tick)continue;let o=1/0,a=null;for(const g of n.fences){if(!Ri(n,g)||g.owner===r.owner||g.passTeam!==void 0&&n.tanks.find(m=>m.id===r.owner)?.team===g.passTeam)continue;const v=i1(g,r.pos,r.dir,t);v!==null&&v<o&&(o=v,a=g)}const l=r.pos[0]+r.dir[0]*t,c=r.pos[2]+r.dir[2]*t;let d=!1;if(r.pos[1]<1.5)for(let g=0;g<n.mines.length;g++){const v=n.mines[g];if(Ph(r.pos[0],r.pos[2],l,c,v.x,v.z,.85)){n.mines.splice(g,1),n.pendingExplosions.push({pos:[v.x,.4,v.z],radius:mm,damage:gm,source:"mine",by:v.owner<0?null:v.owner}),r.alive=!1,n.events.push({kind:"shellImpact",pos:[v.x,.4,v.z],surface:"ground"}),d=!0;break}}if(!d&&r.pos[1]<.9)for(let g=0;g<n.caltrops.length;g++){const v=n.caltrops[g];if(Ph(r.pos[0],r.pos[2],l,c,v.x,v.z,v.radius)){n.caltrops.splice(g,1),n.pendingExplosions.push({pos:[v.x,.4,v.z],radius:3,damage:6,source:"caltrops",by:v.owner<0?null:v.owner}),r.alive=!1,n.events.push({kind:"shellImpact",pos:[v.x,.4,v.z],surface:"ground"}),d=!0;break}}if(d)continue;const f=[],u=r.pos[1]+r.dir[1]*t;for(const g of i){if(g.tank&&g.tank.id===r.owner||g.bounds&&!AT(r.pos[0],r.pos[1],r.pos[2],l,u,c,g.bounds))continue;let v,x;if(g.structure)v=[r.pos[0]-g.structure.x,r.pos[1],r.pos[2]-g.structure.z],x=r.dir;else{const m=g.part==="turret"?Em:Tl;v=m(g.tank,r.pos),x=s0(m(g.tank,io(r.pos,r.dir)),v)}for(const m of Eo(g.g,v,x,t))f.push({t:m.t,ctx:g,cell:m.cell})}if(f.sort((g,v)=>g.t-v.t),o!==1/0&&a&&(!f.length||o<=f[0].t)&&a){r.pos=io(r.pos,Xa(r.dir,o)),r.alive=!1,a.charges!==void 0&&a.charges--,n.events.push({kind:"shellImpact",pos:[...r.pos],surface:"fence"});continue}for(const g of f){if(!r.alive||a&&Ri(n,a)&&g.t>=o)break;const v=Gt(g.ctx.g,g.cell[0],g.cell[1],g.cell[2]);if(!v)continue;const x=ko(g.ctx,g.cell);if(g.ctx.tank&&(n.lastHitBy.set(g.ctx.tank.id,r.owner),n.lastHitSource.set(g.ctx.tank.id,"shell")),g.ctx.structure?.indestructible){r.alive=!1,n.events.push({kind:"shellImpact",pos:x,surface:"structure"});break}const m=OE[v.type];if(r.budget<m){Uo(n,g.ctx,g.cell,1,e,r.owner),r.alive=!1,n.events.push({kind:"shellImpact",pos:x,surface:wT(g.ctx)});break}r.budget-=m,Td(n,g.ctx,g.cell,e,r.owner)}if(r.alive){if(o!==1/0&&a&&Ri(n,a)&&o<t){r.pos=io(r.pos,Xa(r.dir,o)),r.alive=!1,a.charges!==void 0&&a.charges--,n.events.push({kind:"shellImpact",pos:[...r.pos],surface:"fence"});continue}r.pos=io(r.pos,Xa(r.dir,t)),r.pos[1]<0?(r.alive=!1,n.events.push({kind:"shellImpact",pos:[r.pos[0],0,r.pos[2]],surface:"ground"})):(Math.abs(r.pos[0])>n.arenaHalf||Math.abs(r.pos[2])>n.arenaHalf)&&(r.alive=!1)}}let s=0;for(const r of n.shells)r.alive&&(n.shells[s++]=r);n.shells.length=s}function LT(n,e){const t=Ed(n);for(;n.pendingExplosions.length;){const i=n.pendingExplosions.shift();n.events.push({kind:"explosion",pos:i.pos,radius:i.radius,damage:i.damage,source:i.source});for(const s of t)if(!(s.tank&&!s.tank.alive)){if(s.bounds){const r=s.bounds;if(Math.hypot(i.pos[0]-r.cx,i.pos[1]-r.cy,i.pos[2]-r.cz)>i.radius+r.r)continue}for(let r=0;r<s.g.size.z;r++)for(let o=0;o<s.g.size.y;o++)for(let a=0;a<s.g.size.x;a++){if(!Gt(s.g,a,o,r))continue;const l=[a,o,r];CT(ko(s,l),i.pos)<=i.radius&&Uo(n,s,l,i.damage,e,i.by??null,i.source)}}}}function fo(n,e,t,i){if(!t.length)return;const s=t.map(a=>ko(e,a)),r=[0,0,0];for(const a of s)r[0]+=a[0]/s.length,r[1]+=a[1]/s.length,r[2]+=a[2]/s.length;const o={id:n.nextId++,pos:r,vel:[(n.rng.next()-.5)*3,2+n.rng.next()*2,(n.rng.next()-.5)*3],angle:0,spin:(n.rng.next()-.5)*6,settleTick:n.tick+FE,cells:t.map((a,l)=>({off:s0(s[l],r),type:i[l]??"hull"}))};n.chunks.push(o),n.events.push({kind:"chunkDetached",id:o.id,pos:[...r],material:r0(e)})}function DT(n,e){const t=new Set,i=Ed(n);for(const[s,r]of e){if(r.tank&&(r.tank.systems=void 0),t.has(s))continue;t.add(s);const o=r.structure?"structure":r.part,a=[],l=Rm(s,o);if(l.length===0){const c=Oa(s,[],a,Ba);if(fo(n,r,c,a),r.tank&&r.part==="hull"){r.tank.alive=!1;const d=n.lastHitBy.get(r.tank.id)??null,f=d===null?void 0:n.tanks.find(p=>p.id===d);if(n.events.push({kind:"tankKilled",id:r.tank.id,pos:[r.tank.x,1,r.tank.z],by:d,cause:"core",source:n.lastHitSource.get(r.tank.id)??"shell"}),n.mode==="tdm"&&f&&f.team!==r.tank.team&&(n.teamScores[f.team]+=1),d!==null&&ll(n,d)&&f&&_T(n,f,r.tank)&&(u0(n,d),!r.tank.human)){const p=n.brains.get(r.tank.id);Pu(n,d,p?.kind==="super"?uo.super:uo.slow)}r.tank.human?f0(n,r.tank):d0(n,r.tank);const u=i.find(p=>p.tank===r.tank&&p.part==="turret");if(u&&!t.has(u.g)){t.add(u.g);const p=[],g=Oa(u.g,[],p,Ba);fo(n,u,g,p)}}}else{const c=Oa(s,l,a,Ba);c.length&&fo(n,r,c,a)}}}function IT(n,e){for(const t of n.tanks)if(t.alive){if(t.selfDestructTick===null){if(md(t.turret,"gun")>0)continue;t.selfDestructTick=n.tick+km,n.events.push({kind:"selfDestructArmed",id:t.id,pos:[t.x,1,t.z],seconds:10});continue}if(!(n.tick<t.selfDestructTick)){n.pendingExplosions.push({pos:[t.x,.6,t.z],radius:YE,damage:KE,source:"selfDestruct"});for(const[i,s]of[[t.hull,"hull"],[t.turret,"turret"]]){const r={g:i,tank:t,part:s},o=[],a=Oa(i,[],o,Ba);fo(n,r,a,o),e.set(i,r)}t.alive=!1,n.events.push({kind:"tankKilled",id:t.id,pos:[t.x,1,t.z],by:null,cause:"selfDestruct",source:"selfDestruct"}),t.human?f0(n,t):d0(n,t)}}}function zT(n){let e=0,t=!1;for(let i=0;i<n.chunks.length;i++){const s=n.chunks[i];if(s.vel[1]-=9.8*an,s.pos=io(s.pos,Xa(s.vel,an)),s.angle+=s.spin*an,s.pos[1]>.2&&n.tick<s.settleTick){n.chunks[e++]=s;continue}t=!0;for(const r of s.cells)n.rubble.push({x:s.pos[0]+r.off[0],z:s.pos[2]+r.off[2],type:r.type,born:n.tick})}if(t){for(n.chunks.length=e;n.rubble.length>Dm;)n.rubble.shift();n.rubbleRev++,n.events.push({kind:"rubbleChanged"})}}function o0(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="mines"||t.charges<=0||n.tick<t.cooldownUntil||n.mines.filter(s=>s.owner>=0).length>=12)return;t.charges--,t.cooldownUntil=n.tick+pm;const i=2.6;n.mines.push({id:n.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),armedTick:n.tick+Uy,untilTick:n.tick+Ny,armed:!1})}function kT(n){if(n.tick%60===0)for(const e of n.tanks){if(e.human||!e.alive)continue;const t=n.abilities.get(e.id);if(!t||t.charges<=0||n.tick<t.cooldownUntil||t.id!=="mines"&&t.id!=="caltrops"&&t.id!=="scanner"&&t.id!=="shield")continue;const i=n.brains.get(e.id);if(!i)continue;if(t.id==="scanner"){if(n.structures.some(c=>c.kind==="beacon"&&c.owner===e.id&&c.grid.cells.some(Boolean))||i.mode==="engage"&&i.debug.los||n.tick%600!==0)continue;l0(n,e);continue}if(i.targetId===null)continue;const s=n.tanks.find(l=>l.id===i.targetId);if(!s||!s.alive)continue;const r=Math.hypot(s.x-e.x,s.z-e.z);if(r<8||r>55)continue;const o=n.threats.get(e.id),a=o!==void 0&&n.tick-o.tick<120;if(t.id==="shield"){if(!a&&i.mode!=="engage")continue;c0(n,e)}else if(t.id==="caltrops"){if(r>35||i.mode!=="engage"&&i.mode!=="reposition"&&!a)continue;a0(n,e)}else{if(r>38||i.mode!=="engage"&&i.mode!=="reposition"&&!a)continue;o0(n,e)}}}function a0(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="caltrops"||t.charges<=0||n.tick<t.cooldownUntil||n.caltrops.length>=10)return;t.charges--,t.cooldownUntil=n.tick+xm;const i=4.2;n.caltrops.push({id:n.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),radius:Oy,untilTick:n.tick+By})}function l0(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="scanner"||t.charges<=0||n.tick<t.cooldownUntil||n.structures.filter(l=>l.kind==="beacon"&&l.owner===e.id&&l.grid.cells.some(Boolean)).length>=2)return;t.charges--,t.cooldownUntil=n.tick;const s=4.2,r=Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*s)),o=Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*s)),a=Ot(n.nextId++,"beacon",r,o,e.id);a.untilTick=n.tick+qy,n.structures.push(a),n.events.push({kind:"scanPing",owner:e.id,pos:[r,.5,o]})}function c0(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="shield"||t.charges<=0||n.tick<t.cooldownUntil)return;t.charges--,t.cooldownUntil=n.tick;const i=e.heading,s=Math.max(-190,Math.min(190,e.x+Math.sin(i)*jf)),r=Math.max(-190,Math.min(190,e.z+Math.cos(i)*jf)),o=Jy/2,a=Math.cos(i)*o,l=-Math.sin(i)*o,c=Math.max(-190,Math.min(190,s+a)),d=Math.max(-190,Math.min(190,r+l)),f=Math.max(-190,Math.min(190,s-a)),u=Math.max(-190,Math.min(190,r-l));n.fences.push({id:n.nextId++,ax:c,az:d,bx:f,bz:u,pylonA:0,pylonB:0,height:Qy,owner:e.id,kind:"shield",charges:Zy,untilTick:n.tick+jy})}function va(n,e,t){const i=e0(n,e);if(!i||i[t])return;const s=t0(n,e);s===X1[t]&&(t==="artillery"&&n.artilleryUsed||(i[t]=!0,n.events.push({kind:"powerupEarned",powerup:t,streak:s,owner:e})))}function u0(n,e){const t=n.players.get(e);t&&(t.kills++,n0(n,e,t0(n,e)+1),va(n,e,"missile"),va(n,e,"supertank"),va(n,e,"bomber"),va(n,e,"artillery"))}function d0(n,e){e.team<0||e.team>1||e.stationary||n.brains.get(e.id)?.kind==="slow"&&(n.aiDeaths[e.team]++,n.aiRespawnTick[e.team]=Math.max(n.aiRespawnTick[e.team],n.tick+Tu(n.aiDeaths[e.team])))}function f0(n,e){const t=n.players.get(e.id);if(!t)return;if(t.deaths++,n0(n,e.id,0),cl(n,e.id,null),i0(n,e.id,0),n.mode==="tdm"||n.multiplayer){Lu(n,e.id,n.tick+Tu(t.deaths));return}const i=ST(n,e.id)-1;yT(n,e.id,i),i<=0?n.phase="over":Lu(n,e.id,n.tick+Tu(t.deaths))}function UT(n,e,t){const i=e0(n,e.id);if(!i||!i[t]||!e.alive)return!1;if(t==="artillery")return n.artilleryUsed||Wa(n,e.id)?!1:(n.artilleryUsed=!0,i.artillery=!1,cl(n,e.id,{x:e.x,z:e.z}),n.events.push({kind:"powerupUsed",powerup:"artillery",owner:e.id}),!0);const r=n.tanks.filter(o=>o.alive&&o.id!==e.id&&(n.mode==="ffa"||o.team!==e.team)).reduce((o,a)=>o?Math.hypot(a.x-e.x,a.z-e.z)<Math.hypot(o.x-e.x,o.z-e.z)?a:o:a,null);if(t==="missile"){if(!r)return!1;Md(n,{target:{kind:"tank",id:r.id,weight:1,pos:[r.x,1,r.z]},owner:e.id})}else if(t==="supertank"){const o=xd(e.id,"super",e.x,e.z,e.heading,e.team,!0);o.turretYaw=e.turretYaw,o.gunPitch=e.gunPitch,o.speed=e.speed,o.cooldown=e.cooldown,o.spawnTick=e.spawnTick,o.selfDestructTick=e.selfDestructTick;const a=n.tanks.findIndex(l=>l.id===e.id);a>=0&&(n.tanks[a]=o),n.abilities.set(e.id,Ar(n.abilities.get(e.id)?.id??"mines"))}else{if(n.bomber)return!1;const o=r?Math.atan2(r.x-e.x,r.z-e.z):e.heading,a=Math.max(-190,Math.min(190,e.x-Math.sin(o)*165)),l=Math.max(-190,Math.min(190,e.z-Math.cos(o)*165));n.bomber={id:n.nextId++,pos:[a,22,l],dir:[Math.sin(o),0,Math.cos(o)],speed:30,hp:4,alive:!0,nextBomb:n.tick+30,targetId:r?.id??e.id,owner:e.id,playerControlled:!0,runUntilTick:n.tick+1500}}return i[t]=!1,n.events.push({kind:"powerupUsed",powerup:t,owner:e.id}),!0}function NT(n,e,t,i){const s=n.arenaHalf-(_s+To),r=Math.max(-s,Math.min(s,t)),o=Math.max(-s,Math.min(s,i));for(let a=0;a<gc;a++){const l=a/gc*Math.PI*2,c=r+Math.sin(l)*_s,d=o+Math.cos(l)*_s;n.telegraphs.push({x:c,z:d,impactTick:n.tick+eh+a*th,radius:To,kind:"artillery",ownerId:e}),n.events.push({kind:"bombTelegraph",pos:[c,0,d]})}i0(n,e,n.tick+eh+th*(gc-1)+30),n.events.push({kind:"artilleryCalled",pos:[r,0,o],owner:e})}function FT(n,e){if(!n.caltrops.length)return;const t=n.tick%30===0;for(const s of n.caltrops){if(n.tick>=s.untilTick)continue;const r=n.tanks.find(o=>o.id===s.owner);for(const o of n.tanks){if(!o.alive||Math.hypot(o.x-s.x,o.z-s.z)>s.radius||n.mode==="tdm"&&r&&o.team===r.team||(o.speed*=Wy,!t))continue;const a=[];for(let l=0;l<o.hull.size.z;l++)for(let c=0;c<o.hull.size.y;c++)for(let d=0;d<o.hull.size.x;d++)Gt(o.hull,d,c,l)?.type==="tread"&&a.push([d,c,l]);if(a.length)for(let l=0;l<Vy&&a.length;l++){const c=a.splice(Math.floor(n.rng.next()*a.length),1)[0];Uo(n,{g:o.hull,tank:o,part:"hull"},c,Gy,e,s.owner<0?null:s.owner,"caltrops")}}}let i=0;for(const s of n.caltrops)n.tick<s.untilTick&&(n.caltrops[i++]=s);n.caltrops.length=i}function HT(n){let e=0;for(const t of n.mines){if(n.tick>=t.untilTick)continue;!t.armed&&n.tick>=t.armedTick&&(t.armed=!0);let i=!1;if(t.armed){const s=n.tanks.find(r=>r.id===t.owner);for(const r of n.tanks)if(!(!r.alive||r.id===t.owner||!us(n,r))&&!(n.mode==="tdm"&&s&&r.team===s.team)&&Math.hypot(r.x-t.x,r.z-t.z)<=Fy){i=!0;break}}i?n.pendingExplosions.push({pos:[t.x,.4,t.z],radius:mm,damage:gm,source:"mine",by:t.owner<0?null:t.owner}):n.mines[e++]=t}n.mines.length=e}function OT(n){let e=0;for(const t of[n.hull,n.turret])for(const i of t.cells){if(e>=vc)break;if(!i)continue;const s=El[i.type];i.hp>=s||(i.hp=Math.min(s,i.hp+1),e++)}if(e<vc){const t=[[n.hull,n.hullBlueprint],[n.turret,n.turretBlueprint]];for(const[i,s]of t)for(let r=0;r<i.cells.length&&e<vc;r++){if(i.cells[r])continue;const o=s.cells[r];o&&(i.cells[r]={type:o.type,hp:o.hp},i.rev++,e++)}}e&&(n.systems=void 0)}function BT(n){if(n.tick%30===0)for(const e of n.bases)for(const t of n.tanks)!t.alive||t.team!==e.team||hr(n,t)||Math.hypot(t.x-e.repairX,t.z-e.repairZ)>e.repairRadius||OT(t);for(const e of n.bases){const t=n.captures.find(o=>o.baseTeam===e.team);if(!t||t.stage>=e.stages.length)continue;const i=e.stages[t.stage];let s=0,r=0;for(const o of n.tanks)o.alive&&(hr(n,o)||Math.hypot(o.x-i.x,o.z-i.z)>i.radius||(o.team===e.team?r++:s++));if(t.attackers=s,t.defenders=r,s>0&&r===0?t.progress+=an/Ah*(1+.7*(s-1)):r>0&&(t.progress-=an/(Ah*2)),t.progress=Math.max(0,Math.min(1,t.progress)),t.progress>=1){const o=s>0?e.team===0?1:0:null;o!==null?(t.stage+=1,t.progress=0,n.events.push({kind:"baseStageCaptured",team:o,baseTeam:e.team,stage:t.stage,stages:e.stages.length}),t.stage>=e.stages.length&&(n.matchWinner=o,n.phase="over",n.events.push({kind:"baseCaptured",team:o,baseTeam:e.team}))):t.progress=0}}}function GT(n,e){const t=n.droneShots;let i=0;for(let r=0;r<t.length;r++){const o=t[r];if(o.life-=1,o.pos[0]+=o.dir[0]*o.speed/60,o.pos[1]+=o.dir[1]*o.speed/60,o.pos[2]+=o.dir[2]*o.speed/60,o.life<=0)continue;let a=!1;for(const l of n.tanks){if(!l.alive||l.team===o.team||hr(n,l)||Math.hypot(l.x-o.pos[0],1-o.pos[1],l.z-o.pos[2])>1.8)continue;const c={g:l.hull,tank:l,part:"hull"},d=[];for(let f=0;f<l.hull.size.z;f++)for(let u=0;u<l.hull.size.y;u++)for(let p=0;p<l.hull.size.x;p++)Gt(l.hull,p,u,f)&&d.push([p,u,f]);if(d.length){const f=d[Math.floor(n.rng.next()*d.length)];Uo(n,c,f,2,e,null,"drone")}n.events.push({kind:"explosion",pos:[...o.pos],radius:.5,damage:0,source:"airburst"}),a=!0;break}a||(t[i++]=o)}t.length=i;for(const r of n.drones)if(r.alive){for(const o of n.shells)if(o.alive&&!(Math.hypot(o.pos[0]-r.x,o.pos[1]-r.y,o.pos[2]-r.z)>2.4)){if(o.alive=!1,r.hp-=1,r.hp<=0){r.alive=!1;const a=n.tanks.find(l=>l.id===o.owner);a&&a.team!==r.team&&(n.teamScores[a.team]+=1),o.owner!==void 0&&ll(n,o.owner)&&a&&a.team!==r.team&&u0(n,o.owner),n.events.push({kind:"droneKilled",id:r.id,team:r.team,by:o.owner,pos:[r.x,r.y,r.z]}),n.events.push({kind:"explosion",pos:[r.x,r.y,r.z],radius:2,damage:0,source:"airburst"})}break}}for(const r of n.drones){if(!r.alive)continue;const o=n.bases.find(M=>M.team===r.baseTeam),a=n.captures.find(M=>M.baseTeam===r.baseTeam);if(!o||!a)continue;if(!r.active){if(a.stage<r.stage||!o.stages[r.stage]||!n.tanks.some(A=>A.alive&&A.team!==r.baseTeam&&!hr(n,A)&&Math.hypot(A.x-o.x,A.z-o.z)<=62))continue;r.active=!0,r.cooldown=n.tick+30,n.events.push({kind:"droneLaunched",id:r.id,team:r.team,pos:[r.x,r.y,r.z]})}let l=null,c=25;for(const M of n.tanks){if(!M.alive||M.team===r.baseTeam||!us(n,M)||hr(n,M))continue;const _=Math.hypot(M.x-r.x,M.z-r.z);_>=c||Ts(n,[r.x,r.y,r.z],[M.x,1.2,M.z])&&(c=_,l=M)}r.targetId=l?.id??null,r.angle+=r.orbitDir*.45/60;const d=o.stages[Math.min(r.stage,o.stages.length-1)],f=l??d,u=l?26:16,p=f.x+Math.sin(r.angle)*u,g=f.z+Math.cos(r.angle)*u,v=p-r.x,x=g-r.z,m=Math.hypot(v,x),S=Math.min(m,14/60);if(m>1e-6&&(r.dirX=v/m,r.dirZ=x/m,r.x+=r.dirX*S,r.z+=r.dirZ*S),r.x=Math.max(-190,Math.min(190,r.x)),r.z=Math.max(-190,Math.min(190,r.z)),r.y+=((l?9:8)-r.y)*.05,l&&n.tick>=r.cooldown&&c<=25){const M=Math.hypot(l.x-r.x,1.2-r.y,l.z-r.z)||1;n.droneShots.push({id:n.nextId++,droneId:r.id,team:r.team,pos:[r.x,r.y,r.z],dir:[(l.x-r.x)/M,(1.2-r.y)/M,(l.z-r.z)/M],speed:60,life:90}),r.cooldown=n.tick+90+Math.floor(n.rng.next()*60)}}let s=0;for(const r of n.drones)r.alive&&(n.drones[s++]=r);n.drones.length=s}function h0(n){return n.kind==="baseWallX"||n.kind==="baseWallZ"}function Lh(n){return Math.max(n.hull.size.x,n.hull.size.z)*he*.45}function VT(n){for(let e=0;e<n.tanks.length;e++){const t=n.tanks[e];if(t.alive)for(let i=e+1;i<n.tanks.length;i++){const s=n.tanks[i];if(!s.alive||t.stationary&&s.stationary)continue;const r=Lh(t),o=Lh(s),a=r+o;let l=s.x-t.x,c=s.z-t.z,d=Math.hypot(l,c);if(d>=a)continue;if(d<1e-5){const x=(t.id*37+s.id*91)%360*(Math.PI/180);l=Math.sin(x),c=Math.cos(x),d=1}const f=l/d,u=c/d,p=a-d,g=t.stationary?0:s.stationary?1:.5,v=s.stationary?0:t.stationary?1:.5;t.x=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,t.x-f*p*g)),t.z=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,t.z-u*p*g)),s.x=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,s.x+f*p*v)),s.z=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,s.z+u*p*v))}}}function WT(n,e){const t=e.hull.size.x*he/2,i=e.hull.size.z*he/2,s=Math.hypot(t,i)*.9,r=he/2,o=e.hull.size.y*he,a=Math.sin(e.heading),l=Math.cos(e.heading);for(let c=0;c<6;c++){let d=0,f=0,u=0;for(const g of n.structures){if(!h0(g)&&!g.indestructible||!g.grid.cells.some(A=>A))continue;const v=g.grid.size.x*he/2,x=g.grid.size.z*he/2;if(e.x<g.x-v-s||e.x>g.x+v+s||e.z<g.z-x-s||e.z>g.z+x+s)continue;const m=Math.max(0,Math.floor((e.x-s-g.x)/he+g.grid.size.x/2)),S=Math.min(g.grid.size.x-1,Math.floor((e.x+s-g.x)/he+g.grid.size.x/2)),M=Math.max(0,Math.floor((e.z-s-g.z)/he+g.grid.size.z/2)),_=Math.min(g.grid.size.z-1,Math.floor((e.z+s-g.z)/he+g.grid.size.z/2));for(let A=M;A<=_;A++)for(let R=m;R<=S;R++){let w=!1;for(let P=0;P<g.grid.size.y&&P*he<o;P++)if(Gt(g.grid,R,P,A)){w=!0;break}if(!w)continue;const D=g.x+(R-g.grid.size.x/2+.5)*he,T=g.z+(A-g.grid.size.z/2+.5)*he,E=Math.max(D-r,Math.min(e.x,D+r)),z=Math.max(T-r,Math.min(e.z,T+r)),H=e.x-E,Y=e.z-z,K=Math.hypot(H,Y);if(K>=s)continue;let Q,$,k;if(K>1e-6)Q=H/K,$=Y/K,k=s-K;else{const P=r+s-Math.abs(e.x-D),O=r+s-Math.abs(e.z-T);P<O?(Q=e.x>=D?1:-1,$=0,k=P):(Q=0,$=e.z>=T?1:-1,k=O)}k>d&&(d=k,f=Q,u=$)}}if(d<=0)break;e.x+=f*d,e.z+=u*d,a*f+l*u<-.995&&(e.speed*=.5)}}function p0(n,e=[]){if(n.events.length=0,n.phase==="over")return;n.tick+=1;const t=new Map;if(n.mode==="tdm")for(const s of n.tanks){if(!s.human||!s.alive)continue;const r=e[s.id]?.aiOrder;r&&(n.teamOrders.set(s.team,{order:r,sourceId:s.id,tick:n.tick}),n.events.push({kind:"aiOrder",team:s.team,order:r,by:s.id}))}if(n.phase==="play")for(let s=0;s<n.tanks.length;s++){const r=n.tanks[s];if(!r.human||r.alive)continue;const o=ET(n,r.id);if(o<=0||n.tick<o)continue;const a=e[r.id];if(n.mode!=="tdm"&&!a?.firePressed)continue;let l,c,d;if(n.mode==="tdm"){const u=Hm(n,r.team);l=u.x,c=u.z,d=u.heading}else if(n.ffaEdgeSpawns){const u=Bm(n);l=u.x,c=u.z,d=u.heading}else{const u=n.rng.next()*Math.PI*2;l=Math.sin(u)*120,c=Math.cos(u)*120,d=n.rng.next()*Math.PI*2}const f=tr(r.id,l,c,d,r.team,!0);f.spawnTick=n.tick,n.tanks[s]=f,n.abilities.set(r.id,Ar(n.abilities.get(r.id)?.id??"mines")),Lu(n,r.id,0)}if(n.mode==="tdm")for(const s of n.tanks){if(!s.stationary||s.defenseBaseTeam===void 0)continue;const r=n.captures.find(o=>o.baseTeam===s.defenseBaseTeam);s.dormant&&(!r||r.stage>=(s.defenseStage??0))&&(s.dormant=!1,s.warmupUntil=n.tick+90)}for(const s of n.tanks){if(!s.human||!s.alive)continue;const r=e[s.id],o=n.bomber?.playerControlled===!0&&n.bomber.owner===s.id,a=Wa(n,s.id)!==null||n.tick<Ch(n,s.id);r?.powerup&&!o&&!a&&UT(n,s,r.powerup)}for(const s of n.tanks){if(!s.human)continue;const r=Wa(n,s.id);if(!r)continue;const o=e[s.id]??Oi();if(!s.alive||o.artilleryCancel){cl(n,s.id,null);continue}if(o.artilleryAim){const a=n.arenaHalf-(_s+To);r.x=Math.max(-a,Math.min(a,o.artilleryAim.x)),r.z=Math.max(-a,Math.min(a,o.artilleryAim.z))}o.artilleryFire&&(NT(n,s.id,r.x,r.z),cl(n,s.id,null))}const i=n.bomber?.playerControlled===!0?n.bomber.owner:void 0;n.bomberCommand=i!==void 0?e[i]??Oi():null;for(let s=0;s<n.tanks.length;s++){const r=n.tanks[s];if(!r.alive||r.dormant||r.warmupUntil!==void 0&&n.tick<r.warmupUntil)continue;const o=n.brains.get(r.id),a=n.bomber?.playerControlled===!0&&n.bomber.owner===r.id,l=Wa(n,r.id)!==null||n.tick<Ch(n,r.id),c=r.human?a||l?Oi():e[r.id]??Oi():o?Wm(n,o,r):Oi();if(r.human&&c.selfDestruct&&r.selfDestructTick===null&&rl(r).drive<=0&&(r.selfDestructTick=n.tick+km,n.events.push({kind:"selfDestructArmed",id:r.id,pos:[r.x,1,r.z],seconds:10})),c.deployPressed){const d=n.abilities.get(r.id);d?.id==="caltrops"?a0(n,r):d?.id==="scanner"?l0(n,r):d?.id==="shield"?c0(n,r):o0(n,r)}if(Tm(r,c,an,n.arenaHalf),r.cooldown=Math.max(0,r.cooldown-an),c.fire&&r.cooldown===0&&Rm(r.turret,"turret").length>0){const d=c.aimDir??Eu(r),f=kr(r,[0,he,r.turret.size.z/2*he+.15]);n.shells.push({id:n.nextId++,owner:r.id,pos:f,dir:d,budget:UE,alive:!0,spawnedTick:n.tick});const u=n.brains.get(r.id)?.kind,p=u?Xi[u].cooldown:null,g=lE(rl(r).weapon);r.cooldown=(p?p[0]+n.rng.next()*(p[1]-p[0]):wm)*g*r.stats.fireRateMul,n.events.push({kind:"fire",pos:f,dir:d,owner:r.id})}}if(PT(n,t),F1(n),R1(n),rT(n),kT(n),HT(n),n.tick%600===0){for(const s of n.structures)if(s.kind==="scan"&&s.grid.cells.some(r=>r)){n.events.push({kind:"scanPing",pos:[s.x,.5,s.z]});break}}LT(n,t),VT(n);for(const s of n.tanks)s.alive&&WT(n,s);for(const s of n.tanks){if(!s.alive||Math.abs(s.speed)<.5)continue;const r=s.hull.size.x*he/2,o=s.hull.size.z*he/2,a=Math.hypot(r,o)+he,l=s.hull.size.y*he;for(const c of n.structures){if(h0(c)||c.indestructible)continue;const d=c.grid.size.x*he/2+a,f=c.grid.size.z*he/2+a;if(Math.abs(s.x-c.x)>d||Math.abs(s.z-c.z)>f)continue;const u=s.x-c.x,p=s.z-c.z,g=Math.max(0,Math.floor((u-a)/he+c.grid.size.x/2)),v=Math.min(c.grid.size.x-1,Math.ceil((u+a)/he+c.grid.size.x/2)),x=Math.max(0,Math.floor((p-a)/he+c.grid.size.z/2)),m=Math.min(c.grid.size.z-1,Math.ceil((p+a)/he+c.grid.size.z/2)),S=[];for(let R=x;R<=m;R++)for(let w=g;w<=v;w++)for(let D=0;D<c.grid.size.y&&!(D*he>=l);D++){if(!Gt(c.grid,w,D,R))continue;const T=c.x+(w-c.grid.size.x/2+.5)*he,E=c.z+(R-c.grid.size.z/2+.5)*he,z=Tl(s,[T,0,E]);Math.abs(z[0])<=r+he*.5&&Math.abs(z[2])<=o+he*.5&&S.push([w,D,R])}if(!S.length)continue;const M={g:c.grid,structure:c},_=[],A=[];for(const R of S){const w=Gt(c.grid,R[0],R[1],R[2]);w?.type==="ammo"?n.pendingExplosions.push({pos:ko(M,R),radius:Pm,damage:Lm,source:"ammo",by:s.id}):(A.push(R),_.push(w?.type??"hull")),Es(c.grid,R[0],R[1],R[2],null)}t.set(c.grid,M),fo(n,M,A,_),s.speed*=.85}for(const c of n.fences){if(!Ri(n,c)||c.owner===s.id||c.passTeam!==void 0&&s.team===c.passTeam)continue;const d=s1(c,s.x,s.z,s.hull.size.z*he/2);d&&(s.x+=d.x,s.z+=d.z,s.speed*=.5)}}if(n.tick%30===0){for(const r of n.lavaPools)if(!(n.tick>=r.untilTick))for(const o of n.tanks){if(!o.alive||Math.hypot(o.x-r.x,o.z-r.z)>r.radius)continue;const a=[];for(let l=0;l<o.hull.size.z;l++)for(let c=0;c<o.hull.size.y;c++)for(let d=0;d<o.hull.size.x;d++)Gt(o.hull,d,c,l)&&a.push([d,c,l]);if(a.length)for(let l=0;l<qE&&a.length;l++){const c=a.splice(Math.floor(n.rng.next()*a.length),1)[0];Uo(n,{g:o.hull,tank:o,part:"hull"},c,XE,t,null,"volcano")}}let s=0;for(const r of n.lavaPools)n.tick<r.untilTick&&(n.lavaPools[s++]=r);n.lavaPools.length=s}FT(n,t),GT(n,t),DT(n,t),IT(n,t),zT(n),Fm(n),n.mode==="tdm"&&BT(n);for(const s of n.events)s.kind==="blockDestroyed"&&s.by!==null&&ll(n,s.by)?Pu(n,s.by,uo.block):s.kind==="kill"&&s.by!==null&&ll(n,s.by)&&Pu(n,s.by,s.what==="bomber"?uo.bomber:uo.missile);for(const s of n.tanks)if(s.human)for(;MT(n,s.id)>=Rh(n,s.id);){const r=n.players.get(s.id);r&&r.lives++,s.id===0&&n.lives++,TT(n,s.id,Rh(n,s.id)+1e4)}for(;n.rubble.length>Dm;)n.rubble.shift(),n.rubbleRev++;n.phase==="play"&&n.tick>=n.matchTicks&&(n.phase="over",n.events.push({kind:"matchEnd"}))}const XT=5;function qT(n){const e=n.toUpperCase();let t=2166136261;for(let i=0;i<e.length;i++)t^=e.charCodeAt(i),t=Math.imul(t,16777619);return t>>>0||42}const JA=[3800939,3531007,16755251,16739286,10320895,16769899,7077808,16743275],YT=["missile","supertank","bomber","artillery"];function _a(n){return typeof n!="number"||!Number.isFinite(n)?0:Math.max(-1,Math.min(1,n))}function ns(n){return n===!0}function QA(n){const e=YT.includes(n.powerup)?n.powerup:void 0,t=n.artilleryAim,i=t&&Number.isFinite(t.x)&&Number.isFinite(t.z)?{x:t.x,z:t.z}:void 0,s=n.aimDir;let r;if(s&&s.every(o=>Number.isFinite(o))){const o=Math.hypot(s[0],s[1],s[2]);o>1e-4&&(r=[s[0]/o,s[1]/o,s[2]/o])}return{throttle:_a(n.throttle),turn:_a(n.turn),turretYaw:_a(n.turretYaw),gunPitch:_a(n.gunPitch),fire:ns(n.fire),firePressed:ns(n.firePressed),deploy:ns(n.deploy),deployPressed:ns(n.deployPressed),selfDestruct:ns(n.selfDestruct),powerup:e,artilleryAim:i,artilleryFire:ns(n.artilleryFire),artilleryCancel:ns(n.artilleryCancel),aiOrder:n.aiOrder==="follow"||n.aiOrder==="capture"||n.aiOrder==="defend"?n.aiOrder:void 0,aimDir:r}}const KT=n=>{const e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]};class $T{shells=[];nextVolley;recent=[];explosions=0;constructor(e=Math.random){this.nextVolley=.15+e()*.35}get activeCount(){return this.shells.length}get recentEvents(){return this.recent}get explosionCount(){return this.explosions}clear(){this.shells=[],this.recent=[]}forceVolley(e=Math.random,t=0){this.spawnVolley(e,t)}update(e,t=Math.random,i=0){this.nextVolley-=e;const s=[],r=[];for(const o of this.shells)o.age+=e,o.pos[0]+=o.dir[0]*o.speed*e,o.pos[1]+=o.dir[1]*o.speed*e,o.pos[2]+=o.dir[2]*o.speed*e,s.push({kind:"tracer",pos:[...o.pos],dir:[...o.dir]}),o.age>=o.life?(this.explosions++,s.push({kind:"explosion",pos:[...o.pos]})):r.push(o);return this.shells=r,this.nextVolley<=0&&this.spawnVolley(t,i),this.recent=s,s}spawnVolley(e,t){const i=2+Math.floor(e()*2),s=t+(e()-.5)*1.2;for(let r=0;r<i;r++){const o=s+(e()-.5)*.3,a=700+e()*100,l=[Math.sin(o)*a,.6+e()*.8,Math.cos(o)*a],c=o+(e()-.5)*.35,d=a+(e()-.5)*80,f=[Math.sin(c)*d,160+e()*80,Math.cos(c)*d],u=KT([f[0]-l[0],f[1]-l[1],f[2]-l[2]]),p=85+e()*35;this.shells.push({pos:l,dir:u,speed:p,age:0,life:.9+e()*.3})}this.nextVolley=.7+e()*1.1}}const $t=(n,e,t)=>n<e?e:n>t?t:n,ZT=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);class jT{ctx=null;master=null;sfx=null;noiseBuffer=null;reverbSend=null;masterValue;sfxValue;hidden=!1;listener=null;localEngine=null;localTread=null;localServo=null;localRepair=null;volcano=null;storm=null;bomber=null;gateHum=null;enemyEngines=new Map;droneLoops=new Map;missileLoops=new Map;lastAt=new Map;blockPending={n:0,x:0,y:0,z:0,wood:0,metal:0,stone:0};chunkPending={n:0,x:0,y:0,z:0,wood:0,metal:0,stone:0};shellPrev=new Map;flybyDone=new Set;liveFences=new Map;fencesSeeded=!1;selfDestructBeep=0;hoverAt=0;duckUntil=0;constructor(e,t){this.masterValue=$t(e,0,1),this.sfxValue=$t(t,0,1)}get started(){return this.ctx!==null}unlock(){if(this.ctx){if(this.hidden)return;this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t;try{t=new e({latencyHint:"interactive"})}catch{return}this.ctx=t;const i=t.createGain(),s=t.createGain(),r=t.createDynamicsCompressor();r.threshold.value=-12,r.knee.value=8,r.ratio.value=12,r.attack.value=.003,r.release.value=.25,i.connect(r),r.connect(t.destination),s.connect(i),this.master=i,this.sfx=s;const o=Math.floor(t.sampleRate*2),a=t.createBuffer(1,o,t.sampleRate),l=a.getChannelData(0);for(let c=0;c<o;c++)l[c]=Math.random()*2-1;this.noiseBuffer=a,this.applyVolumes(),this.buildReverb(t),this.buildContinuousLoops(),t.state==="suspended"&&t.resume()}setVolumes(e,t){this.masterValue=$t(e,0,1),this.sfxValue=$t(t,0,1),this.applyVolumes()}setHidden(e){this.hidden=e,this.ctx&&(e?this.ctx.state==="running"&&this.ctx.suspend():this.ctx.state==="suspended"&&this.ctx.resume())}applyVolumes(){if(!this.ctx||!this.master||!this.sfx)return;const e=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.masterValue,e,.04),this.sfx.gain.setTargetAtTime(this.sfxValue,e,.04)}now(){return this.ctx?.currentTime??0}can(e,t){const i=this.now()*1e3,s=this.lastAt.get(e)??-1/0;return i-s<t?!1:(this.lastAt.set(e,i),!0)}buildReverb(e){if(!this.master)return;const i=Math.floor(e.sampleRate*1.5),s=e.createBuffer(2,i,e.sampleRate);for(let l=0;l<2;l++){const c=s.getChannelData(l);let d=0;for(let f=0;f<i;f++){const u=f/i,p=Math.random()*2-1;d=d*.55+p*.45,c[f]=d*Math.pow(1-u,2.6)*(l===0?.92:1)}}const r=e.createConvolver();r.buffer=s;const o=e.createGain();o.gain.value=.5;const a=e.createGain();a.gain.value=1,a.connect(r),r.connect(o),o.connect(this.master),this.reverbSend=a}distanceTo(e){const t=this.listener;return t?Math.hypot(e[0]-t.x,e[1]-t.y,e[2]-t.z):0}panner(e,t=12,i=260,s="HRTF"){const o=this.ctx.createPanner();return o.panningModel=s,o.distanceModel="inverse",o.refDistance=t,o.maxDistance=i,o.rolloffFactor=1.25,typeof o.positionX<"u"?(o.positionX.value=e[0],o.positionY.value=e[1],o.positionZ.value=e[2]):o.setPosition(e[0],e[1],e[2]),o}route(e,t={}){const i=this.ctx,s=this.sfx;if(!i||!s)return[];const r=[];let o=e,a=e;if(t.pos){if(t.air!==!1){const c=this.distanceTo(t.pos);if(c>14){const d=i.createBiquadFilter();d.type="lowpass",d.frequency.value=$t(17e3*Math.exp(-c/85),600,17e3),d.Q.value=.4,o.connect(d),o=d,r.push(d)}}const l=this.panner(t.pos,t.ref??12,t.max??260,t.model??"HRTF");if(t.coneDir){const c=t.coneDir;typeof l.orientationX<"u"?(l.orientationX.value=c[0],l.orientationY.value=c[1],l.orientationZ.value=c[2]):l.setOrientation(c[0],c[1],c[2]),l.coneInnerAngle=70,l.coneOuterAngle=165,l.coneOuterGain=.3}o.connect(l),l.connect(s),a=l,r.push(l)}else o.connect(s);if(t.reverb&&this.reverbSend){const l=i.createGain();l.gain.value=t.reverb,a.connect(l),l.connect(this.reverbSend),r.push(l)}return r}tone(e,t,i,s={}){const r=this.ctx;if(!r||i<=0||this.hidden||s.pos&&this.distanceTo(s.pos)>(s.max??260)*1.1)return;const o=r.currentTime,a=Math.max(.004,s.attack??.008),l=r.createOscillator();l.type=s.type??"sine",l.frequency.setValueAtTime(Math.max(20,e),o),s.endFreq!==void 0&&l.frequency.exponentialRampToValueAtTime(Math.max(20,s.endFreq),o+t);const c=r.createGain();c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(i,o+a),c.gain.exponentialRampToValueAtTime(1e-4,o+t);let d=c;if(l.connect(c),s.filter){const u=r.createBiquadFilter();u.type=s.filter.type,u.frequency.value=s.filter.freq,u.Q.value=s.filter.q??.7,c.connect(u),d=u}const f=this.route(d,{pos:s.pos,ref:s.ref??12,max:s.max??260,air:s.air,coneDir:s.cone,reverb:s.reverb});l.start(o),l.stop(o+t+.03),l.onended=()=>{try{l.disconnect(),c.disconnect(),d.disconnect();for(const u of f)u.disconnect()}catch{}}}noiseBurst(e,t,i){const s=this.ctx,r=this.noiseBuffer;if(!s||!r||t<=0||this.hidden||i.pos&&this.distanceTo(i.pos)>(i.max??260)*1.1)return;const o=s.currentTime,a=s.createBufferSource();a.buffer=r,a.loop=!0;const l=s.createBiquadFilter();l.type=i.type??"lowpass",l.frequency.setValueAtTime(Math.max(40,i.freq),o),i.endFreq!==void 0&&l.frequency.exponentialRampToValueAtTime(Math.max(40,i.endFreq),o+e),l.Q.value=i.q??.8;const c=s.createGain();c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(t,o+.006),c.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(l).connect(c);const d=this.route(c,{pos:i.pos,ref:i.ref??12,max:i.max??260,model:i.model??"HRTF",air:i.air,coneDir:i.cone,reverb:i.reverb});a.start(o),a.stop(o+e+.03),a.onended=()=>{try{a.disconnect(),l.disconnect(),c.disconnect();for(const f of d)f.disconnect()}catch{}}}buildContinuousLoops(){!this.ctx||!this.sfx||!this.noiseBuffer||(this.localEngine=this.createEngineLoop(),this.localTread=this.createNoiseLoop("bandpass",700,.8,0),this.localServo=this.createServoLoop(),this.localRepair=this.createServoLoop(160),this.volcano=this.createNoiseLoop("lowpass",95,.7,0),this.storm=this.createNoiseLoop("highpass",1300,.9,0),this.gateHum=this.createNoiseLoop("bandpass",105,12,0,[0,1.2,0]),this.setLoopGain(this.localEngine,0),this.setLoopGain(this.localTread,0),this.setLoopGain(this.localServo,0),this.setLoopGain(this.localRepair,0),this.setLoopGain(this.volcano,0),this.setLoopGain(this.storm,0),this.setLoopGain(this.gateHum,0))}createEngineLoop(e){const t=this.ctx,i=t.createOscillator();i.type="sawtooth",i.frequency.value=52;const s=t.createOscillator();s.type="triangle",s.frequency.value=79,s.detune.value=9;const r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=260,r.Q.value=.9;const o=t.createGain();o.gain.value=0,i.connect(r),s.connect(r),r.connect(o);let a;return e?(a=this.panner(e,9,110,"HRTF"),o.connect(a),a.connect(this.sfx)):o.connect(this.sfx),i.start(),s.start(),{a:i,b:s,filter:r,gain:o,panner:a}}createNoiseLoop(e,t,i,s,r){const o=this.ctx,a=o.createBufferSource();a.buffer=this.noiseBuffer,a.loop=!0;const l=o.createBiquadFilter();l.type=e,l.frequency.value=t,l.Q.value=i;const c=o.createGain();c.gain.value=s,a.connect(l).connect(c);let d;return r?(d=this.panner(r,10,100),c.connect(d),d.connect(this.sfx)):c.connect(this.sfx),a.start(),{source:a,filter:l,gain:c,panner:d}}createServoLoop(e=420){const t=this.ctx,i=t.createOscillator();i.type="triangle",i.frequency.value=e;const s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=e,s.Q.value=3;const r=t.createGain();return r.gain.value=0,i.connect(s).connect(r).connect(this.sfx),i.start(),{osc:i,filter:s,gain:r}}setLoopGain(e,t){!this.ctx||!e||e.gain.gain.setTargetAtTime(t,this.ctx.currentTime,.06)}createRotorLoop(e){const t=this.ctx,i=t.createOscillator();i.type="sawtooth",i.frequency.value=185;const s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=760,s.Q.value=1.7;const r=t.createGain();r.gain.value=.5;const o=t.createOscillator();o.type="square",o.frequency.value=21;const a=t.createGain();a.gain.value=.46,o.connect(a),a.connect(r.gain),i.connect(s),s.connect(r);const l=t.createGain();l.gain.value=0,r.connect(l);const c=this.panner(e,7,150);return l.connect(c),c.connect(this.sfx),i.start(),o.start(),{osc:i,lfo:o,lfoGain:a,filter:s,gain:l,panner:c}}killRotor(e){try{e.osc.stop(),e.lfo.stop(),e.osc.disconnect(),e.lfo.disconnect(),e.lfoGain.disconnect(),e.filter.disconnect(),e.gain.disconnect(),e.panner.disconnect()}catch{}}createMissileLoop(e){const t=this.ctx,i=t.createBufferSource();i.buffer=this.noiseBuffer,i.loop=!0;const s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=1100,s.Q.value=.9;const r=t.createOscillator();r.type="sawtooth",r.frequency.value=120;const o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=520,o.Q.value=1.1;const a=t.createGain();a.gain.value=0,i.connect(s).connect(a),r.connect(o).connect(a);const l=this.panner(e,14,220);return a.connect(l),l.connect(this.sfx),i.start(),r.start(),{noise:i,osc:r,noiseFilter:s,oscFilter:o,gain:a,panner:l,prevDist:0}}killMissile(e){try{e.noise.stop(),e.osc.stop(),e.noise.disconnect(),e.osc.disconnect(),e.noiseFilter.disconnect(),e.oscFilter.disconnect(),e.gain.disconnect(),e.panner.disconnect()}catch{}}setPannerPos(e,t,i=.03){const s=this.now();typeof e.positionX<"u"?(e.positionX.setTargetAtTime(t[0],s,i),e.positionY.setTargetAtTime(t[1],s,i),e.positionZ.setTargetAtTime(t[2],s,i)):e.setPosition(t[0],t[1],t[2])}killEngine(e){try{e.a.stop(),e.b.stop(),e.a.disconnect(),e.b.disconnect(),e.filter.disconnect(),e.gain.disconnect(),e.panner?.disconnect()}catch{}}updateListener(e){this.listener=e;const t=this.ctx;if(!t)return;const i=t.listener;if(typeof i.positionX<"u"){const s=t.currentTime;i.positionX.setTargetAtTime(e.x,s,.01),i.positionY.setTargetAtTime(e.y,s,.01),i.positionZ.setTargetAtTime(e.z,s,.01),i.forwardX.setTargetAtTime(e.fx,s,.01),i.forwardY.setTargetAtTime(e.fy,s,.01),i.forwardZ.setTargetAtTime(e.fz,s,.01),i.upX.setTargetAtTime(e.ux,s,.01),i.upY.setTargetAtTime(e.uy,s,.01),i.upZ.setTargetAtTime(e.uz,s,.01)}else i.setPosition(e.x,e.y,e.z),i.setOrientation(e.fx,e.fy,e.fz,e.ux,e.uy,e.uz)}update(e,t){if(!this.ctx)return;this.updateListener(t.listener);const{active:i,local:s,command:r,world:o}=t,a=this.ctx.currentTime,l=$t(Math.abs(s.speed)/Math.max(8,s.stats.topSpeed),0,1),c=i&&s.alive&&o.bomber?.playerControlled!==!0;if(this.flushBlocks(),this.flushChunks(),this.updateFences(o),this.updateShellFlybys(e,o,i),i&&s.selfDestructTick!==null&&s.selfDestructTick!==void 0){const f=Math.max(0,Math.ceil((s.selfDestructTick-o.tick)/60));f>0&&f!==this.selfDestructBeep&&(this.selfDestructBeep=f,this.tone(520+(10-Math.min(10,f))*38,.09,.03,{type:"square"}))}else this.selfDestructBeep=0;if(this.localEngine){const f=$t(Math.abs(r.throttle),0,1),u=34+l*52+f*6;this.localEngine.a.frequency.setTargetAtTime(u,a,.08),this.localEngine.b.frequency.setTargetAtTime(u*1.5+2,a,.08),this.localEngine.filter.frequency.setTargetAtTime(180+l*520+f*220,a,.08),this.setLoopGain(this.localEngine,c?.018+l*.03+f*.01:0)}if(this.localTread){const f=$t(Math.abs(s.speed)/Math.max(8,s.stats.topSpeed),0,1),u=$t(Math.abs(r.turn),0,1);this.localTread.filter.frequency.setTargetAtTime(420+f*720,a,.08),this.setLoopGain(this.localTread,c?f*.018+u*.012:0)}if(this.localServo){const f=$t(Math.abs(r.turretYaw),0,1),u=$t(Math.abs(r.gunPitch),0,1);this.localServo.osc.frequency.setTargetAtTime(430+f*280+u*90,a,.04),this.localServo.filter.frequency.setTargetAtTime(500+f*380,a,.04),this.setLoopGain(this.localServo,c?f*.012+u*.007:0)}if(this.localRepair){const f=o.bases.find(p=>p.team===s.team),u=o.mode==="tdm"&&c&&!!f&&Math.hypot(s.x-f.repairX,s.z-f.repairZ)<=f.repairRadius;if(this.setLoopGain(this.localRepair,u?.012:0),u&&(this.localRepair.osc.frequency.setTargetAtTime(155,a,.2),this.can("repair",240))){const p=[f.repairX,.3,f.repairZ];this.noiseBurst(.06,.022,{type:"highpass",freq:2600,endFreq:1200,pos:p,ref:4,max:30,air:!1}),this.tone(980,.05,.012,{type:"sine",endFreq:1320,pos:p,ref:4,max:30,air:!1})}}const d=[];if(i)for(const f of o.tanks){if(!f.alive||f.stationary||f.id===s.id)continue;const u=ZT(f,s);if(!(u>110))if(d.length<4)d.push({id:f.id,tank:f,dist:u});else{let p=0;for(let g=1;g<d.length;g++)d[g].dist>d[p].dist&&(p=g);u<d[p].dist&&(d[p]={id:f.id,tank:f,dist:u})}}for(const[f,u]of this.enemyEngines)d.some(p=>p.id===f)||(this.killEngine(u),this.enemyEngines.delete(f));for(const f of d){let u=this.enemyEngines.get(f.id);u||(u=this.createEngineLoop([f.tank.x,.8,f.tank.z]),this.enemyEngines.set(f.id,u)),u.panner&&(typeof u.panner.positionX<"u"?(u.panner.positionX.setTargetAtTime(f.tank.x,a,.03),u.panner.positionY.setTargetAtTime(.8,a,.03),u.panner.positionZ.setTargetAtTime(f.tank.z,a,.03)):u.panner.setPosition(f.tank.x,.8,f.tank.z));const p=$t(Math.abs(f.tank.speed)/Math.max(8,f.tank.stats.topSpeed),0,1);u.a.frequency.setTargetAtTime(36+p*50,a,.1),u.b.frequency.setTargetAtTime(60+p*72,a,.1),u.filter.frequency.setTargetAtTime(220+p*380,a,.1),this.setLoopGain(u,.022+p*.02)}if(this.updateDrones(i,o),this.updateMissiles(i,e,o),this.updateGateHum(i,o),o.bomber?.alive&&i?(this.bomber||(this.bomber=this.createEngineLoop([o.bomber.pos[0],o.bomber.pos[1],o.bomber.pos[2]])),this.bomber.panner&&(typeof this.bomber.panner.positionX<"u"?(this.bomber.panner.positionX.setTargetAtTime(o.bomber.pos[0],a,.03),this.bomber.panner.positionY.setTargetAtTime(o.bomber.pos[1],a,.03),this.bomber.panner.positionZ.setTargetAtTime(o.bomber.pos[2],a,.03)):this.bomber.panner.setPosition(o.bomber.pos[0],o.bomber.pos[1],o.bomber.pos[2])),this.bomber.a.frequency.setTargetAtTime(48,a,.1),this.bomber.b.frequency.setTargetAtTime(72,a,.1),this.bomber.filter.frequency.setTargetAtTime(500,a,.1),this.setLoopGain(this.bomber,.045)):this.bomber&&this.setLoopGain(this.bomber,0),this.volcano){const f=o.volcano.state,u=a<this.duckUntil?.45:1,p=f==="erupt"?.055:f==="rumble"?.03:f==="cooldown"?.012:.006;this.setLoopGain(this.volcano,i?p*u:0)}if(this.storm){const f=a<this.duckUntil?.45:1;this.setLoopGain(this.storm,i&&o.stormUntil>o.tick?.022*f:0)}}updateDrones(e,t){const i=this.listener;if(!i)return;const s=this.now(),r=[];if(e)for(const o of t.drones){if(!o.alive||!o.active)continue;const a=Math.hypot(o.x-i.x,o.y-i.y,o.z-i.z);if(!(a>130))if(r.length<3)r.push({id:o.id,x:o.x,y:o.y,z:o.z,dist:a});else{let l=0;for(let c=1;c<r.length;c++)r[c].dist>r[l].dist&&(l=c);a<r[l].dist&&(r[l]={id:o.id,x:o.x,y:o.y,z:o.z,dist:a})}}for(const[o,a]of this.droneLoops)r.some(l=>l.id===o)||(this.killRotor(a),this.droneLoops.delete(o));for(const o of r){let a=this.droneLoops.get(o.id);a||(a=this.createRotorLoop([o.x,o.y,o.z]),this.droneLoops.set(o.id,a)),this.setPannerPos(a.panner,[o.x,o.y,o.z]),a.osc.frequency.setTargetAtTime(168+o.id%6*7,s,.1),a.filter.frequency.setTargetAtTime(700+80/(1+o.dist*.02),s,.1),this.setLoopGain(a,.013)}}updateMissiles(e,t,i){const s=this.listener;if(!s)return;const r=this.now(),o=[];if(e)for(const a of i.missiles){if(!a.alive)continue;const l=Math.hypot(a.pos[0]-s.x,a.pos[1]-s.y,a.pos[2]-s.z);if(!(l>170))if(o.length<3)o.push({id:a.id,x:a.pos[0],y:a.pos[1],z:a.pos[2],speed:a.speed,dist:l});else{let c=0;for(let d=1;d<o.length;d++)o[d].dist>o[c].dist&&(c=d);l<o[c].dist&&(o[c]={id:a.id,x:a.pos[0],y:a.pos[1],z:a.pos[2],speed:a.speed,dist:l})}}for(const[a,l]of this.missileLoops)o.some(c=>c.id===a)||(this.killMissile(l),this.missileLoops.delete(a));for(const a of o){let l=this.missileLoops.get(a.id);l||(l=this.createMissileLoop([a.x,a.y,a.z]),l.prevDist=a.dist,this.missileLoops.set(a.id,l)),this.setPannerPos(l.panner,[a.x,a.y,a.z]);const c=(a.dist-l.prevDist)/Math.max(t,1/240);l.prevDist=a.dist;const d=$t(-c*4.5,-480,620);l.osc.detune.setTargetAtTime(d,r,.05),l.osc.frequency.setTargetAtTime(92+a.speed*1.1,r,.08),l.noise.playbackRate.setTargetAtTime($t(.65+a.speed/80,.65,1.7),r,.08),l.noiseFilter.frequency.setTargetAtTime(900+a.speed*7,r,.08),this.setLoopGain(l,.03)}}updateGateHum(e,t){const i=this.gateHum;if(!i?.panner)return;const s=this.listener;if(!s||!e){this.setLoopGain(i,0);return}let r=null;for(const o of t.fences){if(o.kind==="shield"||!Ri(t,o))continue;const a=(o.ax+o.bx)/2,l=(o.az+o.bz)/2,c=Math.hypot(a-s.x,l-s.z);(!r||c<r.dist)&&(r={x:a,z:l,dist:c})}if(!r||r.dist>90){this.setLoopGain(i,0);return}this.setPannerPos(i.panner,[r.x,1.2,r.z]),i.filter.frequency.setTargetAtTime(96+(1-r.dist/90)*26,this.now(),.12),this.setLoopGain(i,this.now()<this.duckUntil?.009:.02)}updateFences(e){const t=new Set;for(const i of e.fences){t.add(i.id);const s=Ri(e,i),r=this.liveFences.get(i.id);if(this.liveFences.set(i.id,s),!this.fencesSeeded)continue;const o=[(i.ax+i.bx)/2,1.2,(i.az+i.bz)/2];r===!0&&!s?this.fenceBreak(o,i.kind==="shield"):r===void 0&&s&&i.kind==="shield"&&this.shieldDeploy(o)}for(const i of this.liveFences.keys())t.has(i)||this.liveFences.delete(i);this.fencesSeeded=!0}updateShellFlybys(e,t,i){const s=this.listener,r=new Set;for(const o of t.shells){r.add(o.id);const a=this.shellPrev.get(o.id);if(this.shellPrev.set(o.id,[o.pos[0],o.pos[1],o.pos[2]]),!s||!i||!a||this.flybyDone.has(o.id))continue;const l=o.pos[0]-a[0],c=o.pos[1]-a[1],d=o.pos[2]-a[2],f=l*l+c*c+d*d;if(f<.01)continue;const u=$t(((s.x-a[0])*l+(s.y-a[1])*c+(s.z-a[2])*d)/f,0,1),p=a[0]+l*u,g=a[1]+c*u,v=a[2]+d*u,x=Math.hypot(p-s.x,g-s.y,v-s.z);x>3&&x<16&&(this.flybyDone.add(o.id),this.shellWhizz([p,g,v],x))}for(const o of this.shellPrev.keys())r.has(o)||this.shellPrev.delete(o);for(const o of this.flybyDone)r.has(o)||this.flybyDone.delete(o)}flushBlocks(){const e=this.blockPending;if(e.n===0||!this.can("crunch",40))return;const t=e.n,i=[e.x/t,e.y/t,e.z/t],s=Math.min(.15,.022+t*.006),r=e.wood/t,o=e.stone/t,a=e.metal/t;r>.2&&(this.noiseBurst(.11,s*(.65+r*.35),{type:"bandpass",freq:1050,endFreq:260,q:1.1,pos:i}),this.tone(128,.1,s*.35,{type:"triangle",endFreq:82,pos:i})),o>.2&&this.noiseBurst(.1,s*(.75+o*.25),{type:"lowpass",freq:680,endFreq:150,pos:i}),a>.2&&(this.noiseBurst(.08,s*(.55+a*.3),{type:"highpass",freq:2200,endFreq:650,pos:i}),this.tone(760+a*260,.13,s*.42,{type:"sine",endFreq:430,pos:i,reverb:.12})),e.n=0,e.x=0,e.y=0,e.z=0,e.wood=0,e.metal=0,e.stone=0}flushChunks(){const e=this.chunkPending;if(e.n===0||!this.can("chunk",110))return;const t=e.n,i=[e.x/t,e.y/t,e.z/t],s=Math.min(.13,.02+t*.009),r=e.wood/t,o=e.stone/t,a=e.metal/t;r>.2&&(this.noiseBurst(.35,s,{type:"bandpass",freq:620,endFreq:150,q:.8,pos:i,reverb:.2}),this.tone(112,.28,s*.4,{type:"triangle",endFreq:64,pos:i})),o>.2&&this.noiseBurst(.3,s*.9,{type:"lowpass",freq:420,endFreq:90,pos:i,reverb:.28}),a>.2&&(this.noiseBurst(.24,s*.8,{type:"bandpass",freq:1700,endFreq:480,q:1,pos:i,reverb:.2}),this.tone(640,.3,s*.35,{type:"sine",endFreq:260,pos:i})),e.n=0,e.x=0,e.y=0,e.z=0,e.wood=0,e.metal=0,e.stone=0}shellWhizz(e,t){const i=$t(1-t/16,0,1);this.noiseBurst(.12,.025+i*.07,{type:"highpass",freq:2800,endFreq:650,pos:e,ref:2.5,max:50,air:!1}),this.tone(1750,.11,.012+i*.02,{type:"sine",endFreq:880,pos:e,ref:2.5,max:50,air:!1})}fenceBreak(e,t){this.noiseBurst(.32,t?.07:.09,{type:"bandpass",freq:1700,endFreq:220,q:.9,pos:e,reverb:.28}),this.tone(t?280:150,.42,t?.055:.07,{type:"sawtooth",endFreq:42,pos:e,filter:{type:"lowpass",freq:700}}),t||this.noiseBurst(.8,.06,{type:"lowpass",freq:320,endFreq:60,pos:e,reverb:.35})}shieldDeploy(e){this.tone(130,.38,.045,{type:"sawtooth",endFreq:560,pos:e}),this.noiseBurst(.35,.035,{type:"bandpass",freq:500,endFreq:2400,q:.7,pos:e})}event(e,t,i,s){if(this.ctx)switch(e.kind){case"fire":this.cannon(e.pos,e.owner===t,e.dir);break;case"defenseFire":this.tone(1150,.045,.035,{type:"square",endFreq:720,pos:e.pos});break;case"defenseVolley":this.beepSequence([880,1040,1280],.035,.025);break;case"shellImpact":this.impact(e.pos,e.surface);break;case"blockDestroyed":{const r=this.blockPending;r.n++,r.x+=e.pos[0],r.y+=e.pos[1],r.z+=e.pos[2],e.material==="wood"?r.wood++:e.material==="stone"?r.stone++:r.metal++;break}case"explosion":this.explosion(e.pos,e.source,e.radius);break;case"tankKilled":this.explosion(e.pos,"tank",5),e.id===t&&this.deathTone();break;case"selfDestructArmed":e.id===t?this.warningBeeps(3):this.tone(620,.12,.03,{type:"square",pos:e.pos});break;case"kill":e.what==="missile"?(this.noiseBurst(.16,.07,{type:"highpass",freq:2600,endFreq:700,reverb:.2}),this.tone(150,.2,.05,{type:"sine",endFreq:48})):(this.noiseBurst(.5,.08,{type:"lowpass",freq:900,endFreq:120,reverb:.4}),this.tone(70,.55,.05,{type:"sine",endFreq:30}));break;case"scanPing":this.ping(e.pos,e.owner===void 0||e.owner===t);break;case"bomberInbound":this.siren(e.pos);break;case"superSpawn":this.superHorn(e.pos);break;case"volcanoRumble":this.noiseBurst(2.2,.05,{freq:70,type:"lowpass",max:800,reverb:.5}),this.tone(33,2.4,.035,{endFreq:24,type:"sine",reverb:.4});break;case"volcanoErupt":this.explosion([0,3,0],"volcano",30),this.noiseBurst(3.5,.08,{freq:55,type:"lowpass",max:1e3,reverb:.7});break;case"ionStorm":this.stormBurst();break;case"meteorInbound":this.tone(1400,.7,.045,{endFreq:280,type:"sine",pos:e.pos,max:400,reverb:.25});break;case"missileLock":e.targetId===t?this.warningBeeps(2):this.tone(980,.08,.018,{type:"square",pos:e.pos});break;case"matchEnd":s===i?this.cadence([392,523,659,784],.16,.09):s===null?this.cadence([330,294,247],.18,.07):this.cadence([330,277,220],.18,.07);break;case"bombTelegraph":this.tone(900,.6,.03,{endFreq:220,type:"sine",pos:e.pos,max:350,reverb:.15});break;case"powerupEarned":{const r=e.powerup==="artillery"?[440,554,659,880]:e.powerup==="supertank"?[220,330,440]:e.powerup==="bomber"?[330,392,494]:[392,523,659];this.cadence(r,.09,e.owner===t?.07:.03);break}case"powerupUsed":e.powerup==="missile"?this.missileLaunch([0,1,0]):e.powerup==="supertank"?this.superHorn([0,1,0]):e.powerup==="bomber"&&this.siren([0,10,0]);break;case"artilleryCalled":this.siren(e.pos);break;case"baseCaptured":this.cadence(e.team===i?[392,523,659,784]:[330,277,220],.18,.08);break;case"baseStageCaptured":this.cadence(e.team===i?[392,523,659]:[330,294,247],.12,.06);break;case"droneLaunched":this.tone(260,.18,.035,{type:"sawtooth",endFreq:520,pos:e.pos}),this.noiseBurst(.25,.025,{type:"bandpass",freq:900,endFreq:1800,pos:e.pos});break;case"droneKilled":this.noiseBurst(.12,.07,{type:"bandpass",freq:1400,endFreq:500,pos:e.pos}),this.tone(180,.22,.025,{type:"sawtooth",endFreq:60,pos:e.pos});break;case"aiOrder":e.team===i&&this.beepSequence(e.order==="defend"?[330,330]:[520,660],.06,.03);break;case"chunkDetached":{if(!e.pos)break;const r=this.chunkPending;r.n++,r.x+=e.pos[0],r.y+=e.pos[1],r.z+=e.pos[2],e.material==="wood"?r.wood++:e.material==="stone"?r.stone++:r.metal++;break}}}ui(e){if(this.ctx)switch(e){case"click":this.tone(760,.045,.025,{type:"square"});break;case"hover":{const t=this.now()*1e3;if(t-this.hoverAt<55)return;this.hoverAt=t,this.tone(1040,.025,.012,{type:"sine"});break}case"select":this.beepSequence([620,880],.04,.025);break;case"error":this.beepSequence([220,196],.09,.04);break;case"ready":this.beepSequence([520,660],.05,.025);break;case"countdown":this.tone(660,.08,.03,{type:"square"});break;case"start":this.cadence([392,523,659],.1,.05);break;case"win":this.cadence([392,523,659,784],.16,.08);break;case"lose":this.cadence([330,277,220],.18,.07);break;case"join":this.beepSequence([440,528,660],.045,.024);break;case"leave":this.beepSequence([440,370,294],.055,.02);break}}cannon(e,t,i){const s=t?void 0:e,r=t?void 0:i;this.noiseBurst(.13,t?.22:.09,{type:"lowpass",freq:2400,endFreq:500,pos:s,ref:18,cone:r,reverb:t?.12:.22}),this.tone(t?92:80,.18,t?.18:.07,{type:"sine",endFreq:42,pos:s,ref:18,cone:r}),this.noiseBurst(.035,t?.06:.025,{type:"highpass",freq:1800,pos:s,ref:18,cone:r})}impact(e,t){if(this.can("impact",22)){if(t==="fence"){this.noiseBurst(.1,.06,{type:"highpass",freq:3200,endFreq:900,pos:e,reverb:.15}),this.tone(1450,.12,.03,{type:"sawtooth",endFreq:420,pos:e});return}if(t==="tank"){this.noiseBurst(.08,.075,{type:"bandpass",freq:1900,endFreq:600,pos:e}),this.tone(860,.13,.035,{type:"sine",endFreq:380,pos:e,reverb:.1});return}if(t==="structure"){this.noiseBurst(.09,.07,{type:"lowpass",freq:900,endFreq:220,pos:e}),this.tone(220,.08,.03,{endFreq:90,pos:e});return}this.noiseBurst(.08,.05,{type:"lowpass",freq:1100,endFreq:260,pos:e}),this.tone(150,.07,.02,{endFreq:70,pos:e})}}explosion(e,t,i){const s=t==="volcano"||t==="meteor"||t==="artillery"||t==="bomb"||t==="selfDestruct",r=t==="airburst"||t==="drone"||t==="caltrops",o=t==="mine",a=t==="caltrops"||t==="drone";s&&(this.duckUntil=Math.max(this.duckUntil,this.now()+1.2));const l=s?1.1:r?.22:.55,c=$t((s?.16:r?.07:.11)+i*.004,.05,.22);this.noiseBurst(l,c,{type:s?"lowpass":a?"highpass":"lowpass",freq:s?480:o?600:a?2600:1500,endFreq:s?60:o?90:a?700:180,pos:e,ref:s?22:14,max:s?500:280,reverb:s?.5:o?.12:.2}),this.tone(s?46:o?55:72,l*.9,c*.7,{type:"sine",endFreq:22,pos:e,ref:s?22:14,max:s?500:280,reverb:s?.4:0}),(t==="ammo"||t==="volcano")&&this.noiseBurst(l*1.2,c*.45,{type:"lowpass",freq:300,endFreq:80,pos:e,reverb:.35}),a&&this.noiseBurst(.18,c*.25,{type:"bandpass",freq:2200,endFreq:700,pos:e})}missileLaunch(e){this.noiseBurst(.45,.055,{type:"bandpass",freq:900,endFreq:240,pos:e,max:400,reverb:.2}),this.tone(160,.5,.035,{type:"sawtooth",endFreq:70,pos:e,max:400})}siren(e){const t=this.ctx;if(!t)return;const i=t.currentTime;for(let s=0;s<4;s++){const r=i+s*.18,o=t.createOscillator();o.type="square",o.frequency.value=s%2?660:440;const a=t.createGain();a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(.045,r+.01),a.gain.exponentialRampToValueAtTime(1e-4,r+.16),o.connect(a);const l=this.route(a,{pos:e,ref:10,max:300});o.start(r),o.stop(r+.17),o.onended=()=>{try{o.disconnect(),a.disconnect();for(const c of l)c.disconnect()}catch{}}}}superHorn(e){this.tone(70,.7,.07,{type:"sawtooth",endFreq:52,pos:e,filter:{type:"lowpass",freq:300},reverb:.25}),this.tone(105,.7,.045,{type:"triangle",endFreq:78,pos:e})}ping(e,t){this.tone(t?980:760,.12,t?.04:.025,{type:"sine",endFreq:560,pos:t?void 0:e})}warningBeeps(e){const t=Array.from({length:e},(i,s)=>s%2?760:620);this.beepSequence(t,.08,.035)}beepSequence(e,t,i){const s=this.ctx;if(!s)return;const r=s.currentTime;e.forEach((o,a)=>{const l=r+a*t,c=s.createOscillator(),d=s.createGain();c.type="square",c.frequency.value=o,d.gain.setValueAtTime(1e-4,l),d.gain.linearRampToValueAtTime(i,l+.006),d.gain.exponentialRampToValueAtTime(1e-4,l+t*.8),c.connect(d).connect(this.sfx),c.start(l),c.stop(l+t),c.onended=()=>{try{c.disconnect(),d.disconnect()}catch{}}})}cadence(e,t,i){const s=this.ctx;if(!s)return;const r=s.currentTime;e.forEach((o,a)=>{const l=r+a*t,c=s.createOscillator(),d=s.createGain();c.type=a===e.length-1?"sine":"triangle",c.frequency.value=o,d.gain.setValueAtTime(1e-4,l),d.gain.linearRampToValueAtTime(i,l+.008),d.gain.exponentialRampToValueAtTime(1e-4,l+t*1.6),c.connect(d).connect(this.sfx),c.start(l),c.stop(l+t*1.8),c.onended=()=>{try{c.disconnect(),d.disconnect()}catch{}}})}deathTone(){this.cadence([196,147,98],.22,.07),this.noiseBurst(.7,.08,{type:"lowpass",freq:260,endFreq:60})}stormBurst(){this.noiseBurst(.8,.035,{type:"highpass",freq:1500,endFreq:700}),this.tone(180,.6,.025,{type:"sawtooth",endFreq:90})}}function JT(n,e){return new jT(n,e)}const QT=[{d:[1,0,0],corners:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{d:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]},{d:[0,1,0],corners:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{d:[0,-1,0],corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{d:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{d:[0,0,-1],corners:[[0,0,0],[0,1,0],[1,1,0],[1,0,0]]}];function bd(n,e,t="cells",i=!1){const s=[],r=new Map,o=he,a=m=>(m-n.size.x/2)*o,l=m=>m*o,c=m=>(m-n.size.z/2)*o,d=(m,S,M,_)=>[a(S+m[0]),l(M+m[1]),c(_+m[2])],f=128,u=f*f*f,p=(m,S,M)=>(m*f+S)*f+M;for(let m=e.z0;m<=e.z1;m++)for(let S=e.y0;S<=e.y1;S++)for(let M=e.x0;M<=e.x1;M++)if(Gt(n,M,S,m))for(const{d:_,corners:A}of QT){if(Gt(n,M+_[0],S+_[1],m+_[2]))continue;const R=A.map(w=>d(w,M,S,m));if(!i)for(const w of[0,1,2,0,2,3])s.push(...R[w]);for(let w=0;w<4;w++){const D=A[w],T=A[(w+1)%4];if(t==="silhouette"){const O=D[0]!==T[0]?0:D[1]!==T[1]?1:2,W=_[0]!==0?0:_[1]!==0?1:2,ie=3-O-W,xe=[0,0,0];if(xe[ie]=D[ie]===1?1:-1,Gt(n,M+xe[0],S+xe[1],m+xe[2])&&!Gt(n,M+xe[0]+_[0],S+xe[1]+_[1],m+xe[2]+_[2]))continue}const E=M+D[0],z=S+D[1],H=m+D[2],Y=M+T[0],K=S+T[1],Q=m+T[2],$=p(E,z,H),k=p(Y,K,Q),P=$<k?$*u+k:k*u+$;r.has(P)||r.set(P,[a(E),l(z),c(H),a(Y),l(K),c(Q)])}}const g=new ht;g.setAttribute("position",new lt(s,3));const v=[];for(const m of r.values())v.push(...m);const x=new ht;return x.setAttribute("position",new lt(v,3)),{faces:g,edges:x}}function Ad(n,e="cells",t=!1){return bd(n,{x0:0,y0:0,z0:0,x1:n.size.x-1,y1:n.size.y-1,z1:n.size.z-1},e,t)}const ho=[200,140,90,50,30],eb=ho[0],tb=4e3;function nb(n,e){const t=ho.indexOf(n),i=t<0?0:t,s=Math.max(0,Math.min(ho.length-1,i+(e?1:-1)));return ho[s]}function ib(n,e,t,i=200,s=38){const r=Math.cos(t),o=Math.sin(t);let a=(-n*r+e*o)*(s/i),l=-(n*o+e*r)*(s/i);const c=Math.hypot(a,l),d=c>s;return d&&(a*=s/c,l*=s/c),{x:a,y:l,clamped:d}}function Dh(n,e){return{x:Math.sin(n)*e,y:-Math.cos(n)*e}}function Rd(n,e){return n+e}function ki(n,e=0){return e-n}function sb(n,e,t=1200){const i=n-e;return i>=0&&i<t?i/t:null}function rb(n,e,t){return t-Math.atan2(n,e)}const Un=58,m0=12,Ih=m0+Un*2+18,ob=62,zh=[16729139,16723245,13840175,12986408,12000284];function ab(n,e=255,t=!1){return"#"+(t?16723245:zh[Math.abs(n)%zh.length]).toString(16).padStart(6,"0")+Math.max(0,Math.min(255,e)).toString(16).padStart(2,"0")}function lb(n){return n>1?`MISSILE LOCK ×${n}`:"MISSILE LOCK"}function cb(n){return .35+.65*(.5+.5*Math.sin(n/120))}function ub(n,e){return n&&e>0}function db(){const n=document.createElement("canvas");n.id="hud",document.body.append(n);const e=n.getContext("2d"),t=document.createElement("div");t.id="alerts",document.body.append(t);const i=document.createElement("button");i.id="self-destruct",i.type="button",i.textContent="SELF-DESTRUCT [B]",document.body.append(i);const s=()=>{n.width=window.innerWidth,n.height=window.innerHeight};s(),window.addEventListener("resize",s);function r(l){const c=document.createElement("div");for(c.className="alert",c.textContent=l,t.append(c),setTimeout(()=>c.remove(),4200);t.children.length>3;)t.firstChild?.remove()}function o(l,c,d,f,u){e.fillStyle=u,e.beginPath(),e.moveTo(l+Math.sin(d)*f,c-Math.cos(d)*f),e.lineTo(l+Math.sin(d+2.55)*f*.75,c-Math.cos(d+2.55)*f*.75),e.lineTo(l+Math.sin(d-2.55)*f*.75,c-Math.cos(d-2.55)*f*.75),e.closePath(),e.fill()}function a(l){const c=n.width,d=n.height;e.clearRect(0,0,c,d);const f=l.palette,u=f.hud,p=Rd(l.heading,l.turretYaw);l.artilleryAim&&(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.shadowColor="#ffaa33",e.shadowBlur=12,e.fillText("ARTILLERY BOMBARD",c/2,40),e.font="bold 11px monospace",e.fillText("MOVE CURSOR · CLICK TO FIRE 4 SHELLS · ESC TO CANCEL",c/2,60),e.shadowBlur=0,e.textAlign="left");const g=c/2,v=m0+Un;e.save(),e.beginPath(),e.arc(g,v,Un+1,0,Math.PI*2),e.fillStyle="#000",e.fill(),e.restore(),e.strokeStyle=u+"aa",e.beginPath(),e.arc(g,v,Un,0,Math.PI*2),e.stroke(),e.strokeStyle=u+"44",e.beginPath(),e.arc(g,v,Un*30/l.radarRange,0,Math.PI*2),e.stroke();const x=ki(p,p),m=Dh(x,Un);e.strokeStyle=u+"55",e.beginPath(),e.moveTo(g,v),e.lineTo(g+m.x,v+m.y),e.stroke();const S=(k,P)=>{const O=ib(k-l.x,P-l.z,p,l.radarRange,Un-3);return{x:g+O.x,y:v+O.y}},M=l.team===0?"#39ff6b":"#ff4433",_=l.team===0?"#ff4433":"#39ff6b";if(l.storm){e.fillStyle=u+"66";for(let k=0;k<60;k++){const P=Math.random()*Math.PI*2,O=Math.random()*Un;e.fillRect(g+Math.sin(P)*O,v-Math.cos(P)*O,1.5,1.5)}}else{for(const k of l.bases){if(Math.hypot(k.x-l.x,k.z-l.z)>l.radarRange)continue;const P=S(k.x,k.z),O=k.team===l.team?M:_;e.fillStyle=O+"22",e.fillRect(P.x-4,P.y-4,8,8),e.strokeStyle=O+"cc",e.lineWidth=2,e.strokeRect(P.x-4,P.y-4,8,8)}for(const k of l.allies){const P=S(k.x,k.z),O=ki(k.heading,p),W=ki(k.heading+k.turretYaw,p);o(P.x,P.y,O,k.super?8.5:6,M),e.strokeStyle=M+"cc",e.beginPath(),e.moveTo(P.x,P.y),e.lineTo(P.x+Math.sin(W)*11,P.y-Math.cos(W)*11),e.stroke()}if(l.known)for(const[k,P]of l.known){const O=S(P.x,P.z),W=l.tick-P.tick,ie=P.source==="gunfire"||P.source==="ping"?Math.max(0,1-W/180):1,xe=Math.floor(ie*255),we=l.superIds.has(k),Xe=l.contactColors.get(k),Ne=Xe!==void 0?`#${Xe.toString(16).padStart(6,"0")}${xe.toString(16).padStart(2,"0")}`:ab(k,xe,we),Z=l.tankHeadings.get(k)??P.heading,ne=l.tankTurrets.get(k)??P.turretYaw??0;o(O.x,O.y,ki(Z,p),we?8.5:6,Ne);const _e=ki(Z+ne,p);e.strokeStyle=Ne,e.beginPath(),e.moveTo(O.x,O.y),e.lineTo(O.x+Math.sin(_e)*11,O.y-Math.cos(_e)*11),e.stroke()}e.fillStyle="#35e0ff";for(const k of l.scanners){const P=S(k.x,k.z);e.beginPath(),e.moveTo(P.x,P.y-6),e.lineTo(P.x+6,P.y),e.lineTo(P.x,P.y+6),e.lineTo(P.x-6,P.y),e.closePath(),e.fill()}if(l.scanPulses.length){e.save(),e.beginPath(),e.arc(g,v,Un,0,Math.PI*2),e.clip(),e.lineWidth=2;for(const k of l.scanPulses){const P=S(k.x,k.z),O=Math.max(0,Math.min(1,k.progress));e.strokeStyle=`rgba(53,224,255,${(1-O).toFixed(3)})`,e.beginPath(),e.arc(P.x,P.y,5+O*26,0,Math.PI*2),e.stroke()}e.restore()}for(const k of l.mineBlips){const P=S(k.x,k.z);e.fillStyle=k.armed?f.worldCss:f.worldCss+"55",e.fillRect(P.x-2.5,P.y-2.5,5,5)}for(const k of l.caltropBlips){const P=S(k.x,k.z);e.strokeStyle=f.worldCss+"cc",e.strokeRect(P.x-3,P.y-3,6,6)}e.strokeStyle=f.worldCss+"bb",e.lineWidth=1.5;for(const k of l.shieldLines){const P=S(k.ax,k.az),O=S(k.bx,k.bz);e.beginPath(),e.moveTo(P.x,P.y),e.lineTo(O.x,O.y),e.stroke()}for(const k of l.missiles){const P=S(k.x,k.z),O=(k.targeted?7+Math.sin(l.tick*.4)*2:5)*k.scale,W=k.owned?f.worldCss:"#ff4433";o(P.x,P.y,ki(k.heading,p),O,W)}if(l.bomber&&l.bomberBlip){const k=S(l.bomber.x,l.bomber.z);o(k.x,k.y,ki(l.bomber.heading,p),8,l.bomberRun?f.worldCss:"#ff4433")}}if(l.threatBearing){const k=l.threatBearing.angle,P=Un-5,O=g+Math.sin(k)*P,W=v-Math.cos(k)*P,ie=Math.max(0,Math.min(1,l.threatBearing.progress)),xe=ie<.55?1:Math.max(0,(1-ie)/.45),we=11+Math.sin(l.now/110)*2;o(O,W,k,we+4,`rgba(0,0,0,${(xe*.75).toFixed(3)})`),o(O,W,k,we,`rgba(255,204,0,${xe.toFixed(3)})`)}o(g,v,ki(l.heading,p),8,f.worldCss);const A=Dh(0,14);e.strokeStyle=f.worldCss,e.beginPath(),e.moveTo(g,v),e.lineTo(g+A.x,v+A.y),e.stroke(),e.font="13px monospace",e.textAlign="left",l.mode==="tdm"?(e.fillStyle="#39ff6b",e.fillText(`GREEN ${String(l.teamScores[0]).padStart(3,"0")}`,12,32),e.fillStyle="#ff4433",e.fillText(`RED ${String(l.teamScores[1]).padStart(3,"0")}`,12,52)):(e.fillStyle=u,e.fillText(`SCORE ${String(l.score).padStart(6,"0")}`,12,32),e.fillText(`LIVES ${l.lives}`,12,52));const R=Math.floor(l.secondsLeft/60),w=Math.floor(l.secondsLeft%60);e.textAlign="right",e.fillStyle=u,e.fillText(`T-${String(R).padStart(2,"0")}:${String(w).padStart(2,"0")}`,g-Un-14,32),e.font="10px monospace",e.fillStyle=u+"99",e.fillText(`RADAR ${Math.round(l.radarRange)}M`,g-Un-14,48),l.mode==="tdm"&&l.squadOrder&&(e.textAlign="left",e.fillStyle=M,e.fillText(`SQUAD · ${l.squadOrder==="follow"?"FOLLOW ME":l.squadOrder==="capture"?"CAPTURE POINT":"DEFEND BASE"}`,12,72)),e.textAlign="left";const D=l.mode==="tdm"?l.captures.filter(k=>k.progress>0||k.attackers>0):[];if(D.length){e.font="bold 11px monospace",e.textAlign="center";let k=Ih;for(const P of D){const O=P.baseTeam===l.team,W=P.attackers>0&&P.defenders>0,ie=W?"#ffaa33":O?_:M,xe=O?W?"BASE CONTESTED":"BASE UNDER ATTACK":W?"ENEMY BASE CONTESTED":"ENEMY BASE";e.fillStyle=ie,e.fillText(`${xe} · STAGE ${Math.min(P.stage+1,3)}/3 · ${Math.round(P.progress*100)}%`,c/2,k),e.fillStyle=ie+"33",e.fillRect(c/2-120,k+5,240,5),e.fillStyle=ie,e.fillRect(c/2-120,k+5,240*P.progress,5),k+=24}e.textAlign="left"}const T=`${Ih+D.length*24+8}px`;if(t.style.top!==T&&(t.style.top=T),l.alive&&!l.bomberRun){const k=c/2,P=d/2;e.strokeStyle=f.worldCss+"cc",e.beginPath(),e.moveTo(k-10,P),e.lineTo(k-4,P),e.moveTo(k+4,P),e.lineTo(k+10,P),e.moveTo(k,P-10),e.lineTo(k,P-4),e.moveTo(k,P+4),e.lineTo(k,P+10),e.stroke(),e.strokeStyle=u+"aa",e.beginPath(),e.arc(k,P,15,-Math.PI/2,-Math.PI/2+Math.PI*2*l.cooldownFrac),e.stroke();const O=P-l.elevation*40;if(e.strokeStyle=f.worldCss+"88",e.beginPath(),e.moveTo(k-6,O),e.lineTo(k+6,O),e.stroke(),l.threatBearing){const W=Math.max(0,Math.min(1,l.threatBearing.progress)),ie=W<.55?1:Math.max(0,(1-W)/.45),xe=l.threatBearing.angle,we=27,Xe=k+Math.sin(xe)*we,Ne=P-Math.cos(xe)*we,Z=k+Math.sin(xe)*(we-8),ne=P-Math.cos(xe)*(we-8),_e=Math.cos(xe)*6,Le=Math.sin(xe)*6;e.strokeStyle=`rgba(0,0,0,${(ie*.8).toFixed(3)})`,e.lineWidth=6,e.beginPath(),e.moveTo(Z+_e,ne+Le),e.lineTo(Xe,Ne),e.lineTo(Z-_e,ne-Le),e.stroke(),e.strokeStyle=`rgba(255,204,0,${ie.toFixed(3)})`,e.lineWidth=3,e.beginPath(),e.moveTo(Z+_e,ne+Le),e.lineTo(Xe,Ne),e.lineTo(Z-_e,ne-Le),e.stroke()}}if(l.deathcam){const k=Math.max(120,d*.24);e.font="bold 16px monospace",e.textAlign="center";const P=e.measureText(l.deathcam).width;e.fillStyle=u+"20",e.fillRect(c/2-P/2-16,k-22,P+32,32),e.fillStyle=u,e.fillText(l.deathcam,c/2,k),e.textAlign="left"}if(l.bomberRun){if(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.fillText("BOMBER RUN",c/2,d*.28),l.bomberSecondsLeft!==null){const k=Math.max(0,Math.ceil(l.bomberSecondsLeft));e.font="bold 14px monospace",e.fillStyle=k<=5?"#ff4433":"#ffcc66",e.fillText(`CONTROL ${k}s`,c/2,d*.28+20)}e.font="11px monospace",e.fillStyle=u+"cc",e.fillText("W/S THROTTLE · A/D STEER · C CAMERA · SPACE BOMB",c/2,d*.28+38),e.textAlign="left"}if(l.alive&&l.missileLocks>0){const k=d*.82,P=cb(l.now),O=lb(l.missileLocks);e.font="bold 16px monospace",e.textAlign="center";const W=e.measureText(O).width;e.fillStyle=u+Math.floor(P*32).toString(16).padStart(2,"0"),e.fillRect(c/2-W/2-16,k-22,W+32,32),e.strokeStyle=u+Math.floor(P*220).toString(16).padStart(2,"0"),e.lineWidth=1.5,e.strokeRect(c/2-W/2-16,k-22,W+32,32),e.fillStyle=u+Math.floor(P*255).toString(16).padStart(2,"0"),e.fillText(O,c/2,k),e.textAlign="left"}if(l.alive&&ub(l.pointDefense,l.missileLocks)){const k=.7+.3*(.5+.5*Math.sin(l.now/170));e.font="bold 12px monospace",e.textAlign="center",e.fillStyle="#ffaa33"+Math.floor(k*255).toString(16).padStart(2,"0"),e.fillText("POINT DEFENSE ACTIVE",c/2,d*.82+30),e.textAlign="left"}const E=d*.68,z=k=>{e.font="bold 13px monospace",e.textAlign="center";const P=e.measureText(k).width;e.fillStyle=u+"18",e.fillRect(c/2-P/2-12,E-19,P+24,28),e.fillStyle=u,e.fillText(k,c/2,E),e.textAlign="left"};if(l.spectator?z(l.respawnReady?`SPECTATING ${l.spectator.label} · ←/→ CYCLE · PRESS SPACE TO RESPAWN`:`SPECTATING ${l.spectator.label} · ←/→ CYCLE · RESPAWN ${Math.ceil(l.spectator.secondsLeft)}s`):l.respawnReady&&z("PRESS SPACE TO RESPAWN"),l.alive&&!l.bomberRun&&l.status.drive<=0){const k=l.selfDestructSeconds!==null?`SELF-DESTRUCT ${Math.ceil(l.selfDestructSeconds)}s`:"SELF-DESTRUCT [B]";i.textContent!==k&&(i.textContent=k),i.style.display="block"}else i.style.display="none";l.alive&&l.selfDestructSeconds!==null&&l.status.drive>0&&(e.font="bold 16px monospace",e.textAlign="center",e.fillStyle=u,e.fillText(`SELF-DESTRUCT ${Math.ceil(l.selfDestructSeconds)}s`,c/2,d-96),e.textAlign="left");const Y=[["HULL",l.status.hull],["CORE",l.status.core],["DRIVE",l.status.drive],["WEAPON",l.status.weapon]],K=50,Q=78,$=l.mobile?62:d-78;if(e.font="10px monospace",Y.forEach(([k,P],O)=>{const W=$+O*14;e.fillStyle=u+"cc",e.fillText(k,12,W+4),e.fillStyle=u+"22",e.fillRect(K,W-3,Q,7),e.fillStyle=P<.35?u:f.worldCss,e.fillRect(K,W-3,Q*P,7),e.strokeStyle=u+"77",e.strokeRect(K+.5,W-2.5,Q-1,6),e.fillStyle=u+"cc",e.fillText(`${Math.round(P*100)}%`,K+Q+7,W+4)}),!l.mobile){e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=u+"cc",e.fillText(`STREAK ${l.streak}`,c-12,d-108);const k=[];if(l.powerups.missile&&k.push("1 MISSILE"),l.powerups.supertank&&k.push("2 SUPERTANK"),l.powerups.bomber&&k.push("3 BOMBER"),l.powerups.artillery&&k.push("4 ARTILLERY"),k.length&&(e.fillStyle="#ffaa33",e.fillText(k.join(" · "),c-12,d-94)),e.textAlign="left",l.ability){const P=l.ability.charges>0&&l.ability.cooldownFrac>=1;e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=P?u:u+"77";const O=l.ability.charges<=0?" · EMPTY":l.ability.cooldownFrac<1?" · RECHARGING":" · [E]";e.fillText(`${l.ability.code} ×${l.ability.charges}${O}`,c-12,d-80),e.textAlign="left"}}l.repairing&&(e.font="bold 11px monospace",e.textAlign="center",e.fillStyle="#39ff6b",e.fillText("REPAIR AREA",c/2,d-64),e.textAlign="left"),e.font="11px monospace",e.textAlign="right",l.killfeed.slice(-4).forEach((k,P)=>{const O=l.now-k.born,W=Math.max(0,1-O/6e3);e.fillStyle=u+Math.floor(W*220).toString(16).padStart(2,"0"),e.fillText(k.text,c-12,ob+P*14)}),e.textAlign="left"}return{canvas:n,selfDestructButton:i,draw:a,alert:r}}function fb(n,e){return(n?1:0)-(e?1:0)}function hb(n,e){return(n?1:0)-(e?1:0)}function kh(n,e,t,i=3.2,s=9){const o=(e===0||n!==0&&Math.sign(e)!==Math.sign(n)?s:i)*Math.max(0,Math.min(t,.1));return n+Math.max(-o,Math.min(o,e-n))}const yn=new Set;let Uh=!1,Nh=!1,Fh=!1,Hh=!1,pr=!1,mr=!1,fs=null,gr=null,Cl=!1;const en={throttle:0,turn:0,turretYaw:0,gunPitch:0};let ul=!1,dl=!1,Yr=0,Kr=0;const pb=new Set(["KeyW","KeyA","KeyS","KeyD","KeyE","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space","Digit1","Digit2","Digit3","Digit4","KeyB","KeyF","KeyG","KeyH"]);function mb(n){const e=n.target;e&&(e.tagName==="INPUT"||e.tagName==="SELECT"||e.tagName==="TEXTAREA")||pb.has(n.code)&&(n.preventDefault(),yn.add(n.code),n.repeat||(n.code==="Space"?pr=!0:n.code==="KeyE"?mr=!0:n.code==="Digit1"?fs="missile":n.code==="Digit2"?fs="supertank":n.code==="Digit3"?fs="bomber":n.code==="Digit4"?fs="artillery":n.code==="KeyB"?Cl=!0:n.code==="KeyF"?gr="follow":n.code==="KeyG"?gr="capture":n.code==="KeyH"&&(gr="defend")))}function gb(n){yn.delete(n.code)}function xb(){yn.clear(),en.throttle=0,en.turn=0,en.turretYaw=0,en.gunPitch=0,ul=!1,dl=!1}function Ma(n){const e=t=>Math.max(-1,Math.min(1,t));n.throttle!==void 0&&(en.throttle=e(n.throttle)),n.turn!==void 0&&(en.turn=e(n.turn)),n.turretYaw!==void 0&&(en.turretYaw=e(n.turretYaw)),n.gunPitch!==void 0&&(en.gunPitch=e(n.gunPitch))}function Sa(n,e){n==="fire"?(e&&!ul&&(pr=!0),ul=e):(e&&!dl&&(mr=!0),dl=e)}function vb(){window.addEventListener("keydown",mb),window.addEventListener("keyup",gb),window.addEventListener("blur",xb)}function _b(){Cl=!0}function g0(n=1/60){const e=Oi();e.throttle=(yn.has("KeyW")?1:0)-(yn.has("KeyS")?1:0),e.turn=hb(yn.has("KeyA"),yn.has("KeyD"));const t=fb(yn.has("ArrowLeft"),yn.has("ArrowRight")),i=(yn.has("ArrowUp")?1:0)-(yn.has("ArrowDown")?1:0);Yr=kh(Yr,t,n),Kr=kh(Kr,i,n),e.turretYaw=Yr,e.gunPitch=Kr,(en.throttle!==0||en.turn!==0||en.turretYaw!==0||en.gunPitch!==0)&&(e.throttle=en.throttle,e.turn=en.turn,e.turretYaw=en.turretYaw,e.gunPitch=en.gunPitch,Yr=e.turretYaw,Kr=e.gunPitch);const s=yn.has("Space")||ul;s&&!Uh&&(pr=!0),Uh=s,e.fire=s;const r=yn.has("KeyE")||dl;r&&!Nh&&(mr=!0),Nh=r,e.deploy=r;const o=navigator.getGamepads?navigator.getGamepads():[];for(const a of o){if(!a)continue;const l=v=>Math.abs(v)>.15?v:0,c=l(a.axes[0]??0),d=l(a.axes[1]??0),f=l(a.axes[2]??0),u=l(a.axes[3]??0),p=!!a.buttons[0]?.pressed||!!a.buttons[7]?.pressed,g=!!a.buttons[2]?.pressed;if(p&&!Fh&&(pr=!0),g&&!Hh&&(mr=!0),Fh=p,Hh=g,c||d||f||u||p||g){e.throttle=-d,e.turn=-c,e.turretYaw=-f,e.gunPitch=-u,Yr=e.turretYaw,Kr=e.gunPitch,e.fire=p,e.deploy=g;break}}return e.firePressed=pr,e.deployPressed=mr,fs&&(e.powerup=fs),Cl&&(e.selfDestruct=!0),gr&&(e.aiOrder=gr),e}function bo(n){pr=!1,mr=!1,fs=null,gr=null,Cl=!1,n&&(n.firePressed=!1,n.deployPressed=!1,n.powerup=void 0,n.selfDestruct=!1,n.aiOrder=void 0)}const $n=[{id:"green",label:"P1 green",world:3800939,worldCss:"#39ff6b",dim:1931834,grid:668441,gridCenter:1002788,rubble:1931834,moon:10485696,hud:"#ff4433",hazard:[1,.35,.1],skyTop:198405,skyHorizon:726800,ground:593418,mountain:1055251,volcano:1445643},{id:"amber",label:"P3 amber",world:16756736,worldCss:"#ffb000",dim:9064960,grid:3350528,gridCenter:5058560,rubble:9064960,moon:16769184,hud:"#ffcc55",hazard:[1,.25,.1],skyTop:591362,skyHorizon:1642758,ground:1117189,mountain:2037514,volcano:2363657},{id:"cyan",label:"P4 cyan",world:3531007,worldCss:"#35e0ff",dim:1927802,grid:665651,gridCenter:997965,rubble:1927802,moon:10547455,hud:"#77ffff",hazard:[1,.35,.1],skyTop:132874,skyHorizon:596e3,ground:396818,mountain:858656,volcano:1904395},{id:"bw",label:"B&W",world:16777215,worldCss:"#ffffff",dim:10066329,grid:2236962,gridCenter:3355443,rubble:10066329,moon:16777215,hud:"#ffffff",hazard:[1,1,1],skyTop:263172,skyHorizon:1381653,ground:921102,mountain:1907997,volcano:1775381}];class Mb{object;max;pos;col;p;cursor=0;constructor(e=1024,t=!0){this.max=e,this.pos=new Float32Array(e*6),this.col=new Float32Array(e*6),this.p=new Float32Array(e*15);const i=new ht;i.setAttribute("position",new Pn(this.pos,3).setUsage(Vd)),i.setAttribute("color",new Pn(this.col,3).setUsage(Vd));const s=new sd({vertexColors:!0,blending:go,depthWrite:!1,transparent:!0,fog:t});this.object=new em(i,s),this.object.frustumCulled=!1}spawn(e,t,i,s,r,o,a,l,c,d,f=.5,u=0,p=0,g=0){const v=this.cursor++%this.max*15,x=this.p;x[v]=e,x[v+1]=t,x[v+2]=i,x[v+3]=s,x[v+4]=r,x[v+5]=o,x[v+6]=a,x[v+7]=a,x[v+8]=f,x[v+9]=l,x[v+10]=c,x[v+11]=d,x[v+12]=u,x[v+13]=p,x[v+14]=g}update(e){const t=this.p;for(let i=0;i<this.max;i++){const s=i*15,r=i*6;if(t[s+6]<=0){this.pos[r]=this.pos[r+3]=0,this.pos[r+1]=this.pos[r+4]=-1e3,this.pos[r+2]=this.pos[r+5]=0,this.col[r]=this.col[r+1]=this.col[r+2]=0,this.col[r+3]=this.col[r+4]=this.col[r+5]=0;continue}t[s+6]-=e,t[s]+=t[s+3]*e,t[s+1]+=t[s+4]*e,t[s+2]+=t[s+5]*e;let o=t[s+12],a=t[s+13],l=t[s+14];o===0&&a===0&&l===0&&(o=t[s+3],a=t[s+4],l=t[s+5]);const c=Math.hypot(o,a,l)||1,d=t[s+8]/c;this.pos[r]=t[s],this.pos[r+1]=t[s+1],this.pos[r+2]=t[s+2],this.pos[r+3]=t[s]-o*d,this.pos[r+4]=t[s+1]-a*d,this.pos[r+5]=t[s+2]-l*d;const f=Math.max(t[s+6],0)/t[s+7];this.col[r]=this.col[r+3]=t[s+9]*f,this.col[r+1]=this.col[r+4]=t[s+10]*f,this.col[r+2]=this.col[r+5]=t[s+11]*f}this.object.geometry.attributes.position.needsUpdate=!0,this.object.geometry.attributes.color.needsUpdate=!0}}const qa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class No{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Sb=new im(-1,1,1,-1,0,1);class yb extends ht{constructor(){super(),this.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new lt([0,2,0,0,2,0],2))}}const Eb=new yb;class x0{constructor(e){this._mesh=new Ut(Eb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Sb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Du extends No{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof cn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Tr.clone(e.uniforms),this.material=new cn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new x0(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Oh extends No{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Tb extends No{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class bb{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ue);this._width=i.width,this._height=i.height,t=new wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ti}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Du(qa),this.copyPass.material.blending=Ei,this.clock=new Vx}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Oh!==void 0&&(o instanceof Oh?i=!0:o instanceof Tb&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ab extends No{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new $e}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const Rb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $e(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Cr extends No{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ue(e.x,e.y):new Ue(256,256),this.clearColor=new $e(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new wn(r,o,{type:Ti}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new wn(r,o,{type:Ti});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const u=new wn(r,o,{type:Ti});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}const a=Rb;this.highPassUniforms=Tr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new cn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Ue(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Tr.clone(qa.uniforms),this.blendMaterial=new cn({uniforms:this.copyUniforms,vertexShader:qa.vertexShader,fragmentShader:qa.fragmentShader,blending:go,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $e,this._oldClearAlpha=1,this._basic=new Bn,this._fsQuad=new x0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ue(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Cr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Cr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new cn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ue(.5,.5)},direction:{value:new Ue(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new cn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Cr.BlurDirectionX=new Ue(1,0);Cr.BlurDirectionY=new Ue(0,1);const Cb={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Ue(1/1024,1/512)}},vertexShader:`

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

		}`},wb={uniforms:{tDiffuse:{value:null},tPrev:{value:null},uTime:{value:0},uRes:{value:new Ue(1,1)},uScan:{value:.2},uVignette:{value:.4},uBarrel:{value:.04},uPersist:{value:.4},uRoll:{value:.08},uSafe:{value:0}},vertexShader:`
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
  `};function Pb(n,e,t){const i=n.getDrawingBufferSize(new Ue),s=new wn(i.x,i.y,{type:Jn,samples:8}),r=new bb(n,s);r.addPass(new Ab(e,t));const o=new Cr(new Ue(i.x,i.y),.9,.5,0);r.addPass(o);const a=new Du(Cb);a.uniforms.resolution.value.set(1/i.x,1/i.y),r.addPass(a);const l=new Du(wb);l.uniforms.uRes.value.set(i.x,i.y),r.addPass(l);let c=new gf(i.x,i.y);return l.uniforms.tPrev.value=c,{composer:r,bloom:o,crt:l,render(d){l.uniforms.uTime.value=d,r.render(),n.copyFramebufferToTexture(c)},resize(d,f){r.setSize(d,f);const u=n.getDrawingBufferSize(new Ue);l.uniforms.uRes.value.set(u.x,u.y),a.uniforms.resolution.value.set(1/u.x,1/u.y),c.dispose(),c=new gf(u.x,u.y),l.uniforms.tPrev.value=c}}}const Bh=1931834,$s=Math.PI*2;function Lb(n){const e=(O,W)=>new Kx(400,80,O,W),t=new ad(900,32,16);t.setAttribute("color",new lt(new Float32Array(t.attributes.position.count*3),3));const i=new Bn({vertexColors:!0,side:un,depthWrite:!1,depthTest:!1,fog:!1}),s=new Ut(t,i);s.renderOrder=-100,s.frustumCulled=!1,n.add(s);const r=(O,W)=>{const ie=t.attributes.position,xe=t.attributes.color,we=new $e(O),Xe=new $e(W),Ne=new $e;for(let Z=0;Z<ie.count;Z++){const ne=Math.max(0,Math.min(1,ie.getY(Z)/900));Ne.copy(Xe).lerp(we,Math.pow(ne,.55)),xe.setXYZ(Z,Ne.r,Ne.g,Ne.b)}xe.needsUpdate=!0};r(198405,726800);const o=new Bn({color:593418}),a=new Ut(new Io(1600,1600),o);a.rotation.x=-Math.PI/2,a.position.y=-.06,a.renderOrder=-90,n.add(a);const l=[],c=256;for(let O=0;O<c;O++){const W=O/c*$s,ie=14+22*Math.abs(Math.sin(W*3.1))+12*Math.abs(Math.sin(W*7.3+1.7))+6*Math.sin(W*13.7);l.push(Math.sin(W)*620,ie,Math.cos(W)*620)}new ht().setAttribute("position",new lt(l,3));const f=[];for(let O=0;O<c;O++){const W=O*3,ie=(O+1)%c*3;f.push(l[W],l[W+1],l[W+2],l[ie],l[ie+1],l[ie+2])}const u=ft(Bh,1.1,{fog:!1});n.add(jt(f,u));const p=[];for(let O=0;O<c;O++){const W=O*3,ie=(O+1)%c*3;p.push(l[W],-2,l[W+2],l[ie],-2,l[ie+2],l[ie],l[ie+1],l[ie+2],l[W],-2,l[W+2],l[ie],l[ie+1],l[ie+2],l[W],l[W+1],l[W+2])}const g=new ht;g.setAttribute("position",new lt(p,3));const v=new Bn({color:1055251,side:ln,fog:!1}),x=new Ut(g,v);n.add(x);const m=.9,S=Math.sin(m)*620,M=Math.cos(m)*620,_=[[0,95],[22,64],[44,40],[64,24],[76,15]],A=10,R=[];for(const[O,W]of _)for(let ie=0;ie<A;ie++){const xe=ie/A*$s,we=(ie+1)/A*$s;R.push(S+Math.sin(xe)*W,O,M+Math.cos(xe)*W,S+Math.sin(we)*W,O,M+Math.cos(we)*W)}const w=[];for(let O=0;O<_.length-1;O++){const[W,ie]=_[O],[xe,we]=_[O+1];for(let Xe=0;Xe<A;Xe++){const Ne=Xe/A*$s,Z=(Xe+1)/A*$s,ne=[S+Math.sin(Ne)*ie,W,M+Math.cos(Ne)*ie],_e=[S+Math.sin(Z)*ie,W,M+Math.cos(Z)*ie],Le=[S+Math.sin(Z)*we,xe,M+Math.cos(Z)*we],Te=[S+Math.sin(Ne)*we,xe,M+Math.cos(Ne)*we];w.push(...ne,..._e,...Le,...ne,...Le,...Te)}}for(let O=0;O<A;O++){const W=O/A*$s;for(let ie=0;ie<_.length-1;ie++){const[xe,we]=_[ie],[Xe,Ne]=_[ie+1];R.push(S+Math.sin(W)*we,xe,M+Math.cos(W)*we,S+Math.sin(W)*Ne,Xe,M+Math.cos(W)*Ne)}}const D=new ht;D.setAttribute("position",new lt(w,3));const T=new Bn({color:1445643,side:ln,fog:!1});n.add(new Ut(D,T));const E=ft(Bh,1.2,{fog:!1});n.add(jt(R,E));const z=new N(S,78,M),H=[],Y=-350,K=210,Q=-520,$=14;for(let O=0;O<=40;O++){const W=Math.PI*.25+O/40*Math.PI*1.5;H.push(Y+Math.cos(W)*$,K+Math.sin(W)*$,Q)}for(let O=40;O>=0;O--){const W=Math.PI*.25+O/40*Math.PI*1.5;H.push(Y+6+Math.cos(W)*$*.92,K+Math.sin(W)*$*.92,Q)}const k=[];for(let O=0;O<H.length/3-1;O++){const W=O*3,ie=W+3;k.push(H[W],H[W+1],H[W+2],H[ie],H[ie+1],H[ie+2])}const P=ft(10485696,1.2,{fog:!1});return n.add(jt(k,P)),{crater:z,mountainMat:u,mountainFaceMat:v,volcanoMat:E,volcanoFaceMat:T,moonMat:P,setSky:r,groundMat:o,makeGrid:e}}function Db(n){const e=[],t=[],i=he;for(const o of n){const a=o.x-i/2,l=o.x+i/2,c=0,d=i,f=o.z-i/2,u=o.z+i/2,p=[[a,c,f],[l,c,f],[l,c,u],[a,c,u],[a,d,f],[l,d,f],[l,d,u],[a,d,u]],g=[[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];for(const v of g)for(const x of[0,1,2,0,2,3])e.push(...p[v[x]]);for(let v=0;v<4;v++)t.push(...p[4+v],...p[4+(v+1)%4]);for(let v=0;v<4;v++)t.push(...p[v],...p[4+v])}const s=new ht;s.setAttribute("position",new lt(e,3));const r=new ht;return r.setAttribute("position",new lt(t,3)),{faces:s,edges:r}}function Ib(n){const e=he/2;if(n.length>96){let s=1/0,r=1/0,o=1/0,a=-1/0,l=-1/0,c=-1/0;const d=[];for(const{off:p}of n){const g=Math.round(p[0]/he),v=Math.round(p[1]/he),x=Math.round(p[2]/he);d.push([g,v,x]),s=Math.min(s,g),a=Math.max(a,g),r=Math.min(r,v),l=Math.max(l,v),o=Math.min(o,x),c=Math.max(c,x)}const f=fd({x:a-s+1,y:l-r+1,z:c-o+1});for(let p=0;p<n.length;p++){const[g,v,x]=d[p];Es(f,g-s,v-r,x-o,{type:n[p].type??"hull",hp:1})}const u=Ad(f,"silhouette",!0);return u.faces.dispose(),u.edges.translate((s-.5+f.size.x/2)*he,(r-.5)*he,(o-.5+f.size.z/2)*he),u.edges}const t=[];for(const{off:s}of n){const[r,o,a]=s,l=[[r-e,o-e,a-e],[r+e,o-e,a-e],[r+e,o-e,a+e],[r-e,o-e,a+e],[r-e,o+e,a-e],[r+e,o+e,a-e],[r+e,o+e,a+e],[r-e,o+e,a+e]],c=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];for(const[d,f]of c)t.push(...l[d],...l[f])}const i=new ht;return i.setAttribute("position",new lt(t,3)),i}const ir={palette:0,bloom:.9,crt:.6,wireframe:!1,safe:!1,shake:!0,fov:60,res:1,map:"classic",mode:"ffa",ability:"mines",devMode:!1,director:!1,directorFirstPerson:!1,showUi:!0,mouseAim:!1,volMaster:.8,volSfx:.8},v0="vectorzone-settings";function zb(n){const e={...ir,...n??{}};return zy.includes(e.ability)||(e.ability=ir.ability),br.includes(e.ability)||(e.ability=ir.ability),yd.includes(e.map)||(e.map=ir.map),e.mode==="solo"&&(e.mode="ffa"),e.mode!=="ffa"&&e.mode!=="tdm"&&(e.mode="ffa"),e}function kb(){try{const n=localStorage.getItem(v0);return n?zb(JSON.parse(n)):{...ir}}catch{return{...ir}}}function xr(n){try{localStorage.setItem(v0,JSON.stringify(n))}catch{}}function Ub(n,e,t){const i=document.createElement("div");i.id="panel";const s=()=>{xr(n),t(n)},r=(T,E)=>{const z=document.createElement("label");z.className="row";const H=document.createElement("span");H.textContent=T,z.append(H,E),i.append(z)},o=document.createElement("button"),a=()=>{o.textContent=e[n.palette%e.length]};a(),o.onclick=()=>{n.palette=(n.palette+1)%e.length,a(),s()},r("phosphor",o);const l=document.createElement("input");l.type="checkbox",l.checked=n.wireframe,l.onchange=()=>{n.wireframe=l.checked,s()},r("wireframe",l);const c=document.createElement("input");c.type="checkbox",c.checked=n.safe,c.onchange=()=>{n.safe=c.checked,s()},r("safe mode",c);const d=document.createElement("input");d.type="range",d.min="0",d.max="2",d.step="0.1",d.value=String(n.bloom),d.oninput=()=>{n.bloom=Number(d.value),s()},r("bloom",d);const f=document.createElement("input");f.type="range",f.min="0",f.max="1",f.step="0.1",f.value=String(n.crt),f.oninput=()=>{n.crt=Number(f.value),s()},r("crt",f);const u=document.createElement("input");u.type="checkbox",u.checked=n.shake,u.onchange=()=>{n.shake=u.checked,s()},r("shake",u);const p=document.createElement("input");p.type="range",p.min="50",p.max="90",p.step="5",p.value=String(n.fov),p.oninput=()=>{n.fov=Number(p.value),s()},r("fov",p);const g=document.createElement("input");g.type="range",g.min="0.5",g.max="1",g.step="0.25",g.value=String(n.res),g.oninput=()=>{n.res=Number(g.value),s()},r("res",g);const v=document.createElement("select");for(const T of yd){const E=document.createElement("option");E.value=T,E.textContent=al[T].label,v.append(E)}v.value=n.map,v.onchange=()=>{n.map=v.value,s()},r("map",v);const x=document.createElement("select");{const T=document.createElement("option");T.value="ffa",T.textContent="FFA";const E=document.createElement("option");E.value="tdm",E.textContent="TDM",x.append(T,E)}x.value=n.mode,x.onchange=()=>{n.mode=x.value,s()},r("mode",x);const m=document.createElement("select");for(const T of dd){const E=document.createElement("option");E.value=T.id,E.textContent=br.includes(T.id)?T.label:`${T.label} (LOCKED)`,E.disabled=!br.includes(T.id),m.append(E)}m.value=n.ability,m.onchange=()=>{n.ability=m.value,s()},r("loadout",m);const S=document.createElement("input");S.type="checkbox",S.checked=n.devMode,S.onchange=()=>{n.devMode=S.checked,s()},r("dev mode",S);const M=document.createElement("input");M.type="checkbox",M.id="setting-director",M.checked=n.director,M.onchange=()=>{n.director=M.checked,s()},r("director cam",M);const _=document.createElement("input");_.type="checkbox",_.id="setting-director-first",_.checked=n.directorFirstPerson,_.onchange=()=>{n.directorFirstPerson=_.checked,s()},r("director 1P",_);const A=document.createElement("input");A.type="checkbox",A.id="setting-ui",A.checked=n.showUi,A.onchange=()=>{n.showUi=A.checked,s()},r("ui",A);const R=document.createElement("input");R.type="checkbox",R.id="setting-mouse-aim",R.checked=n.mouseAim,R.onchange=()=>{n.mouseAim=R.checked,s()},r("mouse aim (slower)",R);const w=document.createElement("input");w.type="range",w.min="0",w.max="1",w.step="0.1",w.value=String(n.volMaster),w.oninput=()=>{n.volMaster=Number(w.value),s()},r("vol",w);const D=document.createElement("input");return D.type="range",D.min="0",D.max="1",D.step="0.1",D.value=String(n.volSfx),D.oninput=()=>{n.volSfx=Number(D.value),s()},r("sfx",D),i}function Nb(n,e,t){const i=document.createElement("div");i.id="start-menu";const s=document.createElement("div");s.className="menu-panel",i.append(s);const r=document.createElement("h1");r.textContent="VECTORZONE";const o=document.createElement("p");o.className="menu-sub",o.textContent="V1.0 · SELECT MODE, MAP AND LOADOUT",s.append(r,o);const a=document.createElement("div");a.className="mode-row";const l=document.createElement("button");l.type="button",l.className="mode-card",l.textContent="FFA";const c=document.createElement("button");c.type="button",c.className="mode-card",c.textContent="TDM";const d=()=>{l.classList.toggle("active",n.mode==="ffa"),c.classList.toggle("active",n.mode==="tdm")};l.onclick=()=>{n.mode!=="ffa"&&(n.mode="ffa",e(n),d())},c.onclick=()=>{n.mode!=="tdm"&&(n.mode="tdm",e(n),d())},d(),a.append(l,c),s.append(a);const f=document.createElement("div");f.className="mode-row map-row";const u=new Map,p=()=>{for(const[L,V]of u)V.classList.toggle("active",n.map===L)};for(const L of yd){const V=document.createElement("button");V.type="button",V.className="mode-card",V.textContent=al[L].label,V.onclick=()=>{n.map!==L&&(n.map=L,e(n),p())},u.set(L,V),f.append(V)}p(),s.append(f);const g=document.createElement("div");g.className="ability-grid";const v=new Map;for(const L of dd){const V=br.includes(L.id),q=document.createElement("button");q.type="button",q.className="ability-card",q.disabled=!V;const re=document.createElement("strong");re.textContent=V?L.code:`${L.code}·LOCK`;const se=document.createElement("span");se.textContent=L.label;const ve=document.createElement("small");ve.textContent=V?L.description:`${L.description} Coming soon.`,q.append(re,se,ve),q.onclick=()=>{if(V){n.ability=L.id,e(n);for(const[Fe,pt]of v)pt.classList.toggle("selected",Fe===L.id)}},v.set(L.id,q),g.append(q)}s.append(g);const x=document.createElement("div");x.className="mp-block";const m=document.createElement("div");m.className="mp-head",m.textContent="ONLINE MULTIPLAYER · WEBRTC";const S=document.createElement("div");S.className="mp-row",S.style.gridTemplateColumns="1fr 1fr 0.7fr";const M=(L,V,q,re=S)=>{const se=document.createElement("label"),ve=document.createElement("span");ve.textContent=L;const Fe=document.createElement("input");return Fe.type="text",Fe.value=V,Fe.placeholder=q,Fe.spellcheck=!1,se.append(ve,Fe),re.append(se),Fe};let _="PILOT";try{_=localStorage.getItem("vectorzone-mp-name")||_}catch{}const A=M("JOIN CODE","","ABCDE");A.maxLength=8;const R=M("NAME",_,"PILOT"),w=document.createElement("label"),D=document.createElement("span");D.textContent="PLAYERS";const T=document.createElement("select");for(let L=2;L<=8;L++){const V=document.createElement("option");V.value=String(L),V.textContent=String(L),T.append(V)}T.value="2",w.append(D,T),S.append(w);const E=document.createElement("div");E.className="mp-row",E.style.gridTemplateColumns="0.8fr 1.1fr 1.1fr";const z=(L,V,q)=>{const re=document.createElement("label"),se=document.createElement("span");se.textContent=L;const ve=document.createElement("select");for(const[Fe,pt]of V){const C=document.createElement("option");C.value=Fe,C.textContent=pt,ve.append(C)}return ve.value=q,re.append(se,ve),E.append(re),ve},H=z("MODE",[["ffa","FFA"],["tdm","TDM"]],"ffa"),Y=z("MAP",[["battleground","BATTLEGROUND"],["classic","FOREST"],["maze","MAZE"]],"battleground"),K=z("ABILITY",[["mines","MINES"],["caltrops","CALTROPS"],["scanner","SCANNER"],["shield","SHIELD"]],"mines");let Q="",$="",k="";try{Q=localStorage.getItem("vectorzone-turn")||"",$=localStorage.getItem("vectorzone-turn-user")||"",k=localStorage.getItem("vectorzone-turn-pass")||""}catch{}const P=document.createElement("details");P.className="mp-turn";const O=document.createElement("summary");O.textContent="TURN / RELAY (OPTIONAL)";const W=document.createElement("div");W.className="mp-row",W.style.gridTemplateColumns="1.4fr 0.8fr 0.8fr";const ie=M("TURN URL",Q,"turns:turn.example.com:5349?transport=tcp",W),xe=M("USER",$,"vz",W),we=M("PASS",k,"secret",W),Xe=document.createElement("p");Xe.className="mp-note",Xe.textContent="Self-hosted TURN is shared in the join link/QR. Leave blank to use the public dev relay.",P.append(O,W,Xe);const Ne=document.createElement("div");Ne.className="mp-actions";const Z=document.createElement("button");Z.type="button",Z.className="mp-join",Z.textContent="HOST ONLINE";const ne=document.createElement("button");ne.type="button",ne.className="mp-join",ne.textContent="JOIN ONLINE";const _e=()=>R.value.trim().slice(0,24)||"PILOT",Le=(L,V)=>{const q=_e();try{localStorage.setItem("vectorzone-mp-name",q)}catch{}const re=new URL(window.location.href);re.search="",re.searchParams.set("webrtc",L),re.searchParams.set("code",V),re.searchParams.set("name",q),re.searchParams.set("players",T.value),re.searchParams.set("mode",H.value),re.searchParams.set("map",Y.value),re.searchParams.set("ability",K.value);const se=ie.value.trim(),ve=xe.value.trim(),Fe=we.value;if(se&&ve&&Fe){re.searchParams.set("turn",se),re.searchParams.set("turnUser",ve),re.searchParams.set("turnPass",Fe);try{localStorage.setItem("vectorzone-turn",se),localStorage.setItem("vectorzone-turn-user",ve),localStorage.setItem("vectorzone-turn-pass",Fe)}catch{}}return re.toString()};Z.onclick=()=>{const L="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let V="";for(let q=0;q<5;q++)V+=L[Math.floor(Math.random()*L.length)];window.location.assign(Le("host",V))},ne.onclick=()=>{const L=A.value.trim().toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8);if(L.length<4){A.focus();return}window.location.assign(Le("join",L))},Ne.append(Z,ne);const Te=document.createElement("p");Te.className="mp-note",Te.textContent="Host keeps the tab open. WebRTC connects peers directly; some strict NATs still need a relay.",x.append(m,S,E,Ne,Te,P),s.append(x);const tt=document.createElement("p");tt.className="menu-hint",tt.textContent="WASD DRIVE · ARROWS AIM · SPACE FIRE · E DEPLOY",s.append(tt);const Lt=document.createElement("div");Lt.className="menu-footer";const h=document.createElement("span");h.textContent=`MODE: ${n.mode.toUpperCase()} · MAP: ${al[n.map].label}`;const I=document.createElement("button");I.type="button",I.id="start-match",I.textContent="START MATCH",I.onclick=t,Lt.append(h,I),s.append(Lt);for(const[L,V]of v)V.classList.toggle("selected",L===n.ability);return i}function zn(n,e,t){return n+(e-n)*t}function Gh(n,e,t){const i=Math.atan2(Math.sin(e-n),Math.cos(e-n));return n+i*t}function Fb(n){let e;return n.kind==="turret"?(e=bm(n.id,n.team,n.x,n.z,n.heading),e.dormant=!1):n.kind==="player"?e=tr(n.id,n.x,n.z,n.heading,n.team,!0):e=xd(n.id,n.kind,n.x,n.z,n.heading,n.team,n.human),e.spawnTick=-1e3,e}function Mc(n,e){e.reset&&(n.size.x=e.reset.size[0],n.size.y=e.reset.size[1],n.size.z=e.reset.size[2],n.cells=e.reset.cells.map(t=>t?{type:t.type,hp:t.hp}:null),n.rev++)}function Hb(n,e){if(e.kind==="tank"){const i=n.tanks.find(r=>r.id===e.id);if(!i)return;const s=e.part==="turret"?i.turret:i.hull;if(e.reset){Mc(s,e);return}for(const r of e.changes??[])s.cells[r.index]=r.remove?null:r.type?{type:r.type,hp:r.hp??1}:s.cells[r.index];s.rev++;return}let t=n.structures.find(i=>i.id===e.id);if(!t&&e.structure&&e.reset){const i={size:{x:1,y:1,z:1},cells:[],rev:0};Mc(i,e),t={id:e.id,kind:e.structure.kind,x:e.structure.x,z:e.structure.z,grid:i},n.structures.push(t);return}if(t){if(e.reset){Mc(t.grid,e);return}for(const i of e.changes??[])t.grid.cells[i.index]=i.remove?null:i.type?{type:i.type,hp:i.hp??1}:t.grid.cells[i.index];t.grid.rev++}}function Ob(n,e,t={}){const i=t.previous??null,s=t.alpha??1,r=t.localTankId,o=i?new Map(i.tanks.map(u=>[u.id,u])):null;n.tick=e.tick,n.phase=e.phase,n.teamScores=[e.teamScores[0],e.teamScores[1]],n.matchWinner=e.matchWinner,n.stormUntil=e.stormUntil,n.volcano.state=e.volcanoState,n.captures=e.captures.map(u=>({...u}));const a=new Map,l=new Set;for(const u of e.tanks){l.add(u.id),a.set(u.id,u.kind);let p=n.tanks.find(S=>S.id===u.id);const g=p?p.mpKind:void 0,v=p!==void 0&&!p.alive&&u.alive;if(!p||g!==u.kind||v){p=Fb(u),p.mpKind=u.kind,!u.human&&u.kind!=="player"&&n.brains.set(u.id,bl(u.kind));const S=n.tanks.findIndex(M=>M.id===u.id);S>=0?n.tanks[S]=p:n.tanks.push(p)}const x=o?.get(u.id),m=x&&x.alive&&u.alive&&u.id!==r?s:1;p.x=x?zn(x.x,u.x,m):u.x,p.z=x?zn(x.z,u.z,m):u.z,p.heading=x?Gh(x.heading,u.heading,m):u.heading,p.speed=u.speed,p.turretYaw=x?Gh(x.turretYaw,u.turretYaw,m):u.turretYaw,p.gunPitch=x?zn(x.gunPitch,u.gunPitch,m):u.gunPitch,p.alive=u.alive}n.tanks=n.tanks.filter(u=>l.has(u.id));const c=i?new Map(i.missiles.map(u=>[u.id,u])):null;n.missiles=e.missiles.map(u=>{const p=c?.get(u.id),g=p?zn(p.x,u.x,s):u.x,v=p?zn(p.y,u.y,s):u.y,x=p?zn(p.z,u.z,s):u.z;return{id:u.id,pos:[g,v,x],dir:[u.dirX,u.dirY,u.dirZ],speed:0,age:0,maxAge:1e9,alive:!0,targetKind:u.targetKind,targetId:u.targetId,owner:u.owner,mode:u.mode,acquireRange:0,scale:u.scale,tracking:!1,turnRate:0,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:0}});const d=i?new Map(i.shells.map(u=>[u.id,u])):null;n.shells=e.shells.map(u=>{const p=d?.get(u.id);return{id:u.id,owner:u.owner,pos:p?[zn(p.x,u.x,s),zn(p.y,u.y,s),zn(p.z,u.z,s)]:[u.x,u.y,u.z],dir:[u.dirX,u.dirY,u.dirZ],budget:1,alive:!0}}),e.mines&&(n.mines=e.mines.map(u=>({id:u.id,owner:u.owner,x:u.x,z:u.z,armedTick:0,untilTick:u.untilTick,armed:u.armed}))),e.caltrops&&(n.caltrops=e.caltrops.map(u=>({id:u.id,owner:u.owner,x:u.x,z:u.z,radius:u.radius,untilTick:u.untilTick}))),n.fences=e.fences.map(u=>({id:u.id,owner:u.owner,ax:u.ax,az:u.az,bx:u.bx,bz:u.bz,pylonA:0,pylonB:0,height:u.height,kind:u.kind,charges:u.charges,untilTick:u.untilTick,passTeam:u.passTeam})),n.drones=e.drones.map(u=>({id:u.id,team:u.team,baseTeam:u.team,stage:0,x:u.x,y:u.y,z:u.z,dirX:u.dirX,dirZ:u.dirZ,hp:1,alive:u.alive,active:u.active,cooldown:0,angle:0,orbitDir:1,targetId:null})),n.telegraphs=e.telegraphs.map(u=>({x:u.x,z:u.z,impactTick:u.impactTick,radius:u.radius,kind:u.kind,ownerId:u.ownerId,sx:u.sx,sy:u.sy,sz:u.sz,startTick:u.startTick})),n.lavaPools=e.lavaPools.map(u=>({x:u.x,z:u.z,radius:u.radius,markerRadius:u.markerRadius,untilTick:u.untilTick}));const f=i?.bomber??null;n.bomber=e.bomber?{id:e.bomber.id,pos:f?.id===e.bomber.id?[zn(f.x,e.bomber.x,s),zn(f.y,e.bomber.y,s),zn(f.z,e.bomber.z,s)]:[e.bomber.x,e.bomber.y,e.bomber.z],dir:[e.bomber.dirX,0,e.bomber.dirZ],speed:0,hp:1,alive:e.bomber.alive,nextBomb:1e9,targetId:0,owner:e.bomber.owner??void 0,playerControlled:e.bomber.playerControlled,runUntilTick:e.bomber.runUntilTick}:null,n.bomberAim=e.bomber&&e.bomber.aimX!==null&&e.bomber.aimZ!==null?{x:e.bomber.aimX,z:e.bomber.aimZ}:null;for(const u of e.players)u.ability?n.abilities.set(u.id,{...u.ability}):n.abilities.delete(u.id);for(const u of e.gridDeltas)Hb(n,u);n.events=e.events,Fm(n);for(const u of e.players)u.threat?n.threats.set(u.id,{tick:u.threat.tick,from:u.threat.from}):n.threats.delete(u.id),u.lastHitSource?n.lastHitSource.set(u.id,u.lastHitSource):n.lastHitSource.delete(u.id);return new Map(e.tanks.map(u=>[u.id,u.status]))}class e2{connected=!1;playerId=0;started=!1;lobby=null;latest=null;previous=null;latestAt=0;intervalMs=1e3/60;events=[];seq=0;lastSentAt=0;pendingCommand=null;onWelcome=null;onLobby=null;onStarted=null;onRematch=null;onRehost=null;onClose=null;onError=null;connectionInfo(){return Promise.resolve(null)}rematch(){}setReady(e){}rehost(e){}resetSession(){this.connected=!1,this.started=!1,this.lobby=null,this.latest=null,this.previous=null,this.events=[],this.pendingCommand=null,this.lastSentAt=0}receiveSnapshot(e){const t=performance.now();if(this.latest){const i=e.tick-this.latest.tick;i>0&&(this.intervalMs=Math.max(8,Math.min(200,i*1e3/60))),this.previous=this.latest}this.latest=e,this.latestAt=t,this.events.push(...e.events)}handleMessage(e){if(e.type==="welcome"){if(e.protocol!==XT){this.onError?.("PROTOCOL MISMATCH"),this.closeRaw();return}this.connected=!0,this.playerId=e.playerId,this.onWelcome?.(e.playerId)}else e.type==="lobby"?(this.lobby=e.lobby,this.onLobby?.(e.lobby)):e.type==="started"?(this.started=!0,this.onStarted?.()):e.type==="rematch"?this.onRematch?.():e.type==="rehost"?this.onRehost?.({mode:e.mode,map:e.map,ability:e.ability,players:e.players}):e.type==="snapshot"?this.receiveSnapshot(e.snapshot):e.type==="error"&&this.onError?.(e.message)}consume(){if(!this.latest)return null;const e=this.latest,t=this.events,i=this.previous?Math.max(0,Math.min(1,(performance.now()-this.latestAt)/this.intervalMs)):1;return this.events=[],{snapshot:e,previous:this.previous,alpha:i,events:t}}sendCommand(e){if(!this.connected)return;const t=this.pendingCommand,i={...e,firePressed:e.firePressed||t?.firePressed===!0,deployPressed:e.deployPressed||t?.deployPressed===!0,selfDestruct:e.selfDestruct||t?.selfDestruct===!0,artilleryFire:e.artilleryFire||t?.artilleryFire===!0,artilleryCancel:e.artilleryCancel||t?.artilleryCancel===!0,powerup:e.powerup??t?.powerup,aiOrder:e.aiOrder??t?.aiOrder};this.pendingCommand=i;const s=performance.now();s-this.lastSentAt<1e3/60||(this.lastSentAt=s,this.pendingCommand=null,this.seq++,this.sendRaw(JSON.stringify({type:"input",seq:this.seq,command:i})))}}function Vh(n,e){return e<=0?0:Math.max(0,Math.min(1,n/e))}function Bb(n){const e=rl(n);return{hull:Vh(Hn(n.hull,"hull")+Hn(n.turret,"hull"),n.maxHp.hull),core:Vh(Hn(n.hull,"core"),n.maxHp.core),drive:e.drive,weapon:e.weapon}}function _0(n,e=0){return n.filter(t=>t.id!==e&&t.alive).sort((t,i)=>t.id-i.id)}function Gb(n,e,t){if(n.length===0)return null;const i=n.findIndex(r=>r.id===e),s=i<0?0:(i+t+n.length)%n.length;return n[s].id}function Vb(n,e){return e==="super"?"SUPERTANK":`LIGHT TANK ${n.id}`}function Wb(n,e,t){if(t==="airburst")return 0;const i=Math.max(14,e*3.5);if(n>=i)return 0;const s=1-n/i;return Math.min(.85,s*(.25+e*.07))}function Xb(n){return n<5?(1-n/5)*.18:0}const qb=900,Yb=1400,Kb=2200;function $b(n){return n.cause==="selfDestruct"||n.source==="selfDestruct"?"SELF-DESTRUCT":n.source==="missile"?"MISSILE":n.source==="bomb"?"BOMBER":n.source==="volcano"?"VOLCANO":n.source==="meteor"?"METEOR":n.source==="artillery"?"ARTILLERY":n.source==="ammo"?"AMMO EXPLOSION":n.source==="mine"?"MINE":n.source==="caltrops"?"CALTROPS":n.source==="drone"?"BASE DRONE":n.by!==null?n.killerKind==="super"?`SUPERTANK AI-${n.by}`:`AI-${n.by}`:"THE ZONE"}function Zb(n,e,t,i){return{stage:"explosion",startedAt:n,pos:[...e],killerId:t,bomberId:i}}function jb(n,e,t){const i=e-n.startedAt;if(n.stage==="explosion"){const s=n.killerId!==null&&t;if(i>=(s?qb:Kb))return{...n,stage:s?"killer":"spectator",startedAt:e}}else if(n.stage==="killer"&&(!t||i>=Yb))return{...n,stage:"spectator",startedAt:e};return n}const Cd=3800939,rt=new Ly({antialias:!0});rt.setPixelRatio(Math.min(window.devicePixelRatio,2));rt.setSize(window.innerWidth,window.innerHeight);rt.info.autoReset=!1;document.body.appendChild(rt.domElement);const Qe=new Lx;Qe.background=new $e(0);Qe.fog=new id(0,60,260);const so=Qe.fog,Ve=new Fn(60,window.innerWidth/window.innerHeight,.1,2e3),ya=new N,Ea=new N,po=document.getElementById("stats"),wd=new Bn({color:0,side:ln}),Ao=ft(Cd,2.7),Ya=ft(3800939,2.7),$r=ft(16729139,2.7),Jb=ft(1534772,2.4),Qb=ft(8002070,2.4),M0=ft(Cd,1.6),S0=ft(Cd,2),eA=ft(16755251,2.8,{fog:!1}),tA=new Bn({color:16739115,fog:!1,depthWrite:!1}),nA=ft(16729139,2),iA=ft(3531007,2),Ae=kb(),qt=JT(Ae.volMaster,Ae.volSfx),Rt=new URLSearchParams(window.location.search);let wl=Rt.get("perf")==="1";const zt=Rt.get("demo")==="1"||Rt.get("ai")==="1",sA=Math.max(1,Math.min(10,Number(Rt.get("minutes")??5)||5)),rA=Math.round(sA*60*jm),oA=Rt.get("seed")?Math.abs(Math.floor(Number(Rt.get("seed"))||0))>>>0:11827170,y0=n=>n==="maze"?"maze":n==="battleground"?"battleground":"classic",aA=y0(Rt.get("map")),lA=Rt.get("mode")==="tdm"?"tdm":"ffa";zt&&(Ae.map=aA,Ae.mode=lA,Ae.ability="mines",Ae.director=!0,Ae.directorFirstPerson=!1);const di=Rt.get("webrtc"),Zn=(Rt.get("code")||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8),E0=!zt&&(di==="host"||di==="join")&&Zn.length>=4,Ro=Zn||"LOBBY",hs=Rt.get("mode")==="tdm"?"tdm":"ffa",ps=Math.max(2,Math.min(8,Number(Rt.get("players")??2)||2)),ms=y0(Rt.get("map")),Ta=Rt.get("ability"),gs=Ta==="scanner"||Ta==="shield"||Ta==="caltrops"?Ta:"mines",Wh=(Rt.get("turn")??"").split(",").map(n=>n.trim()).filter(Boolean),Xh=Rt.get("turnUser")??"",qh=Rt.get("turnPass")??"",cA=Wh.length&&Xh&&qh?{urls:Wh,username:Xh,credential:qh}:void 0,T0=Rt.get("seed")?Math.abs(Math.floor(Number(Rt.get("seed"))||0))>>>0:qT(Zn||Ro),uA=(Rt.get("name")||`PILOT ${Math.floor(Math.random()*900+100)}`).slice(0,24),dA=(()=>{try{const n="vectorzone-peer-token";let e=sessionStorage.getItem(n);return e||(e=crypto.randomUUID?.()??`${Date.now()}-${Math.random().toString(36).slice(2)}`,sessionStorage.setItem(n,e)),e}catch{return`${Date.now()}-${Math.random().toString(36).slice(2)}`}})(),U=E0?_c(T0,ms,gs,hs,{humanCount:ps,ffaEdgeSpawns:hs==="ffa"}):zt?_c(oA,Ae.map,Ae.ability,Ae.mode,{humanCount:1,ffaEdgeSpawns:!0,matchTicks:rA}):_c(11827170,Ae.map,Ae.ability,Ae.mode,{denseForest:Ae.map==="classic",ffaEdgeSpawns:!0});if(zt&&Ae.mode==="ffa"){U.lives=999;const n=U.players.get(0);n&&(n.lives=999)}const Yh=zt?bl("slow"):null;let fe=U.tanks[0],Ke=0,Ze=null,kn=null,os=null,ri=null,ba=null,Kh=new Set,Zr=-1,on=null,Ka=!1,Nn=new Map,Ht=null,ro=0,$h=-1,fl=null,Iu=!1;const Js=new Map;function zu(n){return kr(n,[0,he,n.turret.size.z/2*he+.15])}function fA(){if(!fl)return null;const n=zu(fe),e={...fe,...fl},t=zu(e);return[n[0]-t[0],n[1]-t[1],n[2]-t[2]]}let Zh="",vr=null,Ms="",jr="",Sn=null,Rn=null,ku=null,Jr=null,jh=0,Sc=!1;function Uu(n){Ht={x:n.x,z:n.z,heading:n.heading,speed:n.speed,turretYaw:n.turretYaw,gunPitch:n.gunPitch},ro=0}function hl(n,e){return Math.atan2(Math.sin(n-e),Math.cos(n-e))}let Gi=1;const bt={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},Bt={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},Jh={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},qe={x:0,y:0,z:0},Xn=n=>n,pn=(n,e)=>n+(e-n)*Gi,Qh=(n,e)=>n+hl(e,n)*Gi;function hA(n){for(const e of n.tanks){if(!e.alive)continue;const t=Xn(e);t._px=e.x,t._pz=e.z,t._ph=e.heading,t._pt=e.turretYaw,t._pg=e.gunPitch}for(const e of n.shells){const t=Xn(e);t._px=e.pos[0],t._py=e.pos[1],t._pz=e.pos[2]}for(const e of n.defenseShots){const t=Xn(e);t._px=e.pos[0],t._py=e.pos[1],t._pz=e.pos[2]}for(const e of n.missiles){const t=Xn(e);t._px=e.pos[0],t._py=e.pos[1],t._pz=e.pos[2]}if(n.bomber){const e=Xn(n.bomber);e._px=n.bomber.pos[0],e._py=n.bomber.pos[1],e._pz=n.bomber.pos[2]}for(const e of n.drones){const t=Xn(e);t._px=e.x,t._py=e.y,t._pz=e.z}for(const e of n.chunks){const t=Xn(e);t._px=e.pos[0],t._py=e.pos[1],t._pz=e.pos[2],t._pa=e.angle}}function Zs(n,e){const t=Xn(n);if(Ze||t._px===void 0||Gi>=1){e.x=n.x,e.z=n.z,e.heading=n.heading,e.turretYaw=n.turretYaw,e.gunPitch=n.gunPitch;return}e.x=pn(t._px,n.x),e.z=pn(t._pz,n.z),e.heading=Qh(t._ph,n.heading),e.turretYaw=Qh(t._pt,n.turretYaw),e.gunPitch=pn(t._pg,n.gunPitch)}function Qr(n,e){const t=Xn(n);if(Ze||t._px===void 0||Gi>=1){e.x=n.pos[0],e.y=n.pos[1],e.z=n.pos[2];return}e.x=pn(t._px,n.pos[0]),e.y=pn(t._py,n.pos[1]),e.z=pn(t._pz,n.pos[2])}function pA(n,e){if(!e.alive){Uu(e);return}const t=e.x-n.x,i=e.z-n.z,s=Math.hypot(t,i),r=hl(e.heading,n.heading),o=hl(e.turretYaw,n.turretYaw),a=e.gunPitch-n.gunPitch;if(s>5||Math.abs(r)>1.2){Uu(e);return}(s>.6||Math.abs(r)>.3)&&(n.x+=t*.35,n.z+=i*.35,n.heading+=r*.35,n.speed+=(e.speed-n.speed)*.35),Math.abs(o)>.25&&(n.turretYaw+=o*.35),Math.abs(a)>.15&&(n.gunPitch+=a*.35)}function b0(){if(!ri)return;if(Iu){ri.textContent="RECONNECTING…",Zr=-1;return}if(!os){ri.textContent="CONNECTING…",Zr=-1;return}if(os.countdownEndsAt){const t=Math.max(0,os.countdownEndsAt-Date.now()),i=Math.ceil(t/1e3);i>0&&i<=3&&i!==Zr&&(Zr=i,qt.ui("countdown")),ri.textContent=t>0?`STARTING IN ${(t/1e3).toFixed(1)}S`:"STARTING…";return}Zr=-1;const n=os.players.length;if(n<2){ri.textContent="WAITING FOR PLAYERS";return}const e=os.ready.length;ri.textContent=e<n?`${e} / ${n} READY`:"READY"}async function mA(){const n=`webrtc|${Zn}|${ps}|${ms}|${gs}`;if(Zh===n&&vr){Sn&&(Sn.src=vr);return}if(jr!==n){jr=n,Sn&&(Sn.classList.add("mp-qr-loading"),Sn.alt="BUILDING QR…");try{const e=new URL(window.location.href);e.search="",e.searchParams.set("webrtc","join"),e.searchParams.set("code",Zn),e.searchParams.set("players",String(ps)),e.searchParams.set("mode",hs),e.searchParams.set("map",ms),e.searchParams.set("ability",gs);for(const s of["turn","turnUser","turnPass","relay"]){const r=Rt.get(s);r&&e.searchParams.set(s,r)}Ms=e.toString(),ku&&(ku.value=Ms);const{renderJoinQr:t}=await wp(async()=>{const{renderJoinQr:s}=await import("./qr-BPPBriOl.js");return{renderJoinQr:s}},[],import.meta.url),i=t(Ms);if(jr!==n)return;Zh=n,vr=i,Sn&&(Sn.src=i,Sn.alt=`JOIN ${Zn}`,Sn.classList.remove("mp-qr-loading")),Rn&&(Rn.textContent=`SCAN TO JOIN · ${Zn}`)}catch{Rn&&(Rn.textContent="QR UNAVAILABLE"),Sn&&(Sn.classList.remove("mp-qr-loading"),Sn.alt="QR UNAVAILABLE")}finally{jr===n&&(jr="")}}}async function gA(){if(!vr)return;try{if(navigator.clipboard?.write&&typeof ClipboardItem<"u"){const e=await(await fetch(vr)).blob();await navigator.clipboard.write([new ClipboardItem({"image/png":e})]),Rn&&(Rn.textContent="QR IMAGE COPIED");return}}catch{}const n=document.createElement("a");n.href=vr,n.download=`vectorzone-${Ro}.png`,n.click(),Rn&&(Rn.textContent="QR IMAGE DOWNLOADED")}async function xA(){if(Ms)try{await navigator.clipboard.writeText(Ms),Rn&&(Rn.textContent="JOIN LINK COPIED")}catch{Rn&&(Rn.textContent=Ms)}}function vA(){if(!on)return;const n=[...Nn.values()].sort((s,r)=>r.score-s.score||r.kills-s.kills||s.id-r.id);on.replaceChildren();const e=document.createElement("h2");e.textContent=`FFA ROOM ${Ro}`;const t=document.createElement("div");t.className="mp-score-head",t.textContent="PLAYER · SCORE · K / D · STREAK · PWR";const i=document.createElement("ol");i.className="mp-score-list";for(const s of n){const r=document.createElement("li"),o=document.createElement("i");o.style.background=`#${s.color.toString(16).padStart(6,"0")}`;const a=document.createElement("span");a.className="mp-score-name",a.textContent=s.id===Ke?`${s.name} (YOU)`:s.name;const l=document.createElement("span");l.textContent=String(s.score).padStart(6,"0");const c=document.createElement("span");c.textContent=`${s.kills} / ${s.deaths}`;const d=document.createElement("span");d.textContent=s.streak>0?`x${s.streak}`:"—";const f=document.createElement("span");f.className="mp-score-tokens";const u=[s.powerups.missile&&"M",s.powerups.supertank&&"S",s.powerups.bomber&&"B",s.powerups.artillery&&"A"].filter(Boolean).join("");f.textContent=u||"—",r.append(o,a,l,c,d,f),i.append(r)}on.append(e,t,i)}let ep=new Map,si=null,tp=null,ut=null,$a=null;function sr(n,e=Ao,t="silhouette"){const i=Ad(n,t),s=new Ut(i.faces,wd),r=co(i.edges,e),o=new cs;return o.add(s,r),{group:o,mesh:s,lines:r,rev:n.rev,grid:n,edgeStyle:t}}const Ss=[];let wr=1/0;function Aa(n,e,t=""){if(n.rev===e.rev&&n.grid===e||wr<=0)return;const i=performance.now(),s=Ad(e,n.edgeStyle);n.mesh.geometry.dispose(),n.lines.geometry.dispose(),n.mesh.geometry=s.faces,ud(n.lines,s.edges),n.rev=e.rev,n.grid=e,Pl++,wr-=performance.now()-i,wl&&(Ss.push({label:t,size:[e.size.x,e.size.y,e.size.z],ms:performance.now()-i,t:i}),Ss.length>300&&Ss.shift())}function _A(n){const e={x0:0,y0:0,z0:0,x1:n.x-1,y1:n.y-1,z1:n.z-1},t=Math.max(n.x,n.y,n.z);if(t<24)return[e];const i=Math.floor(t/2),s={...e},r={...e};return n.x===t?(s.x1=i-1,r.x0=i):n.y===t?(s.y1=i-1,r.y0=i):(s.z1=i-1,r.z0=i),[s,r]}function A0(n,e){let t=2166136261,i=!1;const s=n.size.x,r=n.size.y;for(let o=e.z0;o<=e.z1;o++)for(let a=e.y0;a<=e.y1;a++){const l=a*s+o*s*r;for(let c=e.x0;c<=e.x1;c++){const d=l+c;n.cells[d]&&(i=!0,t=Math.imul(t^d+1,16777619))}}return{sig:t|0,hasCells:i}}function MA(n,e,t,i){const s=bd(n,e,i),r=new Ut(s.faces,wd),o=co(s.edges,t),a=new cs;a.add(r,o);const l=A0(n,e);return a.visible=l.hasCells,{group:a,mesh:r,lines:o,bounds:e,sig:l.sig,edgeStyle:i}}function R0(n,e,t=!1,i="cells"){const s=new cs,r={x0:0,y0:0,z0:0,x1:n.size.x-1,y1:n.size.y-1,z1:n.size.z-1},o=(t?[r]:_A(n.size)).map(a=>{const l=MA(n,a,e,i);return s.add(l.group),l});return{group:s,chunks:o,rev:n.rev,grid:n}}function SA(n,e,t){Pl++,wl&&(Ss.push({label:n,size:[e.x1-e.x0+1,e.y1-e.y0+1,e.z1-e.z0+1],ms:performance.now()-t,t}),Ss.length>300&&Ss.shift())}function yA(n,e,t){if(wr<=0)return;const i=performance.now(),s=bd(e,n.bounds,n.edgeStyle);n.mesh.geometry.dispose(),n.lines.geometry.dispose(),n.mesh.geometry=s.faces,ud(n.lines,s.edges),wr-=performance.now()-i,SA(t,n.bounds,i)}function EA(n,e,t){if(!(n.rev===e.rev&&n.grid===e)){for(const i of n.chunks){if(wr<=0)return;const s=A0(e,i.bounds);i.group.visible=s.hasCells,s.sig!==i.sig&&(yA(i,e,t),i.sig=s.sig)}n.rev=e.rev,n.grid=e}}const pl=U.mode==="tdm"?Ya:Ao,rr=sr(fe.hull,pl),hn=sr(fe.turret,pl),np=new Map;function ip(n){let e=np.get(n);return e||(e=ft(n,2.4),np.set(n,e)),e}hn.group.position.set(fe.turretPivot.x,fe.turretPivot.y,fe.turretPivot.z);hn.group.rotation.order="YXZ";rr.group.add(hn.group);Qe.add(rr.group);let Pl=0;const Nu=new Map,C0=n=>n==="depot"?nA:n==="scan"||n==="beacon"?iA:M0,w0=n=>n==="rocks"?"cells":"silhouette";for(const n of U.structures){const e=R0(n.grid,C0(n.kind),n.indestructible===!0,w0(n.kind));e.group.position.set(n.x,0,n.z),Qe.add(e.group),Nu.set(n.id,e)}const P0=new Bn({color:0,side:ln}),Pd=ft(1931834,1.2);let ml=new Ut(new ht,P0),gl=jt(new Float32Array(6),Pd);ml.frustumCulled=!1;gl.frustumCulled=!1;Qe.add(ml,gl);let sp=-1,rp=0;const Ra=new Map,op=ft(3800939,1.4,{transparent:!0,opacity:.4}),ap=ft(16755251,2),TA=(()=>{const n=[],e=[0,.8,0],t=[[.62,.1,0],[0,.1,.62],[-.62,.1,0],[0,.1,-.62]];for(const i of t)n.push(e[0],e[1],e[2],i[0],i[1],i[2]);for(let i=0;i<t.length;i++){const s=t[i],r=t[(i+1)%t.length];n.push(s[0],s[1],s[2],r[0],r[1],r[2])}return new Float32Array(n)})(),Ca=new Map,yc=new Map,lp=ft(3800939,1.2,{transparent:!0,opacity:.6}),cp=ft(3531007,1.5,{transparent:!0,opacity:.55}),L0=ft(16726831,3.6,{transparent:!0,opacity:.8}),D0=new Bn({color:16726831,transparent:!0,opacity:.12,side:ln,depthWrite:!1,fog:!1}),Fu=jt(new Float32Array(6),L0),or=new Ut(new ht,D0);or.frustumCulled=!1;Qe.add(Fu,or);let up="",Ec=0;const I0=ft(16758861,2,{transparent:!0,opacity:.85,fog:!1}),z0=new Bn({color:16758861,transparent:!0,opacity:.02,side:ln,depthWrite:!1,fog:!1}),Hu=jt(new Float32Array(6),I0),ar=new Ut(new ht,z0);ar.frustumCulled=!1;Qe.add(Hu,ar);let dp="";const fp=n=>{const e=Math.sin(n*12.9898)*43758.5453;return e-Math.floor(e)},bA=ft(3800939,2.2,{transparent:!0,opacity:.5,fog:!1}),AA=ft(16729139,2.2,{transparent:!0,opacity:.5,fog:!1}),RA=ft(3800939,1.6,{transparent:!0,opacity:.3,fog:!1}),CA=ft(16729139,1.6,{transparent:!0,opacity:.3,fog:!1});for(const n of U.bases){const e=[];for(const r of n.stages){const o=r.radius;for(let a=0;a<48;a++){const l=a/48*Math.PI*2,c=(a+1)/48*Math.PI*2;e.push(r.x+Math.sin(l)*o,.08,r.z+Math.cos(l)*o,r.x+Math.sin(c)*o,.08,r.z+Math.cos(c)*o)}}const t=n.stages[n.stages.length-1];e.push(t.x,.08,t.z,t.x,12,t.z),e.push(t.x-1,12,t.z,t.x+1,12,t.z),e.push(t.x,12,t.z-1,t.x,12,t.z+1),Qe.add(jt(new Float32Array(e),n.team===0?bA:AA));const i=[],s=n.repairRadius;for(let r=0;r<32;r++){const o=r/32*Math.PI*2,a=(r+1)/32*Math.PI*2;i.push(n.repairX+Math.sin(o)*s,.07,n.repairZ+Math.cos(o)*s,n.repairX+Math.sin(a)*s,.07,n.repairZ+Math.cos(a)*s)}i.push(n.repairX-1.4,.09,n.repairZ,n.repairX+1.4,.09,n.repairZ,n.repairX,.09,n.repairZ-1.4,n.repairX,.09,n.repairZ+1.4),Qe.add(jt(new Float32Array(i),n.team===0?RA:CA))}let Mn=0;const Ui=new Float32Array(432),k0=ft(3531007,1.1,{transparent:!0,opacity:.5,fog:!1}),xl=jt(Ui,k0);xl.visible=!1;Qe.add(xl);let Tc=0;const oo=new Map,wa=new Map,Pa=new Map,wA=new Float32Array([-1.4,0,0,1.4,0,0,0,0,-1.4,0,0,1.4,-1.4,0,.8,0,.5,1.4,1.4,0,.8,0,.5,1.4,0,0,0,0,1,0]);let vi=null;const PA=(()=>{const n=[];for(let t=0;t<24;t++){const i=t/24*Math.PI*2,s=(t+1)/24*Math.PI*2;n.push(Math.sin(i)*2,0,Math.cos(i)*2,Math.sin(s)*2,0,Math.cos(s)*2)}return n.push(-2.8,0,0,2.8,0,0,0,0,-2.8,0,0,2.8),new Float32Array(n)})(),LA=ft(16729139,2.4,{transparent:!0,opacity:.9,fog:!1}),lr=jt(PA,LA);lr.visible=!1;Qe.add(lr);const DA=new Float32Array([-.35,.15,0,.35,.15,0,0,.15,-.35,0,.15,.35,0,.55,0,0,-.85,0]),IA=ft(16755251,2.2,{fog:!1}),La=new Map,zA=_s+To,kA=340,UA=(()=>{const n=[],e=(t,i,s,r)=>{for(let o=0;o<r;o++){const a=o/r*Math.PI*2,l=(o+1)/r*Math.PI*2;n.push(t+Math.sin(a)*s,0,i+Math.cos(a)*s,t+Math.sin(l)*s,0,i+Math.cos(l)*s)}};e(0,0,zA,48);for(let t=0;t<4;t++){const i=t/4*Math.PI*2;e(Math.sin(i)*_s,Math.cos(i)*_s,To,20)}return n.push(-3,0,0,3,0,0,0,0,-3,0,0,3),new Float32Array(n)})(),U0=ft(16755251,2.2,{transparent:!0,opacity:.9,fog:!1}),cr=jt(UA,U0);cr.visible=!1;Qe.add(cr);const qn={x:0,y:0,has:!1,click:!1,cancel:!1};rt.domElement.addEventListener("pointermove",n=>{qn.x=n.clientX/window.innerWidth*2-1,qn.y=-(n.clientY/window.innerHeight)*2+1,qn.has=!0});rt.domElement.addEventListener("pointerdown",n=>{n.button===0&&(qn.click=!0)});window.addEventListener("keydown",n=>{n.code==="Escape"&&(qn.cancel=!0)});let bc=!1;const hp=new Wx,pp=new Ue,NA=new Fi(new N(0,1,0),0),Ac=new N;let Co=!1;window.addEventListener("keydown",n=>{n.code==="KeyX"&&(Co=!Co)});const mp=new Float32Array(4096),vl=jt(new Float32Array(6),ft(16729139,1,{transparent:!0,opacity:.7}));vl.visible=!1;Qe.add(vl);const N0=ft(1931834,.9,{transparent:!0,opacity:.5}),Ft=new Float32Array(18),Za=jt(Ft,N0);Qe.add(Za);const yt=db();yt.selfDestructButton.addEventListener("click",_b);let gp=-1e9;const js=[];let xp=!1;const Ni=[],vp=Math.ceil(tb/1e3*60);function F0(){if(!fe.alive)return null;const n=U.threats.get(Ke);if(!n||n.from===Ke)return null;const e=U.tick-n.tick;if(e<0||e>vp)return null;const t=U.lastHitSource.get(Ke);if(t!=="shell"&&t!=="missile"&&t!=="bomb")return null;const i=U.tanks.find(a=>a.id===n.from),s=U.awareness.get(Ke)?.get(n.from),r=i?.x??s?.x,o=i?.z??s?.z;return r===void 0||o===void 0?null:{angle:rb(r-fe.x,o-fe.z,Rd(fe.heading,fe.turretYaw)),progress:e/vp}}const H0="vectorzone-scores";function FA(){try{return JSON.parse(localStorage.getItem(H0)??"[]")}catch{return[]}}function HA(){const n=$n[Ae.palette%$n.length],e=document.createElement("div");if(e.id="gameover",Ze&&U.mode==="tdm"){const r=U.teamScores[0],o=U.teamScores[1],a=U.matchWinner!==null,l=a?U.matchWinner:r>o?0:o>r?1:-1;e.style.color=l===1?"#ff4433":"#39ff6b";const c=document.createElement("h1");c.textContent=a?`${l===0?"GREEN":"RED"} CAPTURED ${l===0?"RED":"GREEN"} BASE`:l===0?"GREEN TEAM WINS":l===1?"RED TEAM WINS":"DRAW";const d=document.createElement("p");if(d.className="final",d.textContent=`GREEN ${r} · RED ${o}`,e.append(c,d),di==="host"){const f=document.createElement("button");f.type="button",f.textContent="REMATCH",f.onclick=()=>Ze?.rematch(),e.append(f)}else{const f=document.createElement("p");f.className="hint",f.textContent="WAITING FOR HOST TO REMATCH",e.append(f)}document.body.append(e);return}if(Ze){const r=[...Nn.values()].sort((c,d)=>d.score-c.score||d.kills-c.kills||c.id-d.id),o=document.createElement("h1");o.textContent="MATCH COMPLETE",e.append(o);const a=document.createElement("table"),l=document.createElement("tr");for(const c of["PLAYER","SCORE","K / D","STREAK"]){const d=document.createElement("th");d.textContent=c,l.append(d)}a.append(l);for(const c of r){const d=document.createElement("tr");c.id===Ke&&(d.className="me");const f=document.createElement("td");f.textContent=c.id===Ke?`${c.name} (YOU)`:c.name;const u=document.createElement("td");u.textContent=String(c.score).padStart(6,"0");const p=document.createElement("td");p.textContent=`${c.kills} / ${c.deaths}`;const g=document.createElement("td");g.textContent=c.streak>0?`x${c.streak}`:"—",d.append(f,u,p,g),a.append(d)}if(e.append(a),di==="host"){const c=document.createElement("button");c.type="button",c.textContent="REMATCH",c.onclick=()=>Ze?.rematch(),e.append(c)}else{const c=document.createElement("p");c.className="hint",c.textContent="WAITING FOR HOST TO REMATCH",e.append(c)}document.body.append(e);return}if(U.mode==="tdm"){const r=U.teamScores[0],o=U.teamScores[1],a=U.matchWinner!==null,l=a?U.matchWinner:r>o?0:o>r?1:-1;e.style.color=l===1?"#ff4433":"#39ff6b";const c=a?`${l===0?"GREEN":"RED"} CAPTURED ${l===0?"RED":"GREEN"} BASE`:l===0?"GREEN TEAM WINS":l===1?"RED TEAM WINS":"DRAW";e.innerHTML=`<h1>${c}</h1><p class="final"><span style="color:#39ff6b">GREEN ${r}</span> · <span style="color:#ff4433">RED ${o}</span></p><p class="hint">PRESS R TO RESTART</p>`,document.body.append(e);return}const t=FA();t.push({score:U.score,date:new Date().toISOString().slice(0,10)}),t.sort((r,o)=>o.score-r.score);const i=t.slice(0,5);try{localStorage.setItem(H0,JSON.stringify(i))}catch{}e.style.color=n.hud;const s=U.lives<=0?"GAME OVER":"MATCH COMPLETE";e.innerHTML=`<h1>${s}</h1><p class="final">SCORE ${String(U.score).padStart(6,"0")}</p><table><tr><th>#</th><th>SCORE</th><th>DATE</th></tr>`+i.map((r,o)=>`<tr${r.score===U.score&&r.date===new Date().toISOString().slice(0,10)?' class="me"':""}><td>${o+1}</td><td>${String(r.score).padStart(6,"0")}</td><td>${r.date}</td></tr>`).join("")+'</table><p class="hint">PRESS R TO RESTART</p>',document.body.append(e)}window.addEventListener("keydown",n=>{n.code!=="KeyR"||U.phase!=="over"||(Ze?di==="host"&&Ze.rematch():location.reload())});function OA(){const n=[0,0,2.2,0,0,-1.6,0,0,2.2,-.45,0,1.2,0,0,2.2,.45,0,1.2,0,0,2.2,0,.45,1.2,0,0,2.2,0,-.45,1.2,-.45,0,1.2,-.9,0,.2,.45,0,1.2,.9,0,.2,0,.45,1.2,0,.9,.2,0,-.45,1.2,0,-.9,.2,-.9,0,.2,-.9,0,-.7,.9,0,.2,.9,0,-.7,0,.9,.2,0,.9,-.7,0,-.9,.2,0,-.9,-.7,0,0,-1.6,0,0,-2.6],e=new ht;return e.setAttribute("position",new lt(n,3)),e}const O0=new od(.28,1.4,4);O0.rotateX(Math.PI/2);function BA(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d");e.clearRect(0,0,64,64),e.strokeStyle="#ffaa33",e.lineWidth=5,e.beginPath(),e.moveTo(32,5),e.lineTo(59,32),e.lineTo(32,59),e.lineTo(5,32),e.closePath(),e.stroke(),e.fillStyle="#fff3c4",e.fillRect(27,27,10,10);const t=new Nx(n);return t.colorSpace=An,t}const GA=new jp({map:BA(),transparent:!0,fog:!1,depthWrite:!1,blending:go});function VA(){const n=[0,0,-2.4,0,0,2.4,0,.25,1.5,0,.25,2.1,-3.2,0,.2,3.2,0,.2,-3.2,0,.2,-3.2,.3,0,3.2,0,.2,3.2,.3,0,-1.2,0,-2.1,1.2,0,-2.1,0,0,-2.2,0,.9,-2.3,0,.9,-2.3,0,.5,-1.7],e=new ht;return e.setAttribute("position",new lt(n,3)),e}const Da=new N(0,fe.turret.size.y*he+.25,-.9),_p=new As().setFromAxisAngle(new N(0,1,0),Math.PI);vb();window.addEventListener("pointerdown",()=>qt.unlock(),{passive:!0});window.addEventListener("keydown",()=>qt.unlock());document.addEventListener("click",n=>{n.target instanceof Element&&n.target.closest("button")&&qt.ui("click")});document.addEventListener("pointerover",n=>{const e=n.target instanceof Element?n.target.closest("button"):null;e&&!e.disabled&&qt.ui("hover")},{passive:!0});document.addEventListener("change",n=>{n.target instanceof HTMLSelectElement&&qt.ui("select")});document.addEventListener("visibilitychange",()=>qt.setHidden(document.hidden));const qi=document.createElement("div");qi.id="touch-controls";qi.hidden=!0;const Ou=Rt.get("touch")==="1"||window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0,B0=[];let Bu=null;const Mp=n=>{const e=document.createElement("div");e.className=`touch-stick touch-${n}`;const t=document.createElement("div");t.className="touch-knob",e.append(t);let i=!1,s=-1;const r=l=>{const c=e.getBoundingClientRect(),d=Math.max(1,c.width/2);let f=(l.clientX-(c.left+d))/d,u=(l.clientY-(c.top+d))/d;const p=Math.hypot(f,u);p>1&&(f/=p,u/=p);const g=.12;f=Math.abs(f)<g?0:f,u=Math.abs(u)<g?0:u,t.style.transform=`translate(${f*d*.55}px, ${u*d*.55}px)`,Ma(n==="drive"?{throttle:-u,turn:-f}:{turretYaw:-f,gunPitch:-u})},o=()=>{i=!1,s=-1,t.style.transform="translate(0, 0)",Ma(n==="drive"?{throttle:0,turn:0}:{turretYaw:0,gunPitch:0})};e.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),i=!0,s=l.pointerId;try{e.setPointerCapture(l.pointerId)}catch{}r(l)}),e.addEventListener("pointermove",l=>{!i||l.pointerId!==s||(l.preventDefault(),r(l))});const a=l=>{l.pointerId===s&&(l.preventDefault(),o())};return e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("lostpointercapture",a),e},Gu=(n,e,t,i)=>{const s=document.createElement("button");s.type="button",s.textContent=n,s.className=e,s.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation();try{s.setPointerCapture(o.pointerId)}catch{}t()});const r=o=>{o.preventDefault(),o.stopPropagation(),i()};return s.addEventListener("pointerup",r),s.addEventListener("pointercancel",r),s.addEventListener("lostpointercapture",r),s},eo=(n,e,t="")=>Gu(n,t,()=>window.dispatchEvent(new KeyboardEvent("keydown",{code:e,bubbles:!0})),()=>window.dispatchEvent(new KeyboardEvent("keyup",{code:e,bubbles:!0})));if(Ou){document.body.classList.add("touch");const n=Mp("drive"),e=Mp("aim"),t=document.createElement("div");t.className="touch-powerups";const i=["MISSILE","SUPER","BOMBER","ARTY"];for(let p=1;p<=4;p++){const g=eo(i[p-1],`Digit${p}`,"touch-power");g.title=`${p}: ${i[p-1]}`,B0.push(g),t.append(g)}const s=document.createElement("div");s.className="touch-cluster",s.append(t,n);const r=Gu("FIRE","touch-fire",()=>Sa("fire",!0),()=>Sa("fire",!1)),o=Gu("DEPLOY","touch-deploy",()=>Sa("deploy",!0),()=>Sa("deploy",!1));Bu=o;const a=eo("VIEW","KeyC","touch-view"),l=document.createElement("div");l.className="touch-action-row",l.append(o,a);const c=document.createElement("button");c.type="button",c.className="touch-fullscreen",c.textContent="⛶",c.title="Fullscreen",typeof document.documentElement.requestFullscreen!="function"?(c.textContent="HOME",c.title="Add to Home Screen for fullscreen",c.onclick=()=>yt.alert("ADD TO HOME SCREEN FOR FULLSCREEN")):c.onclick=()=>{if(document.fullscreenElement){document.exitFullscreen?.();return}document.documentElement.requestFullscreen?.({navigationUI:"hide"}).then(()=>{screen.orientation?.lock?.("landscape").catch(()=>{})}).catch(()=>{})};const d=document.createElement("div");d.className="touch-orders",d.hidden=U.mode!=="tdm",d.append(eo("FOLLOW","KeyF","touch-order"),eo("CAPTURE","KeyG","touch-order"),eo("DEFEND","KeyH","touch-order"));const f=document.createElement("div");f.className="touch-cluster",f.append(c,l,r,e),qi.append(s,d,f),document.body.append(qi);const u=document.createElement("div");u.id="rotate-hint",u.textContent="ROTATE TO LANDSCAPE",document.body.append(u)}const bn=Lb(Qe);let Qs=bn.makeGrid($n[0].gridCenter,$n[0].grid);Qe.add(Qs);const kt=new Mb(1024,!1);Qe.add(kt.object);let Rc=0;const ai=Pb(rt,Qe,Ve),Re={tracer:[.6,1,.7],spark:[.2,.9,.4],hazard:[1,.35,.1],scorch:[.45,.22,.08],smoke:[.1,.35,.16]},ja=new $T;let Sp=Ae.map,yp=Ae.mode,Ep=Ae.ability,It=!1,Tp=null;function Ld(n){if(n.map!==Sp){Sp=n.map,xr(n),location.reload();return}if(n.mode!==yp){yp=n.mode,xr(n),location.reload();return}if(n.ability!==Ep){Ep=n.ability,!It&&br.includes(n.ability)&&U.abilities.set(0,Ar(n.ability)),xr(n);return}const e=$n[n.palette%$n.length];qt.setVolumes(n.volMaster,n.volSfx),Ve.fov=n.fov,Ve.updateProjectionMatrix(),rt.setPixelRatio(Math.min(window.devicePixelRatio,2)*n.res),rt.setSize(window.innerWidth,window.innerHeight),ai.resize(window.innerWidth,window.innerHeight);const t=rt.getDrawingBufferSize(new Ue);hm(t.x,t.y,rt.getPixelRatio()),Ao.color.setHex(e.world),M0.color.setHex(e.world),S0.color.setHex(e.world),Pd.color.setHex(e.rubble),N0.color.setHex(e.dim),bn.mountainMat.color.setHex(e.dim),bn.volcanoMat.color.setHex(e.dim),bn.moonMat.color.setHex(e.moon),bn.setSky(e.skyTop,e.skyHorizon),bn.groundMat.color.setHex(e.ground),bn.mountainFaceMat.color.setHex(e.mountain),bn.volcanoFaceMat.color.setHex(e.volcano),so.color.setHex(e.skyHorizon),Qe.background.setHex(e.skyTop),Qe.remove(Qs),Qs.geometry.dispose(),Qs.material.dispose(),Qs=bn.makeGrid(e.gridCenter,e.grid),Qe.add(Qs);const i=new $e(e.world);Re.tracer=[i.r*.7+.2,i.g*.7+.2,i.b*.7+.2],Re.spark=[i.r*.4,i.g*.9,i.b*.5],Re.hazard=e.hazard,Re.scorch=[e.hazard[0]*.45,e.hazard[1]*.45,e.hazard[2]*.45];const s=new $e(e.dim);Re.smoke=[s.r*.6,s.g*.6,s.b*.6],po.style.color=e.hud,po.style.textShadow=`0 0 6px ${e.hud}99`,document.getElementById("alerts").style.color=e.hud,ai.bloom.strength=n.bloom;const r=ai.crt.uniforms;r.uScan.value=.22*n.crt,r.uVignette.value=.6*n.crt,r.uBarrel.value=.06*n.crt,r.uPersist.value=n.safe?0:.3*n.crt,r.uRoll.value=n.safe?0:.08*n.crt,r.uSafe.value=n.safe?1:0,wd.visible=!n.wireframe,P0.visible=!n.wireframe,!n.mouseAim&&!(zt&&n.director&&!n.directorFirstPerson)&&document.pointerLockElement&&document.exitPointerLock(),po.style.display=n.showUi&&n.devMode?"":"none",Co=n.devMode,wl=n.devMode||Rt.get("perf")==="1",G0()}const Pr=document.createElement("button");Pr.id="options-toggle";Pr.textContent="OPTIONS";const _l=Ub(Ae,$n.map(n=>n.label),Ld);Pr.onclick=()=>_l.classList.toggle("open");document.body.append(Pr,_l);Ld(Ae);let wo=!1,Vu=!1;const st={active:!1,pos:new N,yaw:0,pitch:0,keys:new Set,dragging:!1},WA=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight"]);let Ml=0,Po=0,Ja=!1;const bp=.0022,Ia=.6;function XA(){st.active=!0,st.pos.copy(Ve.position);const n=new Qn().setFromQuaternion(Ve.quaternion,"YXZ");st.yaw=n.y,st.pitch=n.x}function qA(n){st.active||XA();const e=(st.keys.has("ShiftLeft")||st.keys.has("ShiftRight")?70:22)*n,t=new As().setFromEuler(new Qn(st.pitch,st.yaw,0,"YXZ")),i=new N(0,0,-1).applyQuaternion(t).normalize(),s=new N(1,0,0).applyAxisAngle(new N(0,1,0),st.yaw);st.keys.has("KeyW")&&st.pos.addScaledVector(i,e),st.keys.has("KeyS")&&st.pos.addScaledVector(i,-e),st.keys.has("KeyD")&&st.pos.addScaledVector(s,e),st.keys.has("KeyA")&&st.pos.addScaledVector(s,-e),st.keys.has("KeyE")&&(st.pos.y+=e),st.keys.has("KeyQ")&&(st.pos.y-=e),Ve.position.copy(st.pos),Ve.quaternion.copy(t)}function Ap(n){const e=n.heading+n.turretYaw,t=Math.cos(n.gunPitch);Ve.position.set(n.x-Math.sin(e)*12.5,3.8,n.z-Math.cos(e)*12.5),Ve.lookAt(Ve.position.x+Math.sin(e)*t,Ve.position.y+Math.sin(n.gunPitch),Ve.position.z+Math.cos(e)*t)}function G0(){const n=Ae.showUi;yt.canvas&&(yt.canvas.style.display=n?"":"none");const e=document.getElementById("alerts");e&&(e.style.display=n?"":"none"),yt.selfDestructButton&&(yt.selfDestructButton.style.display=n?"":"none"),typeof Pr<"u"&&(Pr.style.display=n?"":"none"),typeof _l<"u"&&!n&&_l.classList.remove("open"),typeof qi<"u"&&(qi.hidden=!n||!It||U.phase==="over"),po.style.display=n&&Ae.devMode?"":"none"}function V0(){const n=document.getElementById("setting-director"),e=document.getElementById("setting-director-first"),t=document.getElementById("setting-ui");n&&(n.checked=Ae.director),e&&(e.checked=Ae.directorFirstPerson),t&&(t.checked=Ae.showUi)}function YA(){Ae.showUi=!Ae.showUi,xr(Ae),V0(),G0()}function KA(){!zt||!Ae.director||(Ae.directorFirstPerson=!Ae.directorFirstPerson,xr(Ae),V0(),Ae.directorFirstPerson&&document.pointerLockElement&&document.exitPointerLock())}function $A(n){const t=n.target?.tagName;return t==="INPUT"||t==="SELECT"||t==="TEXTAREA"}window.addEventListener("keydown",n=>{if(!$A(n)){if(n.code==="KeyU"){YA();return}if(n.code==="KeyV"){KA();return}zt&&Ae.director&&!Ae.directorFirstPerson&&WA.has(n.code)&&(st.keys.add(n.code),n.preventDefault())}});window.addEventListener("keyup",n=>{st.keys.delete(n.code)});window.addEventListener("blur",()=>st.keys.clear());rt.domElement.addEventListener("click",()=>{if(zt){if(!Ae.director||Ae.directorFirstPerson)return;rt.domElement.requestPointerLock?.();return}!Ae.mouseAim||!It||U.artilleryAim!==null||U.bomber?.playerControlled||rt.domElement.requestPointerLock?.()});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===rt.domElement&&(Ml=fe.heading+fe.turretYaw,Po=fe.gunPitch,Ja=!0)});document.addEventListener("mousemove",n=>{!Ae.mouseAim||zt||document.pointerLockElement===rt.domElement&&(Ml-=n.movementX*bp,Po=Math.max(_m,Math.min(Mm,Po-n.movementY*bp)))});rt.domElement.addEventListener("pointerdown",n=>{if(!(!zt||!Ae.director||Ae.directorFirstPerson)){st.dragging=!0;try{rt.domElement.setPointerCapture(n.pointerId)}catch{}}});window.addEventListener("pointerup",()=>{st.dragging=!1});rt.domElement.addEventListener("pointermove",n=>{if(!zt||!Ae.director||Ae.directorFirstPerson||!st.dragging||document.pointerLockElement===rt.domElement)return;const e=.0025;st.yaw-=n.movementX*e,st.pitch=Math.max(-1.5,Math.min(1.5,st.pitch-n.movementY*e))});document.addEventListener("mousemove",n=>{if(!zt||!Ae.director||Ae.directorFirstPerson||document.pointerLockElement!==rt.domElement)return;const e=.0022;st.yaw-=n.movementX*e,st.pitch=Math.max(-1.5,Math.min(1.5,st.pitch-n.movementY*e))});const W0="vectorzone-radar-range";let xs=eb;try{const n=Number(localStorage.getItem(W0));ho.some(e=>e===n)&&(xs=n)}catch{}function Wu(n){const e=nb(xs,n);if(e!==xs){xs=e;try{localStorage.setItem(W0,String(xs))}catch{}}}window.addEventListener("wheel",n=>{!It||n.ctrlKey||n.metaKey||n.deltaY===0||(n.preventDefault(),Wu(n.deltaY<0))},{passive:!1});window.addEventListener("keydown",n=>{It&&(n.code==="BracketLeft"?Wu(!1):n.code==="BracketRight"&&Wu(!0))});window.addEventListener("keydown",n=>{n.code==="KeyC"&&(U.bomber?.playerControlled?Vu=!Vu:wo=!wo),!fe.alive&&(n.code==="ArrowLeft"||n.code==="ArrowRight")&&(si=Gb(_0(U.tanks,Ke),si,n.code==="ArrowRight"?1:-1))});function Cc(n,e,t){for(let i=0;i<16;i++){const s=i/16*Math.PI*2;kt.spawn(n+Math.sin(s)*t,.02,e+Math.cos(s)*t,0,0,0,20,Re.scorch[0],Re.scorch[1],Re.scorch[2],.5,Math.cos(s),0,-Math.sin(s))}}const Qa={cam:null},X0=4e3,mo=[];function ZA(n){mo.push(n),mo.length>X0&&mo.shift()}const jA={samples:mo,limit:X0,reset:()=>{mo.length=0}};window.__vz={world:U,renderer:rt,debug:Qa,perf:jA,hud:yt,audio:qt,get radarRange(){return xs},get threatBearing(){return F0()},get killfeed(){return Ni},get mpShellOffsets(){return Js},get mpPrediction(){return Ht},get mpAuthTank(){return fl},get chase(){return wo},get mpSession(){return Ze},get mpPlayers(){return Nn},get enemyBodies(){return oo},get rebuildLog(){return Ss},aa:ja,camera:Ve,turretObj:hn.group,step:(n,e)=>{for(let t=0;t<e;t++)p0(U,n)},get rebuilds(){return Pl},get spectatorId(){return si},get deathStage(){return ut?.stage??null},get deathLabel(){return $a},post:ai,scene:Qe,command:g0,sample:n=>{const t=rt.getDrawingBufferSize(new Ue),i=Math.floor(t.x/2-96/2),s=Math.floor(t.y/2-96/2);if(n){ai.composer.renderToScreen=!1,ai.composer.render();const a=new Uint8Array(9216*4);return rt.readRenderTargetPixels(ai.composer.readBuffer,i,s,96,96,a),ai.composer.renderToScreen=!0,Rp(a,96)}const r=new wn(t.x,t.y,{type:Jn});rt.setRenderTarget(r),rt.render(Qe,Ve);const o=new Uint8Array(9216*4);return rt.readRenderTargetPixels(r,i,s,96,96,o),rt.setRenderTarget(null),r.dispose(),Rp(o,96)}};function Rp(n,e){let t=0;const i=[0,0,0],s=new Array(e).fill(0);for(let a=0;a<e;a++)for(let l=0;l<e;l++){const c=(a*e+l)*4,d=n[c]+n[c+1]+n[c+2];s[a]+=d,d>60&&(t++,i[0]+=n[c],i[1]+=n[c+1],i[2]+=n[c+2])}t&&(i[0]/=t,i[1]/=t,i[2]/=t);const r=s.reduce((a,l)=>a+l,0)/e,o=s.reduce((a,l)=>a+(l-r)*(l-r),0)/e;return{lit:t,mean:i.map(a=>Math.round(a)),rowVar:Math.round(o)}}let Si=0,Lo=performance.now(),wc=0,za=0,Cp=0;const Xu=Nb(Ae,Ld,()=>{qt.unlock(),qt.ui("start"),It=!0,bo(),Si=0,Lo=performance.now(),Xu.remove()});if(zt)It=!0,bo(),Si=0,Lo=performance.now(),Xu.remove();else if(!E0)document.body.append(Xu);else{const n=document.createElement("div");n.id="mp-connect",n.style.cssText=["position:fixed","inset:0","z-index:20","display:flex","align-items:center","justify-content:center","background:rgba(0,0,0,0.82)","color:#39ff6b","font:bold 15px monospace","letter-spacing:2px","text-align:center","padding:24px","text-shadow:0 0 10px rgba(57,255,107,0.55)"].join(";"),document.body.append(n),on=document.createElement("div"),on.id="mp-scoreboard",on.hidden=!0,document.body.append(on),window.addEventListener("keydown",i=>{i.code==="Tab"&&(i.preventDefault(),Ka=!0,on&&(on.hidden=!It))}),window.addEventListener("keyup",i=>{i.code==="Tab"&&(i.preventDefault(),Ka=!1,on&&(on.hidden=!0))}),window.addEventListener("blur",()=>{Ka=!1,on&&(on.hidden=!0)});const e=(i,s="")=>{os=i,n.replaceChildren();const r=document.createElement("div");r.className="mp-lobby";const o=document.createElement("h2");o.textContent=`ROOM ${Ro}`;const a=document.createElement("p");a.className="mp-lobby-sub";const l=i?.mode??hs,c=i?.map??ms,d=i?.ability??gs,f=i?.capacity??ps;a.textContent=`${f} PLAYER ${l.toUpperCase()} · ${c.toUpperCase()} · ${d.toUpperCase()}`;const u=document.createElement("ul");if(u.className="mp-lobby-list",i?.players.length)for(const x of i.players){const m=document.createElement("li"),S=document.createElement("i");S.style.background=`#${x.color.toString(16).padStart(6,"0")}`;const M=document.createElement("span");M.textContent=x.id===Ke?`${x.name} (YOU)`:x.name;const _=document.createElement("span");_.className="mp-ready-mark",_.textContent=i.ready.includes(x.id)?"READY":"—",m.append(S,M,_),u.append(m)}else{const x=document.createElement("li");x.textContent=s||"WAITING FOR PLAYERS",u.append(x)}const p=document.createElement("p");p.className="mp-lobby-status",p.textContent="CONNECTING…",ri=p;const g=document.createElement("div");if(g.className="mp-lobby-ready",i&&i.players.some(x=>x.id===Ke)){const x=i.ready.includes(Ke),m=document.createElement("button");m.type="button",m.textContent=x?"CANCEL READY":"READY",m.onclick=()=>Ze?.setReady(!x),g.append(m)}const v=()=>{const x=document.createElement("div");x.className="mp-lobby-qr";const m=document.createElement("img");m.width=190,m.height=190,m.alt="BUILDING QR…",m.className="mp-qr-loading",Sn=m;const S=document.createElement("p");S.className="mp-qr-note",S.textContent="SCAN TO JOIN",Rn=S;const M=document.createElement("input");M.type="text",M.readOnly=!0,M.className="mp-qr-link",M.placeholder="BUILDING JOIN LINK…",M.value=Ms,ku=M;const _=document.createElement("div");_.className="mp-qr-actions";const A=document.createElement("button");A.type="button",A.textContent="COPY QR",A.onclick=()=>{gA()};const R=document.createElement("button");return R.type="button",R.textContent="COPY LINK",R.onclick=()=>{xA()},_.append(A,R),x.append(m,S,M,_),x};if(di==="host"){const x=document.createElement("div");x.className="mp-host-settings";const m=document.createElement("p");m.className="mp-qr-note",m.textContent="HOST SETTINGS",x.append(m);const S=document.createElement("div");S.className="mp-host-setting-row";const M=(Q,$,k)=>{const P=document.createElement("label"),O=document.createElement("span");O.textContent=Q;const W=document.createElement("select");for(const[ie,xe]of $){const we=document.createElement("option");we.value=ie,we.textContent=xe,W.append(we)}return W.value=k,P.append(O,W),S.append(P),W},_=M("MODE",[["ffa","FFA"],["tdm","TDM"]],i?.mode??hs),A=M("MAP",[["battleground","BATTLEGROUND"],["classic","FOREST"],["maze","MAZE"]],i?.map??ms),R=M("ABILITY",[["mines","MINES"],["caltrops","CALTROPS"],["scanner","SCANNER"],["shield","SHIELD"]],i?.ability??gs),w=Math.max(2,i?.players.length??2),D=M("PLAYERS",Array.from({length:9-w},(Q,$)=>{const k=$+w;return[String(k),String(k)]}),String(Math.max(w,i?.capacity??ps))),T=document.createElement("button");T.type="button",T.textContent="APPLY & RESTART LOBBY",T.onclick=()=>{Ze?.rehost({mode:_.value==="tdm"?"tdm":"ffa",map:A.value==="maze"?"maze":A.value==="classic"?"classic":"battleground",ability:R.value,players:Number(D.value)})};const E=document.createElement("p");E.className="mp-qr-note",E.textContent="Changing settings restarts the lobby and clears ready state.",x.append(S,T,E);const z=document.createElement("div");z.className="mp-lobby-code";const H=document.createElement("p");H.className="mp-qr-note",H.textContent="SHARE THIS CODE · KEEP THIS TAB ACTIVE";const Y=document.createElement("input");Y.type="text",Y.readOnly=!0,Y.className="mp-online-code",Y.value=Zn;const K=document.createElement("button");K.type="button",K.textContent="COPY CODE",K.onclick=()=>{navigator.clipboard.writeText(Zn).then(()=>{H.textContent="JOIN CODE COPIED"}).catch(()=>{Y.select()})},z.append(H,Y,K),r.append(o,a,u,x,g,z,v(),p),mA()}else r.append(o,a,u,g,p);n.append(r),b0()};e(null,`CONNECTING TO ${Ro}…`);const t=i=>{Ze=i,i.onWelcome=s=>{Iu=!1,Ke=s,fe=U.tanks.find(r=>r.id===s)??U.tanks[0],e(Ze?.lobby??null,"CONNECTED")},i.onLobby=s=>{if(di==="join"&&(s.mode!==hs||s.map!==ms||s.ability!==gs||s.capacity!==ps)){const a=new URL(window.location.href);a.searchParams.set("players",String(s.capacity)),a.searchParams.set("mode",s.mode),a.searchParams.set("map",s.map),a.searchParams.set("ability",s.ability),setTimeout(()=>window.location.assign(a.toString()),120);return}const r=new Set(s.players.map(a=>a.id));if(ba){for(const a of r)ba.has(a)||qt.ui("join");for(const a of ba)r.has(a)||qt.ui("leave")}ba=r;const o=new Set(s.ready);for(const a of o)Kh.has(a)||qt.ui("ready");Kh=o,e(s)},i.onStarted=()=>{os=null,ri=null,qt.unlock(),qt.ui("start"),It=!0,bo(),Si=0,Lo=performance.now(),n.remove()},i.onRematch=()=>{setTimeout(()=>window.location.reload(),300)},i.onRehost=s=>{const r=new URL(window.location.href);r.searchParams.set("players",String(s.players)),r.searchParams.set("mode",s.mode),r.searchParams.set("map",s.map),r.searchParams.set("ability",s.ability),window.location.assign(r.toString())},i.onError=s=>{n.isConnected||document.body.append(n),n.replaceChildren();const r=document.createElement("div");r.className="mp-lobby",r.textContent=`MULTIPLAYER ERROR: ${s}`,n.append(r)},i.onClose=s=>{s&&(Iu=!0,Ht=null,It=!1,n.isConnected||document.body.append(n),e(null,"CONNECTION LOST"),ri&&(ri.textContent="RECONNECTING…"))}};{n.replaceChildren();const i=document.createElement("div");i.className="mp-lobby",i.textContent=di==="host"?"STARTING ONLINE ROOM…":`CONNECTING TO ${Zn}…`,n.append(i),wp(async()=>{const{HostSession:s,PeerClient:r}=await import("./webrtc-DGXsk6L1.js");return{HostSession:s,PeerClient:r}},[],import.meta.url).then(({HostSession:s,PeerClient:r})=>{const o={code:Zn,name:uA,players:ps,map:ms,ability:gs,mode:hs,seed:T0,relayOnly:Rt.get("relay")==="1",turn:cA,token:dA};t(di==="host"?new s(o):new r(o))}).catch(()=>{n.replaceChildren();const s=document.createElement("div");s.className="mp-lobby",s.textContent="ONLINE MULTIPLAYER UNAVAILABLE",n.append(s)})}}function q0(n){requestAnimationFrame(q0);const e=performance.now(),t=Math.min((n-Lo)/1e3,.25);Lo=n,Si+=t,(!zt||!Ae.director)&&st.active&&(st.active=!1,st.keys.clear());let i=g0(t);if(zt){const h=i.aiOrder,I=U.tanks.find(L=>L.id===Ke);I?.alive&&Yh?i=Wm(U,Yh,I):i={...Oi(),firePressed:!0},h&&(i.aiOrder=h)}if(fe.alive||(Ja=!1),Ae.mouseAim&&!zt&&It&&fe.alive&&!U.artilleryAim&&!U.bomber?.playerControlled&&document.pointerLockElement===rt.domElement){Ja||(Ml=fe.heading+fe.turretYaw,Po=fe.gunPitch,Ja=!0);const h=hl(Ml,fe.heading+fe.turretYaw),I=Po-fe.gunPitch;i.turretYaw=Math.max(-Ia,Math.min(Ia,h*2.6)),i.gunPitch=Math.max(-Ia,Math.min(Ia,I*2.6))}if(document.pointerLockElement===rt.domElement&&(U.artilleryAim!==null||U.bomber?.playerControlled||U.phase==="over")&&document.exitPointerLock(),di==="host"&&It&&(document.hidden?Sc=!0:Sc&&(Sc=!1,yt.alert("HOST TAB WAS BACKGROUNDED — GUESTS MAY HAVE LAGGED"))),qi&&(qi.hidden=!Ae.showUi||!It||U.phase==="over"),Ou){const h=Ze?kn?.powerups:U.powerups;if(h){const L=[h.missile,h.supertank,h.bomber,h.artillery];B0.forEach((V,q)=>{V.disabled=!L[q],V.classList.toggle("ready",L[q])})}const I=U.abilities.get(Ke);Bu&&(Bu.textContent=I?`DEPLOY ${I.charges}`:"DEPLOY")}Ze&&!It&&b0(),Ze&&on&&Ka&&It&&(on.hidden=!1,vA()),It&&U.artilleryAim&&bc&&(pp.set(qn.x,qn.y),hp.setFromCamera(pp,Ve),hp.ray.intersectPlane(NA,Ac)&&(i.artilleryAim={x:Ac.x,z:Ac.z}),qn.click&&(i.artilleryFire=!0),qn.cancel&&(i.artilleryCancel=!0));const s=[];let r=0,o=0;if(Ze){if(It){const h=Ze.consume();if(h){ep=Ob(U,h.snapshot,{previous:h.previous,alpha:h.alpha,localTankId:Ke}),Nn=new Map(h.snapshot.players.map(re=>[re.id,re])),kn=Nn.get(Ke)??null;const I=kn?.color;U.mode==="tdm"?pl.color.setHex(fe.team===0?3800939:16729139):I!==void 0&&pl.color.setHex(I),U.artilleryAim=kn?.artilleryAim??null,U.artilleryWatchUntil=kn?.artilleryWatchUntil??0;const L=h.snapshot.tanks.find(re=>re.id===Ke);fl=L??null;const V=U.artilleryAim!==null||U.tick<U.artilleryWatchUntil;if(!L||!L.alive||V||U.bomber?.playerControlled===!0)Ht=null;else if(Ht?h.snapshot.tick!==$h&&pA(Ht,L):Uu(L),$h=h.snapshot.tick,Ht){for(ro=Math.min(ro+t,an*4);ro>=an;){const re={...fe,...Ht};Tm(re,i,an,U.arenaHalf),Ht.x=re.x,Ht.z=re.z,Ht.heading=re.heading,Ht.speed=re.speed,Ht.turretYaw=re.turretYaw,Ht.gunPitch=re.gunPitch,ro-=an}fe.x=Ht.x,fe.z=Ht.z,fe.heading=Ht.heading,fe.speed=Ht.speed,fe.turretYaw=Ht.turretYaw,fe.gunPitch=Ht.gunPitch}const q=new Set(U.shells.map(re=>re.id));for(const re of Js.keys())q.has(re)||Js.delete(re);for(const re of U.shells)if(re.owner===Ke&&!Js.has(re.id)){const se=fA();se&&Js.set(re.id,se)}s.push(...h.events),o=1}}It&&Ze.connected&&(i.aimDir=Eu(fe),Ze.sendCommand(i),bo(i)),It&&performance.now()-jh>2e3&&(jh=performance.now(),Ze.connectionInfo().then(h=>{Jr=h})),Si=0}else if(It&&U.phase!=="over"){if(!zt&&U.tick>0){const h=bt.heading+bt.turretYaw,I=Math.cos(bt.gunPitch);i.aimDir=[I*Math.sin(h),Math.sin(bt.gunPitch),I*Math.cos(h)]}for(;Si>=an;){const h=performance.now();Ze||hA(U),p0(U,[i]),bo(i),r+=performance.now()-h,s.push(...U.events),Si-=an,o++}Ze||(Gi=Math.max(0,Math.min(1,Si/an)))}else Si=0,Gi=1;(o>0||U.artilleryAim===null)&&(qn.click=!1,qn.cancel=!1);const a=performance.now();wr=4,fe=U.tanks.find(h=>h.id===Ke)??U.tanks[0],Zs(fe,bt),fe.alive&&(ut=null,$a=null),Aa(rr,fe.hull,"player-hull"),Aa(hn,fe.turret,"player-turret");const l=U.volcano.state,c=l==="erupt"?50:l==="rumble"?18:l==="cooldown"?10:3;for(Rc+=t;Rc>=1/c;){Rc-=1/c;const h=l==="erupt",I=h?45:l==="rumble"?28:12,L=h&&Math.random()<.4;kt.spawn(bn.crater.x+(Math.random()-.5)*I,bn.crater.y+(Math.random()-.5)*8,bn.crater.z+(Math.random()-.5)*I,(Math.random()-.5)*(h?12:4)+(h?6:0),(h?16:6)+Math.random()*(h?14:5),(Math.random()-.5)*(h?12:4),(h?10:5)+Math.random()*(h?8:4),L?Re.hazard[0]:Re.smoke[0]*1.4,L?Re.hazard[1]:Re.smoke[1]*1.4,L?Re.hazard[2]:Re.smoke[2]*1.4,(h?12:l==="rumble"?6:2.5)+Math.random()*(h?18:5))}if(bn.volcanoMat.color.setHex(l==="erupt"?16739115:l==="rumble"?9062944:$n[Ae.palette%$n.length].dim),It&&U.phase==="play")for(const h of ja.update(t,Math.random,Rd(fe.heading,fe.turretYaw)))if(h.kind==="tracer")kt.spawn(h.pos[0],h.pos[1],h.pos[2],h.dir[0]*80,h.dir[1]*80,h.dir[2]*80,.18,Re.tracer[0],Re.tracer[1],Re.tracer[2],7);else{for(let I=0;I<10;I++){const L=Math.random()*Math.PI*2,V=(Math.random()-.5)*2,q=Math.hypot(Math.sin(L),V,Math.cos(L))||1;kt.spawn(h.pos[0],h.pos[1],h.pos[2],0,0,0,.28,1,.9,.55,3+Math.random()*2,Math.sin(L)/q,V/q,Math.cos(L)/q)}for(let I=0;I<24;I++){const L=Math.random()*Math.PI*2,V=(Math.random()-.5)*2,q=12+Math.random()*10;kt.spawn(h.pos[0],h.pos[1],h.pos[2],Math.sin(L)*q,V*q,Math.cos(L)*q,1+Math.random()*.6,Re.hazard[0],Re.hazard[1],Re.hazard[2],1.5+Math.random()*1.5)}}else ja.clear();kt.update(t);const d=U.bomber?.playerControlled?U.bomber:null,f=d?d.pos[0]:bt.x,u=d?d.pos[2]:bt.z,p=zt&&Ae.director||U.artilleryAim!==null||U.tick<U.artilleryWatchUntil,g=p?1/0:260,v=d?300:g,x=d?320:g,m=v+(p?0:28),S=x+(p?0:32);rr.group.visible=fe.alive&&!U.bomber?.playerControlled;let M=0;for(const h of U.structures){let I=Nu.get(h.id);I||(I=R0(h.grid,C0(h.kind),h.indestructible===!0,w0(h.kind)),I.group.position.set(h.x,0,h.z),Qe.add(I.group),Nu.set(h.id,I)),EA(I,h.grid,`${h.kind}#${h.id}`);const L=Math.hypot(h.x-f,h.z-u),V=I.shown??!1;I.shown=V?L<m:L<v,I.group.visible=I.shown,I.group.visible&&M++}if(U.rubbleRev!==sp&&n>=rp){sp=U.rubbleRev,rp=n+120;const h=Db(U.rubble);ml.geometry.dispose(),gl.geometry.dispose(),ml.geometry=h.faces,ud(gl,h.edges),Pl++}for(const h of U.chunks){let I=Ra.get(h.id);I||(I=co(Ib(h.cells),Pd),Ra.set(h.id,I),Qe.add(I));const L=Xn(h);!Ze&&L._px!==void 0&&Gi<1?(qe.x=pn(L._px,h.pos[0]),qe.y=pn(L._py,h.pos[1]),qe.z=pn(L._pz,h.pos[2]),I.position.set(qe.x,qe.y,qe.z),I.rotation.set(pn(L._pa,h.angle)*.7,pn(L._pa,h.angle),0)):(I.position.set(h.pos[0],h.pos[1],h.pos[2]),I.rotation.set(h.angle*.7,h.angle,0))}for(const[h,I]of Ra)U.chunks.some(L=>L.id===h)||(Qe.remove(I),I.geometry.dispose(),Ra.delete(h));for(const h of U.mines){let I=Ca.get(h.id);if(!I){const L=jt(TA,h.armed?ap:op);Qe.add(L),I={lines:L,armed:h.armed},Ca.set(h.id,I)}I.armed!==h.armed&&(I.armed=h.armed,I.lines.material=h.armed?ap:op),I.lines.position.set(h.x,0,h.z),I.lines.visible=h.armed||Math.floor(U.tick/8)%2===0}for(const[h,I]of Ca)U.mines.some(L=>L.id===h)||(Qe.remove(I.lines),I.lines.geometry.dispose(),Ca.delete(h));for(const h of U.shells){const I=Js.get(h.id),L=I?.[0]??0,V=I?.[1]??0,q=I?.[2]??0;Qr(h,qe),kt.spawn(qe.x+L,qe.y+V,qe.z+q,h.dir[0]*60,h.dir[1]*60,h.dir[2]*60,.06,Re.tracer[0],Re.tracer[1],Re.tracer[2],2.5)}for(const h of U.droneShots)kt.spawn(h.pos[0],h.pos[1],h.pos[2],h.dir[0]*45,h.dir[1]*45,h.dir[2]*45,.06,Re.hazard[0],Re.hazard[1],Re.hazard[2],2);for(const h of U.tanks){if(h.id===Ke)continue;let I=oo.get(h.id);if(!I){if(h.stationary){const q=ft(h.team===0?3800939:16729139,2.4),re=h.team===0?Jb:Qb,se=h.dormant?re:q;I={hull:sr(h.hull,se),turret:sr(h.turret,se),turretMats:{active:q,dim:re}}}else{const q=Ze&&h.human?Nn.get(h.id)?.color:void 0,re=Ze?q!==void 0?ip(q):$r:U.mode==="tdm"?h.team===0?Ya:$r:Ao;I={hull:sr(h.hull,re),turret:sr(h.turret,re)}}I.turret.group.position.set(h.turretPivot.x,h.turretPivot.y,h.turretPivot.z),I.turret.group.rotation.order="YXZ",I.hull.group.add(I.turret.group),Qe.add(I.hull.group),oo.set(h.id,I)}if(Aa(I.hull,h.hull,`tank${h.id}-hull`),Aa(I.turret,h.turret,`tank${h.id}-turret`),!I.turretMats){const q=Ze&&h.human?Nn.get(h.id)?.color:void 0,re=U.mode==="tdm"?h.team===fe.team?Ya:$r:Ze?q!==void 0?ip(q):$r:Ao;I.hull.lines.material!==re&&(I.hull.lines.material=re,I.turret.lines.material=re)}if(I.turretMats){const q=!h.dormant&&h.warmupUntil!==void 0&&U.tick<h.warmupUntil,re=Math.floor(U.tick/5)%2===0,se=h.dormant||q&&!re?I.turretMats.dim:I.turretMats.active;I.hull.lines.material!==se&&(I.hull.lines.material=se,I.turret.lines.material=se)}Zs(h,Bt);const L=Math.hypot(Bt.x-f,Bt.z-u),V=I.shown??!1;I.shown=h.alive&&(V?L<S:L<x),I.hull.group.visible=I.shown,I.hull.group.position.set(Bt.x,0,Bt.z),I.hull.group.rotation.y=Bt.heading,I.turret.group.rotation.y=Bt.turretYaw,I.turret.group.rotation.x=-Bt.gunPitch}for(const[h,I]of oo)U.tanks.some(L=>L.id===h)||(Qe.remove(I.hull.group),oo.delete(h));for(const h of U.missiles){let I=wa.get(h.id);if(!I){I=co(OA(),eA);const V=new Ut(O0,tA);V.position.z=.25,I.add(V);const q=new Dx(GA);q.scale.set(1.6,1.6,1.6),I.add(q),wa.set(h.id,I),Qe.add(I)}Qr(h,qe),I.position.set(qe.x,qe.y,qe.z),I.scale.setScalar(h.scale);const L=new N(h.dir[0],h.dir[1],h.dir[2]).normalize();I.quaternion.setFromUnitVectors(new N(0,0,1),L);for(let V=0;V<2;V++){const q=(2.2+V*.8)*h.scale;kt.spawn(qe.x-L.x*q,qe.y-L.y*q,qe.z-L.z*q,-L.x*2+(Math.random()-.5),Math.random()-.5,-L.z*2+(Math.random()-.5),.45+V*.15,Re.hazard[0],Re.hazard[1],Re.hazard[2],1.3*h.scale,L.x,L.y,L.z)}}for(const[h,I]of wa)U.missiles.some(L=>L.id===h)||(Qe.remove(I),I.geometry.dispose(),wa.delete(h));for(const h of U.defenseShots)Qr(h,qe),kt.spawn(qe.x,qe.y,qe.z,h.dir[0]*60,h.dir[1]*60,h.dir[2]*60,.06,Re.tracer[0],Re.tracer[1],Re.tracer[2],1.3);U.bomber?(vi||(vi=co(VA(),S0),Qe.add(vi)),Qr(U.bomber,qe),vi.position.set(qe.x,qe.y,qe.z),vi.rotation.y=Math.atan2(U.bomber.dir[0],U.bomber.dir[2])):vi&&(Qe.remove(vi),vi.geometry.dispose(),vi=null),U.bomber?.playerControlled&&U.bomberAim?(lr.visible=!0,lr.position.set(U.bomberAim.x,.1,U.bomberAim.z),lr.rotation.y=Math.atan2(U.bomber.dir[0],U.bomber.dir[2])):lr.visible=!1,U.artilleryAim?(cr.visible=!0,cr.position.set(U.artilleryAim.x,.15,U.artilleryAim.z),cr.rotation.y=n/4e3,U0.opacity=.55+.45*(.5+.5*Math.sin(n/160))):cr.visible=!1;for(const h of U.drones){if(!h.active||!h.alive)continue;let I=Pa.get(h.id);I||(I=jt(wA,h.team===0?Ya:$r),Qe.add(I),Pa.set(h.id,I));const L=Xn(h);!Ze&&L._px!==void 0&&Gi<1?(qe.x=pn(L._px,h.x),qe.y=pn(L._py,h.y),qe.z=pn(L._pz,h.z)):(qe.x=h.x,qe.y=h.y,qe.z=h.z),I.position.set(qe.x,qe.y+Math.sin(n/180+h.id)*.25,qe.z),I.rotation.y=Math.atan2(h.dirX,h.dirZ)}for(const[h,I]of Pa){const L=U.drones.find(V=>V.id===h);L&&L.active&&L.alive||(Qe.remove(I),I.geometry.dispose(),Pa.delete(h))}const _=new Set;for(const h of U.telegraphs){const I=.5+.5*Math.sin(n/90),L=h.kind==="volcano"?32:h.kind==="artillery"?24:16;for(let V=0;V<L;V++){const q=V/L*Math.PI*2;kt.spawn(h.x+Math.sin(q)*h.radius,.05,h.z+Math.cos(q)*h.radius,0,0,0,.12,Re.hazard[0]*I,Re.hazard[1]*I,Re.hazard[2]*I,h.kind==="volcano"?1.2:h.kind==="artillery"?.9:.5,Math.cos(q),0,-Math.sin(q))}if(h.kind==="volcano"||h.kind==="meteor"||h.kind==="artillery"){const q=1-Math.max(0,h.impactTick-U.tick)/90,re=85*(1-q)*(1-q)+1;for(let se=0;se<7;se++)kt.spawn(h.x+Math.sin(se*.7+n/200)*.5,re+se*1.4,h.z+Math.cos(se*.7+n/200)*.5,-1.5,-22,-1.5,.25,Re.hazard[0],Re.hazard[1],Re.hazard[2],2.2)}if(h.kind==="bomb"){const V=`${h.impactTick}:${h.x.toFixed(2)}:${h.z.toFixed(2)}`;_.add(V);let q=La.get(V);q||(q=jt(DA,IA),Qe.add(q),La.set(V,q));const re=h.startTick??h.impactTick-90,se=Math.max(1,h.impactTick-re),ve=Math.max(0,Math.min(1,(U.tick-re)/se)),Fe=h.sx??h.x,pt=h.sy??22,C=h.sz??h.z,y=Fe+(h.x-Fe)*ve,X=C+(h.z-C)*ve,te=pt*(1-ve*ve)+.25;q.position.set(y,te,X),q.rotation.set(n/90+h.x,n/140+h.z,n/110),kt.spawn(y,te+.15,X,0,-3,0,.12,Re.hazard[0],Re.hazard[1],Re.hazard[2],.7)}}for(const[h,I]of La)_.has(h)||(Qe.remove(I),I.geometry.dispose(),La.delete(h));for(const h of U.fences){const I=Ri(U,h);let L=yc.get(h.id);if(I&&!L){const V=[],q=Math.hypot(h.bx-h.ax,h.bz-h.az),re=Math.max(2,Math.floor(q/.6));for(let se=0;se<=re;se++){const ve=se/re,Fe=h.ax+(h.bx-h.ax)*ve,pt=h.az+(h.bz-h.az)*ve;V.push(Fe,0,pt,Fe,h.height,pt)}V.push(h.ax,h.height,h.az,h.bx,h.height,h.bz),V.push(h.ax,.05,h.az,h.bx,.05,h.bz),L=jt(V,h.kind==="gate"?cp:lp),yc.set(h.id,L),Qe.add(L)}else!I&&L&&(Qe.remove(L),L.geometry.dispose(),yc.delete(h.id))}const A=.45+.25*Math.sin(n/180);lp.opacity=A,cp.opacity=A;const R=U.stormUntil>U.tick;if(xl.visible=R,R){let h=0;for(let I=0;I<3;I++)for(let L=0;L<24;L++){const V=L/24*Math.PI*2,q=(L+1)/24*Math.PI*2,re=130+I*18+Math.sin(V*3+n/400+I)*10,se=130+I*18+Math.sin(q*3+n/400+I)*10;Ui[h++]=Math.sin(V)*520,Ui[h++]=re,Ui[h++]=Math.cos(V)*520,Ui[h++]=Math.sin(q)*520,Ui[h++]=se,Ui[h++]=Math.cos(q)*520}Xr(xl,Ui),k0.opacity=.3+.25*Math.sin(n/300)}if(U.sky.meteors)for(Tc+=t;Tc>.35;){Tc-=.35;const h=Math.random()*Math.PI*2;kt.spawn(Math.sin(h)*400,150+Math.random()*60,Math.cos(h)*400,-Math.sin(h)*60-20,-35,-Math.cos(h)*60,1.2,Re.tracer[0],Re.tracer[1],Re.tracer[2],6)}Mn*=Math.exp(-t*6);const w=U.lavaPools.map(h=>`${h.x.toFixed(1)},${h.z.toFixed(1)},${h.markerRadius.toFixed(1)},${h.untilTick}`).join("|");if(w!==up){up=w;const h=[],I=[];for(const L of U.lavaPools){const V=L.markerRadius;for(let q=0;q<32;q++){const re=q/32*Math.PI*2,se=(q+1)/32*Math.PI*2;h.push(L.x+Math.sin(re)*V,.07,L.z+Math.cos(re)*V,L.x+Math.sin(se)*V,.07,L.z+Math.cos(se)*V),I.push(L.x,.03,L.z,L.x+Math.sin(re)*V,.03,L.z+Math.cos(re)*V,L.x+Math.sin(se)*V,.03,L.z+Math.cos(se)*V)}}Xr(Fu,h.length?h:new Float32Array(6)),Fu.visible=U.lavaPools.length>0,or.geometry.dispose(),or.geometry=new ht,or.geometry.setAttribute("position",new lt(I,3)),or.visible=I.length>0}for(L0.opacity=.65+.35*(.5+.5*Math.sin(n/180)),D0.opacity=.1+.06*(.5+.5*Math.sin(n/180)),Ec+=t;Ec>.12&&U.lavaPools.length;){Ec-=.12;const h=U.lavaPools[Math.floor(Math.random()*U.lavaPools.length)];kt.spawn(h.x+(Math.random()-.5)*h.radius,.1,h.z+(Math.random()-.5)*h.radius,(Math.random()-.5)*1.5,3+Math.random()*4,(Math.random()-.5)*1.5,.8,Re.hazard[0],Re.hazard[1],Re.hazard[2],.7)}const D=U.caltrops.map(h=>`${h.id}:${h.x.toFixed(1)}:${h.z.toFixed(1)}`).join("|");if(D!==dp){dp=D;const h=[],I=[];for(const L of U.caltrops){const V=L.radius;for(let q=0;q<16;q+=2){const re=q/16*Math.PI*2,se=(q+1)/16*Math.PI*2;h.push(L.x+Math.sin(re)*V,.09,L.z+Math.cos(re)*V,L.x+Math.sin(se)*V,.09,L.z+Math.cos(se)*V)}for(let q=0;q<16;q++){const re=q/16*Math.PI*2,se=(q+1)/16*Math.PI*2;I.push(L.x,.03,L.z,L.x+Math.sin(re)*V,.03,L.z+Math.cos(re)*V,L.x+Math.sin(se)*V,.03,L.z+Math.cos(se)*V)}for(let q=0;q<24;q++){const re=fp(L.id*31+q)*Math.PI*2,se=Math.sqrt(fp(L.id*57+q+7))*V*.82,ve=L.x+Math.sin(re)*se,Fe=L.z+Math.cos(re)*se;h.push(ve-.26,.16,Fe,ve+.26,.16,Fe,ve,.16,Fe-.26,ve,.16,Fe+.26,ve,.02,Fe,ve,.46,Fe,ve-.2,.04,Fe,ve+.2,.34,Fe,ve+.2,.04,Fe,ve-.2,.34,Fe,ve,.04,Fe-.2,ve,.34,Fe+.2,ve,.04,Fe+.2,ve,.34,Fe-.2)}}Xr(Hu,h.length?h:new Float32Array(6)),Hu.visible=U.caltrops.length>0,ar.geometry.dispose(),ar.geometry=new ht,ar.geometry.setAttribute("position",new lt(I,3)),ar.visible=I.length>0}if(I0.opacity=.8+.2*(.5+.5*Math.sin(n/220)),z0.opacity=.04+.03*(.5+.5*Math.sin(n/220)),vl.visible=Co,Co){let h=0;const I=(...L)=>{for(const V of L)mp[h++]=V};for(const L of U.tanks){const V=U.brains.get(L.id);if(!(!V||!L.alive)&&(V.debug.intent&&I(L.x,1.4,L.z,V.debug.intent[0],1.4,V.debug.intent[2]),V.aim)){const q=L.heading+L.turretYaw,re=V.debug.err||.05;for(const se of[-1,1])I(L.x,1.4,L.z,L.x+Math.sin(q+re*se)*20,1.4,L.z+Math.cos(q+re*se)*20)}}Xr(vl,mp.subarray(0,h))}for(const h of s){if(qt.event(h,Ke,fe.team,U.matchWinner),h.kind==="superSpawn")yt.alert("SUPERTANK INBOUND");else if(h.kind==="bomberInbound")yt.alert("BOMBER RUN");else if(h.kind==="volcanoRumble")yt.alert("VOLCANO RUMBLING — ERUPTION IMMINENT");else if(h.kind==="volcanoErupt")yt.alert("ERUPTION");else if(h.kind==="matchEnd")yt.alert("MATCH COMPLETE");else if(h.kind==="kill"&&h.what==="bomber")yt.alert("BOMBER DOWN");else if(h.kind==="scanPing")h.owner===void 0?(yt.alert("SCAN PING"),h.pos&&js.push({x:h.pos[0],z:h.pos[2],born:n})):h.owner===Ke&&h.pos&&js.push({x:h.pos[0],z:h.pos[2],born:n});else if(h.kind==="powerupEarned"){const I=h.powerup==="missile"?"MISSILE STRIKE [1]":h.powerup==="supertank"?"SUPERTANK [2]":h.powerup==="bomber"?"BOMBER RUN [3]":"ARTILLERY BOMBARD [4]";yt.alert(`${I} READY`)}else if(h.kind==="powerupUsed"&&h.powerup!=="artillery"){const I=h.powerup==="missile"?"MISSILE AWAY":h.powerup==="supertank"?"SUPERTANK ONLINE":"BOMBER RUN STARTED";yt.alert(I)}else h.kind==="baseCaptured"?yt.alert(`${h.team===0?"GREEN":"RED"} CAPTURED THE ${h.baseTeam===0?"GREEN":"RED"} BASE`):h.kind==="baseStageCaptured"?yt.alert(`${h.team===0?"GREEN":"RED"} TOOK ${h.baseTeam===0?"GREEN":"RED"} BASE STAGE ${h.stage}/${h.stages}`):h.kind==="droneLaunched"?yt.alert(h.team===1?"ENEMY BASE DRONES DEPLOYED":"DEFENSE DRONES DEPLOYED"):h.kind==="aiOrder"&&h.team===fe.team?(Tp=h.order,yt.alert(h.order==="follow"?"SQUAD: FOLLOW ME":h.order==="capture"?"SQUAD: CAPTURE THE POINT":"SQUAD: DEFEND THE BASE")):h.kind==="ionStorm"?yt.alert("ION STORM — RADAR DOWN"):h.kind==="meteorInbound"?yt.alert("METEOR INBOUND"):h.kind==="missileLock"||(h.kind==="selfDestructArmed"&&h.id===Ke?yt.alert("SELF-DESTRUCT ARMED — 10s"):h.kind==="bombTelegraph"?gp=n:h.kind==="artilleryCalled"&&yt.alert("ARTILLERY INBOUND — 4 SHELLS"));if(h.kind==="fire"&&h.owner===Ke&&(Mn=Math.min(.35,Mn+.035)),h.kind==="explosion"){const I=Math.hypot(h.pos[0]-fe.x,h.pos[2]-fe.z);Mn=Math.min(1,Mn+Wb(I,h.radius,h.source))}if(h.kind==="tankKilled"&&h.id===Ke&&(Mn=Math.min(.8,Mn+.3)),h.kind==="tankKilled"){if(h.id===Ke){tp=h.by,ut=Zb(n,h.pos,h.by,U.bomber?.id??null),$a=`KILLED BY: ${$b({by:h.by,cause:h.cause,source:h.source,killerKind:h.by===null?void 0:U.brains.get(h.by)?.kind})}`,si=null;const I=h.by!==null?Nn.get(h.by)?.name:null;Ni.push({text:h.cause==="selfDestruct"?"YOU SELF-DESTRUCTED":h.by===null?"THE ZONE KILLED YOU":I?`${I} KILLED YOU`:"ENEMY KILLED YOU",born:n})}else if(h.cause==="selfDestruct")Ni.push({text:"ENEMY SELF-DESTRUCTED",born:n});else if(h.by===Ke){const I=Nn.get(h.id)?.name;Ni.push({text:I?`YOU KILLED ${I}`:`YOU KILLED ${U.brains.get(h.id)?.kind==="super"?"SUPERTANK":"TANK"}`,born:n})}else if(Ze){const I=h.by!==null?Nn.get(h.by)?.name:null,L=Nn.get(h.id)?.name;I?Ni.push({text:`${I} KILLED ${L??"TANK"}`,born:n}):L&&Ni.push({text:`${L} DESTROYED`,born:n})}}else h.kind==="kill"&&h.by===Ke&&Ni.push({text:h.what==="bomber"?"YOU DOWNED BOMBER":"YOU DOWNED MISSILE",born:n});if(h.kind==="blockDestroyed"&&h.by!==Ke&&Math.hypot(h.pos[0]-fe.x,h.pos[2]-fe.z)<4&&(Mn=Math.min(.5,Mn+Xb(Math.hypot(h.pos[0]-fe.x,h.pos[2]-fe.z)))),h.kind==="fire"){const I=h.owner===Ke?zu(fe):null,L=I?.[0]??h.pos[0],V=I?.[1]??h.pos[1],q=I?.[2]??h.pos[2];for(let re=0;re<8;re++)kt.spawn(L,V,q,h.dir[0]*12+(Math.random()-.5)*6,h.dir[1]*12+(Math.random()-.5)*6,h.dir[2]*12+(Math.random()-.5)*6,.15,Re.tracer[0],Re.tracer[1],Re.tracer[2],.6)}else if(h.kind==="blockDestroyed")for(let I=0;I<6;I++)kt.spawn(h.pos[0],h.pos[1],h.pos[2],(Math.random()-.5)*8,Math.random()*6,(Math.random()-.5)*8,.4,Re.spark[0],Re.spark[1],Re.spark[2],.4);else if(h.kind==="shellImpact"){Cc(h.pos[0],h.pos[2],1.2);for(let I=0;I<10;I++)kt.spawn(h.pos[0],h.pos[1]+.1,h.pos[2],(Math.random()-.5)*7,Math.random()*5,(Math.random()-.5)*7,.35,Re.spark[0],Re.spark[1],Re.spark[2],.4)}else if(h.kind==="explosion"){h.pos[1]<5&&Cc(h.pos[0],h.pos[2],h.radius);for(let I=0;I<40;I++){const L=Math.random()*Math.PI*2,V=4+Math.random()*8;kt.spawn(h.pos[0],h.pos[1]+.2,h.pos[2],Math.sin(L)*V,Math.random()*9,Math.cos(L)*V,.7,Re.hazard[0],Re.hazard[1],Re.hazard[2],.8)}}else if(h.kind==="tankKilled"){Cc(h.pos[0],h.pos[2],2.5);for(let I=0;I<60;I++){const L=Math.random()*Math.PI*2,V=3+Math.random()*10;kt.spawn(h.pos[0],h.pos[1],h.pos[2],Math.sin(L)*V,Math.random()*12,Math.cos(L)*V,1,Re.hazard[0],Re.hazard[1],Re.hazard[2],.9)}}}const T=fe.alive||Ze?[]:_0(U.tanks,Ke);if(!fe.alive&&ut){const h=ut.stage,I=ut.killerId,L=I!==null&&(U.bomber?.alive===!0&&U.bomber.id===I||T.some(V=>V.id===I));ut=jb(ut,n,L),h==="explosion"&&ut.stage==="killer"&&!ut.focusPos&&(ut={...ut,focusPos:[Ve.position.x,Ve.position.y,Ve.position.z]})}const E=!ut||ut.stage==="spectator";fe.alive?si=null:E&&T.length&&(si===null?si=T.find(h=>h.id===tp)?.id??T[0].id:T.some(h=>h.id===si)||(si=T[0].id));const z=E?T.find(h=>h.id===si)??null:null;U.phase==="over"&&!xp&&E&&(xp=!0,HA()),rr.group.position.set(bt.x,0,bt.z),rr.group.rotation.y=bt.heading,hn.group.position.set(fe.turretPivot.x,fe.turretPivot.y,fe.turretPivot.z),hn.group.rotation.y=bt.turretYaw,hn.group.rotation.x=-bt.gunPitch;const H=U.artilleryAim!==null||U.tick<U.artilleryWatchUntil;if(so.near=H?300:60,so.far=H?900:260,bc=!1,zt&&Ae.director&&(!Ae.directorFirstPerson||!fe.alive))qA(t),so.near=300,so.far=1200;else if(zt&&Ae.director&&Ae.directorFirstPerson)Da.set(0,fe.turret.size.y*he+.25,-.9),hn.group.updateWorldMatrix(!0,!1),Ve.position.copy(Da).applyMatrix4(hn.group.matrixWorld),Ve.quaternion.setFromRotationMatrix(hn.group.matrixWorld).multiply(_p);else if(Qa.cam)Ve.position.set(...Qa.cam.p),Ve.lookAt(...Qa.cam.l);else if(H)bc=!0,Ve.position.set(0,kA,.01),Ve.lookAt(0,0,0);else if(!Ze&&ut?.stage==="explosion"){const I=(n-ut.startedAt)/1e3*.25;Ve.position.set(ut.pos[0]+Math.sin(I)*7,ut.pos[1]+3.5,ut.pos[2]+Math.cos(I)*7),Ve.lookAt(ut.pos[0],ut.pos[1],ut.pos[2])}else if(!Ze&&ut?.stage==="killer"){ut.focusPos&&Ve.position.set(...ut.focusPos);const h=ut.killerId,I=U.bomber?.alive&&U.bomber.id===h?U.bomber:null,L=U.tanks.find(V=>V.alive&&V.id===h);I?Ve.lookAt(I.pos[0],I.pos[1],I.pos[2]):L?(Zs(L,Bt),Ve.lookAt(Bt.x,1.2,Bt.z)):Ve.lookAt(ut.pos[0],ut.pos[1],ut.pos[2])}else if(!fe.alive&&z)Zs(z,Jh),Ap(Jh);else if(!fe.alive)Ve.position.set(bt.x+6,4,bt.z+6),Ve.lookAt(bt.x,1,bt.z);else if(U.bomber?.playerControlled){const h=U.bomber;Qr(h,qe),Vu&&U.bomberAim?(Ve.position.set(qe.x-h.dir[0]*1.5,qe.y-4,qe.z-h.dir[2]*1.5),Ve.lookAt(U.bomberAim.x,.3,U.bomberAim.z)):(Ve.position.set(qe.x-h.dir[0]*18,qe.y+6,qe.z-h.dir[2]*18),Ve.lookAt(qe.x+h.dir[0]*20,qe.y-2,qe.z+h.dir[2]*20))}else wo?Ap(bt):(Da.set(0,fe.turret.size.y*he+.25,-.9),hn.group.updateWorldMatrix(!0,!1),Ve.position.copy(Da).applyMatrix4(hn.group.matrixWorld),Ve.quaternion.setFromRotationMatrix(hn.group.matrixWorld).multiply(_p));Ae.shake&&!(zt&&Ae.director&&!Ae.directorFirstPerson)&&Mn>.001&&ut?.stage!=="killer"&&(Ve.position.x+=(Math.random()-.5)*Mn,Ve.position.y+=(Math.random()-.5)*Mn,Ve.position.z+=(Math.random()-.5)*Mn),Ve.getWorldDirection(ya),Ea.set(0,1,0).applyQuaternion(Ve.quaternion),qt.update(t,{active:It&&U.phase==="play",local:fe,command:i,world:U,listener:{x:Ve.position.x,y:Ve.position.y,z:Ve.position.z,fx:ya.x,fy:ya.y,fz:ya.z,ux:Ea.x,uy:Ea.y,uz:Ea.z}});const Y=performance.now()-a;rt.info.reset();const K=performance.now();ai.render(n/1e3);const Q=performance.now()-K,$=rt.info.render.calls,k=rt.info.render.triangles,P=performance.now();if(fe.alive){const h=Eu(fe),I=kr(fe,[0,he,fe.turret.size.z/2*he+.15]),L=t1(U,I,h,400,0);Ft[0]=I[0],Ft[1]=I[1],Ft[2]=I[2],Ft[3]=L.pos[0],Ft[4]=L.pos[1],Ft[5]=L.pos[2];const V=.5;Ft[6]=L.pos[0]-V,Ft[7]=L.pos[1],Ft[8]=L.pos[2],Ft[9]=L.pos[0]+V,Ft[10]=L.pos[1],Ft[11]=L.pos[2],Ft[12]=L.pos[0],Ft[13]=L.pos[1],Ft[14]=L.pos[2]-V,Ft[15]=L.pos[0],Ft[16]=L.pos[1],Ft[17]=L.pos[2]+V,Xr(Za,Ft),Za.visible=!0}else Za.visible=!1;const O=performance.now()-P,W=performance.now(),ie=new Set,xe=new Map,we=new Map;for(const h of U.tanks)Zs(h,Bt),xe.set(h.id,Bt.heading),we.set(h.id,Bt.turretYaw),(U.brains.get(h.id)?.kind==="super"||h.variant==="super")&&ie.add(h.id);const Xe=U.structures.filter(h=>(h.kind==="scan"||h.kind==="beacon"&&h.owner===Ke)&&h.grid.cells.some(I=>I)).map(h=>({x:h.x,z:h.z}));for(;js.length&&n-js[0].born>=1200;)js.shift();const Ne=js.map(h=>({x:h.x,z:h.z,progress:sb(n,h.born)})).filter(h=>h.progress!==null),Z=U.abilities.get(Ke),ne=U.bases.find(h=>h.team===fe.team),_e=U.mode==="tdm"&&fe.alive&&ne!==void 0&&Math.hypot(fe.x-ne.repairX,fe.z-ne.repairZ)<=ne.repairRadius,Le=U.mode==="tdm"?U.tanks.filter(h=>h.id!==Ke&&h.alive&&h.team===fe.team).map(h=>(Zs(h,Bt),{id:h.id,x:Bt.x,z:Bt.z,heading:Bt.heading,turretYaw:Bt.turretYaw,super:U.brains.get(h.id)?.kind==="super"})):[],Te=Z?dd.find(h=>h.id===Z.id):void 0,tt=Z&&Te&&br.includes(Z.id)?{code:Te.code,charges:Z.charges,cooldownFrac:Z.cooldownUntil<=U.tick?1:1-(Z.cooldownUntil-U.tick)/Math.max(1,tE(Z.id))}:null;yt.draw({tick:U.tick,heading:bt.heading,turretYaw:bt.turretYaw,x:bt.x,z:bt.z,radarRange:xs,known:U.awareness.get(Ke),contactColors:Ze?new Map([...Nn.values()].filter(h=>h.id!==Ke).map(h=>[h.id,U.mode==="tdm"?fe.team===0?16729139:3800939:h.color])):new Map,tankHeadings:xe,tankTurrets:we,missiles:U.missiles.map(h=>({id:h.id,x:h.pos[0],z:h.pos[2],heading:Math.atan2(h.dir[0],h.dir[2]),targeted:h.targetId===Ke,scale:h.scale,mode:h.mode,owner:h.owner,owned:h.owner===Ke})),missileLocks:U.missiles.filter(h=>h.alive&&h.targetId===Ke).length,pointDefense:fe.pointDefense===!0,scanners:Xe,scanPulses:Ne,bomber:U.bomber?{x:U.bomber.pos[0],z:U.bomber.pos[2],heading:Math.atan2(U.bomber.dir[0],U.bomber.dir[2])}:null,bomberBlip:U.bomber?.playerControlled===!0||n-gp<3e3,superIds:ie,storm:U.stormUntil>U.tick,score:Ze?kn?.score??0:U.score,lives:Ze?kn?.lives??0:U.lives,mode:U.mode,team:fe.team,teamScores:U.teamScores,allies:Le,bases:U.bases.flatMap(h=>h.stages.map(I=>({team:h.team,x:I.x,z:I.z,radius:I.radius}))),captures:U.captures,squadOrder:Tp,repairing:_e,cooldownFrac:1-Math.min(1,fe.cooldown/(wm*fe.stats.fireRateMul)),secondsLeft:Math.max(0,(U.matchTicks-U.tick)/60),palette:$n[Ae.palette%$n.length],alive:fe.alive,status:ep.get(Ke)??Bb(fe),killfeed:Ni,threatBearing:F0(),elevation:bt.gunPitch,selfDestructSeconds:Ze||fe.selfDestructTick===null?null:Math.max(0,(fe.selfDestructTick-U.tick)/60),spectator:!Ze&&z?{label:Vb(z,U.brains.get(z.id)?.kind),secondsLeft:Math.max(0,(U.respawnTick-U.tick)/60)}:null,deathcam:!Ze&&ut&&ut.stage!=="spectator"?$a:null,respawnReady:Ze?!fe.alive&&kn!==null&&kn.respawnTick>0&&U.tick>=kn.respawnTick:E&&!fe.alive&&U.respawnTick>0&&U.tick>=U.respawnTick,ability:tt,mineBlips:U.mines.filter(h=>h.owner===Ke).map(h=>({x:h.x,z:h.z,armed:h.armed})),caltropBlips:U.caltrops.filter(h=>h.owner===Ke).map(h=>({x:h.x,z:h.z})),shieldLines:U.fences.filter(h=>h.owner===Ke&&Ri(U,h)).map(h=>({ax:h.ax,az:h.az,bx:h.bx,bz:h.bz})),streak:Ze?kn?.streak??0:U.playerStreak,powerups:Ze?kn?.powerups??{missile:!1,supertank:!1,bomber:!1,artillery:!1}:U.powerups,artilleryAim:U.artilleryAim!==null,bomberRun:U.bomber?.playerControlled===!0,bomberSecondsLeft:U.bomber?.playerControlled===!0?Math.max(0,((U.bomber.runUntilTick??U.tick)-U.tick)/60):null,now:n,mobile:Ou});const Lt=performance.now()-W;if(wl&&ZA({t:n,total:performance.now()-e,sim:r,sync:Y,render:Q,trace:O,hud:Lt,calls:$,tris:k,structs:U.structures.length,visibleStructs:M,tanks:U.tanks.length,shells:U.shells.length,drones:U.drones.filter(h=>h.alive&&h.active).length,x:bt.x,z:bt.z,tick:U.tick}),wc++,za+=t,za>=.5&&(Cp=Math.round(wc/za),wc=0,za=0),Ae.devMode){const h=Jr?` · ${Jr.relay?"RELAY":"DIRECT"}${Jr.rttMs!==null?` ${Jr.rttMs}ms`:""}`:"";po.textContent=`FPS ${Cp} · calls ${rt.info.render.calls} · tick ${U.tick} · v ${fe.speed.toFixed(1)} m/s · aa ${ja.activeCount} · ${Ae.mode}/${Ae.ability} · ${wo?"chase":"scope"} [C]${h}`}}requestAnimationFrame(q0);window.addEventListener("resize",()=>{Ve.aspect=window.innerWidth/window.innerHeight,Ve.updateProjectionMatrix(),rt.setSize(window.innerWidth,window.innerHeight),ai.resize(window.innerWidth,window.innerHeight);const n=rt.getDrawingBufferSize(new Ue);hm(n.x,n.y,rt.getPixelRatio())});export{e2 as M,JA as P,p0 as a,Hn as b,_c as c,XT as d,Ri as f,Oi as n,QA as s,rl as t};
