(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Pg="modulepreload",Lg=function(n,e){return new URL(n,e).href},sf={},$p=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let l=function(d){return Promise.all(d.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),c=a?.nonce||a?.getAttribute("nonce");s=l(t.map(d=>{if(d=Lg(d,i),d in sf)return;sf[d]=!0;const f=d.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(i)for(let m=o.length-1;m>=0;m--){const v=o[m];if(v.href===d&&(!f||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${u}`))return;const h=document.createElement("link");if(h.rel=f?"stylesheet":Pg,f||(h.as="script"),h.crossOrigin="",h.href=d,c&&h.setAttribute("nonce",c),document.head.appendChild(h),f)return new Promise((m,v)=>{h.addEventListener("load",m),h.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};const od="180",Dg=0,rf=1,Ig=2,Zp=1,zg=2,Ei=3,ji=0,hn=1,dn=2,Ci=0,_r=1,bo=2,of=3,af=4,kg=5,us=100,Ug=101,Ng=102,Fg=103,Hg=104,Og=200,Bg=201,Gg=202,Vg=203,Hl=204,Ol=205,Wg=206,Xg=207,qg=208,Yg=209,Kg=210,$g=211,Zg=212,jg=213,Jg=214,Bl=0,Gl=1,Vl=2,Cr=3,Wl=4,Xl=5,ql=6,Yl=7,jp=0,Qg=1,ex=2,$i=0,tx=1,nx=2,ix=3,sx=4,rx=5,ox=6,ax=7,Jp=300,wr=301,Pr=302,Kl=303,$l=304,Rc=306,Zl=1e3,hs=1001,jl=1002,Ln=1003,cx=1004,$o=1005,fi=1006,Bc=1007,ps=1008,ti=1009,Qp=1010,em=1011,Ao=1012,ad=1013,Cs=1014,Ri=1015,wi=1016,cd=1017,ld=1018,Ro=1020,tm=35902,nm=35899,im=1021,sm=1022,jn=1023,Co=1026,wo=1027,rm=1028,ud=1029,om=1030,dd=1031,fd=1033,Va=33776,Wa=33777,Xa=33778,qa=33779,Jl=35840,Ql=35841,eu=35842,tu=35843,nu=36196,iu=37492,su=37496,ru=37808,ou=37809,au=37810,cu=37811,lu=37812,uu=37813,du=37814,fu=37815,hu=37816,pu=37817,mu=37818,gu=37819,xu=37820,vu=37821,_u=36492,Mu=36494,yu=36495,Su=36283,Eu=36284,Tu=36285,bu=36286,lx=3200,ux=3201,dx=0,fx=1,qi="",Rn="srgb",Lr="srgb-linear",cc="linear",Mt="srgb",Us=7680,cf=519,hx=512,px=513,mx=514,am=515,gx=516,xx=517,vx=518,_x=519,Au=35044,lf=35048,uf="300 es",hi=2e3,lc=2001;class Fr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let df=1234567;const xo=Math.PI/180,Po=180/Math.PI;function Pi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function hd(n,e){return(n%e+e)%e}function Mx(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function yx(n,e,t){return n!==e?(t-n)/(e-n):0}function vo(n,e,t){return(1-t)*n+t*e}function Sx(n,e,t,i){return vo(n,e,1-Math.exp(-t*i))}function Ex(n,e=1){return e-Math.abs(hd(n,e*2)-e)}function Tx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function bx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ax(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Rx(n,e){return n+Math.random()*(e-n)}function Cx(n){return n*(.5-Math.random())}function wx(n){n!==void 0&&(df=n);let e=df+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Px(n){return n*xo}function Lx(n){return n*Po}function Dx(n){return(n&n-1)===0&&n!==0}function Ix(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function zx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function kx(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),d=o((e+i)/2),f=r((e-i)/2),u=o((e-i)/2),h=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*d,c*f,c*u,a*l);break;case"YZY":n.set(c*u,a*d,c*f,a*l);break;case"ZXZ":n.set(c*f,c*u,a*d,a*l);break;case"XZX":n.set(a*d,c*m,c*h,a*l);break;case"YXY":n.set(c*h,a*d,c*m,a*l);break;case"ZYZ":n.set(c*m,c*h,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function vt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ux={DEG2RAD:xo,RAD2DEG:Po,generateUUID:Pi,clamp:Qe,euclideanModulo:hd,mapLinear:Mx,inverseLerp:yx,lerp:vo,damp:Sx,pingpong:Ex,smoothstep:Tx,smootherstep:bx,randInt:Ax,randFloat:Rx,randFloatSpread:Cx,seededRandom:wx,degToRad:Px,radToDeg:Lx,isPowerOfTwo:Dx,ceilPowerOfTwo:Ix,floorPowerOfTwo:zx,setQuaternionFromProperEuler:kx,normalize:vt,denormalize:Zn};class Ie{constructor(e=0,t=0){Ie.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zs{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],d=i[s+2],f=i[s+3];const u=r[o+0],h=r[o+1],m=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=h,e[t+2]=m,e[t+3]=v;return}if(f!==v||c!==u||l!==h||d!==m){let g=1-a;const p=c*u+l*h+d*m+f*v,E=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const R=Math.sqrt(y),C=Math.atan2(R,p*E);g=Math.sin(g*C)/R,a=Math.sin(a*C)/R}const M=a*E;if(c=c*g+u*M,l=l*g+h*M,d=d*g+m*M,f=f*g+v*M,g===1-a){const R=1/Math.sqrt(c*c+l*l+d*d+f*f);c*=R,l*=R,d*=R,f*=R}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],d=i[s+3],f=r[o],u=r[o+1],h=r[o+2],m=r[o+3];return e[t]=a*m+d*f+c*h-l*u,e[t+1]=c*m+d*u+l*f-a*h,e[t+2]=l*m+d*h+a*u-c*f,e[t+3]=d*m-a*f-c*u-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),d=a(s/2),f=a(r/2),u=c(i/2),h=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*d*f+l*h*m,this._y=l*h*f-u*d*m,this._z=l*d*m+u*h*f,this._w=l*d*f-u*h*m;break;case"YXZ":this._x=u*d*f+l*h*m,this._y=l*h*f-u*d*m,this._z=l*d*m-u*h*f,this._w=l*d*f+u*h*m;break;case"ZXY":this._x=u*d*f-l*h*m,this._y=l*h*f+u*d*m,this._z=l*d*m+u*h*f,this._w=l*d*f-u*h*m;break;case"ZYX":this._x=u*d*f-l*h*m,this._y=l*h*f+u*d*m,this._z=l*d*m-u*h*f,this._w=l*d*f+u*h*m;break;case"YZX":this._x=u*d*f+l*h*m,this._y=l*h*f+u*d*m,this._z=l*d*m-u*h*f,this._w=l*d*f-u*h*m;break;case"XZY":this._x=u*d*f-l*h*m,this._y=l*h*f-u*d*m,this._z=l*d*m+u*h*f,this._w=l*d*f+u*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],d=t[6],f=t[10],u=i+a+f;if(u>0){const h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(d-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(i>a&&i>f){const h=2*Math.sqrt(1+i-a-f);this._w=(d-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>f){const h=2*Math.sqrt(1+a-i-f);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+d)/h}else{const h=2*Math.sqrt(1+f-i-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+o*a+s*l-r*c,this._y=s*d+o*c+r*a-i*l,this._z=r*d+o*l+i*c-s*a,this._w=o*d-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const h=1-t;return this._w=h*o+t*this._w,this._x=h*i+t*this._x,this._y=h*s+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),f=Math.sin((1-t)*d)/l,u=Math.sin(t*d)/l;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(e=0,t=0,i=0){H.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ff.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ff.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),d=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+c*l+o*f-a*d,this.y=i+c*d+a*l-r*f,this.z=s+c*f+r*d-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gc.copy(this).projectOnVector(e),this.sub(Gc)}reflect(e){return this.sub(Gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Gc=new H,ff=new zs;class nt{constructor(e,t,i,s,r,o,a,c,l){nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){const d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=c,d[6]=i,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],d=i[4],f=i[7],u=i[2],h=i[5],m=i[8],v=s[0],g=s[3],p=s[6],E=s[1],y=s[4],M=s[7],R=s[2],C=s[5],P=s[8];return r[0]=o*v+a*E+c*R,r[3]=o*g+a*y+c*C,r[6]=o*p+a*M+c*P,r[1]=l*v+d*E+f*R,r[4]=l*g+d*y+f*C,r[7]=l*p+d*M+f*P,r[2]=u*v+h*E+m*R,r[5]=u*g+h*y+m*C,r[8]=u*p+h*M+m*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8];return t*o*d-t*a*l-i*r*d+i*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8],f=d*o-a*l,u=a*c-d*r,h=l*r-o*c,m=t*f+i*u+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=f*v,e[1]=(s*l-d*i)*v,e[2]=(a*i-s*o)*v,e[3]=u*v,e[4]=(d*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=h*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Vc.makeScale(e,t)),this}rotate(e){return this.premultiply(Vc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Vc=new nt;function cm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function uc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Nx(){const n=uc("canvas");return n.style.display="block",n}const hf={};function Lo(n){n in hf||(hf[n]=!0,console.warn(n))}function Fx(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const pf=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mf=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hx(){const n={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?cc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Lo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Lo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Lr]:{primaries:e,whitePoint:i,transfer:cc,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),n}const ft=Hx();function Li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ns;class Ox{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ns===void 0&&(Ns=uc("canvas")),Ns.width=e.width,Ns.height=e.height;const s=Ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ns}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=uc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Li(t[i]/255)*255):t[i]=Li(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Bx=0;class pd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wc(s[o].image)):r.push(Wc(s[o]))}else r=Wc(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Wc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ox.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gx=0;const Xc=new H;class rn extends Fr{constructor(e=rn.DEFAULT_IMAGE,t=rn.DEFAULT_MAPPING,i=hs,s=hs,r=fi,o=ps,a=jn,c=ti,l=rn.DEFAULT_ANISOTROPY,d=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=Pi(),this.name="",this.source=new pd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zl:e.x=e.x-Math.floor(e.x);break;case hs:e.x=e.x<0?0:1;break;case jl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zl:e.y=e.y-Math.floor(e.y);break;case hs:e.y=e.y<0?0:1;break;case jl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Jp;rn.DEFAULT_ANISOTROPY=1;class At{constructor(e=0,t=0,i=0,s=1){At.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],d=c[4],f=c[8],u=c[1],h=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,M=(h+1)/2,R=(p+1)/2,C=(d+u)/4,P=(f+v)/4,I=(m+g)/4;return y>M&&y>R?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=C/i,r=P/i):M>R?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=C/s,r=I/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=P/r,s=I/r),this.set(i,s,r,t),this}let E=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(u-d)*(u-d));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(f-v)/E,this.z=(u-d)/E,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vx extends Fr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new rn(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:fi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new pd(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dn extends Vx{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class lm extends rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wx extends rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qi{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zo.copy(i.boundingBox)),Zo.applyMatrix4(e.matrixWorld),this.union(Zo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xr),jo.subVectors(this.max,Xr),Fs.subVectors(e.a,Xr),Hs.subVectors(e.b,Xr),Os.subVectors(e.c,Xr),ki.subVectors(Hs,Fs),Ui.subVectors(Os,Hs),ns.subVectors(Fs,Os);let t=[0,-ki.z,ki.y,0,-Ui.z,Ui.y,0,-ns.z,ns.y,ki.z,0,-ki.x,Ui.z,0,-Ui.x,ns.z,0,-ns.x,-ki.y,ki.x,0,-Ui.y,Ui.x,0,-ns.y,ns.x,0];return!qc(t,Fs,Hs,Os,jo)||(t=[1,0,0,0,1,0,0,0,1],!qc(t,Fs,Hs,Os,jo))?!1:(Jo.crossVectors(ki,Ui),t=[Jo.x,Jo.y,Jo.z],qc(t,Fs,Hs,Os,jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const xi=[new H,new H,new H,new H,new H,new H,new H,new H],Xn=new H,Zo=new Qi,Fs=new H,Hs=new H,Os=new H,ki=new H,Ui=new H,ns=new H,Xr=new H,jo=new H,Jo=new H,is=new H;function qc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){is.fromArray(n,r);const a=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),c=e.dot(is),l=t.dot(is),d=i.dot(is);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const Xx=new Qi,qr=new H,Yc=new H;class Hr{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Xx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qr.subVectors(e,this.center);const t=qr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(qr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qr.copy(e.center).add(Yc)),this.expandByPoint(qr.copy(e.center).sub(Yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const vi=new H,Kc=new H,Qo=new H,Ni=new H,$c=new H,ea=new H,Zc=new H;class md{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Kc.copy(e).add(t).multiplyScalar(.5),Qo.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(Kc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Qo),a=Ni.dot(this.direction),c=-Ni.dot(Qo),l=Ni.lengthSq(),d=Math.abs(1-o*o);let f,u,h,m;if(d>0)if(f=o*c-a,u=o*a-c,m=r*d,f>=0)if(u>=-m)if(u<=m){const v=1/d;f*=v,u*=v,h=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*c)+l;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),h=-f*f+u*(u+2*c)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-c),r),h=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),h=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Kc).addScaledVector(Qo,u),h}intersectSphere(e,t){vi.subVectors(e.center,this.origin);const i=vi.dot(this.direction),s=vi.dot(vi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c;const l=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),d>=0?(r=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,i,s,r){$c.subVectors(t,e),ea.subVectors(i,e),Zc.crossVectors($c,ea);let o=this.direction.dot(Zc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,e);const c=a*this.direction.dot(ea.crossVectors(Ni,ea));if(c<0)return null;const l=a*this.direction.dot($c.cross(Ni));if(l<0||c+l>o)return null;const d=-a*Ni.dot(Zc);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class It{constructor(e,t,i,s,r,o,a,c,l,d,f,u,h,m,v,g){It.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,d,f,u,h,m,v,g)}set(e,t,i,s,r,o,a,c,l,d,f,u,h,m,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=d,p[10]=f,p[14]=u,p[3]=h,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new It().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Bs.setFromMatrixColumn(e,0).length(),r=1/Bs.setFromMatrixColumn(e,1).length(),o=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const u=o*d,h=o*f,m=a*d,v=a*f;t[0]=c*d,t[4]=-c*f,t[8]=l,t[1]=h+m*l,t[5]=u-v*l,t[9]=-a*c,t[2]=v-u*l,t[6]=m+h*l,t[10]=o*c}else if(e.order==="YXZ"){const u=c*d,h=c*f,m=l*d,v=l*f;t[0]=u+v*a,t[4]=m*a-h,t[8]=o*l,t[1]=o*f,t[5]=o*d,t[9]=-a,t[2]=h*a-m,t[6]=v+u*a,t[10]=o*c}else if(e.order==="ZXY"){const u=c*d,h=c*f,m=l*d,v=l*f;t[0]=u-v*a,t[4]=-o*f,t[8]=m+h*a,t[1]=h+m*a,t[5]=o*d,t[9]=v-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const u=o*d,h=o*f,m=a*d,v=a*f;t[0]=c*d,t[4]=m*l-h,t[8]=u*l+v,t[1]=c*f,t[5]=v*l+u,t[9]=h*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const u=o*c,h=o*l,m=a*c,v=a*l;t[0]=c*d,t[4]=v-u*f,t[8]=m*f+h,t[1]=f,t[5]=o*d,t[9]=-a*d,t[2]=-l*d,t[6]=h*f+m,t[10]=u-v*f}else if(e.order==="XZY"){const u=o*c,h=o*l,m=a*c,v=a*l;t[0]=c*d,t[4]=-f,t[8]=l*d,t[1]=u*f+v,t[5]=o*d,t[9]=h*f-m,t[2]=m*f-h,t[6]=a*d,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qx,e,Yx)}lookAt(e,t,i){const s=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Fi.crossVectors(i,yn),Fi.lengthSq()===0&&(Math.abs(i.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Fi.crossVectors(i,yn)),Fi.normalize(),ta.crossVectors(yn,Fi),s[0]=Fi.x,s[4]=ta.x,s[8]=yn.x,s[1]=Fi.y,s[5]=ta.y,s[9]=yn.y,s[2]=Fi.z,s[6]=ta.z,s[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],d=i[1],f=i[5],u=i[9],h=i[13],m=i[2],v=i[6],g=i[10],p=i[14],E=i[3],y=i[7],M=i[11],R=i[15],C=s[0],P=s[4],I=s[8],b=s[12],T=s[1],z=s[5],O=s[9],w=s[13],L=s[2],G=s[6],V=s[10],ee=s[14],W=s[3],$=s[7],J=s[11],te=s[15];return r[0]=o*C+a*T+c*L+l*W,r[4]=o*P+a*z+c*G+l*$,r[8]=o*I+a*O+c*V+l*J,r[12]=o*b+a*w+c*ee+l*te,r[1]=d*C+f*T+u*L+h*W,r[5]=d*P+f*z+u*G+h*$,r[9]=d*I+f*O+u*V+h*J,r[13]=d*b+f*w+u*ee+h*te,r[2]=m*C+v*T+g*L+p*W,r[6]=m*P+v*z+g*G+p*$,r[10]=m*I+v*O+g*V+p*J,r[14]=m*b+v*w+g*ee+p*te,r[3]=E*C+y*T+M*L+R*W,r[7]=E*P+y*z+M*G+R*$,r[11]=E*I+y*O+M*V+R*J,r[15]=E*b+y*w+M*ee+R*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],d=e[2],f=e[6],u=e[10],h=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*c*f-s*l*f-r*a*u+i*l*u+s*a*h-i*c*h)+v*(+t*c*h-t*l*u+r*o*u-s*o*h+s*l*d-r*c*d)+g*(+t*l*f-t*a*h-r*o*f+i*o*h+r*a*d-i*l*d)+p*(-s*a*d-t*c*f+t*a*u+s*o*f-i*o*u+i*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8],f=e[9],u=e[10],h=e[11],m=e[12],v=e[13],g=e[14],p=e[15],E=f*g*l-v*u*l+v*c*h-a*g*h-f*c*p+a*u*p,y=m*u*l-d*g*l-m*c*h+o*g*h+d*c*p-o*u*p,M=d*v*l-m*f*l+m*a*h-o*v*h-d*a*p+o*f*p,R=m*f*c-d*v*c-m*a*u+o*v*u+d*a*g-o*f*g,C=t*E+i*y+s*M+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/C;return e[0]=E*P,e[1]=(v*u*r-f*g*r-v*s*h+i*g*h+f*s*p-i*u*p)*P,e[2]=(a*g*r-v*c*r+v*s*l-i*g*l-a*s*p+i*c*p)*P,e[3]=(f*c*r-a*u*r-f*s*l+i*u*l+a*s*h-i*c*h)*P,e[4]=y*P,e[5]=(d*g*r-m*u*r+m*s*h-t*g*h-d*s*p+t*u*p)*P,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*P,e[7]=(o*u*r-d*c*r+d*s*l-t*u*l-o*s*h+t*c*h)*P,e[8]=M*P,e[9]=(m*f*r-d*v*r-m*i*h+t*v*h+d*i*p-t*f*p)*P,e[10]=(o*v*r-m*a*r+m*i*l-t*v*l-o*i*p+t*a*p)*P,e[11]=(d*a*r-o*f*r-d*i*l+t*f*l+o*i*h-t*a*h)*P,e[12]=R*P,e[13]=(d*v*s-m*f*s+m*i*u-t*v*u-d*i*g+t*f*g)*P,e[14]=(m*a*s-o*v*s-m*i*c+t*v*c+o*i*g-t*a*g)*P,e[15]=(o*f*s-d*a*s+d*i*c-t*f*c-o*i*u+t*a*u)*P,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,d=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+i,d*c-s*o,0,l*c-s*a,d*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,d=o+o,f=a+a,u=r*l,h=r*d,m=r*f,v=o*d,g=o*f,p=a*f,E=c*l,y=c*d,M=c*f,R=i.x,C=i.y,P=i.z;return s[0]=(1-(v+p))*R,s[1]=(h+M)*R,s[2]=(m-y)*R,s[3]=0,s[4]=(h-M)*C,s[5]=(1-(u+p))*C,s[6]=(g+E)*C,s[7]=0,s[8]=(m+y)*P,s[9]=(g-E)*P,s[10]=(1-(u+v))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Bs.set(s[0],s[1],s[2]).length();const o=Bs.set(s[4],s[5],s[6]).length(),a=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],qn.copy(this);const l=1/r,d=1/o,f=1/a;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=d,qn.elements[5]*=d,qn.elements[6]*=d,qn.elements[8]*=f,qn.elements[9]*=f,qn.elements[10]*=f,t.setFromRotationMatrix(qn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=hi,c=!1){const l=this.elements,d=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),h=(i+s)/(i-s);let m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===hi)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===lc)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=hi,c=!1){const l=this.elements,d=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),h=-(i+s)/(i-s);let m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===hi)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===lc)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Bs=new H,qn=new It,qx=new H(0,0,0),Yx=new H(1,1,1),Fi=new H,ta=new H,yn=new H,gf=new It,xf=new zs;class ni{constructor(e=0,t=0,i=0,s=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],d=s[9],f=s[2],u=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xf.setFromEuler(this),this.setFromQuaternion(xf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class gd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Kx=0;const vf=new H,Gs=new zs,_i=new It,na=new H,Yr=new H,$x=new H,Zx=new zs,_f=new H(1,0,0),Mf=new H(0,1,0),yf=new H(0,0,1),Sf={type:"added"},jx={type:"removed"},Vs={type:"childadded",child:null},jc={type:"childremoved",child:null};class pn extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();const e=new H,t=new ni,i=new zs,s=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new nt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(_f,e)}rotateY(e){return this.rotateOnAxis(Mf,e)}rotateZ(e){return this.rotateOnAxis(yf,e)}translateOnAxis(e,t){return vf.copy(e).applyQuaternion(this.quaternion),this.position.add(vf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_f,e)}translateY(e){return this.translateOnAxis(Mf,e)}translateZ(e){return this.translateOnAxis(yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?na.copy(e):na.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Yr,na,this.up):_i.lookAt(na,Yr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(_i),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sf),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jx),jc.child=e,this.dispatchEvent(jc),jc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sf),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,e,$x),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,Zx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),d=o(e.images),f=o(e.shapes),u=o(e.skeletons),h=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}pn.DEFAULT_UP=new H(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yn=new H,Mi=new H,Jc=new H,yi=new H,Ws=new H,Xs=new H,Ef=new H,Qc=new H,el=new H,tl=new H,nl=new At,il=new At,sl=new At;class Vn{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Yn.subVectors(e,t),s.cross(Yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Yn.subVectors(s,t),Mi.subVectors(i,t),Jc.subVectors(e,t);const o=Yn.dot(Yn),a=Yn.dot(Mi),c=Yn.dot(Jc),l=Mi.dot(Mi),d=Mi.dot(Jc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,h=(l*c-a*d)*u,m=(o*d-a*c)*u;return r.set(1-h-m,m,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yi.x),c.addScaledVector(o,yi.y),c.addScaledVector(a,yi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return nl.setScalar(0),il.setScalar(0),sl.setScalar(0),nl.fromBufferAttribute(e,t),il.fromBufferAttribute(e,i),sl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(nl,r.x),o.addScaledVector(il,r.y),o.addScaledVector(sl,r.z),o}static isFrontFacing(e,t,i,s){return Yn.subVectors(i,t),Mi.subVectors(e,t),Yn.cross(Mi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Yn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Vn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Vn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Vn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Vn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Vn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Ws.subVectors(s,i),Xs.subVectors(r,i),Qc.subVectors(e,i);const c=Ws.dot(Qc),l=Xs.dot(Qc);if(c<=0&&l<=0)return t.copy(i);el.subVectors(e,s);const d=Ws.dot(el),f=Xs.dot(el);if(d>=0&&f<=d)return t.copy(s);const u=c*f-d*l;if(u<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(i).addScaledVector(Ws,o);tl.subVectors(e,r);const h=Ws.dot(tl),m=Xs.dot(tl);if(m>=0&&h<=m)return t.copy(r);const v=h*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(Xs,a);const g=d*m-h*f;if(g<=0&&f-d>=0&&h-m>=0)return Ef.subVectors(r,s),a=(f-d)/(f-d+(h-m)),t.copy(s).addScaledVector(Ef,a);const p=1/(g+v+u);return o=v*p,a=u*p,t.copy(i).addScaledVector(Ws,o).addScaledVector(Xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},ia={h:0,s:0,l:0};function rl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Je{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ft.workingColorSpace){if(e=hd(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=rl(o,r,e+1/3),this.g=rl(o,r,e),this.b=rl(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){const i=um[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return ft.workingToColorSpace(nn.copy(this),e),Math.round(Qe(nn.r*255,0,255))*65536+Math.round(Qe(nn.g*255,0,255))*256+Math.round(Qe(nn.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(nn.copy(this),t);const i=nn.r,s=nn.g,r=nn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const d=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=d<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=Rn){ft.workingToColorSpace(nn.copy(this),e);const t=nn.r,i=nn.g,s=nn.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(ia);const i=vo(Hi.h,ia.h,t),s=vo(Hi.s,ia.s,t),r=vo(Hi.l,ia.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new Je;Je.NAMES=um;let Jx=0;class Or extends Fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=_r,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hl,this.blendDst=Ol,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_r&&(i.blending=this.blending),this.side!==ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Hl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ol&&(i.blendDst=this.blendDst),this.blendEquation!==us&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Cr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Wn extends Or{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=jp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ft=new H,sa=new Ie;let Qx=0;class In{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Au,this.updateRanges=[],this.gpuType=Ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sa.fromBufferAttribute(this,t),sa.applyMatrix3(e),this.setXY(t,sa.x,sa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Zn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Au&&(e.usage=this.usage),e}}class dm extends In{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class fm extends In{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ct extends In{constructor(e,t,i){super(new Float32Array(e),t,i)}}let ev=0;const Un=new It,ol=new pn,qs=new H,Sn=new Qi,Kr=new Qi,Kt=new H;class pt extends Fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cm(e)?fm:dm)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new nt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return ol.lookAt(e),ol.updateMatrix(),this.applyMatrix4(ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Kr.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(Sn.min,Kr.min),Sn.expandByPoint(Kt),Kt.addVectors(Sn.max,Kr.max),Sn.expandByPoint(Kt)):(Sn.expandByPoint(Kr.min),Sn.expandByPoint(Kr.max))}Sn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Kt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)Kt.fromBufferAttribute(a,l),c&&(qs.fromBufferAttribute(e,l),Kt.add(qs)),s=Math.max(s,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new In(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new H,c[I]=new H;const l=new H,d=new H,f=new H,u=new Ie,h=new Ie,m=new Ie,v=new H,g=new H;function p(I,b,T){l.fromBufferAttribute(i,I),d.fromBufferAttribute(i,b),f.fromBufferAttribute(i,T),u.fromBufferAttribute(r,I),h.fromBufferAttribute(r,b),m.fromBufferAttribute(r,T),d.sub(l),f.sub(l),h.sub(u),m.sub(u);const z=1/(h.x*m.y-m.x*h.y);isFinite(z)&&(v.copy(d).multiplyScalar(m.y).addScaledVector(f,-h.y).multiplyScalar(z),g.copy(f).multiplyScalar(h.x).addScaledVector(d,-m.x).multiplyScalar(z),a[I].add(v),a[b].add(v),a[T].add(v),c[I].add(g),c[b].add(g),c[T].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let I=0,b=E.length;I<b;++I){const T=E[I],z=T.start,O=T.count;for(let w=z,L=z+O;w<L;w+=3)p(e.getX(w+0),e.getX(w+1),e.getX(w+2))}const y=new H,M=new H,R=new H,C=new H;function P(I){R.fromBufferAttribute(s,I),C.copy(R);const b=a[I];y.copy(b),y.sub(R.multiplyScalar(R.dot(b))).normalize(),M.crossVectors(C,b);const z=M.dot(c[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,z)}for(let I=0,b=E.length;I<b;++I){const T=E[I],z=T.start,O=T.count;for(let w=z,L=z+O;w<L;w+=3)P(e.getX(w+0)),P(e.getX(w+1)),P(e.getX(w+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new In(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,h=i.count;u<h;u++)i.setXYZ(u,0,0,0);const s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,d=new H,f=new H;if(e)for(let u=0,h=e.count;u<h;u+=3){const m=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),a.add(d),c.add(d),l.add(d),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,h=t.count;u<h;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,c){const l=a.array,d=a.itemSize,f=a.normalized,u=new l.constructor(c.length*d);let h=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?h=c[v]*a.data.stride+a.offset:h=c[v]*d;for(let p=0;p<d;p++)u[m++]=l[h++]}return new In(u,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pt,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,i);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let d=0,f=l.length;d<f;d++){const u=l[d],h=e(u,i);c.push(h)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let f=0,u=l.length;f<u;f++){const h=l[f];d.push(h.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(t))}const r=e.morphAttributes;for(const l in r){const d=[],f=r[l];for(let u=0,h=f.length;u<h;u++)d.push(f[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,d=o.length;l<d;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Tf=new It,ss=new md,ra=new Hr,bf=new H,oa=new H,aa=new H,ca=new H,al=new H,la=new H,Af=new H,ua=new H;class Nt extends pn{constructor(e=new pt,t=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){la.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const d=a[c],f=r[c];d!==0&&(al.fromBufferAttribute(f,e),o?la.addScaledVector(al,d):la.addScaledVector(al.sub(t),d))}t.add(la)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(r),ss.copy(e.ray).recast(e.near),!(ra.containsPoint(ss.origin)===!1&&(ss.intersectSphere(ra,bf)===null||ss.origin.distanceToSquared(bf)>(e.far-e.near)**2))&&(Tf.copy(r).invert(),ss.copy(e.ray).applyMatrix4(Tf),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,u=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=o[g.materialIndex],E=Math.max(g.start,h.start),y=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let M=E,R=y;M<R;M+=3){const C=a.getX(M),P=a.getX(M+1),I=a.getX(M+2);s=da(this,p,e,i,l,d,f,C,P,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let g=m,p=v;g<p;g+=3){const E=a.getX(g),y=a.getX(g+1),M=a.getX(g+2);s=da(this,o,e,i,l,d,f,E,y,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=o[g.materialIndex],E=Math.max(g.start,h.start),y=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let M=E,R=y;M<R;M+=3){const C=M,P=M+1,I=M+2;s=da(this,p,e,i,l,d,f,C,P,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let g=m,p=v;g<p;g+=3){const E=g,y=g+1,M=g+2;s=da(this,o,e,i,l,d,f,E,y,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function tv(n,e,t,i,s,r,o,a){let c;if(e.side===hn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===ji,a),c===null)return null;ua.copy(a),ua.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(ua);return l<t.near||l>t.far?null:{distance:l,point:ua.clone(),object:n}}function da(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,oa),n.getVertexPosition(c,aa),n.getVertexPosition(l,ca);const d=tv(n,e,t,i,oa,aa,ca,Af);if(d){const f=new H;Vn.getBarycoord(Af,oa,aa,ca,f),s&&(d.uv=Vn.getInterpolatedAttribute(s,a,c,l,f,new Ie)),r&&(d.uv1=Vn.getInterpolatedAttribute(r,a,c,l,f,new Ie)),o&&(d.normal=Vn.getInterpolatedAttribute(o,a,c,l,f,new H),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new H,materialIndex:0};Vn.getNormal(oa,aa,ca,u.normal),d.face=u,d.barycoord=f}return d}class Fo extends pt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],d=[],f=[];let u=0,h=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(f,2));function m(v,g,p,E,y,M,R,C,P,I,b){const T=M/P,z=R/I,O=M/2,w=R/2,L=C/2,G=P+1,V=I+1;let ee=0,W=0;const $=new H;for(let J=0;J<V;J++){const te=J*z-w;for(let ye=0;ye<G;ye++){const ze=ye*T-O;$[v]=ze*E,$[g]=te*y,$[p]=L,l.push($.x,$.y,$.z),$[v]=0,$[g]=0,$[p]=C>0?1:-1,d.push($.x,$.y,$.z),f.push(ye/P),f.push(1-J/I),ee+=1}}for(let J=0;J<I;J++)for(let te=0;te<P;te++){const ye=u+te+G*J,ze=u+te+G*(J+1),qe=u+(te+1)+G*(J+1),ke=u+(te+1)+G*J;c.push(ye,ze,ke),c.push(ze,qe,ke),W+=6}a.addGroup(h,W,b),h+=W,u+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Dr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function cn(n){const e={};for(let t=0;t<n.length;t++){const i=Dr(n[t]);for(const s in i)e[s]=i[s]}return e}function nv(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function hm(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const Ir={clone:Dr,merge:cn};var iv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fn extends Or{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iv,this.fragmentShader=sv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dr(e.uniforms),this.uniformsGroups=nv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class pm extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Oi=new H,Rf=new Ie,Cf=new Ie;class Bn extends pm{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Po*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,Rf,Cf),t.subVectors(Cf,Rf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(xo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ys=-90,Ks=1;class rv extends pn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Bn(Ys,Ks,e,t);s.layers=this.layers,this.add(s);const r=new Bn(Ys,Ks,e,t);r.layers=this.layers,this.add(r);const o=new Bn(Ys,Ks,e,t);o.layers=this.layers,this.add(o);const a=new Bn(Ys,Ks,e,t);a.layers=this.layers,this.add(a);const c=new Bn(Ys,Ks,e,t);c.layers=this.layers,this.add(c);const l=new Bn(Ys,Ks,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===lc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,d]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,d),e.setRenderTarget(f,u,h),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class mm extends rn{constructor(e=[],t=wr,i,s,r,o,a,c,l,d){super(e,t,i,s,r,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ov extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new mm(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fo(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:Dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:Ci});r.uniforms.tEquirect.value=t;const o=new Nt(s,r),a=t.minFilter;return t.minFilter===ps&&(t.minFilter=fi),new rv(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}class ms extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const av={type:"move"};class cl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ms,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ms,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ms,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,i),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const d=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=d.position.distanceTo(f.position),h=.02,m=.005;l.inputState.pinching&&u>h+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=h-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(av)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ms;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class xd{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=t,this.far=i}clone(){return new xd(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class cv extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class gm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Au,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const an=new H;class pi{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Zn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new In(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new pi(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class xm extends Or{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let $s;const $r=new H,Zs=new H,js=new H,Js=new Ie,Zr=new Ie,vm=new It,fa=new H,jr=new H,ha=new H,wf=new Ie,ll=new Ie,Pf=new Ie;class lv extends pn{constructor(e=new xm){if(super(),this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new pt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new gm(t,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new pi(i,3,0,!1)),$s.setAttribute("uv",new pi(i,2,3,!1))}this.geometry=$s,this.material=e,this.center=new Ie(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),vm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-js.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;pa(fa.set(-.5,-.5,0),js,o,Zs,s,r),pa(jr.set(.5,-.5,0),js,o,Zs,s,r),pa(ha.set(.5,.5,0),js,o,Zs,s,r),wf.set(0,0),ll.set(1,0),Pf.set(1,1);let a=e.ray.intersectTriangle(fa,jr,ha,!1,$r);if(a===null&&(pa(jr.set(-.5,.5,0),js,o,Zs,s,r),ll.set(0,1),a=e.ray.intersectTriangle(fa,ha,jr,!1,$r),a===null))return;const c=e.ray.origin.distanceTo($r);c<e.near||c>e.far||t.push({distance:c,point:$r.clone(),uv:Vn.getInterpolation($r,fa,jr,ha,wf,ll,Pf,new Ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function pa(n,e,t,i,s,r){Js.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Zr.x=r*Js.x-s*Js.y,Zr.y=s*Js.x+r*Js.y):Zr.copy(Js),n.copy(e),n.x+=Zr.x,n.y+=Zr.y,n.applyMatrix4(vm)}const ul=new H,uv=new H,dv=new nt;class Wi{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=ul.subVectors(i,t).cross(uv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ul),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||dv.getNormalMatrix(e),s=this.coplanarPoint(ul).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const rs=new Hr,fv=new Ie(.5,.5),ma=new H;class _m{constructor(e=new Wi,t=new Wi,i=new Wi,s=new Wi,r=new Wi,o=new Wi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hi,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],d=r[4],f=r[5],u=r[6],h=r[7],m=r[8],v=r[9],g=r[10],p=r[11],E=r[12],y=r[13],M=r[14],R=r[15];if(s[0].setComponents(l-o,h-d,p-m,R-E).normalize(),s[1].setComponents(l+o,h+d,p+m,R+E).normalize(),s[2].setComponents(l+a,h+f,p+v,R+y).normalize(),s[3].setComponents(l-a,h-f,p-v,R-y).normalize(),i)s[4].setComponents(c,u,g,M).normalize(),s[5].setComponents(l-c,h-u,p-g,R-M).normalize();else if(s[4].setComponents(l-c,h-u,p-g,R-M).normalize(),t===hi)s[5].setComponents(l+c,h+u,p+g,R+M).normalize();else if(t===lc)s[5].setComponents(c,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);const t=fv.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(ma.x=s.normal.x>0?e.max.x:e.min.x,ma.y=s.normal.y>0?e.max.y:e.min.y,ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class vd extends Or{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const dc=new H,fc=new H,Lf=new It,Jr=new md,ga=new Hr,dl=new H,Df=new H;class hv extends pn{constructor(e=new pt,t=new vd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)dc.fromBufferAttribute(t,s-1),fc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=dc.distanceTo(fc);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,e.ray.intersectsSphere(ga)===!1)return;Lf.copy(s).invert(),Jr.copy(e.ray).applyMatrix4(Lf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const h=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=h,g=m-1;v<g;v+=l){const p=d.getX(v),E=d.getX(v+1),y=xa(this,e,Jr,c,p,E,v);y&&t.push(y)}if(this.isLineLoop){const v=d.getX(m-1),g=d.getX(h),p=xa(this,e,Jr,c,v,g,m-1);p&&t.push(p)}}else{const h=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=h,g=m-1;v<g;v+=l){const p=xa(this,e,Jr,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=xa(this,e,Jr,c,m-1,h,m-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function xa(n,e,t,i,s,r,o){const a=n.geometry.attributes.position;if(dc.fromBufferAttribute(a,s),fc.fromBufferAttribute(a,r),t.distanceSqToSegment(dc,fc,dl,Df)>i)return;dl.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(dl);if(!(l<e.near||l>e.far))return{distance:l,point:Df.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const If=new H,zf=new H;class Mm extends hv{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)If.fromBufferAttribute(t,s),zf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+If.distanceTo(zf);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class kf extends rn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Ln,this.minFilter=Ln,this.generateMipmaps=!1,this.needsUpdate=!0}}class pv extends rn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ym extends rn{constructor(e,t,i=Cs,s,r,o,a=Ln,c=Ln,l,d=Co,f=1){if(d!==Co&&d!==wo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,s,r,o,a,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Sm extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class _d extends pt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const d=[],f=[],u=[],h=[];let m=0;const v=[],g=i/2;let p=0;E(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new ct(f,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2));function E(){const M=new H,R=new H;let C=0;const P=(t-e)/i;for(let I=0;I<=r;I++){const b=[],T=I/r,z=T*(t-e)+e;for(let O=0;O<=s;O++){const w=O/s,L=w*c+a,G=Math.sin(L),V=Math.cos(L);R.x=z*G,R.y=-T*i+g,R.z=z*V,f.push(R.x,R.y,R.z),M.set(G,P,V).normalize(),u.push(M.x,M.y,M.z),h.push(w,1-T),b.push(m++)}v.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){const T=v[b][I],z=v[b+1][I],O=v[b+1][I+1],w=v[b][I+1];(e>0||b!==0)&&(d.push(T,z,w),C+=3),(t>0||b!==r-1)&&(d.push(z,O,w),C+=3)}l.addGroup(p,C,0),p+=C}function y(M){const R=m,C=new Ie,P=new H;let I=0;const b=M===!0?e:t,T=M===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,g*T,0),u.push(0,T,0),h.push(.5,.5),m++;const z=m;for(let O=0;O<=s;O++){const L=O/s*c+a,G=Math.cos(L),V=Math.sin(L);P.x=b*V,P.y=g*T,P.z=b*G,f.push(P.x,P.y,P.z),u.push(0,T,0),C.x=G*.5+.5,C.y=V*.5*T+.5,h.push(C.x,C.y),m++}for(let O=0;O<s;O++){const w=R+O,L=z+O;M===!0?d.push(L,L+1,w):d.push(L+1,L,w),I+=3}l.addGroup(p,I,M===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _d(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Md extends _d{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Md(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ho extends pt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,d=c+1,f=e/a,u=t/c,h=[],m=[],v=[],g=[];for(let p=0;p<d;p++){const E=p*u-o;for(let y=0;y<l;y++){const M=y*f-r;m.push(M,-E,0),v.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){const y=E+l*p,M=E+l*(p+1),R=E+1+l*(p+1),C=E+1+l*p;h.push(y,M,C),h.push(M,R,C)}this.setIndex(h),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ho(e.width,e.height,e.widthSegments,e.heightSegments)}}class yd extends pt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const d=[],f=new H,u=new H,h=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){const E=[],y=p/i;let M=0;p===0&&o===0?M=.5/t:p===i&&c===Math.PI&&(M=-.5/t);for(let R=0;R<=t;R++){const C=R/t;f.x=-e*Math.cos(s+C*r)*Math.sin(o+y*a),f.y=e*Math.cos(o+y*a),f.z=e*Math.sin(s+C*r)*Math.sin(o+y*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(C+M,1-y),E.push(l++)}d.push(E)}for(let p=0;p<i;p++)for(let E=0;E<t;E++){const y=d[p][E+1],M=d[p][E],R=d[p+1][E],C=d[p+1][E+1];(p!==0||o>0)&&h.push(y,M,C),(p!==i-1||c<Math.PI)&&h.push(M,R,C)}this.setIndex(h),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yd(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class mv extends pt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],i=new Set,s=new H,r=new H;if(e.index!==null){const o=e.attributes.position,a=e.index;let c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,d=c.length;l<d;++l){const f=c[l],u=f.start,h=f.count;for(let m=u,v=u+h;m<v;m+=3)for(let g=0;g<3;g++){const p=a.getX(m+g),E=a.getX(m+(g+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,E),Uf(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){const d=3*a+l,f=3*a+(l+1)%3;s.fromBufferAttribute(o,d),r.fromBufferAttribute(o,f),Uf(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new ct(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function Uf(n,e,t){const i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}class gv extends Or{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xv extends Or{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Em extends pm{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class vv extends pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class _v extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Mv{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class Ru extends gm{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const Nf=new It;class yv{constructor(e,t,i=0,s=1/0){this.ray=new md(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new gd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Nf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nf),this}intersectObject(e,t=!0,i=[]){return Cu(e,this,i,t),i.sort(Ff),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Cu(e[s],this,i,t);return i.sort(Ff),i}}function Ff(n,e){return n.distance-e.distance}function Cu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Cu(r[o],e,t,!0)}}const Hf=new H,va=new H,Qs=new H,er=new H,fl=new H,Sv=new H,Ev=new H;class Tv{constructor(e=new H,t=new H){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Hf.subVectors(e,this.start),va.subVectors(this.end,this.start);const i=va.dot(va);let r=va.dot(Hf)/i;return t&&(r=Qe(r,0,1)),r}closestPointToPoint(e,t,i){const s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=Sv,i=Ev){const s=10000000000000001e-32;let r,o;const a=this.start,c=e.start,l=this.end,d=e.end;Qs.subVectors(l,a),er.subVectors(d,c),fl.subVectors(a,c);const f=Qs.dot(Qs),u=er.dot(er),h=er.dot(fl);if(f<=s&&u<=s)return t.copy(a),i.copy(c),t.sub(i),t.dot(t);if(f<=s)r=0,o=h/u,o=Qe(o,0,1);else{const m=Qs.dot(fl);if(u<=s)o=0,r=Qe(-m/f,0,1);else{const v=Qs.dot(er),g=f*u-v*v;g!==0?r=Qe((v*h-m*u)/g,0,1):r=0,o=(v*r+h)/u,o<0?(o=0,r=Qe(-m/f,0,1)):o>1&&(o=1,r=Qe((v-m)/f,0,1))}}return t.copy(a).add(Qs.multiplyScalar(r)),i.copy(c).add(er.multiplyScalar(o)),t.sub(i),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class bv extends Mm{constructor(e=10,t=10,i=4473924,s=8947848){i=new Je(i),s=new Je(s);const r=t/2,o=e/t,a=e/2,c=[],l=[];for(let u=0,h=0,m=-a;u<=t;u++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);const v=u===r?i:s;v.toArray(l,h),h+=3,v.toArray(l,h),h+=3,v.toArray(l,h),h+=3,v.toArray(l,h),h+=3}const d=new pt;d.setAttribute("position",new ct(c,3)),d.setAttribute("color",new ct(l,3));const f=new vd({vertexColors:!0,toneMapped:!1});super(d,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function Of(n,e,t,i){const s=Av(i);switch(t){case im:return n*e;case rm:return n*e/s.components*s.byteLength;case ud:return n*e/s.components*s.byteLength;case om:return n*e*2/s.components*s.byteLength;case dd:return n*e*2/s.components*s.byteLength;case sm:return n*e*3/s.components*s.byteLength;case jn:return n*e*4/s.components*s.byteLength;case fd:return n*e*4/s.components*s.byteLength;case Va:case Wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xa:case qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ql:case tu:return Math.max(n,16)*Math.max(e,8)/4;case Jl:case eu:return Math.max(n,8)*Math.max(e,8)/2;case nu:case iu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case su:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ou:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case au:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case cu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case lu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case uu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case du:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case fu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case hu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case pu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case mu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case gu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case xu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case vu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case _u:case Mu:case yu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Su:case Eu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Tu:case bu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Av(n){switch(n){case ti:case Qp:return{byteLength:1,components:1};case Ao:case em:case wi:return{byteLength:2,components:1};case cd:case ld:return{byteLength:2,components:4};case Cs:case ad:case Ri:return{byteLength:4,components:1};case tm:case nm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:od}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=od);function Tm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Rv(n){const e=new WeakMap;function t(a,c){const l=a.array,d=a.usage,f=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,d),a.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const d=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,d);else{f.sort((h,m)=>h.start-m.start);let u=0;for(let h=1;h<f.length;h++){const m=f[u],v=f[h];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,f[u]=v)}f.length=u+1;for(let h=0,m=f.length;h<m;h++){const v=f[h];n.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Cv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wv=`#ifdef USE_ALPHAHASH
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
#endif`,Pv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Iv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zv=`#ifdef USE_AOMAP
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
#endif`,kv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uv=`#ifdef USE_BATCHING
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
#endif`,Nv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ov=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bv=`#ifdef USE_IRIDESCENCE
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
#endif`,Gv=`#ifdef USE_BUMPMAP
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
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$v=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jv=`#define PI 3.141592653589793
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
} // validated`,Jv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qv=`vec3 transformedNormal = objectNormal;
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
#endif`,e_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s_="gl_FragColor = linearToOutputTexel( gl_FragColor );",r_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o_=`#ifdef USE_ENVMAP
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
#endif`,a_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,c_=`#ifdef USE_ENVMAP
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
#endif`,l_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u_=`#ifdef USE_ENVMAP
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
#endif`,d_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m_=`#ifdef USE_GRADIENTMAP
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
}`,g_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,__=`uniform bool receiveShadow;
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
#endif`,M_=`#ifdef USE_ENVMAP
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
#endif`,y_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b_=`PhysicalMaterial material;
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
#endif`,A_=`struct PhysicalMaterial {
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
}`,R_=`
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
#endif`,C_=`#if defined( RE_IndirectDiffuse )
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
#endif`,w_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N_=`#if defined( USE_POINTS_UV )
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
#endif`,F_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V_=`#ifdef USE_MORPHTARGETS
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
#endif`,W_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Z_=`#ifdef USE_NORMALMAP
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
#endif`,j_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,aM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fM=`float getShadowMask() {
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
}`,hM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pM=`#ifdef USE_SKINNING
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
#endif`,mM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gM=`#ifdef USE_SKINNING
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
#endif`,xM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_M=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,MM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yM=`#ifdef USE_TRANSMISSION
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
#endif`,SM=`#ifdef USE_TRANSMISSION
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
#endif`,EM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const RM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,CM=`uniform sampler2D t2D;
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
}`,wM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,LM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IM=`#include <common>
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
}`,zM=`#if DEPTH_PACKING == 3200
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
}`,kM=`#define DISTANCE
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
}`,UM=`#define DISTANCE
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
}`,NM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,FM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HM=`uniform float scale;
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
}`,OM=`uniform vec3 diffuse;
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
}`,BM=`#include <common>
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
}`,GM=`uniform vec3 diffuse;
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
}`,VM=`#define LAMBERT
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
}`,WM=`#define LAMBERT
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
}`,XM=`#define MATCAP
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
}`,qM=`#define MATCAP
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
}`,YM=`#define NORMAL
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
}`,KM=`#define NORMAL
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
}`,$M=`#define PHONG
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
}`,ZM=`#define PHONG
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
}`,jM=`#define STANDARD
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
}`,JM=`#define STANDARD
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
}`,QM=`#define TOON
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
}`,ey=`#define TOON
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
}`,ty=`uniform float size;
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
}`,ny=`uniform vec3 diffuse;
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
}`,iy=`#include <common>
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
}`,sy=`uniform vec3 color;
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
}`,ry=`uniform float rotation;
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
}`,oy=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Cv,alphahash_pars_fragment:wv,alphamap_fragment:Pv,alphamap_pars_fragment:Lv,alphatest_fragment:Dv,alphatest_pars_fragment:Iv,aomap_fragment:zv,aomap_pars_fragment:kv,batching_pars_vertex:Uv,batching_vertex:Nv,begin_vertex:Fv,beginnormal_vertex:Hv,bsdfs:Ov,iridescence_fragment:Bv,bumpmap_pars_fragment:Gv,clipping_planes_fragment:Vv,clipping_planes_pars_fragment:Wv,clipping_planes_pars_vertex:Xv,clipping_planes_vertex:qv,color_fragment:Yv,color_pars_fragment:Kv,color_pars_vertex:$v,color_vertex:Zv,common:jv,cube_uv_reflection_fragment:Jv,defaultnormal_vertex:Qv,displacementmap_pars_vertex:e_,displacementmap_vertex:t_,emissivemap_fragment:n_,emissivemap_pars_fragment:i_,colorspace_fragment:s_,colorspace_pars_fragment:r_,envmap_fragment:o_,envmap_common_pars_fragment:a_,envmap_pars_fragment:c_,envmap_pars_vertex:l_,envmap_physical_pars_fragment:M_,envmap_vertex:u_,fog_vertex:d_,fog_pars_vertex:f_,fog_fragment:h_,fog_pars_fragment:p_,gradientmap_pars_fragment:m_,lightmap_pars_fragment:g_,lights_lambert_fragment:x_,lights_lambert_pars_fragment:v_,lights_pars_begin:__,lights_toon_fragment:y_,lights_toon_pars_fragment:S_,lights_phong_fragment:E_,lights_phong_pars_fragment:T_,lights_physical_fragment:b_,lights_physical_pars_fragment:A_,lights_fragment_begin:R_,lights_fragment_maps:C_,lights_fragment_end:w_,logdepthbuf_fragment:P_,logdepthbuf_pars_fragment:L_,logdepthbuf_pars_vertex:D_,logdepthbuf_vertex:I_,map_fragment:z_,map_pars_fragment:k_,map_particle_fragment:U_,map_particle_pars_fragment:N_,metalnessmap_fragment:F_,metalnessmap_pars_fragment:H_,morphinstance_vertex:O_,morphcolor_vertex:B_,morphnormal_vertex:G_,morphtarget_pars_vertex:V_,morphtarget_vertex:W_,normal_fragment_begin:X_,normal_fragment_maps:q_,normal_pars_fragment:Y_,normal_pars_vertex:K_,normal_vertex:$_,normalmap_pars_fragment:Z_,clearcoat_normal_fragment_begin:j_,clearcoat_normal_fragment_maps:J_,clearcoat_pars_fragment:Q_,iridescence_pars_fragment:eM,opaque_fragment:tM,packing:nM,premultiplied_alpha_fragment:iM,project_vertex:sM,dithering_fragment:rM,dithering_pars_fragment:oM,roughnessmap_fragment:aM,roughnessmap_pars_fragment:cM,shadowmap_pars_fragment:lM,shadowmap_pars_vertex:uM,shadowmap_vertex:dM,shadowmask_pars_fragment:fM,skinbase_vertex:hM,skinning_pars_vertex:pM,skinning_vertex:mM,skinnormal_vertex:gM,specularmap_fragment:xM,specularmap_pars_fragment:vM,tonemapping_fragment:_M,tonemapping_pars_fragment:MM,transmission_fragment:yM,transmission_pars_fragment:SM,uv_pars_fragment:EM,uv_pars_vertex:TM,uv_vertex:bM,worldpos_vertex:AM,background_vert:RM,background_frag:CM,backgroundCube_vert:wM,backgroundCube_frag:PM,cube_vert:LM,cube_frag:DM,depth_vert:IM,depth_frag:zM,distanceRGBA_vert:kM,distanceRGBA_frag:UM,equirect_vert:NM,equirect_frag:FM,linedashed_vert:HM,linedashed_frag:OM,meshbasic_vert:BM,meshbasic_frag:GM,meshlambert_vert:VM,meshlambert_frag:WM,meshmatcap_vert:XM,meshmatcap_frag:qM,meshnormal_vert:YM,meshnormal_frag:KM,meshphong_vert:$M,meshphong_frag:ZM,meshphysical_vert:jM,meshphysical_frag:JM,meshtoon_vert:QM,meshtoon_frag:ey,points_vert:ty,points_frag:ny,shadow_vert:iy,shadow_frag:sy,sprite_vert:ry,sprite_frag:oy},pe={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},vn={basic:{uniforms:cn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:cn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Je(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:cn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:cn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:cn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Je(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:cn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:cn([pe.points,pe.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:cn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:cn([pe.common,pe.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:cn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:cn([pe.sprite,pe.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:cn([pe.common,pe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:cn([pe.lights,pe.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};vn.physical={uniforms:cn([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const _a={r:0,b:0,g:0},os=new ni,ay=new It;function cy(n,e,t,i,s,r,o){const a=new Je(0);let c=r===!0?0:1,l,d,f=null,u=0,h=null;function m(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?t:e).get(M)),M}function v(y){let M=!1;const R=m(y);R===null?p(a,c):R&&R.isColor&&(p(R,1),M=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,M){const R=m(M);R&&(R.isCubeTexture||R.mapping===Rc)?(d===void 0&&(d=new Nt(new Fo(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Dr(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),os.copy(M.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),d.material.uniforms.envMap.value=R,d.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(ay.makeRotationFromEuler(os)),d.material.toneMapped=ft.getTransfer(R.colorSpace)!==Mt,(f!==R||u!==R.version||h!==n.toneMapping)&&(d.material.needsUpdate=!0,f=R,u=R.version,h=n.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Nt(new Ho(2,2),new fn({name:"BackgroundMaterial",uniforms:Dr(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ft.getTransfer(R.colorSpace)!==Mt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||u!==R.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=R,u=R.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(_a,hm(n)),i.buffers.color.setClear(_a.r,_a.g,_a.b,M,o)}function E(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:g,dispose:E}}function ly(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(T,z,O,w,L){let G=!1;const V=f(w,O,z);r!==V&&(r=V,l(r.object)),G=h(T,w,O,L),G&&m(T,w,O,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,M(T,z,O,w),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return n.createVertexArray()}function l(T){return n.bindVertexArray(T)}function d(T){return n.deleteVertexArray(T)}function f(T,z,O){const w=O.wireframe===!0;let L=i[T.id];L===void 0&&(L={},i[T.id]=L);let G=L[z.id];G===void 0&&(G={},L[z.id]=G);let V=G[w];return V===void 0&&(V=u(c()),G[w]=V),V}function u(T){const z=[],O=[],w=[];for(let L=0;L<t;L++)z[L]=0,O[L]=0,w[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:O,attributeDivisors:w,object:T,attributes:{},index:null}}function h(T,z,O,w){const L=r.attributes,G=z.attributes;let V=0;const ee=O.getAttributes();for(const W in ee)if(ee[W].location>=0){const J=L[W];let te=G[W];if(te===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(te=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(te=T.instanceColor)),J===void 0||J.attribute!==te||te&&J.data!==te.data)return!0;V++}return r.attributesNum!==V||r.index!==w}function m(T,z,O,w){const L={},G=z.attributes;let V=0;const ee=O.getAttributes();for(const W in ee)if(ee[W].location>=0){let J=G[W];J===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(J=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(J=T.instanceColor));const te={};te.attribute=J,J&&J.data&&(te.data=J.data),L[W]=te,V++}r.attributes=L,r.attributesNum=V,r.index=w}function v(){const T=r.newAttributes;for(let z=0,O=T.length;z<O;z++)T[z]=0}function g(T){p(T,0)}function p(T,z){const O=r.newAttributes,w=r.enabledAttributes,L=r.attributeDivisors;O[T]=1,w[T]===0&&(n.enableVertexAttribArray(T),w[T]=1),L[T]!==z&&(n.vertexAttribDivisor(T,z),L[T]=z)}function E(){const T=r.newAttributes,z=r.enabledAttributes;for(let O=0,w=z.length;O<w;O++)z[O]!==T[O]&&(n.disableVertexAttribArray(O),z[O]=0)}function y(T,z,O,w,L,G,V){V===!0?n.vertexAttribIPointer(T,z,O,L,G):n.vertexAttribPointer(T,z,O,w,L,G)}function M(T,z,O,w){v();const L=w.attributes,G=O.getAttributes(),V=z.defaultAttributeValues;for(const ee in G){const W=G[ee];if(W.location>=0){let $=L[ee];if($===void 0&&(ee==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),ee==="instanceColor"&&T.instanceColor&&($=T.instanceColor)),$!==void 0){const J=$.normalized,te=$.itemSize,ye=e.get($);if(ye===void 0)continue;const ze=ye.buffer,qe=ye.type,ke=ye.bytesPerElement,Q=qe===n.INT||qe===n.UNSIGNED_INT||$.gpuType===ad;if($.isInterleavedBufferAttribute){const ie=$.data,ve=ie.stride,Fe=$.offset;if(ie.isInstancedInterleavedBuffer){for(let ge=0;ge<W.locationSize;ge++)p(W.location+ge,ie.meshPerAttribute);T.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ge=0;ge<W.locationSize;ge++)g(W.location+ge);n.bindBuffer(n.ARRAY_BUFFER,ze);for(let ge=0;ge<W.locationSize;ge++)y(W.location+ge,te/W.locationSize,qe,J,ve*ke,(Fe+te/W.locationSize*ge)*ke,Q)}else{if($.isInstancedBufferAttribute){for(let ie=0;ie<W.locationSize;ie++)p(W.location+ie,$.meshPerAttribute);T.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ie=0;ie<W.locationSize;ie++)g(W.location+ie);n.bindBuffer(n.ARRAY_BUFFER,ze);for(let ie=0;ie<W.locationSize;ie++)y(W.location+ie,te/W.locationSize,qe,J,te*ke,te/W.locationSize*ie*ke,Q)}}else if(V!==void 0){const J=V[ee];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(W.location,J);break;case 3:n.vertexAttrib3fv(W.location,J);break;case 4:n.vertexAttrib4fv(W.location,J);break;default:n.vertexAttrib1fv(W.location,J)}}}}E()}function R(){I();for(const T in i){const z=i[T];for(const O in z){const w=z[O];for(const L in w)d(w[L].object),delete w[L];delete z[O]}delete i[T]}}function C(T){if(i[T.id]===void 0)return;const z=i[T.id];for(const O in z){const w=z[O];for(const L in w)d(w[L].object),delete w[L];delete z[O]}delete i[T.id]}function P(T){for(const z in i){const O=i[z];if(O[T.id]===void 0)continue;const w=O[T.id];for(const L in w)d(w[L].object),delete w[L];delete O[T.id]}}function I(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:g,disableUnusedAttributes:E}}function uy(n,e,t){let i;function s(l){i=l}function r(l,d){n.drawArrays(i,l,d),t.update(d,i,1)}function o(l,d,f){f!==0&&(n.drawArraysInstanced(i,l,d,f),t.update(d,i,f))}function a(l,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,f);let h=0;for(let m=0;m<f;m++)h+=d[m];t.update(h,i,1)}function c(l,d,f,u){if(f===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<l.length;m++)o(l[m],d[m],u[m]);else{h.multiDrawArraysInstancedWEBGL(i,l,0,d,0,u,0,f);let m=0;for(let v=0;v<f;v++)m+=d[v]*u[v];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function dy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==jn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const I=P===wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==ti&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ri&&!I)}function c(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:R,maxSamples:C}}function fy(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Wi,a=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const h=f.length!==0||u||i!==0||s;return s=u,i=f.length,h},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=d(f,u,0)},this.setState=function(f,u,h){const m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?d(null):l();else{const E=r?0:i,y=E*4;let M=p.clippingState||null;c.value=M,M=d(m,u,y,h);for(let R=0;R!==y;++R)M[R]=t[R];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,u,h,m){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=h+v*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,M=h;y!==v;++y,M+=4)o.copy(f[y]).applyMatrix4(E,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function hy(n){let e=new WeakMap;function t(o,a){return a===Kl?o.mapping=wr:a===$l&&(o.mapping=Pr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Kl||a===$l)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new ov(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const ur=4,Bf=[.125,.215,.35,.446,.526,.582],ds=20,hl=new Em,Gf=new Je;let pl=null,ml=0,gl=0,xl=!1;const ls=(1+Math.sqrt(5))/2,tr=1/ls,Vf=[new H(-ls,tr,0),new H(ls,tr,0),new H(-tr,0,ls),new H(tr,0,ls),new H(0,ls,-tr),new H(0,ls,tr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],py=new H;class Wf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=py}=r;pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pl,ml,gl),this._renderer.xr.enabled=xl,e.scissorTest=!1,Ma(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wr||e.mapping===Pr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:wi,format:jn,colorSpace:Lr,depthBuffer:!1},s=Xf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xf(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=my(r)),this._blurMaterial=gy(r,e,t)}return s}_compileMaterial(e){const t=new Nt(this._lodPlanes[0],e);this._renderer.compile(t,hl)}_sceneToCubeUV(e,t,i,s,r){const c=new Bn(90,1,t,i),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,h=f.toneMapping;f.getClearColor(Gf),f.toneMapping=$i,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const v=new Wn({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),g=new Nt(new Fo,v);let p=!1;const E=e.background;E?E.isColor&&(v.color.copy(E),e.background=null,p=!0):(v.color.copy(Gf),p=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[y],r.y,r.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[y]));const R=this._cubeSize;Ma(s,M*R,y>2?R:0,R,R),f.setRenderTarget(s),p&&f.render(g,c),f.render(e,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=h,f.autoClear=u,e.background=E}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===wr||e.mapping===Pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Ma(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,hl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Vf[(s-r-1)%Vf.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new Nt(this._lodPlanes[s],l),u=l.uniforms,h=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*ds-1),v=r/m,g=isFinite(r)?1+Math.floor(d*v):ds;g>ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ds}`);const p=[];let E=0;for(let P=0;P<ds;++P){const I=P/v,b=Math.exp(-I*I/2);p.push(b),P===0?E+=b:P<g&&(E+=2*b)}for(let P=0;P<p.length;P++)p[P]=p[P]/E;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-i;const M=this._sizeLods[s],R=3*M*(s>y-ur?s-y+ur:0),C=4*(this._cubeSize-M);Ma(t,R,C,3*M,2*M),c.setRenderTarget(t),c.render(f,hl)}}function my(n){const e=[],t=[],i=[];let s=n;const r=n-ur+1+Bf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>n-ur?c=Bf[o-n+ur-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),d=-l,f=1+l,u=[d,d,f,d,f,f,d,d,f,f,d,f],h=6,m=6,v=3,g=2,p=1,E=new Float32Array(v*m*h),y=new Float32Array(g*m*h),M=new Float32Array(p*m*h);for(let C=0;C<h;C++){const P=C%3*2/3-1,I=C>2?0:-1,b=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];E.set(b,v*m*C),y.set(u,g*m*C);const T=[C,C,C,C,C,C];M.set(T,p*m*C)}const R=new pt;R.setAttribute("position",new In(E,v)),R.setAttribute("uv",new In(y,g)),R.setAttribute("faceIndex",new In(M,p)),e.push(R),s>ur&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Xf(n,e,t){const i=new Dn(n,e,t);return i.texture.mapping=Rc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ma(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function gy(n,e,t){const i=new Float32Array(ds),s=new H(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sd(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function qf(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sd(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Yf(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Sd(){return`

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
	`}function xy(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Kl||c===$l,d=c===wr||c===Pr;if(l||d){let f=e.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Wf(n)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const h=a.image;return l&&h&&h.height>0||d&&h&&s(h)?(t===null&&(t=new Wf(n)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function vy(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Lo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function _y(n,e,t,i){const s={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];const h=r.get(u);h&&(e.remove(h),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function c(f){const u=f.attributes;for(const h in u)e.update(u[h],n.ARRAY_BUFFER)}function l(f){const u=[],h=f.index,m=f.attributes.position;let v=0;if(h!==null){const E=h.array;v=h.version;for(let y=0,M=E.length;y<M;y+=3){const R=E[y+0],C=E[y+1],P=E[y+2];u.push(R,C,C,P,P,R)}}else if(m!==void 0){const E=m.array;v=m.version;for(let y=0,M=E.length/3-1;y<M;y+=3){const R=y+0,C=y+1,P=y+2;u.push(R,C,C,P,P,R)}}else return;const g=new(cm(u)?fm:dm)(u,1);g.version=v;const p=r.get(f);p&&e.remove(p),r.set(f,g)}function d(f){const u=r.get(f);if(u){const h=f.index;h!==null&&u.version<h.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:d}}function My(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,h){n.drawElements(i,h,r,u*o),t.update(h,i,1)}function l(u,h,m){m!==0&&(n.drawElementsInstanced(i,h,r,u*o,m),t.update(h,i,m))}function d(u,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=h[p];t.update(g,i,1)}function f(u,h,m,v){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/o,h[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,h,0,r,u,0,v,0,m);let p=0;for(let E=0;E<m;E++)p+=h[E]*v[E];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function yy(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Sy(n,e,t){const i=new WeakMap,s=new At;function r(o,a,c){const l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0;let u=i.get(a);if(u===void 0||u.count!==f){let b=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();const h=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let y=0;h===!0&&(y=1),m===!0&&(y=2),v===!0&&(y=3);let M=a.attributes.position.count*y,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const C=new Float32Array(M*R*4*f),P=new lm(C,M,R,f);P.type=Ri,P.needsUpdate=!0;const I=y*4;for(let T=0;T<f;T++){const z=g[T],O=p[T],w=E[T],L=M*R*4*T;for(let G=0;G<z.count;G++){const V=G*I;h===!0&&(s.fromBufferAttribute(z,G),C[L+V+0]=s.x,C[L+V+1]=s.y,C[L+V+2]=s.z,C[L+V+3]=0),m===!0&&(s.fromBufferAttribute(O,G),C[L+V+4]=s.x,C[L+V+5]=s.y,C[L+V+6]=s.z,C[L+V+7]=0),v===!0&&(s.fromBufferAttribute(w,G),C[L+V+8]=s.x,C[L+V+9]=s.y,C[L+V+10]=s.z,C[L+V+11]=w.itemSize===4?s.w:1)}}u={count:f,texture:P,size:new Ie(M,R)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let h=0;for(let v=0;v<l.length;v++)h+=l[v];const m=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Ey(n,e,t,i){let s=new WeakMap;function r(c){const l=i.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const bm=new rn,Kf=new ym(1,1),Am=new lm,Rm=new Wx,Cm=new mm,$f=[],Zf=[],jf=new Float32Array(16),Jf=new Float32Array(9),Qf=new Float32Array(4);function Br(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=$f[s];if(r===void 0&&(r=new Float32Array(s),$f[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Cc(n,e){let t=Zf[e];t===void 0&&(t=new Int32Array(e),Zf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ty(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function by(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function Ay(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function Ry(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function Cy(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;Qf.set(i),n.uniformMatrix2fv(this.addr,!1,Qf),Yt(t,i)}}function wy(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;Jf.set(i),n.uniformMatrix3fv(this.addr,!1,Jf),Yt(t,i)}}function Py(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;jf.set(i),n.uniformMatrix4fv(this.addr,!1,jf),Yt(t,i)}}function Ly(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Dy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function Iy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function zy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function ky(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Uy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function Ny(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function Fy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function Hy(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Kf.compareFunction=am,r=Kf):r=bm,t.setTexture2D(e||r,s)}function Oy(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Rm,s)}function By(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Cm,s)}function Gy(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Am,s)}function Vy(n){switch(n){case 5126:return Ty;case 35664:return by;case 35665:return Ay;case 35666:return Ry;case 35674:return Cy;case 35675:return wy;case 35676:return Py;case 5124:case 35670:return Ly;case 35667:case 35671:return Dy;case 35668:case 35672:return Iy;case 35669:case 35673:return zy;case 5125:return ky;case 36294:return Uy;case 36295:return Ny;case 36296:return Fy;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return By;case 36289:case 36303:case 36311:case 36292:return Gy}}function Wy(n,e){n.uniform1fv(this.addr,e)}function Xy(n,e){const t=Br(e,this.size,2);n.uniform2fv(this.addr,t)}function qy(n,e){const t=Br(e,this.size,3);n.uniform3fv(this.addr,t)}function Yy(n,e){const t=Br(e,this.size,4);n.uniform4fv(this.addr,t)}function Ky(n,e){const t=Br(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $y(n,e){const t=Br(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Zy(n,e){const t=Br(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function jy(n,e){n.uniform1iv(this.addr,e)}function Jy(n,e){n.uniform2iv(this.addr,e)}function Qy(n,e){n.uniform3iv(this.addr,e)}function eS(n,e){n.uniform4iv(this.addr,e)}function tS(n,e){n.uniform1uiv(this.addr,e)}function nS(n,e){n.uniform2uiv(this.addr,e)}function iS(n,e){n.uniform3uiv(this.addr,e)}function sS(n,e){n.uniform4uiv(this.addr,e)}function rS(n,e,t){const i=this.cache,s=e.length,r=Cc(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||bm,r[o])}function oS(n,e,t){const i=this.cache,s=e.length,r=Cc(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Rm,r[o])}function aS(n,e,t){const i=this.cache,s=e.length,r=Cc(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Cm,r[o])}function cS(n,e,t){const i=this.cache,s=e.length,r=Cc(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Am,r[o])}function lS(n){switch(n){case 5126:return Wy;case 35664:return Xy;case 35665:return qy;case 35666:return Yy;case 35674:return Ky;case 35675:return $y;case 35676:return Zy;case 5124:case 35670:return jy;case 35667:case 35671:return Jy;case 35668:case 35672:return Qy;case 35669:case 35673:return eS;case 5125:return tS;case 36294:return nS;case 36295:return iS;case 36296:return sS;case 35678:case 36198:case 36298:case 36306:case 35682:return rS;case 35679:case 36299:case 36307:return oS;case 35680:case 36300:case 36308:case 36293:return aS;case 36289:case 36303:case 36311:case 36292:return cS}}class uS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Vy(t.type)}}class dS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lS(t.type)}}class fS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const vl=/(\w+)(\])?(\[|\.)?/g;function eh(n,e){n.seq.push(e),n.map[e.id]=e}function hS(n,e,t){const i=n.name,s=i.length;for(vl.lastIndex=0;;){const r=vl.exec(i),o=vl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){eh(t,l===void 0?new uS(a,n,e):new dS(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new fS(a),eh(t,f)),t=f}}}class Ya{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);hS(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function th(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const pS=37297;let mS=0;function gS(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const nh=new nt;function xS(n){ft._getMatrix(nh,ft.workingColorSpace,n);const e=`mat3( ${nh.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case cc:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ih(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+gS(n.getShaderSource(e),a)}else return r}function vS(n,e){const t=xS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _S(n,e){let t;switch(e){case tx:t="Linear";break;case nx:t="Reinhard";break;case ix:t="Cineon";break;case sx:t="ACESFilmic";break;case ox:t="AgX";break;case ax:t="Neutral";break;case rx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ya=new H;function MS(){ft.getLuminanceCoefficients(ya);const n=ya.x.toFixed(4),e=ya.y.toFixed(4),t=ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function SS(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ES(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function uo(n){return n!==""}function sh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const TS=/^[ \t]*#include +<([\w\d./]+)>/gm;function wu(n){return n.replace(TS,AS)}const bS=new Map;function AS(n,e){let t=st[e];if(t===void 0){const i=bS.get(e);if(i!==void 0)t=st[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return wu(t)}const RS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oh(n){return n.replace(RS,CS)}function CS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ah(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function wS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Zp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===zg?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ei&&(e="SHADOWMAP_TYPE_VSM"),e}function PS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case wr:case Pr:e="ENVMAP_TYPE_CUBE";break;case Rc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function LS(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Pr&&(e="ENVMAP_MODE_REFRACTION"),e}function DS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case jp:e="ENVMAP_BLENDING_MULTIPLY";break;case Qg:e="ENVMAP_BLENDING_MIX";break;case ex:e="ENVMAP_BLENDING_ADD";break}return e}function IS(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function zS(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=wS(t),l=PS(t),d=LS(t),f=DS(t),u=IS(t),h=yS(t),m=SS(r),v=s.createProgram();let g,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(uo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(uo).join(`
`),p.length>0&&(p+=`
`)):(g=[ah(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),p=[ah(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?st.tonemapping_pars_fragment:"",t.toneMapping!==$i?_S("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,vS("linearToOutputTexel",t.outputColorSpace),MS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(uo).join(`
`)),o=wu(o),o=sh(o,t),o=rh(o,t),a=wu(a),a=sh(a,t),a=rh(a,t),o=oh(o),a=oh(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===uf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=E+g+o,M=E+p+a,R=th(s,s.VERTEX_SHADER,y),C=th(s,s.FRAGMENT_SHADER,M);s.attachShader(v,R),s.attachShader(v,C),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(z){if(n.debug.checkShaderErrors){const O=s.getProgramInfoLog(v)||"",w=s.getShaderInfoLog(R)||"",L=s.getShaderInfoLog(C)||"",G=O.trim(),V=w.trim(),ee=L.trim();let W=!0,$=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,R,C);else{const J=ih(s,R,"vertex"),te=ih(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+G+`
`+J+`
`+te)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(V===""||ee==="")&&($=!1);$&&(z.diagnostics={runnable:W,programLog:G,vertexShader:{log:V,prefix:g},fragmentShader:{log:ee,prefix:p}})}s.deleteShader(R),s.deleteShader(C),I=new Ya(s,v),b=ES(s,v)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(v,pS)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mS++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=C,this}let kS=0;class US{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new NS(e),t.set(e,i)),i}}class NS{constructor(e){this.id=kS++,this.code=e,this.usedTimes=0}}function FS(n,e,t,i,s,r,o){const a=new gd,c=new US,l=new Set,d=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let h=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,T,z,O,w){const L=O.fog,G=w.geometry,V=b.isMeshStandardMaterial?O.environment:null,ee=(b.isMeshStandardMaterial?t:e).get(b.envMap||V),W=ee&&ee.mapping===Rc?ee.image.height:null,$=m[b.type];b.precision!==null&&(h=s.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));const J=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,te=J!==void 0?J.length:0;let ye=0;G.morphAttributes.position!==void 0&&(ye=1),G.morphAttributes.normal!==void 0&&(ye=2),G.morphAttributes.color!==void 0&&(ye=3);let ze,qe,ke,Q;if($){const mt=vn[$];ze=mt.vertexShader,qe=mt.fragmentShader}else ze=b.vertexShader,qe=b.fragmentShader,c.update(b),ke=c.getVertexShaderID(b),Q=c.getFragmentShaderID(b);const ie=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),Fe=w.isInstancedMesh===!0,ge=w.isBatchedMesh===!0,Ze=!!b.map,zt=!!b.matcap,k=!!ee,gt=!!b.aoMap,Oe=!!b.lightMap,Ue=!!b.bumpMap,Se=!!b.normalMap,be=!!b.displacementMap,ae=!!b.emissiveMap,x=!!b.metalnessMap,D=!!b.roughnessMap,F=b.anisotropy>0,S=b.clearcoat>0,_=b.dispersion>0,U=b.iridescence>0,Y=b.sheen>0,ne=b.transmission>0,K=F&&!!b.anisotropyMap,Re=S&&!!b.clearcoatMap,fe=S&&!!b.clearcoatNormalMap,Ce=S&&!!b.clearcoatRoughnessMap,Pe=U&&!!b.iridescenceMap,re=U&&!!b.iridescenceThicknessMap,_e=Y&&!!b.sheenColorMap,Ve=Y&&!!b.sheenRoughnessMap,De=!!b.specularMap,me=!!b.specularColorMap,et=!!b.specularIntensityMap,B=ne&&!!b.transmissionMap,ue=ne&&!!b.thicknessMap,he=!!b.gradientMap,Te=!!b.alphaMap,oe=b.alphaTest>0,se=!!b.alphaHash,Le=!!b.extensions;let je=$i;b.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(je=n.toneMapping);const Et={shaderID:$,shaderType:b.type,shaderName:b.name,vertexShader:ze,fragmentShader:qe,defines:b.defines,customVertexShaderID:ke,customFragmentShaderID:Q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:ge,batchingColor:ge&&w._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&w.instanceColor!==null,instancingMorph:Fe&&w.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Lr,alphaToCoverage:!!b.alphaToCoverage,map:Ze,matcap:zt,envMap:k,envMapMode:k&&ee.mapping,envMapCubeUVHeight:W,aoMap:gt,lightMap:Oe,bumpMap:Ue,normalMap:Se,displacementMap:u&&be,emissiveMap:ae,normalMapObjectSpace:Se&&b.normalMapType===fx,normalMapTangentSpace:Se&&b.normalMapType===dx,metalnessMap:x,roughnessMap:D,anisotropy:F,anisotropyMap:K,clearcoat:S,clearcoatMap:Re,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ce,dispersion:_,iridescence:U,iridescenceMap:Pe,iridescenceThicknessMap:re,sheen:Y,sheenColorMap:_e,sheenRoughnessMap:Ve,specularMap:De,specularColorMap:me,specularIntensityMap:et,transmission:ne,transmissionMap:B,thicknessMap:ue,gradientMap:he,opaque:b.transparent===!1&&b.blending===_r&&b.alphaToCoverage===!1,alphaMap:Te,alphaTest:oe,alphaHash:se,combine:b.combine,mapUv:Ze&&v(b.map.channel),aoMapUv:gt&&v(b.aoMap.channel),lightMapUv:Oe&&v(b.lightMap.channel),bumpMapUv:Ue&&v(b.bumpMap.channel),normalMapUv:Se&&v(b.normalMap.channel),displacementMapUv:be&&v(b.displacementMap.channel),emissiveMapUv:ae&&v(b.emissiveMap.channel),metalnessMapUv:x&&v(b.metalnessMap.channel),roughnessMapUv:D&&v(b.roughnessMap.channel),anisotropyMapUv:K&&v(b.anisotropyMap.channel),clearcoatMapUv:Re&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:fe&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:re&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&v(b.sheenRoughnessMap.channel),specularMapUv:De&&v(b.specularMap.channel),specularColorMapUv:me&&v(b.specularColorMap.channel),specularIntensityMapUv:et&&v(b.specularIntensityMap.channel),transmissionMapUv:B&&v(b.transmissionMap.channel),thicknessMapUv:ue&&v(b.thicknessMap.channel),alphaMapUv:Te&&v(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Se||F),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!G.attributes.uv&&(Ze||Te),fog:!!L,useFog:b.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:w.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ye,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:je,decodeVideoTexture:Ze&&b.map.isVideoTexture===!0&&ft.getTransfer(b.map.colorSpace)===Mt,decodeVideoTextureEmissive:ae&&b.emissiveMap.isVideoTexture===!0&&ft.getTransfer(b.emissiveMap.colorSpace)===Mt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===dn,flipSided:b.side===hn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Le&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&b.extensions.multiDraw===!0||ge)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function p(b){const T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(const z in b.defines)T.push(z),T.push(b.defines[z]);return b.isRawShaderMaterial===!1&&(E(T,b),y(T,b),T.push(n.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function E(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function y(b,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){const T=m[b.type];let z;if(T){const O=vn[T];z=Ir.clone(O.uniforms)}else z=b.uniforms;return z}function R(b,T){let z;for(let O=0,w=d.length;O<w;O++){const L=d[O];if(L.cacheKey===T){z=L,++z.usedTimes;break}}return z===void 0&&(z=new zS(n,T,b,r),d.push(z)),z}function C(b){if(--b.usedTimes===0){const T=d.indexOf(b);d[T]=d[d.length-1],d.pop(),b.destroy()}}function P(b){c.remove(b)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:R,releaseProgram:C,releaseShaderCache:P,programs:d,dispose:I}}function HS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function OS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ch(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function lh(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f,u,h,m,v,g){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:h,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},n[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=h,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=v,p.group=g),e++,p}function a(f,u,h,m,v,g){const p=o(f,u,h,m,v,g);h.transmission>0?i.push(p):h.transparent===!0?s.push(p):t.push(p)}function c(f,u,h,m,v,g){const p=o(f,u,h,m,v,g);h.transmission>0?i.unshift(p):h.transparent===!0?s.unshift(p):t.unshift(p)}function l(f,u){t.length>1&&t.sort(f||OS),i.length>1&&i.sort(u||ch),s.length>1&&s.sort(u||ch)}function d(){for(let f=e,u=n.length;f<u;f++){const h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:d,sort:l}}function BS(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new lh,n.set(i,[o])):s>=r.length?(o=new lh,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function GS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Je};break;case"SpotLight":t={position:new H,direction:new H,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function VS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let WS=0;function XS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function qS(n){const e=new GS,t=VS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new H);const s=new H,r=new It,o=new It;function a(l){let d=0,f=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let h=0,m=0,v=0,g=0,p=0,E=0,y=0,M=0,R=0,C=0,P=0;l.sort(XS);for(let b=0,T=l.length;b<T;b++){const z=l[b],O=z.color,w=z.intensity,L=z.distance,G=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)d+=O.r*w,f+=O.g*w,u+=O.b*w;else if(z.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(z.sh.coefficients[V],w);P++}else if(z.isDirectionalLight){const V=e.get(z);if(V.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const ee=z.shadow,W=t.get(z);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,i.directionalShadow[h]=W,i.directionalShadowMap[h]=G,i.directionalShadowMatrix[h]=z.shadow.matrix,E++}i.directional[h]=V,h++}else if(z.isSpotLight){const V=e.get(z);V.position.setFromMatrixPosition(z.matrixWorld),V.color.copy(O).multiplyScalar(w),V.distance=L,V.coneCos=Math.cos(z.angle),V.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),V.decay=z.decay,i.spot[v]=V;const ee=z.shadow;if(z.map&&(i.spotLightMap[R]=z.map,R++,ee.updateMatrices(z),z.castShadow&&C++),i.spotLightMatrix[v]=ee.matrix,z.castShadow){const W=t.get(z);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=G,M++}v++}else if(z.isRectAreaLight){const V=e.get(z);V.color.copy(O).multiplyScalar(w),V.halfWidth.set(z.width*.5,0,0),V.halfHeight.set(0,z.height*.5,0),i.rectArea[g]=V,g++}else if(z.isPointLight){const V=e.get(z);if(V.color.copy(z.color).multiplyScalar(z.intensity),V.distance=z.distance,V.decay=z.decay,z.castShadow){const ee=z.shadow,W=t.get(z);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,W.shadowCameraNear=ee.camera.near,W.shadowCameraFar=ee.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=z.shadow.matrix,y++}i.point[m]=V,m++}else if(z.isHemisphereLight){const V=e.get(z);V.skyColor.copy(z.color).multiplyScalar(w),V.groundColor.copy(z.groundColor).multiplyScalar(w),i.hemi[p]=V,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=u;const I=i.hash;(I.directionalLength!==h||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==E||I.numPointShadows!==y||I.numSpotShadows!==M||I.numSpotMaps!==R||I.numLightProbes!==P)&&(i.directional.length=h,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=M+R-C,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=P,I.directionalLength=h,I.pointLength=m,I.spotLength=v,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=E,I.numPointShadows=y,I.numSpotShadows=M,I.numSpotMaps=R,I.numLightProbes=P,i.version=WS++)}function c(l,d){let f=0,u=0,h=0,m=0,v=0;const g=d.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){const y=l[p];if(y.isDirectionalLight){const M=i.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(y.isSpotLight){const M=i.spot[h];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),h++}else if(y.isRectAreaLight){const M=i.rectArea[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const M=i.point[u];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){const M=i.hemi[v];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:i}}function uh(n){const e=new qS(n),t=[],i=[];function s(d){l.camera=d,t.length=0,i.length=0}function r(d){t.push(d)}function o(d){i.push(d)}function a(){e.setup(t)}function c(d){e.setupView(t,d)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function YS(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new uh(n),e.set(s,[a])):r>=o.length?(a=new uh(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const KS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$S=`uniform sampler2D shadow_pass;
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
}`;function ZS(n,e,t){let i=new _m;const s=new Ie,r=new Ie,o=new At,a=new gv({depthPacking:ux}),c=new xv,l={},d=t.maxTextureSize,f={[ji]:hn,[hn]:ji,[dn]:dn},u=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:KS,fragmentShader:$S}),h=u.clone();h.defines.HORIZONTAL_PASS=1;const m=new pt;m.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Nt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zp;let p=this.type;this.render=function(C,P,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;const b=n.getRenderTarget(),T=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Ci),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const w=p!==Ei&&this.type===Ei,L=p===Ei&&this.type!==Ei;for(let G=0,V=C.length;G<V;G++){const ee=C[G],W=ee.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const $=W.getFrameExtents();if(s.multiply($),r.copy(W.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/$.x),s.x=r.x*$.x,W.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/$.y),s.y=r.y*$.y,W.mapSize.y=r.y)),W.map===null||w===!0||L===!0){const te=this.type!==Ei?{minFilter:Ln,magFilter:Ln}:{};W.map!==null&&W.map.dispose(),W.map=new Dn(s.x,s.y,te),W.map.texture.name=ee.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const J=W.getViewportCount();for(let te=0;te<J;te++){const ye=W.getViewport(te);o.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),O.viewport(o),W.updateMatrices(ee,te),i=W.getFrustum(),M(P,I,W.camera,ee,this.type)}W.isPointLightShadow!==!0&&this.type===Ei&&E(W,I),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(b,T,z)};function E(C,P){const I=e.update(v);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,h.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Dn(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(P,null,I,u,v,null),h.uniforms.shadow_pass.value=C.mapPass.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(P,null,I,h,v,null)}function y(C,P,I,b){let T=null;const z=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(z!==void 0)T=z;else if(T=I.isPointLight===!0?c:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const O=T.uuid,w=P.uuid;let L=l[O];L===void 0&&(L={},l[O]=L);let G=L[w];G===void 0&&(G=T.clone(),L[w]=G,P.addEventListener("dispose",R)),T=G}if(T.visible=P.visible,T.wireframe=P.wireframe,b===Ei?T.side=P.shadowSide!==null?P.shadowSide:P.side:T.side=P.shadowSide!==null?P.shadowSide:f[P.side],T.alphaMap=P.alphaMap,T.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,T.map=P.map,T.clipShadows=P.clipShadows,T.clippingPlanes=P.clippingPlanes,T.clipIntersection=P.clipIntersection,T.displacementMap=P.displacementMap,T.displacementScale=P.displacementScale,T.displacementBias=P.displacementBias,T.wireframeLinewidth=P.wireframeLinewidth,T.linewidth=P.linewidth,I.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const O=n.properties.get(T);O.light=I}return T}function M(C,P,I,b,T){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&T===Ei)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);const w=e.update(C),L=C.material;if(Array.isArray(L)){const G=w.groups;for(let V=0,ee=G.length;V<ee;V++){const W=G[V],$=L[W.materialIndex];if($&&$.visible){const J=y(C,$,b,T);C.onBeforeShadow(n,C,P,I,w,J,W),n.renderBufferDirect(I,null,w,J,C,W),C.onAfterShadow(n,C,P,I,w,J,W)}}}else if(L.visible){const G=y(C,L,b,T);C.onBeforeShadow(n,C,P,I,w,G,null),n.renderBufferDirect(I,null,w,G,C,null),C.onAfterShadow(n,C,P,I,w,G,null)}}const O=C.children;for(let w=0,L=O.length;w<L;w++)M(O[w],P,I,b,T)}function R(C){C.target.removeEventListener("dispose",R);for(const I in l){const b=l[I],T=C.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}const jS={[Bl]:Gl,[Vl]:ql,[Wl]:Yl,[Cr]:Xl,[Gl]:Bl,[ql]:Vl,[Yl]:Wl,[Xl]:Cr};function JS(n,e){function t(){let B=!1;const ue=new At;let he=null;const Te=new At(0,0,0,0);return{setMask:function(oe){he!==oe&&!B&&(n.colorMask(oe,oe,oe,oe),he=oe)},setLocked:function(oe){B=oe},setClear:function(oe,se,Le,je,Et){Et===!0&&(oe*=je,se*=je,Le*=je),ue.set(oe,se,Le,je),Te.equals(ue)===!1&&(n.clearColor(oe,se,Le,je),Te.copy(ue))},reset:function(){B=!1,he=null,Te.set(-1,0,0,0)}}}function i(){let B=!1,ue=!1,he=null,Te=null,oe=null;return{setReversed:function(se){if(ue!==se){const Le=e.get("EXT_clip_control");se?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),ue=se;const je=oe;oe=null,this.setClear(je)}},getReversed:function(){return ue},setTest:function(se){se?ie(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(se){he!==se&&!B&&(n.depthMask(se),he=se)},setFunc:function(se){if(ue&&(se=jS[se]),Te!==se){switch(se){case Bl:n.depthFunc(n.NEVER);break;case Gl:n.depthFunc(n.ALWAYS);break;case Vl:n.depthFunc(n.LESS);break;case Cr:n.depthFunc(n.LEQUAL);break;case Wl:n.depthFunc(n.EQUAL);break;case Xl:n.depthFunc(n.GEQUAL);break;case ql:n.depthFunc(n.GREATER);break;case Yl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=se}},setLocked:function(se){B=se},setClear:function(se){oe!==se&&(ue&&(se=1-se),n.clearDepth(se),oe=se)},reset:function(){B=!1,he=null,Te=null,oe=null,ue=!1}}}function s(){let B=!1,ue=null,he=null,Te=null,oe=null,se=null,Le=null,je=null,Et=null;return{setTest:function(mt){B||(mt?ie(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(mt){ue!==mt&&!B&&(n.stencilMask(mt),ue=mt)},setFunc:function(mt,gi,ii){(he!==mt||Te!==gi||oe!==ii)&&(n.stencilFunc(mt,gi,ii),he=mt,Te=gi,oe=ii)},setOp:function(mt,gi,ii){(se!==mt||Le!==gi||je!==ii)&&(n.stencilOp(mt,gi,ii),se=mt,Le=gi,je=ii)},setLocked:function(mt){B=mt},setClear:function(mt){Et!==mt&&(n.clearStencil(mt),Et=mt)},reset:function(){B=!1,ue=null,he=null,Te=null,oe=null,se=null,Le=null,je=null,Et=null}}}const r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let d={},f={},u=new WeakMap,h=[],m=null,v=!1,g=null,p=null,E=null,y=null,M=null,R=null,C=null,P=new Je(0,0,0),I=0,b=!1,T=null,z=null,O=null,w=null,L=null;const G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,ee=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=ee>=1):W.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=ee>=2);let $=null,J={};const te=n.getParameter(n.SCISSOR_BOX),ye=n.getParameter(n.VIEWPORT),ze=new At().fromArray(te),qe=new At().fromArray(ye);function ke(B,ue,he,Te){const oe=new Uint8Array(4),se=n.createTexture();n.bindTexture(B,se),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<he;Le++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(ue+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return se}const Q={};Q[n.TEXTURE_2D]=ke(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=ke(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=ke(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=ke(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(n.DEPTH_TEST),o.setFunc(Cr),Ue(!1),Se(rf),ie(n.CULL_FACE),gt(Ci);function ie(B){d[B]!==!0&&(n.enable(B),d[B]=!0)}function ve(B){d[B]!==!1&&(n.disable(B),d[B]=!1)}function Fe(B,ue){return f[B]!==ue?(n.bindFramebuffer(B,ue),f[B]=ue,B===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ue),B===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function ge(B,ue){let he=h,Te=!1;if(B){he=u.get(ue),he===void 0&&(he=[],u.set(ue,he));const oe=B.textures;if(he.length!==oe.length||he[0]!==n.COLOR_ATTACHMENT0){for(let se=0,Le=oe.length;se<Le;se++)he[se]=n.COLOR_ATTACHMENT0+se;he.length=oe.length,Te=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,Te=!0);Te&&n.drawBuffers(he)}function Ze(B){return m!==B?(n.useProgram(B),m=B,!0):!1}const zt={[us]:n.FUNC_ADD,[Ug]:n.FUNC_SUBTRACT,[Ng]:n.FUNC_REVERSE_SUBTRACT};zt[Fg]=n.MIN,zt[Hg]=n.MAX;const k={[Og]:n.ZERO,[Bg]:n.ONE,[Gg]:n.SRC_COLOR,[Hl]:n.SRC_ALPHA,[Kg]:n.SRC_ALPHA_SATURATE,[qg]:n.DST_COLOR,[Wg]:n.DST_ALPHA,[Vg]:n.ONE_MINUS_SRC_COLOR,[Ol]:n.ONE_MINUS_SRC_ALPHA,[Yg]:n.ONE_MINUS_DST_COLOR,[Xg]:n.ONE_MINUS_DST_ALPHA,[$g]:n.CONSTANT_COLOR,[Zg]:n.ONE_MINUS_CONSTANT_COLOR,[jg]:n.CONSTANT_ALPHA,[Jg]:n.ONE_MINUS_CONSTANT_ALPHA};function gt(B,ue,he,Te,oe,se,Le,je,Et,mt){if(B===Ci){v===!0&&(ve(n.BLEND),v=!1);return}if(v===!1&&(ie(n.BLEND),v=!0),B!==kg){if(B!==g||mt!==b){if((p!==us||M!==us)&&(n.blendEquation(n.FUNC_ADD),p=us,M=us),mt)switch(B){case _r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bo:n.blendFunc(n.ONE,n.ONE);break;case of:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case af:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case _r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case of:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case af:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}E=null,y=null,R=null,C=null,P.set(0,0,0),I=0,g=B,b=mt}return}oe=oe||ue,se=se||he,Le=Le||Te,(ue!==p||oe!==M)&&(n.blendEquationSeparate(zt[ue],zt[oe]),p=ue,M=oe),(he!==E||Te!==y||se!==R||Le!==C)&&(n.blendFuncSeparate(k[he],k[Te],k[se],k[Le]),E=he,y=Te,R=se,C=Le),(je.equals(P)===!1||Et!==I)&&(n.blendColor(je.r,je.g,je.b,Et),P.copy(je),I=Et),g=B,b=!1}function Oe(B,ue){B.side===dn?ve(n.CULL_FACE):ie(n.CULL_FACE);let he=B.side===hn;ue&&(he=!he),Ue(he),B.blending===_r&&B.transparent===!1?gt(Ci):gt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);const Te=B.stencilWrite;a.setTest(Te),Te&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ae(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(B){T!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),T=B)}function Se(B){B!==Dg?(ie(n.CULL_FACE),B!==z&&(B===rf?n.cullFace(n.BACK):B===Ig?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),z=B}function be(B){B!==O&&(V&&n.lineWidth(B),O=B)}function ae(B,ue,he){B?(ie(n.POLYGON_OFFSET_FILL),(w!==ue||L!==he)&&(n.polygonOffset(ue,he),w=ue,L=he)):ve(n.POLYGON_OFFSET_FILL)}function x(B){B?ie(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function D(B){B===void 0&&(B=n.TEXTURE0+G-1),$!==B&&(n.activeTexture(B),$=B)}function F(B,ue,he){he===void 0&&($===null?he=n.TEXTURE0+G-1:he=$);let Te=J[he];Te===void 0&&(Te={type:void 0,texture:void 0},J[he]=Te),(Te.type!==B||Te.texture!==ue)&&($!==he&&(n.activeTexture(he),$=he),n.bindTexture(B,ue||Q[B]),Te.type=B,Te.texture=ue)}function S(){const B=J[$];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function _(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function U(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Y(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function fe(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ce(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pe(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function re(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _e(B){ze.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),ze.copy(B))}function Ve(B){qe.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),qe.copy(B))}function De(B,ue){let he=l.get(ue);he===void 0&&(he=new WeakMap,l.set(ue,he));let Te=he.get(B);Te===void 0&&(Te=n.getUniformBlockIndex(ue,B.name),he.set(B,Te))}function me(B,ue){const Te=l.get(ue).get(B);c.get(ue)!==Te&&(n.uniformBlockBinding(ue,Te,B.__bindingPointIndex),c.set(ue,Te))}function et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},$=null,J={},f={},u=new WeakMap,h=[],m=null,v=!1,g=null,p=null,E=null,y=null,M=null,R=null,C=null,P=new Je(0,0,0),I=0,b=!1,T=null,z=null,O=null,w=null,L=null,ze.set(0,0,n.canvas.width,n.canvas.height),qe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:ve,bindFramebuffer:Fe,drawBuffers:ge,useProgram:Ze,setBlending:gt,setMaterial:Oe,setFlipSided:Ue,setCullFace:Se,setLineWidth:be,setPolygonOffset:ae,setScissorTest:x,activeTexture:D,bindTexture:F,unbindTexture:S,compressedTexImage2D:_,compressedTexImage3D:U,texImage2D:Pe,texImage3D:re,updateUBOMapping:De,uniformBlockBinding:me,texStorage2D:fe,texStorage3D:Ce,texSubImage2D:Y,texSubImage3D:ne,compressedTexSubImage2D:K,compressedTexSubImage3D:Re,scissor:_e,viewport:Ve,reset:et}}function QS(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ie,d=new WeakMap;let f;const u=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,_){return h?new OffscreenCanvas(S,_):uc("canvas")}function v(S,_,U){let Y=1;const ne=F(S);if((ne.width>U||ne.height>U)&&(Y=U/Math.max(ne.width,ne.height)),Y<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const K=Math.floor(Y*ne.width),Re=Math.floor(Y*ne.height);f===void 0&&(f=m(K,Re));const fe=_?m(K,Re):f;return fe.width=K,fe.height=Re,fe.getContext("2d").drawImage(S,0,0,K,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+K+"x"+Re+")."),fe}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),S;return S}function g(S){return S.generateMipmaps}function p(S){n.generateMipmap(S)}function E(S){return S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?n.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(S,_,U,Y,ne=!1){if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let K=_;if(_===n.RED&&(U===n.FLOAT&&(K=n.R32F),U===n.HALF_FLOAT&&(K=n.R16F),U===n.UNSIGNED_BYTE&&(K=n.R8)),_===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(K=n.R8UI),U===n.UNSIGNED_SHORT&&(K=n.R16UI),U===n.UNSIGNED_INT&&(K=n.R32UI),U===n.BYTE&&(K=n.R8I),U===n.SHORT&&(K=n.R16I),U===n.INT&&(K=n.R32I)),_===n.RG&&(U===n.FLOAT&&(K=n.RG32F),U===n.HALF_FLOAT&&(K=n.RG16F),U===n.UNSIGNED_BYTE&&(K=n.RG8)),_===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(K=n.RG8UI),U===n.UNSIGNED_SHORT&&(K=n.RG16UI),U===n.UNSIGNED_INT&&(K=n.RG32UI),U===n.BYTE&&(K=n.RG8I),U===n.SHORT&&(K=n.RG16I),U===n.INT&&(K=n.RG32I)),_===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(K=n.RGB8UI),U===n.UNSIGNED_SHORT&&(K=n.RGB16UI),U===n.UNSIGNED_INT&&(K=n.RGB32UI),U===n.BYTE&&(K=n.RGB8I),U===n.SHORT&&(K=n.RGB16I),U===n.INT&&(K=n.RGB32I)),_===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),U===n.UNSIGNED_INT&&(K=n.RGBA32UI),U===n.BYTE&&(K=n.RGBA8I),U===n.SHORT&&(K=n.RGBA16I),U===n.INT&&(K=n.RGBA32I)),_===n.RGB&&(U===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),U===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),_===n.RGBA){const Re=ne?cc:ft.getTransfer(Y);U===n.FLOAT&&(K=n.RGBA32F),U===n.HALF_FLOAT&&(K=n.RGBA16F),U===n.UNSIGNED_BYTE&&(K=Re===Mt?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function M(S,_){let U;return S?_===null||_===Cs||_===Ro?U=n.DEPTH24_STENCIL8:_===Ri?U=n.DEPTH32F_STENCIL8:_===Ao&&(U=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Cs||_===Ro?U=n.DEPTH_COMPONENT24:_===Ri?U=n.DEPTH_COMPONENT32F:_===Ao&&(U=n.DEPTH_COMPONENT16),U}function R(S,_){return g(S)===!0||S.isFramebufferTexture&&S.minFilter!==Ln&&S.minFilter!==fi?Math.log2(Math.max(_.width,_.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?_.mipmaps.length:1}function C(S){const _=S.target;_.removeEventListener("dispose",C),I(_),_.isVideoTexture&&d.delete(_)}function P(S){const _=S.target;_.removeEventListener("dispose",P),T(_)}function I(S){const _=i.get(S);if(_.__webglInit===void 0)return;const U=S.source,Y=u.get(U);if(Y){const ne=Y[_.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&b(S),Object.keys(Y).length===0&&u.delete(U)}i.remove(S)}function b(S){const _=i.get(S);n.deleteTexture(_.__webglTexture);const U=S.source,Y=u.get(U);delete Y[_.__cacheKey],o.memory.textures--}function T(S){const _=i.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),i.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(_.__webglFramebuffer[Y]))for(let ne=0;ne<_.__webglFramebuffer[Y].length;ne++)n.deleteFramebuffer(_.__webglFramebuffer[Y][ne]);else n.deleteFramebuffer(_.__webglFramebuffer[Y]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[Y])}else{if(Array.isArray(_.__webglFramebuffer))for(let Y=0;Y<_.__webglFramebuffer.length;Y++)n.deleteFramebuffer(_.__webglFramebuffer[Y]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Y=0;Y<_.__webglColorRenderbuffer.length;Y++)_.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[Y]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const U=S.textures;for(let Y=0,ne=U.length;Y<ne;Y++){const K=i.get(U[Y]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(U[Y])}i.remove(S)}let z=0;function O(){z=0}function w(){const S=z;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),z+=1,S}function L(S){const _=[];return _.push(S.wrapS),_.push(S.wrapT),_.push(S.wrapR||0),_.push(S.magFilter),_.push(S.minFilter),_.push(S.anisotropy),_.push(S.internalFormat),_.push(S.format),_.push(S.type),_.push(S.generateMipmaps),_.push(S.premultiplyAlpha),_.push(S.flipY),_.push(S.unpackAlignment),_.push(S.colorSpace),_.join()}function G(S,_){const U=i.get(S);if(S.isVideoTexture&&x(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&U.__version!==S.version){const Y=S.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(U,S,_);return}}else S.isExternalTexture&&(U.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+_)}function V(S,_){const U=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&U.__version!==S.version){Q(U,S,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+_)}function ee(S,_){const U=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&U.__version!==S.version){Q(U,S,_);return}t.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+_)}function W(S,_){const U=i.get(S);if(S.version>0&&U.__version!==S.version){ie(U,S,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+_)}const $={[Zl]:n.REPEAT,[hs]:n.CLAMP_TO_EDGE,[jl]:n.MIRRORED_REPEAT},J={[Ln]:n.NEAREST,[cx]:n.NEAREST_MIPMAP_NEAREST,[$o]:n.NEAREST_MIPMAP_LINEAR,[fi]:n.LINEAR,[Bc]:n.LINEAR_MIPMAP_NEAREST,[ps]:n.LINEAR_MIPMAP_LINEAR},te={[hx]:n.NEVER,[_x]:n.ALWAYS,[px]:n.LESS,[am]:n.LEQUAL,[mx]:n.EQUAL,[vx]:n.GEQUAL,[gx]:n.GREATER,[xx]:n.NOTEQUAL};function ye(S,_){if(_.type===Ri&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===fi||_.magFilter===Bc||_.magFilter===$o||_.magFilter===ps||_.minFilter===fi||_.minFilter===Bc||_.minFilter===$o||_.minFilter===ps)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(S,n.TEXTURE_WRAP_S,$[_.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,$[_.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,$[_.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,J[_.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,J[_.minFilter]),_.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,te[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ln||_.minFilter!==$o&&_.minFilter!==ps||_.type===Ri&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");n.texParameterf(S,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function ze(S,_){let U=!1;S.__webglInit===void 0&&(S.__webglInit=!0,_.addEventListener("dispose",C));const Y=_.source;let ne=u.get(Y);ne===void 0&&(ne={},u.set(Y,ne));const K=L(_);if(K!==S.__cacheKey){ne[K]===void 0&&(ne[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,U=!0),ne[K].usedTimes++;const Re=ne[S.__cacheKey];Re!==void 0&&(ne[S.__cacheKey].usedTimes--,Re.usedTimes===0&&b(_)),S.__cacheKey=K,S.__webglTexture=ne[K].texture}return U}function qe(S,_,U){return Math.floor(Math.floor(S/U)/_)}function ke(S,_,U,Y){const K=S.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,U,Y,_.data);else{K.sort((re,_e)=>re.start-_e.start);let Re=0;for(let re=1;re<K.length;re++){const _e=K[Re],Ve=K[re],De=_e.start+_e.count,me=qe(Ve.start,_.width,4),et=qe(_e.start,_.width,4);Ve.start<=De+1&&me===et&&qe(Ve.start+Ve.count-1,_.width,4)===me?_e.count=Math.max(_e.count,Ve.start+Ve.count-_e.start):(++Re,K[Re]=Ve)}K.length=Re+1;const fe=n.getParameter(n.UNPACK_ROW_LENGTH),Ce=n.getParameter(n.UNPACK_SKIP_PIXELS),Pe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let re=0,_e=K.length;re<_e;re++){const Ve=K[re],De=Math.floor(Ve.start/4),me=Math.ceil(Ve.count/4),et=De%_.width,B=Math.floor(De/_.width),ue=me,he=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,et),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,et,B,ue,he,U,Y,_.data)}S.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function Q(S,_,U){let Y=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Y=n.TEXTURE_3D);const ne=ze(S,_),K=_.source;t.bindTexture(Y,S.__webglTexture,n.TEXTURE0+U);const Re=i.get(K);if(K.version!==Re.__version||ne===!0){t.activeTexture(n.TEXTURE0+U);const fe=ft.getPrimaries(ft.workingColorSpace),Ce=_.colorSpace===qi?null:ft.getPrimaries(_.colorSpace),Pe=_.colorSpace===qi||fe===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let re=v(_.image,!1,s.maxTextureSize);re=D(_,re);const _e=r.convert(_.format,_.colorSpace),Ve=r.convert(_.type);let De=y(_.internalFormat,_e,Ve,_.colorSpace,_.isVideoTexture);ye(Y,_);let me;const et=_.mipmaps,B=_.isVideoTexture!==!0,ue=Re.__version===void 0||ne===!0,he=K.dataReady,Te=R(_,re);if(_.isDepthTexture)De=M(_.format===wo,_.type),ue&&(B?t.texStorage2D(n.TEXTURE_2D,1,De,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,De,re.width,re.height,0,_e,Ve,null));else if(_.isDataTexture)if(et.length>0){B&&ue&&t.texStorage2D(n.TEXTURE_2D,Te,De,et[0].width,et[0].height);for(let oe=0,se=et.length;oe<se;oe++)me=et[oe],B?he&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,me.width,me.height,_e,Ve,me.data):t.texImage2D(n.TEXTURE_2D,oe,De,me.width,me.height,0,_e,Ve,me.data);_.generateMipmaps=!1}else B?(ue&&t.texStorage2D(n.TEXTURE_2D,Te,De,re.width,re.height),he&&ke(_,re,_e,Ve)):t.texImage2D(n.TEXTURE_2D,0,De,re.width,re.height,0,_e,Ve,re.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){B&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,De,et[0].width,et[0].height,re.depth);for(let oe=0,se=et.length;oe<se;oe++)if(me=et[oe],_.format!==jn)if(_e!==null)if(B){if(he)if(_.layerUpdates.size>0){const Le=Of(me.width,me.height,_.format,_.type);for(const je of _.layerUpdates){const Et=me.data.subarray(je*Le/me.data.BYTES_PER_ELEMENT,(je+1)*Le/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,je,me.width,me.height,1,_e,Et)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,me.width,me.height,re.depth,_e,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,De,me.width,me.height,re.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?he&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,me.width,me.height,re.depth,_e,Ve,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,De,me.width,me.height,re.depth,0,_e,Ve,me.data)}else{B&&ue&&t.texStorage2D(n.TEXTURE_2D,Te,De,et[0].width,et[0].height);for(let oe=0,se=et.length;oe<se;oe++)me=et[oe],_.format!==jn?_e!==null?B?he&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,me.width,me.height,_e,me.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,De,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?he&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,me.width,me.height,_e,Ve,me.data):t.texImage2D(n.TEXTURE_2D,oe,De,me.width,me.height,0,_e,Ve,me.data)}else if(_.isDataArrayTexture)if(B){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,De,re.width,re.height,re.depth),he)if(_.layerUpdates.size>0){const oe=Of(re.width,re.height,_.format,_.type);for(const se of _.layerUpdates){const Le=re.data.subarray(se*oe/re.data.BYTES_PER_ELEMENT,(se+1)*oe/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,re.width,re.height,1,_e,Ve,Le)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,_e,Ve,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,re.width,re.height,re.depth,0,_e,Ve,re.data);else if(_.isData3DTexture)B?(ue&&t.texStorage3D(n.TEXTURE_3D,Te,De,re.width,re.height,re.depth),he&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,_e,Ve,re.data)):t.texImage3D(n.TEXTURE_3D,0,De,re.width,re.height,re.depth,0,_e,Ve,re.data);else if(_.isFramebufferTexture){if(ue)if(B)t.texStorage2D(n.TEXTURE_2D,Te,De,re.width,re.height);else{let oe=re.width,se=re.height;for(let Le=0;Le<Te;Le++)t.texImage2D(n.TEXTURE_2D,Le,De,oe,se,0,_e,Ve,null),oe>>=1,se>>=1}}else if(et.length>0){if(B&&ue){const oe=F(et[0]);t.texStorage2D(n.TEXTURE_2D,Te,De,oe.width,oe.height)}for(let oe=0,se=et.length;oe<se;oe++)me=et[oe],B?he&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,_e,Ve,me):t.texImage2D(n.TEXTURE_2D,oe,De,_e,Ve,me);_.generateMipmaps=!1}else if(B){if(ue){const oe=F(re);t.texStorage2D(n.TEXTURE_2D,Te,De,oe.width,oe.height)}he&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Ve,re)}else t.texImage2D(n.TEXTURE_2D,0,De,_e,Ve,re);g(_)&&p(Y),Re.__version=K.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function ie(S,_,U){if(_.image.length!==6)return;const Y=ze(S,_),ne=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+U);const K=i.get(ne);if(ne.version!==K.__version||Y===!0){t.activeTexture(n.TEXTURE0+U);const Re=ft.getPrimaries(ft.workingColorSpace),fe=_.colorSpace===qi?null:ft.getPrimaries(_.colorSpace),Ce=_.colorSpace===qi||Re===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const Pe=_.isCompressedTexture||_.image[0].isCompressedTexture,re=_.image[0]&&_.image[0].isDataTexture,_e=[];for(let se=0;se<6;se++)!Pe&&!re?_e[se]=v(_.image[se],!0,s.maxCubemapSize):_e[se]=re?_.image[se].image:_.image[se],_e[se]=D(_,_e[se]);const Ve=_e[0],De=r.convert(_.format,_.colorSpace),me=r.convert(_.type),et=y(_.internalFormat,De,me,_.colorSpace),B=_.isVideoTexture!==!0,ue=K.__version===void 0||Y===!0,he=ne.dataReady;let Te=R(_,Ve);ye(n.TEXTURE_CUBE_MAP,_);let oe;if(Pe){B&&ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,et,Ve.width,Ve.height);for(let se=0;se<6;se++){oe=_e[se].mipmaps;for(let Le=0;Le<oe.length;Le++){const je=oe[Le];_.format!==jn?De!==null?B?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,0,0,je.width,je.height,De,je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,et,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,0,0,je.width,je.height,De,me,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,et,je.width,je.height,0,De,me,je.data)}}}else{if(oe=_.mipmaps,B&&ue){oe.length>0&&Te++;const se=F(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,et,se.width,se.height)}for(let se=0;se<6;se++)if(re){B?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,_e[se].width,_e[se].height,De,me,_e[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,et,_e[se].width,_e[se].height,0,De,me,_e[se].data);for(let Le=0;Le<oe.length;Le++){const Et=oe[Le].image[se].image;B?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,0,0,Et.width,Et.height,De,me,Et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,et,Et.width,Et.height,0,De,me,Et.data)}}else{B?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,De,me,_e[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,et,De,me,_e[se]);for(let Le=0;Le<oe.length;Le++){const je=oe[Le];B?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,0,0,De,me,je.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,et,De,me,je.image[se])}}}g(_)&&p(n.TEXTURE_CUBE_MAP),K.__version=ne.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function ve(S,_,U,Y,ne,K){const Re=r.convert(U.format,U.colorSpace),fe=r.convert(U.type),Ce=y(U.internalFormat,Re,fe,U.colorSpace),Pe=i.get(_),re=i.get(U);if(re.__renderTarget=_,!Pe.__hasExternalTextures){const _e=Math.max(1,_.width>>K),Ve=Math.max(1,_.height>>K);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,K,Ce,_e,Ve,_.depth,0,Re,fe,null):t.texImage2D(ne,K,Ce,_e,Ve,0,Re,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,S),ae(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,ne,re.__webglTexture,0,be(_)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,ne,re.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(S,_,U){if(n.bindRenderbuffer(n.RENDERBUFFER,S),_.depthBuffer){const Y=_.depthTexture,ne=Y&&Y.isDepthTexture?Y.type:null,K=M(_.stencilBuffer,ne),Re=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=be(_);ae(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,K,_.width,_.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,K,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,K,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,S)}else{const Y=_.textures;for(let ne=0;ne<Y.length;ne++){const K=Y[ne],Re=r.convert(K.format,K.colorSpace),fe=r.convert(K.type),Ce=y(K.internalFormat,Re,fe,K.colorSpace),Pe=be(_);U&&ae(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Ce,_.width,_.height):ae(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,Ce,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ge(S,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,S),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(_.depthTexture);Y.__renderTarget=_,(!Y.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),G(_.depthTexture,0);const ne=Y.__webglTexture,K=be(_);if(_.depthTexture.format===Co)ae(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(_.depthTexture.format===wo)ae(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ze(S){const _=i.get(S),U=S.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==S.depthTexture){const Y=S.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Y){const ne=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Y.removeEventListener("dispose",ne)};Y.addEventListener("dispose",ne),_.__depthDisposeCallback=ne}_.__boundDepthTexture=Y}if(S.depthTexture&&!_.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");const Y=S.texture.mipmaps;Y&&Y.length>0?ge(_.__webglFramebuffer[0],S):ge(_.__webglFramebuffer,S)}else if(U){_.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[Y]),_.__webglDepthbuffer[Y]===void 0)_.__webglDepthbuffer[Y]=n.createRenderbuffer(),Fe(_.__webglDepthbuffer[Y],S,!1);else{const ne=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,K)}}else{const Y=S.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Fe(_.__webglDepthbuffer,S,!1);else{const ne=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(S,_,U){const Y=i.get(S);_!==void 0&&ve(Y.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&Ze(S)}function k(S){const _=S.texture,U=i.get(S),Y=i.get(_);S.addEventListener("dispose",P);const ne=S.textures,K=S.isWebGLCubeRenderTarget===!0,Re=ne.length>1;if(Re||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=_.version,o.memory.textures++),K){U.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer[fe]=[];for(let Ce=0;Ce<_.mipmaps.length;Ce++)U.__webglFramebuffer[fe][Ce]=n.createFramebuffer()}else U.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer=[];for(let fe=0;fe<_.mipmaps.length;fe++)U.__webglFramebuffer[fe]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(Re)for(let fe=0,Ce=ne.length;fe<Ce;fe++){const Pe=i.get(ne[fe]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(S.samples>0&&ae(S)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let fe=0;fe<ne.length;fe++){const Ce=ne[fe];U.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[fe]);const Pe=r.convert(Ce.format,Ce.colorSpace),re=r.convert(Ce.type),_e=y(Ce.internalFormat,Pe,re,Ce.colorSpace,S.isXRRenderTarget===!0),Ve=be(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,_e,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,U.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),Fe(U.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),ye(n.TEXTURE_CUBE_MAP,_);for(let fe=0;fe<6;fe++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ce=0;Ce<_.mipmaps.length;Ce++)ve(U.__webglFramebuffer[fe][Ce],S,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce);else ve(U.__webglFramebuffer[fe],S,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);g(_)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let fe=0,Ce=ne.length;fe<Ce;fe++){const Pe=ne[fe],re=i.get(Pe);let _e=n.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(_e=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,re.__webglTexture),ye(_e,Pe),ve(U.__webglFramebuffer,S,Pe,n.COLOR_ATTACHMENT0+fe,_e,0),g(Pe)&&p(_e)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(fe=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,Y.__webglTexture),ye(fe,_),_.mipmaps&&_.mipmaps.length>0)for(let Ce=0;Ce<_.mipmaps.length;Ce++)ve(U.__webglFramebuffer[Ce],S,_,n.COLOR_ATTACHMENT0,fe,Ce);else ve(U.__webglFramebuffer,S,_,n.COLOR_ATTACHMENT0,fe,0);g(_)&&p(fe),t.unbindTexture()}S.depthBuffer&&Ze(S)}function gt(S){const _=S.textures;for(let U=0,Y=_.length;U<Y;U++){const ne=_[U];if(g(ne)){const K=E(S),Re=i.get(ne).__webglTexture;t.bindTexture(K,Re),p(K),t.unbindTexture()}}}const Oe=[],Ue=[];function Se(S){if(S.samples>0){if(ae(S)===!1){const _=S.textures,U=S.width,Y=S.height;let ne=n.COLOR_BUFFER_BIT;const K=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(S),fe=_.length>1;if(fe)for(let Pe=0;Pe<_.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);const Ce=S.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Pe=0;Pe<_.length;Pe++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Pe]);const re=i.get(_[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,U,Y,0,0,U,Y,ne,n.NEAREST),c===!0&&(Oe.length=0,Ue.length=0,Oe.push(n.COLOR_ATTACHMENT0+Pe),S.depthBuffer&&S.resolveDepthBuffer===!1&&(Oe.push(K),Ue.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ue)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Pe=0;Pe<_.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Pe]);const re=i.get(_[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){const _=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function be(S){return Math.min(s.maxSamples,S.samples)}function ae(S){const _=i.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function x(S){const _=o.render.frame;d.get(S)!==_&&(d.set(S,_),S.update())}function D(S,_){const U=S.colorSpace,Y=S.format,ne=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||U!==Lr&&U!==qi&&(ft.getTransfer(U)===Mt?(Y!==jn||ne!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),_}function F(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=w,this.resetTextureUnits=O,this.setTexture2D=G,this.setTexture2DArray=V,this.setTexture3D=ee,this.setTextureCube=W,this.rebindTextures=zt,this.setupRenderTarget=k,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ae}function e1(n,e){function t(i,s=qi){let r;const o=ft.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===cd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ld)return n.UNSIGNED_SHORT_5_5_5_1;if(i===tm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===nm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qp)return n.BYTE;if(i===em)return n.SHORT;if(i===Ao)return n.UNSIGNED_SHORT;if(i===ad)return n.INT;if(i===Cs)return n.UNSIGNED_INT;if(i===Ri)return n.FLOAT;if(i===wi)return n.HALF_FLOAT;if(i===im)return n.ALPHA;if(i===sm)return n.RGB;if(i===jn)return n.RGBA;if(i===Co)return n.DEPTH_COMPONENT;if(i===wo)return n.DEPTH_STENCIL;if(i===rm)return n.RED;if(i===ud)return n.RED_INTEGER;if(i===om)return n.RG;if(i===dd)return n.RG_INTEGER;if(i===fd)return n.RGBA_INTEGER;if(i===Va||i===Wa||i===Xa||i===qa)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jl||i===Ql||i===eu||i===tu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===eu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nu||i===iu||i===su)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nu||i===iu)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===su)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ru||i===ou||i===au||i===cu||i===lu||i===uu||i===du||i===fu||i===hu||i===pu||i===mu||i===gu||i===xu||i===vu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ru)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ou)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===au)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===du)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_u||i===Mu||i===yu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===_u)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Su||i===Eu||i===Tu||i===bu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Su)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Eu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ro?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const t1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n1=`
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

}`;class i1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Sm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new fn({vertexShader:t1,fragmentShader:n1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new Ho(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class s1 extends Fr{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,d=null,f=null,u=null,h=null,m=null;const v=typeof XRWebGLBinding<"u",g=new i1,p={},E=t.getContextAttributes();let y=null,M=null;const R=[],C=[],P=new Ie;let I=null;const b=new Bn;b.viewport=new At;const T=new Bn;T.viewport=new At;const z=[b,T],O=new _v;let w=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ie=R[Q];return ie===void 0&&(ie=new cl,R[Q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Q){let ie=R[Q];return ie===void 0&&(ie=new cl,R[Q]=ie),ie.getGripSpace()},this.getHand=function(Q){let ie=R[Q];return ie===void 0&&(ie=new cl,R[Q]=ie),ie.getHandSpace()};function G(Q){const ie=C.indexOf(Q.inputSource);if(ie===-1)return;const ve=R[ie];ve!==void 0&&(ve.update(Q.inputSource,Q.frame,l||o),ve.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ee);for(let Q=0;Q<R.length;Q++){const ie=C[Q];ie!==null&&(C[Q]=null,R[Q].disconnect(ie))}w=null,L=null,g.reset();for(const Q in p)delete p[Q];e.setRenderTarget(y),h=null,u=null,f=null,s=null,M=null,ke.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ee),E.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(P),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Fe=null,ge=null;E.depth&&(ge=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=E.stencil?wo:Co,Fe=E.stencil?Ro:Cs);const Ze={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ze),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Dn(u.textureWidth,u.textureHeight,{format:jn,type:ti,depthTexture:new ym(u.textureWidth,u.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ve={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new Dn(h.framebufferWidth,h.framebufferHeight,{format:jn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ke.setContext(s),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(Q){for(let ie=0;ie<Q.removed.length;ie++){const ve=Q.removed[ie],Fe=C.indexOf(ve);Fe>=0&&(C[Fe]=null,R[Fe].disconnect(ve))}for(let ie=0;ie<Q.added.length;ie++){const ve=Q.added[ie];let Fe=C.indexOf(ve);if(Fe===-1){for(let Ze=0;Ze<R.length;Ze++)if(Ze>=C.length){C.push(ve),Fe=Ze;break}else if(C[Ze]===null){C[Ze]=ve,Fe=Ze;break}if(Fe===-1)break}const ge=R[Fe];ge&&ge.connect(ve)}}const W=new H,$=new H;function J(Q,ie,ve){W.setFromMatrixPosition(ie.matrixWorld),$.setFromMatrixPosition(ve.matrixWorld);const Fe=W.distanceTo($),ge=ie.projectionMatrix.elements,Ze=ve.projectionMatrix.elements,zt=ge[14]/(ge[10]-1),k=ge[14]/(ge[10]+1),gt=(ge[9]+1)/ge[5],Oe=(ge[9]-1)/ge[5],Ue=(ge[8]-1)/ge[0],Se=(Ze[8]+1)/Ze[0],be=zt*Ue,ae=zt*Se,x=Fe/(-Ue+Se),D=x*-Ue;if(ie.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(D),Q.translateZ(x),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ge[10]===-1)Q.projectionMatrix.copy(ie.projectionMatrix),Q.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const F=zt+x,S=k+x,_=be-D,U=ae+(Fe-D),Y=gt*k/S*F,ne=Oe*k/S*F;Q.projectionMatrix.makePerspective(_,U,Y,ne,F,S),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function te(Q,ie){ie===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ie.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ie=Q.near,ve=Q.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),O.near=T.near=b.near=ie,O.far=T.far=b.far=ve,(w!==O.near||L!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),w=O.near,L=O.far),O.layers.mask=Q.layers.mask|6,b.layers.mask=O.layers.mask&3,T.layers.mask=O.layers.mask&5;const Fe=Q.parent,ge=O.cameras;te(O,Fe);for(let Ze=0;Ze<ge.length;Ze++)te(ge[Ze],Fe);ge.length===2?J(O,b,T):O.projectionMatrix.copy(b.projectionMatrix),ye(Q,O,Fe)};function ye(Q,ie,ve){ve===null?Q.matrix.copy(ie.matrixWorld):(Q.matrix.copy(ve.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ie.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ie.projectionMatrix),Q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Po*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&h===null))return c},this.setFoveation=function(Q){c=Q,u!==null&&(u.fixedFoveation=Q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(Q){return p[Q]};let ze=null;function qe(Q,ie){if(d=ie.getViewerPose(l||o),m=ie,d!==null){const ve=d.views;h!==null&&(e.setRenderTargetFramebuffer(M,h.framebuffer),e.setRenderTarget(M));let Fe=!1;ve.length!==O.cameras.length&&(O.cameras.length=0,Fe=!0);for(let k=0;k<ve.length;k++){const gt=ve[k];let Oe=null;if(h!==null)Oe=h.getViewport(gt);else{const Se=f.getViewSubImage(u,gt);Oe=Se.viewport,k===0&&(e.setRenderTargetTextures(M,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(M))}let Ue=z[k];Ue===void 0&&(Ue=new Bn,Ue.layers.enable(k),Ue.viewport=new At,z[k]=Ue),Ue.matrix.fromArray(gt.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(gt.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),k===0&&(O.matrix.copy(Ue.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Fe===!0&&O.cameras.push(Ue)}const ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const k=f.getDepthInformation(ve[0]);k&&k.isValid&&k.texture&&g.init(k,s.renderState)}if(ge&&ge.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let k=0;k<ve.length;k++){const gt=ve[k].camera;if(gt){let Oe=p[gt];Oe||(Oe=new Sm,p[gt]=Oe);const Ue=f.getCameraImage(gt);Oe.sourceTexture=Ue}}}}for(let ve=0;ve<R.length;ve++){const Fe=C[ve],ge=R[ve];Fe!==null&&ge!==void 0&&ge.update(Fe,ie,l||o)}ze&&ze(Q,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),m=null}const ke=new Tm;ke.setAnimationLoop(qe),this.setAnimationLoop=function(Q){ze=Q},this.dispose=function(){}}}const as=new ni,r1=new It;function o1(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,hm(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,E,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),d(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&h(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,E,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===hn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===hn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const E=e.get(p),y=E.envMap,M=E.envMapRotation;y&&(g.envMap.value=y,as.copy(M),as.x*=-1,as.y*=-1,as.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),g.envMapRotation.value.setFromMatrix4(r1.makeRotationFromEuler(as)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,E,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const E=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function a1(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,y){const M=y.program;i.uniformBlockBinding(E,M)}function l(E,y){let M=s[E.id];M===void 0&&(m(E),M=d(E),s[E.id]=M,E.addEventListener("dispose",g));const R=y.program;i.updateUBOMapping(E,R);const C=e.render.frame;r[E.id]!==C&&(u(E),r[E.id]=C)}function d(E){const y=f();E.__bindingPointIndex=y;const M=n.createBuffer(),R=E.__size,C=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,R,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,M),M}function f(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){const y=s[E.id],M=E.uniforms,R=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let C=0,P=M.length;C<P;C++){const I=Array.isArray(M[C])?M[C]:[M[C]];for(let b=0,T=I.length;b<T;b++){const z=I[b];if(h(z,C,b,R)===!0){const O=z.__offset,w=Array.isArray(z.value)?z.value:[z.value];let L=0;for(let G=0;G<w.length;G++){const V=w[G],ee=v(V);typeof V=="number"||typeof V=="boolean"?(z.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,O+L,z.__data)):V.isMatrix3?(z.__data[0]=V.elements[0],z.__data[1]=V.elements[1],z.__data[2]=V.elements[2],z.__data[3]=0,z.__data[4]=V.elements[3],z.__data[5]=V.elements[4],z.__data[6]=V.elements[5],z.__data[7]=0,z.__data[8]=V.elements[6],z.__data[9]=V.elements[7],z.__data[10]=V.elements[8],z.__data[11]=0):(V.toArray(z.__data,L),L+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,z.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(E,y,M,R){const C=E.value,P=y+"_"+M;if(R[P]===void 0)return typeof C=="number"||typeof C=="boolean"?R[P]=C:R[P]=C.clone(),!0;{const I=R[P];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return R[P]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function m(E){const y=E.uniforms;let M=0;const R=16;for(let P=0,I=y.length;P<I;P++){const b=Array.isArray(y[P])?y[P]:[y[P]];for(let T=0,z=b.length;T<z;T++){const O=b[T],w=Array.isArray(O.value)?O.value:[O.value];for(let L=0,G=w.length;L<G;L++){const V=w[L],ee=v(V),W=M%R,$=W%ee.boundary,J=W+$;M+=$,J!==0&&R-J<ee.storage&&(M+=R-J),O.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=ee.storage}}}const C=M%R;return C>0&&(M+=R-C),E.__size=M,E.__cache={},this}function v(E){const y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=48,y.storage=48):E.isMatrix4?(y.boundary=64,y.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),y}function g(E){const y=E.target;y.removeEventListener("dispose",g);const M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class c1{constructor(e={}){const{canvas:t=Nx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const E=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let R=!1;this._outputColorSpace=Rn;let C=0,P=0,I=null,b=-1,T=null;const z=new At,O=new At;let w=null;const L=new Je(0);let G=0,V=t.width,ee=t.height,W=1,$=null,J=null;const te=new At(0,0,V,ee),ye=new At(0,0,V,ee);let ze=!1;const qe=new _m;let ke=!1,Q=!1;const ie=new It,ve=new H,Fe=new At,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ze=!1;function zt(){return I===null?W:1}let k=i;function gt(A,X){return t.getContext(A,X)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${od}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",oe,!1),k===null){const X="webgl2";if(k=gt(X,A),k===null)throw gt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Oe,Ue,Se,be,ae,x,D,F,S,_,U,Y,ne,K,Re,fe,Ce,Pe,re,_e,Ve,De,me,et;function B(){Oe=new vy(k),Oe.init(),De=new e1(k,Oe),Ue=new dy(k,Oe,e,De),Se=new JS(k,Oe),Ue.reversedDepthBuffer&&u&&Se.buffers.depth.setReversed(!0),be=new yy(k),ae=new HS,x=new QS(k,Oe,Se,ae,Ue,De,be),D=new hy(M),F=new xy(M),S=new Rv(k),me=new ly(k,S),_=new _y(k,S,be,me),U=new Ey(k,_,S,be),re=new Sy(k,Ue,x),fe=new fy(ae),Y=new FS(M,D,F,Oe,Ue,me,fe),ne=new o1(M,ae),K=new BS,Re=new YS(Oe),Pe=new cy(M,D,F,Se,U,h,c),Ce=new ZS(M,U,Ue),et=new a1(k,be,Ue,Se),_e=new uy(k,Oe,be),Ve=new My(k,Oe,be),be.programs=Y.programs,M.capabilities=Ue,M.extensions=Oe,M.properties=ae,M.renderLists=K,M.shadowMap=Ce,M.state=Se,M.info=be}B();const ue=new s1(M,k);this.xr=ue,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const A=Oe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Oe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(V,ee,!1))},this.getSize=function(A){return A.set(V,ee)},this.setSize=function(A,X,Z=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=A,ee=X,t.width=Math.floor(A*W),t.height=Math.floor(X*W),Z===!0&&(t.style.width=A+"px",t.style.height=X+"px"),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(V*W,ee*W).floor()},this.setDrawingBufferSize=function(A,X,Z){V=A,ee=X,W=Z,t.width=Math.floor(A*Z),t.height=Math.floor(X*Z),this.setViewport(0,0,A,X)},this.getCurrentViewport=function(A){return A.copy(z)},this.getViewport=function(A){return A.copy(te)},this.setViewport=function(A,X,Z,j){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,X,Z,j),Se.viewport(z.copy(te).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(ye)},this.setScissor=function(A,X,Z,j){A.isVector4?ye.set(A.x,A.y,A.z,A.w):ye.set(A,X,Z,j),Se.scissor(O.copy(ye).multiplyScalar(W).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(A){Se.setScissorTest(ze=A)},this.setOpaqueSort=function(A){$=A},this.setTransparentSort=function(A){J=A},this.getClearColor=function(A){return A.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,Z=!0){let j=0;if(A){let q=!1;if(I!==null){const ce=I.texture.format;q=ce===fd||ce===dd||ce===ud}if(q){const ce=I.texture.type,xe=ce===ti||ce===Cs||ce===Ao||ce===Ro||ce===cd||ce===ld,we=Pe.getClearColor(),Ee=Pe.getClearAlpha(),Ge=we.r,We=we.g,Ne=we.b;xe?(m[0]=Ge,m[1]=We,m[2]=Ne,m[3]=Ee,k.clearBufferuiv(k.COLOR,0,m)):(v[0]=Ge,v[1]=We,v[2]=Ne,v[3]=Ee,k.clearBufferiv(k.COLOR,0,v))}else j|=k.COLOR_BUFFER_BIT}X&&(j|=k.DEPTH_BUFFER_BIT),Z&&(j|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),Pe.dispose(),K.dispose(),Re.dispose(),ae.dispose(),D.dispose(),F.dispose(),U.dispose(),me.dispose(),et.dispose(),Y.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",ii),ue.removeEventListener("sessionend",jd),es.stop()};function he(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const A=be.autoReset,X=Ce.enabled,Z=Ce.autoUpdate,j=Ce.needsUpdate,q=Ce.type;B(),be.autoReset=A,Ce.enabled=X,Ce.autoUpdate=Z,Ce.needsUpdate=j,Ce.type=q}function oe(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function se(A){const X=A.target;X.removeEventListener("dispose",se),Le(X)}function Le(A){je(A),ae.remove(A)}function je(A){const X=ae.get(A).programs;X!==void 0&&(X.forEach(function(Z){Y.releaseProgram(Z)}),A.isShaderMaterial&&Y.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,Z,j,q,ce){X===null&&(X=ge);const xe=q.isMesh&&q.matrixWorld.determinant()<0,we=Tg(A,X,Z,j,q);Se.setMaterial(j,xe);let Ee=Z.index,Ge=1;if(j.wireframe===!0){if(Ee=_.getWireframeAttribute(Z),Ee===void 0)return;Ge=2}const We=Z.drawRange,Ne=Z.attributes.position;let at=We.start*Ge,_t=(We.start+We.count)*Ge;ce!==null&&(at=Math.max(at,ce.start*Ge),_t=Math.min(_t,(ce.start+ce.count)*Ge)),Ee!==null?(at=Math.max(at,0),_t=Math.min(_t,Ee.count)):Ne!=null&&(at=Math.max(at,0),_t=Math.min(_t,Ne.count));const kt=_t-at;if(kt<0||kt===1/0)return;me.setup(q,j,we,Z,Ee);let Rt,yt=_e;if(Ee!==null&&(Rt=S.get(Ee),yt=Ve,yt.setIndex(Rt)),q.isMesh)j.wireframe===!0?(Se.setLineWidth(j.wireframeLinewidth*zt()),yt.setMode(k.LINES)):yt.setMode(k.TRIANGLES);else if(q.isLine){let He=j.linewidth;He===void 0&&(He=1),Se.setLineWidth(He*zt()),q.isLineSegments?yt.setMode(k.LINES):q.isLineLoop?yt.setMode(k.LINE_LOOP):yt.setMode(k.LINE_STRIP)}else q.isPoints?yt.setMode(k.POINTS):q.isSprite&&yt.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Lo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))yt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const He=q._multiDrawStarts,Lt=q._multiDrawCounts,lt=q._multiDrawCount,_n=Ee?S.get(Ee).bytesPerElement:1,ks=ae.get(j).currentProgram.getUniforms();for(let Mn=0;Mn<lt;Mn++)ks.setValue(k,"_gl_DrawID",Mn),yt.render(He[Mn]/_n,Lt[Mn])}else if(q.isInstancedMesh)yt.renderInstances(at,kt,q.count);else if(Z.isInstancedBufferGeometry){const He=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Lt=Math.min(Z.instanceCount,He);yt.renderInstances(at,kt,Lt)}else yt.render(at,kt)};function Et(A,X,Z){A.transparent===!0&&A.side===dn&&A.forceSinglePass===!1?(A.side=hn,A.needsUpdate=!0,Ko(A,X,Z),A.side=ji,A.needsUpdate=!0,Ko(A,X,Z),A.side=dn):Ko(A,X,Z)}this.compile=function(A,X,Z=null){Z===null&&(Z=A),p=Re.get(Z),p.init(X),y.push(p),Z.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),A!==Z&&A.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();const j=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const ce=q.material;if(ce)if(Array.isArray(ce))for(let xe=0;xe<ce.length;xe++){const we=ce[xe];Et(we,Z,q),j.add(we)}else Et(ce,Z,q),j.add(ce)}),p=y.pop(),j},this.compileAsync=function(A,X,Z=null){const j=this.compile(A,X,Z);return new Promise(q=>{function ce(){if(j.forEach(function(xe){ae.get(xe).currentProgram.isReady()&&j.delete(xe)}),j.size===0){q(A);return}setTimeout(ce,10)}Oe.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let mt=null;function gi(A){mt&&mt(A)}function ii(){es.stop()}function jd(){es.start()}const es=new Tm;es.setAnimationLoop(gi),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(A){mt=A,ue.setAnimationLoop(A),A===null?es.stop():es.start()},ue.addEventListener("sessionstart",ii),ue.addEventListener("sessionend",jd),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(X),X=ue.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,X,I),p=Re.get(A,y.length),p.init(X),y.push(p),ie.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),qe.setFromProjectionMatrix(ie,hi,X.reversedDepth),Q=this.localClippingEnabled,ke=fe.init(this.clippingPlanes,Q),g=K.get(A,E.length),g.init(),E.push(g),ue.enabled===!0&&ue.isPresenting===!0){const ce=M.xr.getDepthSensingMesh();ce!==null&&Hc(ce,X,-1/0,M.sortObjects)}Hc(A,X,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort($,J),Ze=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Ze&&Pe.addToRenderList(g,A),this.info.render.frame++,ke===!0&&fe.beginShadows();const Z=p.state.shadowsArray;Ce.render(Z,A,X),ke===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=g.opaque,q=g.transmissive;if(p.setupLights(),X.isArrayCamera){const ce=X.cameras;if(q.length>0)for(let xe=0,we=ce.length;xe<we;xe++){const Ee=ce[xe];Qd(j,q,A,Ee)}Ze&&Pe.render(A);for(let xe=0,we=ce.length;xe<we;xe++){const Ee=ce[xe];Jd(g,A,Ee,Ee.viewport)}}else q.length>0&&Qd(j,q,A,X),Ze&&Pe.render(A),Jd(g,A,X);I!==null&&P===0&&(x.updateMultisampleRenderTarget(I),x.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(M,A,X),me.resetDefaultState(),b=-1,T=null,y.pop(),y.length>0?(p=y[y.length-1],ke===!0&&fe.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function Hc(A,X,Z,j){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||qe.intersectsSprite(A)){j&&Fe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ie);const xe=U.update(A),we=A.material;we.visible&&g.push(A,xe,we,Z,Fe.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||qe.intersectsObject(A))){const xe=U.update(A),we=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Fe.copy(A.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Fe.copy(xe.boundingSphere.center)),Fe.applyMatrix4(A.matrixWorld).applyMatrix4(ie)),Array.isArray(we)){const Ee=xe.groups;for(let Ge=0,We=Ee.length;Ge<We;Ge++){const Ne=Ee[Ge],at=we[Ne.materialIndex];at&&at.visible&&g.push(A,xe,at,Z,Fe.z,Ne)}}else we.visible&&g.push(A,xe,we,Z,Fe.z,null)}}const ce=A.children;for(let xe=0,we=ce.length;xe<we;xe++)Hc(ce[xe],X,Z,j)}function Jd(A,X,Z,j){const q=A.opaque,ce=A.transmissive,xe=A.transparent;p.setupLightsView(Z),ke===!0&&fe.setGlobalState(M.clippingPlanes,Z),j&&Se.viewport(z.copy(j)),q.length>0&&Yo(q,X,Z),ce.length>0&&Yo(ce,X,Z),xe.length>0&&Yo(xe,X,Z),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Qd(A,X,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Dn(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?wi:ti,minFilter:ps,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));const ce=p.state.transmissionRenderTarget[j.id],xe=j.viewport||z;ce.setSize(xe.z*M.transmissionResolutionScale,xe.w*M.transmissionResolutionScale);const we=M.getRenderTarget(),Ee=M.getActiveCubeFace(),Ge=M.getActiveMipmapLevel();M.setRenderTarget(ce),M.getClearColor(L),G=M.getClearAlpha(),G<1&&M.setClearColor(16777215,.5),M.clear(),Ze&&Pe.render(Z);const We=M.toneMapping;M.toneMapping=$i;const Ne=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),ke===!0&&fe.setGlobalState(M.clippingPlanes,j),Yo(A,Z,j),x.updateMultisampleRenderTarget(ce),x.updateRenderTargetMipmap(ce),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let _t=0,kt=X.length;_t<kt;_t++){const Rt=X[_t],yt=Rt.object,He=Rt.geometry,Lt=Rt.material,lt=Rt.group;if(Lt.side===dn&&yt.layers.test(j.layers)){const _n=Lt.side;Lt.side=hn,Lt.needsUpdate=!0,ef(yt,Z,j,He,Lt,lt),Lt.side=_n,Lt.needsUpdate=!0,at=!0}}at===!0&&(x.updateMultisampleRenderTarget(ce),x.updateRenderTargetMipmap(ce))}M.setRenderTarget(we,Ee,Ge),M.setClearColor(L,G),Ne!==void 0&&(j.viewport=Ne),M.toneMapping=We}function Yo(A,X,Z){const j=X.isScene===!0?X.overrideMaterial:null;for(let q=0,ce=A.length;q<ce;q++){const xe=A[q],we=xe.object,Ee=xe.geometry,Ge=xe.group;let We=xe.material;We.allowOverride===!0&&j!==null&&(We=j),we.layers.test(Z.layers)&&ef(we,X,Z,Ee,We,Ge)}}function ef(A,X,Z,j,q,ce){A.onBeforeRender(M,X,Z,j,q,ce),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(M,X,Z,j,A,ce),q.transparent===!0&&q.side===dn&&q.forceSinglePass===!1?(q.side=hn,q.needsUpdate=!0,M.renderBufferDirect(Z,X,j,q,A,ce),q.side=ji,q.needsUpdate=!0,M.renderBufferDirect(Z,X,j,q,A,ce),q.side=dn):M.renderBufferDirect(Z,X,j,q,A,ce),A.onAfterRender(M,X,Z,j,q,ce)}function Ko(A,X,Z){X.isScene!==!0&&(X=ge);const j=ae.get(A),q=p.state.lights,ce=p.state.shadowsArray,xe=q.state.version,we=Y.getParameters(A,q.state,ce,X,Z),Ee=Y.getProgramCacheKey(we);let Ge=j.programs;j.environment=A.isMeshStandardMaterial?X.environment:null,j.fog=X.fog,j.envMap=(A.isMeshStandardMaterial?F:D).get(A.envMap||j.environment),j.envMapRotation=j.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",se),Ge=new Map,j.programs=Ge);let We=Ge.get(Ee);if(We!==void 0){if(j.currentProgram===We&&j.lightsStateVersion===xe)return nf(A,we),We}else we.uniforms=Y.getUniforms(A),A.onBeforeCompile(we,M),We=Y.acquireProgram(we,Ee),Ge.set(Ee,We),j.uniforms=we.uniforms;const Ne=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=fe.uniform),nf(A,we),j.needsLights=Ag(A),j.lightsStateVersion=xe,j.needsLights&&(Ne.ambientLightColor.value=q.state.ambient,Ne.lightProbe.value=q.state.probe,Ne.directionalLights.value=q.state.directional,Ne.directionalLightShadows.value=q.state.directionalShadow,Ne.spotLights.value=q.state.spot,Ne.spotLightShadows.value=q.state.spotShadow,Ne.rectAreaLights.value=q.state.rectArea,Ne.ltc_1.value=q.state.rectAreaLTC1,Ne.ltc_2.value=q.state.rectAreaLTC2,Ne.pointLights.value=q.state.point,Ne.pointLightShadows.value=q.state.pointShadow,Ne.hemisphereLights.value=q.state.hemi,Ne.directionalShadowMap.value=q.state.directionalShadowMap,Ne.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ne.spotShadowMap.value=q.state.spotShadowMap,Ne.spotLightMatrix.value=q.state.spotLightMatrix,Ne.spotLightMap.value=q.state.spotLightMap,Ne.pointShadowMap.value=q.state.pointShadowMap,Ne.pointShadowMatrix.value=q.state.pointShadowMatrix),j.currentProgram=We,j.uniformsList=null,We}function tf(A){if(A.uniformsList===null){const X=A.currentProgram.getUniforms();A.uniformsList=Ya.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function nf(A,X){const Z=ae.get(A);Z.outputColorSpace=X.outputColorSpace,Z.batching=X.batching,Z.batchingColor=X.batchingColor,Z.instancing=X.instancing,Z.instancingColor=X.instancingColor,Z.instancingMorph=X.instancingMorph,Z.skinning=X.skinning,Z.morphTargets=X.morphTargets,Z.morphNormals=X.morphNormals,Z.morphColors=X.morphColors,Z.morphTargetsCount=X.morphTargetsCount,Z.numClippingPlanes=X.numClippingPlanes,Z.numIntersection=X.numClipIntersection,Z.vertexAlphas=X.vertexAlphas,Z.vertexTangents=X.vertexTangents,Z.toneMapping=X.toneMapping}function Tg(A,X,Z,j,q){X.isScene!==!0&&(X=ge),x.resetTextureUnits();const ce=X.fog,xe=j.isMeshStandardMaterial?X.environment:null,we=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Lr,Ee=(j.isMeshStandardMaterial?F:D).get(j.envMap||xe),Ge=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,We=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ne=!!Z.morphAttributes.position,at=!!Z.morphAttributes.normal,_t=!!Z.morphAttributes.color;let kt=$i;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(kt=M.toneMapping);const Rt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,yt=Rt!==void 0?Rt.length:0,He=ae.get(j),Lt=p.state.lights;if(ke===!0&&(Q===!0||A!==T)){const on=A===T&&j.id===b;fe.setState(j,A,on)}let lt=!1;j.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Lt.state.version||He.outputColorSpace!==we||q.isBatchedMesh&&He.batching===!1||!q.isBatchedMesh&&He.batching===!0||q.isBatchedMesh&&He.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&He.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&He.instancing===!1||!q.isInstancedMesh&&He.instancing===!0||q.isSkinnedMesh&&He.skinning===!1||!q.isSkinnedMesh&&He.skinning===!0||q.isInstancedMesh&&He.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&He.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&He.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&He.instancingMorph===!1&&q.morphTexture!==null||He.envMap!==Ee||j.fog===!0&&He.fog!==ce||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==fe.numPlanes||He.numIntersection!==fe.numIntersection)||He.vertexAlphas!==Ge||He.vertexTangents!==We||He.morphTargets!==Ne||He.morphNormals!==at||He.morphColors!==_t||He.toneMapping!==kt||He.morphTargetsCount!==yt)&&(lt=!0):(lt=!0,He.__version=j.version);let _n=He.currentProgram;lt===!0&&(_n=Ko(j,X,q));let ks=!1,Mn=!1,Wr=!1;const Dt=_n.getUniforms(),zn=He.uniforms;if(Se.useProgram(_n.program)&&(ks=!0,Mn=!0,Wr=!0),j.id!==b&&(b=j.id,Mn=!0),ks||T!==A){Se.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Dt.setValue(k,"projectionMatrix",A.projectionMatrix),Dt.setValue(k,"viewMatrix",A.matrixWorldInverse);const mn=Dt.map.cameraPosition;mn!==void 0&&mn.setValue(k,ve.setFromMatrixPosition(A.matrixWorld)),Ue.logarithmicDepthBuffer&&Dt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Dt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),T!==A&&(T=A,Mn=!0,Wr=!0)}if(q.isSkinnedMesh){Dt.setOptional(k,q,"bindMatrix"),Dt.setOptional(k,q,"bindMatrixInverse");const on=q.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Dt.setValue(k,"boneTexture",on.boneTexture,x))}q.isBatchedMesh&&(Dt.setOptional(k,q,"batchingTexture"),Dt.setValue(k,"batchingTexture",q._matricesTexture,x),Dt.setOptional(k,q,"batchingIdTexture"),Dt.setValue(k,"batchingIdTexture",q._indirectTexture,x),Dt.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&Dt.setValue(k,"batchingColorTexture",q._colorsTexture,x));const kn=Z.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&re.update(q,Z,_n),(Mn||He.receiveShadow!==q.receiveShadow)&&(He.receiveShadow=q.receiveShadow,Dt.setValue(k,"receiveShadow",q.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(zn.envMap.value=Ee,zn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&X.environment!==null&&(zn.envMapIntensity.value=X.environmentIntensity),Mn&&(Dt.setValue(k,"toneMappingExposure",M.toneMappingExposure),He.needsLights&&bg(zn,Wr),ce&&j.fog===!0&&ne.refreshFogUniforms(zn,ce),ne.refreshMaterialUniforms(zn,j,W,ee,p.state.transmissionRenderTarget[A.id]),Ya.upload(k,tf(He),zn,x)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ya.upload(k,tf(He),zn,x),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Dt.setValue(k,"center",q.center),Dt.setValue(k,"modelViewMatrix",q.modelViewMatrix),Dt.setValue(k,"normalMatrix",q.normalMatrix),Dt.setValue(k,"modelMatrix",q.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const on=j.uniformsGroups;for(let mn=0,Oc=on.length;mn<Oc;mn++){const ts=on[mn];et.update(ts,_n),et.bind(ts,_n)}}return _n}function bg(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function Ag(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,X,Z){const j=ae.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ae.get(A.texture).__webglTexture=X,ae.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Z,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){const Z=ae.get(A);Z.__webglFramebuffer=X,Z.__useDefaultFramebuffer=X===void 0};const Rg=k.createFramebuffer();this.setRenderTarget=function(A,X=0,Z=0){I=A,C=X,P=Z;let j=!0,q=null,ce=!1,xe=!1;if(A){const Ee=ae.get(A);if(Ee.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(k.FRAMEBUFFER,null),j=!1;else if(Ee.__webglFramebuffer===void 0)x.setupRenderTarget(A);else if(Ee.__hasExternalTextures)x.rebindTextures(A,ae.get(A.texture).__webglTexture,ae.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ne=A.depthTexture;if(Ee.__boundDepthTexture!==Ne){if(Ne!==null&&ae.has(Ne)&&(A.width!==Ne.image.width||A.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");x.setupDepthRenderbuffer(A)}}const Ge=A.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(xe=!0);const We=ae.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[X])?q=We[X][Z]:q=We[X],ce=!0):A.samples>0&&x.useMultisampledRTT(A)===!1?q=ae.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?q=We[Z]:q=We,z.copy(A.viewport),O.copy(A.scissor),w=A.scissorTest}else z.copy(te).multiplyScalar(W).floor(),O.copy(ye).multiplyScalar(W).floor(),w=ze;if(Z!==0&&(q=Rg),Se.bindFramebuffer(k.FRAMEBUFFER,q)&&j&&Se.drawBuffers(A,q),Se.viewport(z),Se.scissor(O),Se.setScissorTest(w),ce){const Ee=ae.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ee.__webglTexture,Z)}else if(xe){const Ee=X;for(let Ge=0;Ge<A.textures.length;Ge++){const We=ae.get(A.textures[Ge]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ge,We.__webglTexture,Z,Ee)}}else if(A!==null&&Z!==0){const Ee=ae.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ee.__webglTexture,Z)}b=-1},this.readRenderTargetPixels=function(A,X,Z,j,q,ce,xe,we=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xe!==void 0&&(Ee=Ee[xe]),Ee){Se.bindFramebuffer(k.FRAMEBUFFER,Ee);try{const Ge=A.textures[we],We=Ge.format,Ne=Ge.type;if(!Ue.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-j&&Z>=0&&Z<=A.height-q&&(A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+we),k.readPixels(X,Z,j,q,De.convert(We),De.convert(Ne),ce))}finally{const Ge=I!==null?ae.get(I).__webglFramebuffer:null;Se.bindFramebuffer(k.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,X,Z,j,q,ce,xe,we=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xe!==void 0&&(Ee=Ee[xe]),Ee)if(X>=0&&X<=A.width-j&&Z>=0&&Z<=A.height-q){Se.bindFramebuffer(k.FRAMEBUFFER,Ee);const Ge=A.textures[we],We=Ge.format,Ne=Ge.type;if(!Ue.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,at),k.bufferData(k.PIXEL_PACK_BUFFER,ce.byteLength,k.STREAM_READ),A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+we),k.readPixels(X,Z,j,q,De.convert(We),De.convert(Ne),0);const _t=I!==null?ae.get(I).__webglFramebuffer:null;Se.bindFramebuffer(k.FRAMEBUFFER,_t);const kt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Fx(k,kt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,at),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ce),k.deleteBuffer(at),k.deleteSync(kt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,Z=0){const j=Math.pow(2,-Z),q=Math.floor(A.image.width*j),ce=Math.floor(A.image.height*j),xe=X!==null?X.x:0,we=X!==null?X.y:0;x.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,xe,we,q,ce),Se.unbindTexture()};const Cg=k.createFramebuffer(),wg=k.createFramebuffer();this.copyTextureToTexture=function(A,X,Z=null,j=null,q=0,ce=null){ce===null&&(q!==0?(Lo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=q,q=0):ce=0);let xe,we,Ee,Ge,We,Ne,at,_t,kt;const Rt=A.isCompressedTexture?A.mipmaps[ce]:A.image;if(Z!==null)xe=Z.max.x-Z.min.x,we=Z.max.y-Z.min.y,Ee=Z.isBox3?Z.max.z-Z.min.z:1,Ge=Z.min.x,We=Z.min.y,Ne=Z.isBox3?Z.min.z:0;else{const kn=Math.pow(2,-q);xe=Math.floor(Rt.width*kn),we=Math.floor(Rt.height*kn),A.isDataArrayTexture?Ee=Rt.depth:A.isData3DTexture?Ee=Math.floor(Rt.depth*kn):Ee=1,Ge=0,We=0,Ne=0}j!==null?(at=j.x,_t=j.y,kt=j.z):(at=0,_t=0,kt=0);const yt=De.convert(X.format),He=De.convert(X.type);let Lt;X.isData3DTexture?(x.setTexture3D(X,0),Lt=k.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(x.setTexture2DArray(X,0),Lt=k.TEXTURE_2D_ARRAY):(x.setTexture2D(X,0),Lt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,X.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,X.unpackAlignment);const lt=k.getParameter(k.UNPACK_ROW_LENGTH),_n=k.getParameter(k.UNPACK_IMAGE_HEIGHT),ks=k.getParameter(k.UNPACK_SKIP_PIXELS),Mn=k.getParameter(k.UNPACK_SKIP_ROWS),Wr=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Rt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Rt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ge),k.pixelStorei(k.UNPACK_SKIP_ROWS,We),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ne);const Dt=A.isDataArrayTexture||A.isData3DTexture,zn=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){const kn=ae.get(A),on=ae.get(X),mn=ae.get(kn.__renderTarget),Oc=ae.get(on.__renderTarget);Se.bindFramebuffer(k.READ_FRAMEBUFFER,mn.__webglFramebuffer),Se.bindFramebuffer(k.DRAW_FRAMEBUFFER,Oc.__webglFramebuffer);for(let ts=0;ts<Ee;ts++)Dt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ae.get(A).__webglTexture,q,Ne+ts),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ae.get(X).__webglTexture,ce,kt+ts)),k.blitFramebuffer(Ge,We,xe,we,at,_t,xe,we,k.DEPTH_BUFFER_BIT,k.NEAREST);Se.bindFramebuffer(k.READ_FRAMEBUFFER,null),Se.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||ae.has(A)){const kn=ae.get(A),on=ae.get(X);Se.bindFramebuffer(k.READ_FRAMEBUFFER,Cg),Se.bindFramebuffer(k.DRAW_FRAMEBUFFER,wg);for(let mn=0;mn<Ee;mn++)Dt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,kn.__webglTexture,q,Ne+mn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,kn.__webglTexture,q),zn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,on.__webglTexture,ce,kt+mn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,on.__webglTexture,ce),q!==0?k.blitFramebuffer(Ge,We,xe,we,at,_t,xe,we,k.COLOR_BUFFER_BIT,k.NEAREST):zn?k.copyTexSubImage3D(Lt,ce,at,_t,kt+mn,Ge,We,xe,we):k.copyTexSubImage2D(Lt,ce,at,_t,Ge,We,xe,we);Se.bindFramebuffer(k.READ_FRAMEBUFFER,null),Se.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else zn?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Lt,ce,at,_t,kt,xe,we,Ee,yt,He,Rt.data):X.isCompressedArrayTexture?k.compressedTexSubImage3D(Lt,ce,at,_t,kt,xe,we,Ee,yt,Rt.data):k.texSubImage3D(Lt,ce,at,_t,kt,xe,we,Ee,yt,He,Rt):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ce,at,_t,xe,we,yt,He,Rt.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ce,at,_t,Rt.width,Rt.height,yt,Rt.data):k.texSubImage2D(k.TEXTURE_2D,ce,at,_t,xe,we,yt,He,Rt);k.pixelStorei(k.UNPACK_ROW_LENGTH,lt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,_n),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ks),k.pixelStorei(k.UNPACK_SKIP_ROWS,Mn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Wr),ce===0&&X.generateMipmaps&&k.generateMipmap(Lt),Se.unbindTexture()},this.initRenderTarget=function(A){ae.get(A).__webglFramebuffer===void 0&&x.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?x.setTextureCube(A,0):A.isData3DTexture?x.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?x.setTexture2DArray(A,0):x.setTexture2D(A,0),Se.unbindTexture()},this.resetState=function(){C=0,P=0,I=null,Se.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}const dh=new Qi,Sa=new H;class Ed extends vv{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new ct(e,3)),this.setAttribute("uv",new ct(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new Ru(t,6,1);return this.setAttribute("instanceStart",new pi(i,3,0)),this.setAttribute("instanceEnd",new pi(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new Ru(t,6,1);return this.setAttribute("instanceColorStart",new pi(i,3,0)),this.setAttribute("instanceColorEnd",new pi(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new mv(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),dh.setFromBufferAttribute(t),this.boundingBox.union(dh))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hr),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Sa.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Sa)),Sa.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Sa));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}pe.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ie(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};vn.line={uniforms:Ir.merge([pe.common,pe.fog,pe.line]),vertexShader:`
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
		`};class wm extends fn{constructor(e){super({type:"LineMaterial",uniforms:Ir.clone(vn.line.uniforms),vertexShader:vn.line.vertexShader,fragmentShader:vn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const _l=new At,fh=new H,hh=new H,jt=new At,Jt=new At,si=new At,Ml=new H,yl=new It,Qt=new Tv,ph=new H,Ea=new Qi,Ta=new Hr,ri=new At;let li,Ts;function mh(n,e,t){return ri.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),ri.multiplyScalar(1/ri.w),ri.x=Ts/t.width,ri.y=Ts/t.height,ri.applyMatrix4(n.projectionMatrixInverse),ri.multiplyScalar(1/ri.w),Math.abs(Math.max(ri.x,ri.y))}function l1(n,e){const t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,c=o;a<c;a++){Qt.start.fromBufferAttribute(s,a),Qt.end.fromBufferAttribute(r,a),Qt.applyMatrix4(t);const l=new H,d=new H;li.distanceSqToSegment(Qt.start,Qt.end,d,l),d.distanceTo(l)<Ts*.5&&e.push({point:d,pointOnLine:l,distance:li.origin.distanceTo(d),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function u1(n,e,t){const i=e.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,c=a.attributes.instanceStart,l=a.attributes.instanceEnd,d=Math.min(a.instanceCount,c.count),f=-e.near;li.at(1,si),si.w=1,si.applyMatrix4(e.matrixWorldInverse),si.applyMatrix4(i),si.multiplyScalar(1/si.w),si.x*=r.x/2,si.y*=r.y/2,si.z=0,Ml.copy(si),yl.multiplyMatrices(e.matrixWorldInverse,o);for(let u=0,h=d;u<h;u++){if(jt.fromBufferAttribute(c,u),Jt.fromBufferAttribute(l,u),jt.w=1,Jt.w=1,jt.applyMatrix4(yl),Jt.applyMatrix4(yl),jt.z>f&&Jt.z>f)continue;if(jt.z>f){const y=jt.z-Jt.z,M=(jt.z-f)/y;jt.lerp(Jt,M)}else if(Jt.z>f){const y=Jt.z-jt.z,M=(Jt.z-f)/y;Jt.lerp(jt,M)}jt.applyMatrix4(i),Jt.applyMatrix4(i),jt.multiplyScalar(1/jt.w),Jt.multiplyScalar(1/Jt.w),jt.x*=r.x/2,jt.y*=r.y/2,Jt.x*=r.x/2,Jt.y*=r.y/2,Qt.start.copy(jt),Qt.start.z=0,Qt.end.copy(Jt),Qt.end.z=0;const v=Qt.closestPointToPointParameter(Ml,!0);Qt.at(v,ph);const g=Ux.lerp(jt.z,Jt.z,v),p=g>=-1&&g<=1,E=Ml.distanceTo(ph)<Ts*.5;if(p&&E){Qt.start.fromBufferAttribute(c,u),Qt.end.fromBufferAttribute(l,u),Qt.start.applyMatrix4(o),Qt.end.applyMatrix4(o);const y=new H,M=new H;li.distanceSqToSegment(Qt.start,Qt.end,M,y),t.push({point:M,pointOnLine:y,distance:li.origin.distanceTo(M),object:n,face:null,faceIndex:u,uv:null,uv1:null})}}}class Pm extends Nt{constructor(e=new Ed,t=new wm({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,c=t.count;o<c;o++,a+=2)fh.fromBufferAttribute(t,o),hh.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+fh.distanceTo(hh);const r=new Ru(s,2,1);return e.setAttribute("instanceDistanceStart",new pi(r,1,0)),e.setAttribute("instanceDistanceEnd",new pi(r,1,1)),this}raycast(e,t){const i=this.material.worldUnits,s=e.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;li=e.ray;const o=this.matrixWorld,a=this.geometry,c=this.material;Ts=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Ta.copy(a.boundingSphere).applyMatrix4(o);let l;if(i)l=Ts*.5;else{const f=Math.max(s.near,Ta.distanceToPoint(li.origin));l=mh(s,f,c.resolution)}if(Ta.radius+=l,li.intersectsSphere(Ta)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Ea.copy(a.boundingBox).applyMatrix4(o);let d;if(i)d=Ts*.5;else{const f=Math.max(s.near,Ea.distanceToPoint(li.origin));d=mh(s,f,c.resolution)}Ea.expandByScalar(d),li.intersectsBox(Ea)!==!1&&(i?l1(this,t):u1(this,s,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(_l),this.material.uniforms.resolution.value.set(_l.z,_l.w))}}const Lm=[];function ht(n,e,t={}){const i=new wm({color:n,linewidth:e,transparent:t.transparent??!1,opacity:t.opacity??1,fog:t.fog??!0,depthWrite:!1,alphaToCoverage:!0});return i.userData.baseWidth=e,Lm.push(i),i}function Dm(n){return n.attributes.position.array}function _o(n,e){const t=new Ed,i=Dm(n);i.length<6?t.setPositions([0,0,0,0,0,0]):t.setPositions(i);const s=new Pm(t,e);return s.frustumCulled=!1,s.visible=i.length>=6,s}function en(n,e){const t=new Ed;t.setPositions(n);const i=new Pm(t,e);return i.frustumCulled=!1,i}function Td(n,e){const t=Dm(e);if(t.length<6){n.visible=!1;return}n.visible=!0,n.geometry.setPositions(t)}function Qr(n,e){if(e.length<6){n.visible=!1;return}n.visible=!0,n.geometry.setPositions(e)}function Im(n,e,t=1){for(const i of Lm)i.resolution.set(n,e),i.linewidth=i.userData.baseWidth*t}const d1=["mines","scanner","shield","caltrops"],wc=["mines","caltrops","scanner","shield"],f1=3,zm=90,h1=60,p1=3600,m1=1.6,bd=2.2,km=3,g1=2,Um=120,Nm=2.2,x1=1800,v1=2,_1=5,M1=.97,Fm=3600,y1=1800,S1=90,E1=90,Hm=2400,T1=6,b1=1200,A1=6,R1=2,gh=5.5;function Pu(n){return n==="mines"||n==="caltrops"}function C1(n){return n==="mines"?f1:n==="caltrops"?g1:0}function w1(n){return n==="mines"?zm:n==="caltrops"?Um:n==="scanner"?Fm:n==="shield"?Hm:0}function zr(n){return{id:n,charges:C1(n),cooldownUntil:0}}const Om=[{id:"mines",label:"Mine Layer",code:"MINE",description:"Deploy limited pressure mines with an arming delay."},{id:"scanner",label:"Scanner Beacon",code:"SCAN",description:"Deploy a destructible team scanner pulse that reveals enemies through cover."},{id:"shield",label:"Shield Emitter",code:"SHLD",description:"Raise a small temporary shell barrier."},{id:"caltrops",label:"Caltrops",code:"CAL",description:"Scatter ground hazards that slow and damage treads."}];function Bm(n){let e=n>>>0;const t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:t,int:(i,s)=>i+Math.floor(t()*(s-i+1)),state:()=>e}}const le=.3,Pc={hull:3,tread:2,gun:2,engine:2,core:1,ammo:1,scanner:6},P1={hull:1,tread:1.2,gun:.8,engine:1.5,core:1,ammo:1,scanner:3},L1={H:"hull",T:"tread",G:"gun",E:"engine",C:"core",A:"ammo",S:"scanner"};function Ad(n){return{size:n,cells:new Array(n.x*n.y*n.z).fill(null),rev:0}}function Rd(n,e,t,i){return e>=0&&t>=0&&i>=0&&e<n.size.x&&t<n.size.y&&i<n.size.z}function Cd(n,e,t,i){return e+t*n.size.x+i*n.size.x*n.size.y}function Xt(n,e,t,i){return Rd(n,e,t,i)?n.cells[Cd(n,e,t,i)]:null}function ws(n,e,t,i,s){Rd(n,e,t,i)&&(n.cells[Cd(n,e,t,i)]=s,n.rev++)}function wd(n,e){let t=0;for(const i of n.cells)i&&i.type===e&&t++;return t}function xt(n){const e=n.length,t=Math.max(...n.map(r=>r.length)),i=Math.max(...n.map(r=>Math.max(...r.map(o=>o.length)))),s=Ad({x:i,y:e,z:t});for(let r=0;r<e;r++)for(let o=0;o<t;o++){const a=n[r][o]??"";for(let c=0;c<i;c++){const l=L1[a[c]??"."];l&&(s.cells[Cd(s,c,r,o)]={type:l,hp:Pc[l]})}}return s.rev=1,s}function Gn(n,e){let t=0;for(const i of n.cells)i&&i.type===e&&(t+=i.hp);return t}function Pd(n,e){return{hull:Gn(n,"hull")+Gn(e,"hull"),core:Gn(n,"core"),tread:Gn(n,"tread"),gun:Gn(e,"gun"),engine:Gn(n,"engine")}}function Sl(n,e){return e<=0?0:Math.max(0,Math.min(1,n/e))}function hc(n){if(n.systems)return n.systems;const e=Sl(Gn(n.hull,"tread"),n.maxHp.tread),t=Sl(Gn(n.hull,"engine"),n.maxHp.engine),i=Sl(Gn(n.turret,"gun"),n.maxHp.gun);return n.systems={drive:Math.max(0,Math.min(1,e*(.8+.2*t))),weapon:Math.max(0,Math.min(1,i))},n.systems}function D1(n){return Math.max(0,Math.min(1,n))}function I1(n){return Math.max(0,Math.min(1,n))}function z1(n){return .3+.7*Math.max(0,Math.min(1,n))}function k1(n){return .4+.6*Math.max(0,Math.min(1,n))}function U1(n){return 1+1.5*(1-Math.max(0,Math.min(1,n)))}const bi=()=>({throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1,firePressed:!1,deploy:!1,deployPressed:!1}),Lu=[Array(10).fill("TT.......TT"),["TTHHEEEHHTT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHCHHHHT","TTHHHHCHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TTHHHHHHHHT","TT.HHHHH.TT","TT..HHH..TT"],["....E.E....",".TTEEEEETT.",".TTHHHHHTT.",".TTHHHHHTT.",".TTHHHHHTT.",".TTHHHHHTT.",".TT.HHH.TT.",".TT..H..TT.","...........","..........."]],Du=[[".HHH.","HHHHH","HHGHH",".GGG.",".GGG.",".GGG."],[".....",".HHH.",".HHH.","..G..","..G..","..G.."]],Gm=-.09,Vm=1.05,N1=1.4,Ti=(n,e,t)=>n<e?e:n>t?t:n;function Wm(n,e){let t=0;for(const r of[n,e])for(const o of r.cells)o&&(t+=P1[o.type]);const i=90/Math.sqrt(t),s=wd(n,"tread");return{mass:t,topSpeed:i,accel:i/2.5,turnRate:1.8*Ti(s/72,.5,1.5),turretSlew:2.2,fireRateMul:1,damageTakenMul:1}}function dr(n,e,t,i,s=0,r=n===0){const o=xt(Lu),a=xt(Du);return{id:n,team:s,hull:o,turret:a,hullBlueprint:xt(Lu),turretBlueprint:xt(Du),x:e,z:t,heading:i,speed:0,turretYaw:0,gunPitch:0,stats:Wm(o,a),maxHp:Pd(o,a),turretPivot:{x:0,y:o.size.y*le,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,selfDestructBy:null,pointDefense:!1,human:r,variant:"player"}}const F1=Lu,H1=Du,O1=[Array(14).fill("TT.........TT"),["TTHHEEEEEHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TTHHHHHHHHHTT","TT.HHHHHHH.TT","TT..HHHHH..TT","TT...HHH...TT"],[".............",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHCHHHTT.",".TTHHHCHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TTHHHHHHHTT.",".TT.HHHHH.TT.",".TT..HHH..TT.",".TT...H...TT.","............."]],B1=[[".HHHH.","HHHHHH","HHGGHH",".HGGH.",".GGGG.",".GGGG.",".GGGG.",".GGGG.",".GGGG."],["......",".HHHH.",".HGGH.","..GG..","..GG..","..GG..","..GG..","..GG..","..GG.."]];function Ld(n,e,t,i,s,r=1,o=!1){const a=e==="slow"?F1:O1,c=e==="slow"?H1:B1,l=xt(a),d=xt(c),f=Wm(l,d),u=e==="super",h=u?1.8:1;return f.topSpeed*=h,f.accel=f.topSpeed/(u?1.8:2.5),f.turretSlew=u?2.8:1.4,u&&(f.turnRate*=1.12,f.fireRateMul=.5,f.damageTakenMul=.5),{id:n,team:r,hull:l,turret:d,hullBlueprint:xt(a),turretBlueprint:xt(c),x:t,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:f,maxHp:Pd(l,d),turretPivot:{x:0,y:l.size.y*le,z:.3},alive:!0,cooldown:0,spawnTick:0,selfDestructTick:null,selfDestructBy:null,pointDefense:u,human:o,variant:e}}function Xm(n,e){const t=Math.cos(n.heading),i=Math.sin(n.heading);return[n.x+e[0]*t+e[2]*i,e[1],n.z-e[0]*i+e[2]*t]}function Lc(n,e){const t=Math.cos(n.heading),i=Math.sin(n.heading),s=e[0]-n.x,r=e[2]-n.z;return[s*t-r*i,e[1],s*i+r*t]}function Gr(n,e){const t=Math.cos(n.gunPitch),i=Math.sin(n.gunPitch),s=e[1]*t+e[2]*i,r=-e[1]*i+e[2]*t,o=Math.cos(n.turretYaw),a=Math.sin(n.turretYaw),c=e[0]*o+r*a,l=-e[0]*a+r*o;return Xm(n,[c+n.turretPivot.x,s+n.turretPivot.y,l+n.turretPivot.z])}function qm(n,e){const t=Lc(n,e),i=t[0]-n.turretPivot.x,s=t[1]-n.turretPivot.y,r=t[2]-n.turretPivot.z,o=Math.cos(n.turretYaw),a=Math.sin(n.turretYaw),c=i*o-r*a,l=i*a+r*o,d=Math.cos(n.gunPitch),f=Math.sin(n.gunPitch);return[c,s*d-l*f,s*f+l*d]}function Iu(n){const e=n.heading+n.turretYaw,t=Math.cos(n.gunPitch);return[t*Math.sin(e),Math.sin(n.gunPitch),t*Math.cos(e)]}function Ym(n,e,t,i){const s=hc(n),r=Ti(e.throttle,-1,1)*n.stats.topSpeed*D1(s.drive),o=n.stats.accel*z1(s.drive)*t;n.speed+=Ti(r-n.speed,-o,o),n.heading+=Ti(e.turn,-1,1)*n.stats.turnRate*I1(s.drive)*t,n.x+=Math.sin(n.heading)*n.speed*t,n.z+=Math.cos(n.heading)*n.speed*t;const a=i-1.5;n.x=Ti(n.x,-a,a),n.z=Ti(n.z,-a,a),n.turretYaw+=Ti(e.turretYaw,-1,1)*n.stats.turretSlew*k1(s.weapon)*t,n.gunPitch=Ti(n.gunPitch+Ti(e.gunPitch,-1,1)*N1*t,Gm,Vm)}const xh=[[".HHH.","HHHHH","HHCHH","HHHHH",".HHH."],["HHHHH","HHHHH","HHHHH","HHHHH","HHHHH"],[".HHH.","HHHHH","HHHHH","HHHHH",".HHH."]],vh=[["..G..",".GGG.","GGGGG",".GGG.","..G..","..G..","..G..","..G..","..G.."],[".....","..G..","..G..","..G..","..G..","..G..","..G..","..G..","....."]];function Km(n,e,t,i,s){const r=xt(xh),o=xt(vh);return{id:n,team:e,hull:r,turret:o,hullBlueprint:xt(xh),turretBlueprint:xt(vh),x:t,z:i,heading:s,speed:0,turretYaw:0,gunPitch:0,stats:{mass:1,topSpeed:0,accel:0,turnRate:0,turretSlew:1.6,fireRateMul:1,damageTakenMul:1},maxHp:Pd(r,o),turretPivot:{x:0,y:r.size.y*le,z:0},alive:!0,cooldown:0,spawnTick:-1e3,selfDestructTick:null,selfDestructBy:null,stationary:!0}}const yr=17,El=5;function G1(n,e,t){const i=(yr-1)/2;for(let s=0;s<yr;s++)for(let r=0;r<yr;r++){const o=r-i,a=s-i;o*o+a*a<=t*t&&ws(n,r,e,s,{type:"hull",hp:Pc.hull})}}function V1(){const n=Ad({x:yr,y:40,z:yr}),e=Math.floor((yr-El)/2);for(let t=e;t<e+El;t++)for(let i=e;i<e+El;i++)for(let s=0;s<=18;s++)ws(n,i,s,t,{type:"hull",hp:Pc.hull});for(let t=14;t<40;t++){const i=(t-14)/25;G1(n,t,Math.max(1,Math.round(8*(1-i))))}return n.rev=1,n}function W1(n){return V1()}const $m=[{kind:"pine",x:24,z:30},{kind:"pine",x:-38,z:12},{kind:"pine",x:60,z:-45},{kind:"pine",x:-70,z:-60},{kind:"pine",x:10,z:-90},{kind:"pine",x:95,z:70},{kind:"pine",x:-110,z:85},{kind:"pine",x:-15,z:55},{kind:"pine",x:45,z:80},{kind:"pine",x:-60,z:-20},{kind:"pine",x:80,z:-10},{kind:"pine",x:-95,z:-105},{kind:"pine",x:130,z:20}],X1=[["HHHHHHHHHH"],["HHHHHHHHHH"],["HHHHHHHHHH"]],q1=[["H","H","H","H","H","H","H","H","H","H"],["H","H","H","H","H","H","H","H","H","H"],["H","H","H","H","H","H","H","H","H","H"]],Y1=[["HHHHHHHHHHHHHHHHHHHH"],["HHHHHHHHHHHHHHHHHHHH"],["HHHHHHHHHHHHHHHHHHHH"]],K1=[Array(20).fill("H"),Array(20).fill("H"),Array(20).fill("H")],$1=Array.from({length:12},()=>["H".repeat(40),"H".repeat(40),"H".repeat(40)]),Z1=Array.from({length:12},()=>Array(40).fill("HHH")),j1=[["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","H....H","H....H","H....H","H....H","HHHHHH"],["HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH","HHHHHH"]],J1=[["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"],["HHH","HHH","HHH"]],Q1=[["HHHH","HAAH","HAAH","HHHH"],["HHHH","HAAH","HAAH","HHHH"]],eE=[["HH.","HHH",".HH"],["HH.",".H.","..."]],tE=[["SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS"],["SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS","SSSSSSS"],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS..","..SSS.."],["GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG","GGGGGGG"],["..GGG..","..GGG..","..GGG..","..GGG..","..GGG..","..GGG..","..GGG.."],["...G...","...G...","...G...","...G...","...G...","...G...","...G..."],["...G...","...G...","...G...","...G...","...G...","...G...","...G..."]],nE=[["H"],["H"],["H"],["G"]],iE=[["SSS","SSS","SSS"],[".S.","SSS",".S."],["...",".S.","..."],["...",".S.","..."],["...",".S.","..."],["...",".G.","..."]],sE=Array.from({length:12},()=>["H".repeat(60),"H".repeat(60),"H".repeat(60)]),rE=Array.from({length:12},()=>Array(60).fill("HHH")),oE=Array.from({length:12},()=>["H".repeat(100),"H".repeat(100),"H".repeat(100)]),aE=Array.from({length:12},()=>Array(100).fill("HHH"));function cE(n){switch(n){case"mazeWallX":return xt(sE);case"mazeWallZ":return xt(rE);case"mazeWallX30":return xt(oE);case"mazeWallZ30":return xt(aE);case"wall":return xt(X1);case"wallZ":return xt(q1);case"wallLong":return xt(Y1);case"wallZLong":return xt(K1);case"baseWallX":return xt($1);case"baseWallZ":return xt(Z1);case"bunker":return xt(j1);case"tower":return xt(J1);case"depot":return xt(Q1);case"rocks":return xt(eE);case"scan":return xt(tE);case"beacon":return xt(iE);case"pylon":return xt(nE);case"pine":return W1()}}function Bt(n,e,t,i,s,r=!1){return{id:n,kind:e,grid:cE(e),x:t,z:i,owner:s,indestructible:r}}[Bt(100,"wall",-20,-35),Bt(101,"wall",35,55),Bt(102,"bunker",-55,40),Bt(103,"tower",70,-70),Bt(104,"depot",15,-55),Bt(105,"scan",-40,-80),Bt(106,"pylon",-6,70),Bt(107,"pylon",6,70),...$m.map((n,e)=>Bt(200+e,n.kind,n.x,n.z))];function Zm(n,e){const t=[];for(let i=0;i<n.size.z;i++)for(let s=0;s<n.size.y;s++)for(let r=0;r<n.size.x;r++){const o=Xt(n,r,s,i);if(!o)continue;(e==="hull"?o.type==="core":e==="turret"?o.type==="gun":s===0)&&t.push([r,s,i])}return t}const lE=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function Ka(n,e,t,i=1/0){if(e.length===0){const f=[];for(let u=0;u<n.size.z;u++)for(let h=0;h<n.size.y;h++)for(let m=0;m<n.size.x;m++){const v=Xt(n,m,h,u);v&&(f.length<i&&(f.push([m,h,u]),t&&t.push(v.type)),ws(n,m,h,u,null))}return f}const s=n.size.x,r=n.size.y,o=n.size.z,a=new Uint8Array(s*r*o),c=(f,u,h)=>f+u*s+h*s*r,l=[];for(const f of e){const u=f[0],h=f[1],m=f[2];if(u<0||h<0||m<0||u>=s||h>=r||m>=o)continue;const v=c(u,h,m);a[v]||(a[v]=1,l.push(v))}for(;l.length;){const f=l.pop(),u=f%s,h=Math.floor(f/s)%r,m=Math.floor(f/(s*r));for(const v of lE){const g=u+v[0],p=h+v[1],E=m+v[2];if(g<0||p<0||E<0||g>=s||p>=r||E>=o)continue;const y=c(g,p,E);a[y]||!n.cells[y]||(a[y]=1,l.push(y))}}const d=[];for(let f=0;f<o;f++)for(let u=0;u<r;u++)for(let h=0;h<s;h++){const m=c(h,u,f);!n.cells[m]||a[m]||(d.length<i&&(d.push([h,u,f]),t&&t.push(n.cells[m].type)),ws(n,h,u,f,null))}return d}function Do(n,e,t,i,s=!1){const r=le,o=[e[0]/r+n.size.x/2,e[1]/r,e[2]/r+n.size.z/2],a=[t[0]/r,t[1]/r,t[2]/r];if(a[0]===0&&a[1]===0&&a[2]===0)return[];let c=0,l=i;for(let p=0;p<3;p++){const y=p===0?n.size.x:p===1?n.size.y:n.size.z;if(Math.abs(a[p])<1e-12){if(o[p]<0||o[p]>y)return[];continue}let M=(0-o[p])/a[p],R=(y-o[p])/a[p];if(M>R&&([M,R]=[R,M]),M>c&&(c=M),R<l&&(l=R),c>l)return[]}if(l<0)return[];const d=Math.min(i,l),f=[Math.floor(o[0]),Math.floor(o[1]),Math.floor(o[2])],u=[a[0]>0?1:a[0]<0?-1:0,a[1]>0?1:a[1]<0?-1:0,a[2]>0?1:a[2]<0?-1:0],h=[a[0]!==0?Math.abs(1/a[0]):1/0,a[1]!==0?Math.abs(1/a[1]):1/0,a[2]!==0?Math.abs(1/a[2]):1/0],m=[0,1,2].map(p=>a[p]===0?1/0:((u[p]>0?f[p]+1:f[p])-o[p])/a[p]),v=[];let g=0;for(let p=0;p<1024&&!(g>d||Rd(n,f[0],f[1],f[2])&&Xt(n,f[0],f[1],f[2])&&(v.push({cell:[f[0],f[1],f[2]],t:g}),s));p++){const E=m[0]<=m[1]?m[0]<=m[2]?0:2:m[1]<=m[2]?1:2;g=m[E],f[E]+=u[E],m[E]+=h[E]}return v}const Dd=120,jm=.9,uE=6,dE=1,Jm=2.5,Qm=3,e0=400,fE=72,$a=4096,pc=36e3,t0=7200,hE=45,pE={hull:2,tread:2,gun:1.5,engine:2,core:3,ammo:1,scanner:5},n0=7,mE=6,Tl=4,bs=9,Io=6.5,gE=7,_h=100,Mh=12,xE=6,vE=2400,_E=3,ME=8,i0=600,yE=8,SE=8,EE=180,TE=60,bE=5;function zu(n){const e=Math.max(0,Math.min(n,bE));return EE+e*TE}const AE=30,s0=150,RE=300,ku=180,CE=120;function gs(n,e){const t=e.human===!0&&n.bomber?.playerControlled===!0&&n.bomber.owner===e.id;return e.alive&&n.tick-e.spawnTick>=CE&&!t}function Id(n,e,t){let i=n.incomingFire.get(e);i||(i=new Map,n.incomingFire.set(e,i)),i.set(t,n.tick)}function r0(n,e,t=ku){const i=n.incomingFire.get(e);return i?[...i.entries()].filter(([,s])=>n.tick-s<=t).map(([s])=>s):[]}function Ps(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return!0;const r=[i[0]/s,i[1]/s,i[2]/s];for(const o of n.structures){if(o.grid.cells.every(c=>!c))continue;const a=[e[0]-o.x,e[1],e[2]-o.z];if(Do(o.grid,a,r,s,!0).length)return!1}return!0}function wE(n,e,t,i,s){let r=i,o="max";if(t[1]<-1e-6){const a=-e[1]/t[1];a>=0&&a<r&&(r=a,o="ground")}for(const a of n.structures){if(a.grid.cells.every(d=>!d))continue;const c=[e[0]-a.x,e[1],e[2]-a.z],l=Do(a.grid,c,t,r,!0);l.length&&l[0].t<r&&(r=l[0].t,o="grid")}for(const a of n.tanks)if(!(!a.alive||a.id===s))for(const c of["hull","turret"]){const l=c==="hull"?a.hull:a.turret,d=c==="hull"?Lc:qm,f=d(a,e),u=PE(d(a,[e[0]+t[0],e[1]+t[1],e[2]+t[2]]),f),h=Do(l,f,u,r,!0);h.length&&h[0].t<r&&(r=h[0].t,o="grid")}return{pos:[e[0]+t[0]*r,e[1]+t[1]*r,e[2]+t[2]*r],hit:o}}const PE=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]];function eo(n,e,t,i){let s=n.awareness.get(e.id);s||(s=new Map,n.awareness.set(e.id,s)),s.set(t.id,{x:t.x,z:t.z,heading:t.heading,turretYaw:t.turretYaw,tick:n.tick,source:i})}function o0(n){for(const s of n.structures)s.untilTick===void 0||n.tick<s.untilTick||s.grid.cells.some(Boolean)&&(s.grid.cells.fill(null),s.grid.rev++);for(const[s,r]of n.incomingFire){for(const[o,a]of r)n.tick-a>ku&&r.delete(o);r.size||n.incomingFire.delete(s)}const e=n.tanks.filter(s=>s.alive),t=(s,r)=>n.mode!=="tdm"||s.team!==r.team,i=n.tick%6===0;for(const s of e){let r=n.awareness.get(s.id);r||(r=new Map,n.awareness.set(s.id,r));for(const[o,a]of r){const c=a.source==="gunfire"||a.source==="ping"?ku:RE;n.tick-a.tick>c&&r.delete(o)}if(!(n.stormUntil>n.tick))for(const o of n.tanks){if(o.id===s.id||!t(s,o)||!gs(n,o))continue;const a=Math.hypot(o.x-s.x,o.z-s.z);a<=AE?eo(n,s,o,"proximity"):i&&a<=s0&&Ps(n,[s.x,1.2,s.z],[o.x,1.2,o.z])&&eo(n,s,o,"los")}}for(const s of n.events)if(s.kind==="fire"){const r=n.tanks.find(o=>o.id===s.owner);if(!r||!gs(n,r))continue;for(const o of e){if(o.id===r.id||!t(o,r))continue;eo(n,o,r,"gunfire");const a=[o.x-s.pos[0],1.2-s.pos[1],o.z-s.pos[2]],c=Math.max(0,Math.min(120,a[0]*s.dir[0]+a[1]*s.dir[1]+a[2]*s.dir[2]));Math.hypot(a[0]-s.dir[0]*c,a[1]-s.dir[1]*c,a[2]-s.dir[2]*c)<3.5&&(n.threats.set(o.id,{tick:n.tick,from:r.id}),Id(n,o.id,r.id))}}else if(s.kind==="scanPing"&&s.owner===void 0)for(const r of e)for(const o of n.tanks)o.id!==r.id&&t(r,o)&&gs(n,o)&&eo(n,r,o,"ping");if(n.tick%E1===0)for(const s of n.structures){if(s.kind!=="beacon"||s.owner===void 0||!s.grid.cells.some(Boolean))continue;const r=n.tanks.find(a=>a.id===s.owner&&a.alive);if(!r)continue;const o=n.mode==="tdm"?n.tanks.filter(a=>a.alive&&a.team===r.team):[r];for(const a of n.tanks)if(gs(n,a)&&!(Math.hypot(a.x-s.x,a.z-s.z)>S1))for(const c of o)c.id===a.id||!t(c,a)||eo(n,c,a,"ping");n.events.push({kind:"scanPing",owner:s.owner,pos:[s.x,.5,s.z]})}}function a0(n,e){const t=n.bases.find(r=>r.team===e)??n.bases[0];if(!t)return{x:0,z:0,heading:0};const i=t.stages[0],s=i?Math.atan2(i.x-t.spawnX,i.z-t.spawnZ):0;for(let r=0;r<30;r++){const o=n.rng.next()*Math.PI*2,a=1+n.rng.next()*6,c=Math.max(-190,Math.min(190,t.spawnX+Math.sin(o)*a)),l=Math.max(-190,Math.min(190,t.spawnZ+Math.cos(o)*a));let d=!0;for(const f of n.structures){if(!f.grid.cells.some(m=>m))continue;const u=f.grid.size.x*le/2+2.5,h=f.grid.size.z*le/2+2.5;if(Math.abs(c-f.x)<u&&Math.abs(l-f.z)<h){d=!1;break}}if(d&&!n.tanks.some(f=>f.alive&&Math.hypot(f.x-c,f.z-l)<4))return{x:c,z:l,heading:s}}return{x:t.spawnX,z:t.spawnZ,heading:s}}const c0=[{x:-170,z:0},{x:170,z:0},{x:0,z:-170},{x:0,z:170},{x:-120,z:-120},{x:120,z:-120},{x:-120,z:120},{x:120,z:120}];function l0(n){let e=null,t=-1/0;for(const s of n.spawns){let r=!0;for(const a of n.structures){if(!a.grid.cells.some(d=>d))continue;const c=a.grid.size.x*le/2+3,l=a.grid.size.z*le/2+3;if(Math.abs(s.x-a.x)<c&&Math.abs(s.z-a.z)<l){r=!1;break}}if(!r)continue;for(const a of n.mines)if(Math.hypot(s.x-a.x,s.z-a.z)<7){r=!1;break}if(!r)continue;for(const a of n.caltrops)if(Math.hypot(s.x-a.x,s.z-a.z)<a.radius+2){r=!1;break}if(!r)continue;let o=1/0;for(const a of n.tanks)a.alive&&(o=Math.min(o,Math.hypot(a.x-s.x,a.z-s.z)));o>t&&(t=o,e={x:s.x,z:s.z,heading:s.heading})}const i=n.spawns[0]??{x:0,z:0,heading:0};return e??i}function Di(n,e){if(e.untilTick!==void 0&&n.tick>=e.untilTick||e.charges!==void 0&&e.charges<=0)return!1;if(e.kind==="shield")return!0;const t=n.structures.find(s=>s.id===e.pylonA),i=n.structures.find(s=>s.id===e.pylonB);return!!t&&!!i&&t.grid.cells.some(s=>s)&&i.grid.cells.some(s=>s)}function LE(n,e,t,i){if(e[1]>n.height||e[1]+t[1]*i<0)return null;const s=n.bx-n.ax,r=n.bz-n.az,o=t[0]*r-t[2]*s;if(Math.abs(o)<1e-9)return null;const a=n.ax-e[0],c=n.az-e[2],l=(a*r-c*s)/o,d=(a*t[2]-c*t[0])/o;return l<0||l>i||d<0||d>1?null:l}function DE(n,e,t,i){const s=n.bx-n.ax,r=n.bz-n.az,o=s*s+r*r;let a=((e-n.ax)*s+(t-n.az)*r)/o;a=Math.max(0,Math.min(1,a));const c=n.ax+s*a,l=n.az+r*a,d=e-c,f=t-l,u=Math.hypot(d,f);if(u>=i||u<1e-9)return null;const h=(i-u)/u;return{x:d*h,z:f*h}}const Ii={slow:{speedMul:.9,slew:1.4,thinkTicks:24,err:.105,cooldown:[.9,1.2],range:[60,100],turretShotChance:.1},super:{speedMul:1.2,slew:2.094,thinkTicks:15,err:.035,cooldown:[.6,.9],range:[40,80],turretShotChance:.15},turret:{speedMul:0,slew:1.6,thinkTicks:15,err:.03,cooldown:[.9,1.3],range:[0,50],turretShotChance:.2}};function Dc(n,e=!1){return{kind:n,mode:"patrol",targetId:null,playerTracker:e,aim:null,aimY:.45,patrolGoal:null,investigateGoal:null,searchCenter:null,searchUntilTick:0,coverGoal:null,coverStructureId:null,nextCoverSeekTick:0,orbitAngle:null,orbitDirection:1,nextOrbitTick:0,fleeGoal:null,nextFleeSeekTick:0,avoidGoal:null,reposition:null,objective:null,path:[],pathGoal:null,pathTick:-9999,nextThink:0,lastTargetSwitchTick:-9999,stuckTicks:0,lastThrottle:0,lastShotTick:-9999,shotsAtContact:0,lastX:0,lastZ:0,debug:{intent:null,los:!1,err:0,evading:!1,outnumbered:!1,leash:!1}}}const it=(n,e,t)=>n<e?e:n>t?t:n,or=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),ui=n=>{for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n},wt=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Za=n=>n.id*37%9-4,wn=2.4,xs=24,oi=Math.ceil(380/xs),yh=new WeakMap;function Oo(n){const e=yh.get(n);if(e&&e.tick===n.tick)return e.list;const t=n.structures.filter(i=>i.grid.cells.some(s=>s));return yh.set(n,{tick:n.tick,list:t}),t}const Sh=new WeakMap;function IE(n){const e=Sh.get(n);if(e&&e.tick===n.tick)return e.buckets;const t=Array.from({length:oi*oi},()=>[]);for(const i of Oo(n)){const s=i.grid.size.x*le/2+wn,r=i.grid.size.z*le/2+wn,o=it(Math.floor((i.x-s+190)/xs),0,oi-1),a=it(Math.floor((i.x+s+190)/xs),0,oi-1),c=it(Math.floor((i.z-r+190)/xs),0,oi-1),l=it(Math.floor((i.z+r+190)/xs),0,oi-1);for(let d=c;d<=l;d++)for(let f=o;f<=a;f++)t[d*oi+f].push(i)}return Sh.set(n,{tick:n.tick,buckets:t}),t}function zd(n,e,t,i,s){if(Math.abs(t)>n.arenaHalf-s||Math.abs(i)>n.arenaHalf-s)return!0;const r=s===wn?IE(n)[it(Math.floor((i+190)/xs),0,oi-1)*oi+it(Math.floor((t+190)/xs),0,oi-1)]:e;for(const o of r){const a=o.grid.size.x*le/2+s,c=o.grid.size.z*le/2+s;if(Math.abs(t-o.x)<a&&Math.abs(i-o.z)<c)return!0}return!1}function u0(n,e,t,i=wn){return zd(n,Oo(n),e,t,i)||f0(n,e,t,i)}const Eh=new WeakMap;function d0(n){const e=Eh.get(n);if(e&&e.tick===n.tick)return e.list;const t=[];if(n.hardMode){for(const i of n.mines)n.tick<i.untilTick&&t.push({x:i.x,z:i.z,radius:bd+.8});for(const i of n.caltrops)n.tick<i.untilTick&&t.push({x:i.x,z:i.z,radius:Nm+.6});for(const i of n.lavaPools)n.tick<i.untilTick&&t.push({x:i.x,z:i.z,radius:i.radius+.6});for(const i of n.telegraphs)n.tick<i.impactTick&&t.push({x:i.x,z:i.z,radius:i.radius+.8})}return Eh.set(n,{tick:n.tick,list:t}),t}function f0(n,e,t,i=wn){if(!n.hardMode)return!1;for(const s of d0(n)){const r=s.radius+i,o=e-s.x,a=t-s.z;if(o*o+a*a<r*r)return!0}return!1}function Ls(n,e,t,i=wn,s=Oo(n)){const r=wt(e,t),o=Math.max(1,Math.ceil(r/2));for(let a=1;a<=o;a++){const c=a/o,l=e.x+(t.x-e.x)*c,d=e.z+(t.z-e.z)*c;if(zd(n,s,l,d,i)||f0(n,l,d,i))return!1}return!0}function zE(n,e,t,i){const s=i.x-t.x,r=i.z-t.z,o=Math.hypot(s,r);if(o<.001)return i;const a=Za(e)*1.1,c={x:i.x+-r/o*a,z:i.z+s/o*a};return Ls(n,t,c)?c:i}function kE(n,e){let t=0;for(const i of n.tanks){if(i.id===e.id||!i.alive||i.team!==e.team)continue;const s=i.x-e.x,r=i.z-e.z,o=Math.hypot(s,r);if(o<.1||o>7)continue;const a=ui(Math.atan2(s,r)-e.heading);Math.abs(a)>=.8||(t+=a>0?-.35:.35)}return it(t,-.5,.5)}function Th(n,e,t,i,s){const r=or(e,t),o=Oo(n);if(Ls(n,e,t,wn,o)){const d=ui(r+kE(n,e)-e.heading);s.turn=Math.abs(d)<.025?0:it(d*1.6,-1,1),s.throttle=Math.abs(d)>1.1?Math.min(i,.2):i;return}let a=null;const c=[0,.35,-.35,.7,-.7,1.05,-1.05,1.4,-1.4,1.75,-1.75,2.1,-2.1];for(const d of c){const f=r+d,u={x:e.x+Math.sin(f)*7,z:e.z+Math.cos(f)*7};if(zd(n,o,u.x,u.z,wn)||!Ls(n,e,u,wn,o))continue;const h=Math.abs(d)*1.4-Math.cos(ui(f-r))*.5;(!a||h<a.score)&&(a={angle:f,score:h})}if(!a){const d=ui(r+Math.PI-e.heading);s.turn=it(d*1.6,-1,1),s.throttle=-.35;return}const l=ui(a.angle-e.heading);s.turn=Math.abs(l)<.025?0:it(l*1.6,-1,1),s.throttle=Math.abs(l)>1.1?Math.min(i*.7,.2):i*.75}function UE(n,e,t){const i=n.awareness.get(e.id);if(!i)return null;const s=[];for(const[f,u]of i){const h=n.tanks.find(g=>g.id===f);if(!h||!gs(n,h))continue;const m=wt(e,h)<=s0&&Ps(n,[e.x,1.2,e.z],[h.x,1.2,h.z]),v=m?wt(e,h):wt(e,u);t.kind==="turret"&&v>Ii.turret.range[1]||s.push({id:f,k:u,target:h,visual:m,distance:v})}const r=s.find(f=>f.id===t.targetId),o=s.filter(f=>f.visual);if(n.hardMode){if(o.length){let u=o[0];for(const h of o)h.distance<u.distance&&(u=h);return r?.visual&&r.distance<=u.distance+4?r:u}if(!s.length)return null;let f=s[0];for(const u of s)u.distance<f.distance&&(f=u);return f}const a=n.threats.get(e.id);if(a&&n.tick-a.tick<360){const f=s.find(u=>u.id===a.from);if(f&&(f.visual||!o.length))return f}const c=new Set(r0(n,e.id));if(c.size>1){t.debug.outnumbered=!0;const f=s.filter(m=>c.has(m.id)),u=f.filter(m=>m.visual);if(r?.visual&&!u.length)return r;if(r?.visual&&u.some(m=>m.id===r.id)){const m=[...u].sort((g,p)=>g.distance-p.distance)[0],v=n.tick-t.lastTargetSwitchTick<60;return!m||v||m.distance+12>=r.distance?r:m}const h=[...u.length?u:f].sort((m,v)=>m.distance-v.distance)[0];if(h)return h}t.debug.outnumbered=!1;const l=f=>n.tanks.find(u=>u.id===f)?.human===!0;if(t.playerTracker){const f=s.find(u=>l(u.id));if(f)return f}return r&&n.tick-t.lastTargetSwitchTick<180?r:s.filter(f=>!l(f.id)).sort((f,u)=>u.k.tick-f.k.tick)[0]??s.sort((f,u)=>u.k.tick-f.k.tick)[0]??null}const Vt=4,Wt=-190,$e=Math.ceil((190-Wt)/Vt),bh=new WeakMap;function NE(n){const e=bh.get(n);if(e&&n.tick-e.tick<60)return e.blocked;const t=new Uint8Array($e*$e),i=Oo(n),s=n.arenaHalf-wn;for(let r=0;r<$e;r++){const o=Wt+(r+.5)*Vt,a=Math.abs(o)>s;for(let c=0;c<$e;c++){const l=Wt+(c+.5)*Vt;(a||Math.abs(l)>s)&&(t[r*$e+c]=1)}}for(const r of i){const o=r.grid.size.x*le/2+wn,a=r.grid.size.z*le/2+wn,c=it(Math.floor((r.x-o-Wt)/Vt),0,$e-1),l=it(Math.floor((r.x+o-Wt)/Vt),0,$e-1),d=it(Math.floor((r.z-a-Wt)/Vt),0,$e-1),f=it(Math.floor((r.z+a-Wt)/Vt),0,$e-1);for(let u=d;u<=f;u++){const h=Wt+(u+.5)*Vt;if(!(Math.abs(h-r.z)>=a))for(let m=c;m<=l;m++){const v=Wt+(m+.5)*Vt;Math.abs(v-r.x)<o&&(t[u*$e+m]=1)}}}if(n.hardMode)for(const r of d0(n)){const o=r.radius+wn,a=it(Math.floor((r.x-o-Wt)/Vt),0,$e-1),c=it(Math.floor((r.x+o-Wt)/Vt),0,$e-1),l=it(Math.floor((r.z-o-Wt)/Vt),0,$e-1),d=it(Math.floor((r.z+o-Wt)/Vt),0,$e-1);for(let f=l;f<=d;f++){const u=Wt+(f+.5)*Vt;for(let h=a;h<=c;h++){const v=Wt+(h+.5)*Vt-r.x,g=u-r.z;v*v+g*g<o*o&&(t[f*$e+h]=1)}}}return bh.set(n,{tick:n.tick,blocked:t}),t}function Ah(n,e){const t=it(Math.floor((n-Wt)/Vt),0,$e-1);return it(Math.floor((e-Wt)/Vt),0,$e-1)*$e+t}function Rh(n,e){if(!n[e])return e;const t=e%$e,i=Math.floor(e/$e);for(let s=1;s<=6;s++)for(let r=-s;r<=s;r++)for(let o=-s;o<=s;o++){if(Math.abs(o)!==s&&Math.abs(r)!==s)continue;const a=t+o,c=i+r;if(a<0||c<0||a>=$e||c>=$e)continue;const l=c*$e+a;if(!n[l])return l}return null}const FE=new Float32Array($e*$e),HE=new Float32Array($e*$e),OE=new Int32Array($e*$e),BE=new Uint8Array($e*$e);let GE=[];function VE(n,e,t){const i=NE(n),s=Rh(i,Ah(e.x,e.z)),r=Rh(i,Ah(t.x,t.z));if(s===null||r===null)return[];if(s===r)return[t];const o=FE.fill(1/0),a=HE.fill(1/0),c=OE.fill(-1),l=BE.fill(0),d=GE;d.length=0;const f=r%$e,u=Math.floor(r/$e),h=p=>{const E=Math.abs(p%$e-f),y=Math.abs(Math.floor(p/$e)-u);return Math.max(E,y)+.4142*Math.min(E,y)},m=p=>{d.push(p);let E=d.length-1;for(;E>0;){const y=E-1>>1;if(a[d[y]]<=a[d[E]])break;[d[y],d[E]]=[d[E],d[y]],E=y}},v=()=>{const p=d[0],E=d.pop();if(d.length){d[0]=E;let y=0;for(;;){const M=y*2+1,R=M+1;let C=y;if(M<d.length&&a[d[M]]<a[d[C]]&&(C=M),R<d.length&&a[d[R]]<a[d[C]]&&(C=R),C===y)break;[d[y],d[C]]=[d[C],d[y]],y=C}}return p};o[s]=0,a[s]=h(s),m(s);let g=0;for(;d.length&&g++<18e3;){const p=v();if(l[p])continue;if(l[p]=1,p===r){const M=[];for(let I=p;I!==-1;I=c[I])M.push(I);M.reverse();const R=M.map(I=>({x:Wt+(I%$e+.5)*Vt,z:Wt+(Math.floor(I/$e)+.5)*Vt})),C=[];let P=0;for(;P<R.length-1;){let I=P+1;const b=Math.min(R.length-1,P+12);for(let T=b;T>P;T--)if(Ls(n,R[P],R[T])){I=T;break}C.push(R[I]),P=I}return C}const E=p%$e,y=Math.floor(p/$e);for(let M=-1;M<=1;M++)for(let R=-1;R<=1;R++){if(R===0&&M===0)continue;const C=E+R,P=y+M;if(C<0||P<0||C>=$e||P>=$e)continue;const I=P*$e+C;if(i[I]||l[I]||R!==0&&M!==0&&(i[y*$e+C]||i[P*$e+E]))continue;const b=R!==0&&M!==0?1.4142:1;o[p]+b>=o[I]||(c[I]=p,o[I]=o[p]+b,a[I]=o[I]+h(I),m(I))}}return[]}function WE(n,e,t,i,s,r){if((!t.path.length||n.tick-t.pathTick>15)&&Ls(n,e,i)){t.path=[],t.pathGoal=null,Th(n,e,i,s,r);return}for((!t.pathGoal||wt(t.pathGoal,i)>4||n.tick-t.pathTick>120)&&(t.path=VE(n,e,i),t.pathGoal={x:i.x,z:i.z},t.pathTick=n.tick);t.path.length&&wt(e,t.path[0])<2.5;)t.path.shift();Th(n,e,zE(n,e,e,t.path[0]??i),s,r)}function Uu(n,e){let t={x:e.x,z:e.z};for(let i=0;i<12;i++){const s=n.rng.next()*Math.PI*2,r=45+n.rng.next()*65;if(t={x:it(e.x+Math.sin(s)*r,-190,190),z:it(e.z+Math.cos(s)*r,-190,190)},!u0(n,t.x,t.z)&&Ls(n,e,t))break}return t}function XE(n,e){let t={x:e.x,z:e.z};for(let i=0;i<5;i++){const s=n.rng.next()*Math.PI*2,r=18+n.rng.next()*22;if(t={x:it(e.x+Math.sin(s)*r,-190,190),z:it(e.z+Math.cos(s)*r,-190,190)},!u0(n,t.x,t.z))break}return t}function qE(n){const e=n.kind==="pine",t=(e?1.5:n.grid.size.x*le)/2+2.2,i=(e?1.5:n.grid.size.z*le)/2+2.2,s=it(Math.ceil(n.grid.size.x*le/4),2,4),r=it(Math.ceil(n.grid.size.z*le/4),2,4),o=[];for(let a=0;a<=s;a++){const c=-t+2*t*a/s;o.push({x:n.x+c,z:n.z-i},{x:n.x+c,z:n.z+i})}for(let a=1;a<r;a++){const c=-i+2*i*a/r;o.push({x:n.x-t,z:n.z+c},{x:n.x+t,z:n.z+c})}return o.map(a=>({x:it(a.x,-190,190),z:it(a.z,-190,190)}))}function h0(n,e,t){return n.structures.some(i=>{if(i.id===t||!i.grid.cells.some(o=>o))return!1;const s=i.grid.size.x*le/2+1.7,r=i.grid.size.z*le/2+1.7;return Math.abs(e.x-i.x)<s&&Math.abs(e.z-i.z)<r})}function Ch(n,e,t){return!Ps(n,[t.x,1.2,t.z],[e.x,.45,e.z])}function YE(n,e,t){for(const[i,s]of n.brains){if(i===e.id||s.coverStructureId!==t)continue;const r=n.tanks.find(o=>o.id===i);if(r?.alive&&(n.mode!=="tdm"||r.team===e.team))return!0}return!1}function KE(n,e,t,i,s){const r=(i[0]+i[1])/2,o=s.length?s:[t];let a=null,c=1/0;for(const l of n.structures)if(!(!l.grid.cells.some(d=>d)||wt(e,l)>55||YE(n,e,l.id)))for(const d of qE(l)){const f=wt(e,d),u=wt(t,d);if(f>45||u<i[0]-15||u>i[1]+15||h0(n,d,l.id)||!Ps(n,[d.x,1.2,d.z],[t.x,.45,t.z])||!Ch(n,d,t))continue;const h=o.filter(v=>Ch(n,d,v)).length,m=f+Math.abs(u-r)*.7-h*4;m<c&&(c=m,a={x:d.x,z:d.z,structureId:l.id})}return a}function $E(n,e,t){const s=Ii[e.kind].turretShotChance*(n.tanks.find(r=>r.id===t)?.human?.5:1);e.aimY=n.rng.next()<s?1.2:.45+n.rng.next()*.12}function wh(n,e,t){return n.mapId!=="maze"?480:Math.min(5e3,Math.max(900,Math.ceil(wt(e,t)*24)))}function ZE(n){const{x:e,y:t,z:i}=n.grid.size;for(let s=0;s<t;s++)for(let r=0;r<i;r++)for(let o=0;o<e;o++)if(Xt(n.grid,o,s,r))return{x:n.x+(o-e/2+.5)*le,z:n.z+(r-i/2+.5)*le,y:(s+.5)*le};return{x:n.x,z:n.z,y:1.2}}function jE(n,e){if(n.mode!=="tdm"||e.team<0||e.team>1)return null;const t=n.teamOrders.get(e.team);if(t?.order==="follow"){const c=n.tanks.find(l=>l.id===t.sourceId&&l.alive);if(c){const l=Za(e)*1.4,d=9;return{x:it(c.x-Math.sin(c.heading)*d+Math.cos(c.heading)*l,-190,190),z:it(c.z-Math.cos(c.heading)*d-Math.sin(c.heading)*l,-190,190),holdRadius:4,siegeId:null,aim:null}}}if(t?.order==="defend"){const c=n.bases.find(d=>d.team===e.team),l=c?n.captures.find(d=>d.baseTeam===c.team):void 0;if(c&&l&&l.stage<c.stages.length){const d=c.stages[l.stage];return{x:d.x,z:d.z+Za(e)*.8,holdRadius:5,siegeId:null,aim:null}}}const i=n.bases.find(c=>c.team!==e.team);if(!i)return null;const s=n.captures.find(c=>c.baseTeam===i.team);if(!s||s.stage>=i.stages.length)return null;const r=i.stages[s.stage],o=n.fences.find(c=>c.kind==="gate"&&c.passTeam===i.team);if(o&&Di(n,o)){const c=[o.pylonA,o.pylonB].map(l=>n.structures.find(d=>d.id===l)).filter(l=>!!l&&l.grid.cells.some(Boolean));if(c.length){const l=c.sort((m,v)=>wt(e,m)-wt(e,v))[0],d=-l.x,f=-l.z,u=Math.hypot(d,f)||1,h=12;return{x:l.x+d/u*h,z:l.z+f/u*h,holdRadius:2.5,siegeId:l.id,aim:ZE(l)}}}const a=Za(e)*1.2;return{x:r.x,z:r.z+a,holdRadius:Math.max(2.5,r.radius*.6),siegeId:null,aim:null}}function Ph(n,e,t,i,s){n.aim={x:n.aim?n.aim.x+(e-n.aim.x)*s:e,z:n.aim?n.aim.z+(t-n.aim.z)*s:t,y:i}}function p0(n,e,t){const i={throttle:0,turn:0,turretYaw:0,gunPitch:0,fire:!1};if(n.tick<e.nextThink)return nr(n,e,t,i);e.nextThink=n.tick+(n.hardMode?Math.max(4,Math.round(Ii[e.kind].thinkTicks*.4)):Ii[e.kind].thinkTicks);const s=wt(t,{x:e.lastX,z:e.lastZ});if(e.stuckTicks=e.lastThrottle>.25&&s<.2?e.stuckTicks+Ii[e.kind].thinkTicks:0,e.lastX=t.x,e.lastZ=t.z,e.stuckTicks>180){e.stuckTicks=0;const f=n.rng.next()*Math.PI*2;let u={x:it(t.x+Math.sin(f)*30,-190,190),z:it(t.z+Math.cos(f)*30,-190,190)};for(let h=0;h<12&&(h0(n,u,-1)||!Ls(n,t,u));h++){const m=n.rng.next()*Math.PI*2;u={x:it(t.x+Math.sin(m)*30,-190,190),z:it(t.z+Math.cos(m)*30,-190,190)}}e.mode==="engage"?e.avoidGoal=u:(e.mode="reposition",e.reposition=u)}e.objective=e.kind==="turret"?null:jE(n,t);const r=n.tanks.find(f=>f.id===e.targetId);e.targetId!==null&&(!r||!r.alive)&&(e.targetId=null,e.aim=null,e.mode="patrol",e.patrolGoal=null,e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.shotsAtContact=0);const o=UE(n,t,e);if(!o)return e.mode==="investigate"&&e.investigateGoal&&n.tick<=e.searchUntilTick?(e.targetId=null,e.aim=null,e.debug.los=!1,e.debug.intent=[e.investigateGoal.x,.8,e.investigateGoal.z],nr(n,e,t,i)):(e.targetId=null,e.aim=null,e.mode="patrol",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,(!e.patrolGoal||wt(t,e.patrolGoal)<8)&&(e.patrolGoal=Uu(n,t)),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],e.debug.los=!1,nr(n,e,t,i));const a=e.targetId!==o.id;a&&(e.lastTargetSwitchTick=n.tick,e.shotsAtContact=0,e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null),e.targetId=o.id;const c=o.target,l=o.k,d=o.visual;if(e.debug.los=d,d){e.mode="engage",e.investigateGoal=null,e.searchCenter=null,e.searchUntilTick=0,e.reposition=null,(a||e.shotsAtContact===0||e.shotsAtContact%8===0)&&$E(n,e,c.id);const u=wt(t,c)/Dd*(n.hardMode?1:e.kind==="super"?.85:.65),h=c.x+Math.sin(c.heading)*c.speed*u,m=c.z+Math.cos(c.heading)*c.speed*u;return Ph(e,h,m,e.aimY,e.aim?n.hardMode?1:.35:1),e.debug.intent=[h,m,e.aimY],nr(n,e,t,i)}return e.coverGoal=null,e.coverStructureId=null,e.orbitAngle=null,e.fleeGoal=null,e.mode!=="investigate"&&e.mode!=="reposition"?(e.mode="investigate",e.searchCenter={x:l.x,z:l.z},e.searchUntilTick=n.tick+wh(n,t,l),e.investigateGoal={x:l.x,z:l.z},e.reposition=null):(e.searchCenter={x:l.x,z:l.z},e.searchUntilTick=Math.max(e.searchUntilTick,n.tick+wh(n,t,l)),(!e.investigateGoal||wt(t,e.investigateGoal)<6)&&(e.investigateGoal=XE(n,e.searchCenter))),n.tick>e.searchUntilTick?(e.mode="patrol",e.targetId=null,e.aim=null,e.investigateGoal=null,e.searchCenter=null,e.patrolGoal=Uu(n,t),e.debug.intent=[e.patrolGoal.x,.8,e.patrolGoal.z],nr(n,e,t,i)):(Ph(e,e.investigateGoal.x,e.investigateGoal.z,.8,e.aim?.25:1),e.debug.intent=[e.investigateGoal.x,.8,e.investigateGoal.z],nr(n,e,t,i))}function JE(n,e){const t=n.awareness.get(e.id);return t?r0(n,e.id).map(i=>t.get(i)).filter(i=>!!i).map(i=>({x:i.x,z:i.z})):[]}function QE(n,e){if(!n.hardMode)return null;const t=e.turretPivot.y+le;let i=null,s=1/0;for(const r of n.missiles){if(!r.alive||r.targetKind!=="tank"||r.targetId!==e.id)continue;const o=Math.hypot(r.pos[0]-e.x,r.pos[1]-t,r.pos[2]-e.z);if(o>95)continue;const a=o/Math.max(8,r.speed);a>3.2||a>=s||(i=r,s=a)}return i}function eT(n,e){const t=n.turretPivot.y+le;let i=e.pos[0],s=e.pos[1],r=e.pos[2];for(let o=0;o<3;o++){const a=Math.hypot(i-n.x,s-t,r-n.z)/Dd;i=e.pos[0]+e.dir[0]*e.speed*a,s=e.pos[1]+e.dir[1]*e.speed*a,r=e.pos[2]+e.dir[2]*e.speed*a}return{x:i,y:s,z:r}}function nr(n,e,t,i){const s=tT(n,e,t,i);return e.lastThrottle=s.throttle,s}function tT(n,e,t,i){const s=Ii[e.kind];e.debug.leash=!1;const r=n.tanks.find(E=>E.id===e.targetId);e.mode==="engage"&&(!r||!r.alive)&&(e.mode="patrol",e.targetId=null,e.aim=null,e.patrolGoal=null);const o=e.objective&&e.objective.siegeId!==null?e.objective.aim:null,a=e.mode==="patrol"&&!!e.objective&&e.objective.siegeId!==null,c=wd(t.turret,"gun")===0,l=JE(n,t),d=l.length>1,f=n.threats.get(t.id),u=f!==void 0&&n.tick-f.tick<90;e.debug.outnumbered=d,e.debug.evading=u;let h=null,m=0;const v=n.mode==="tdm"?n.teamOrders.get(t.team)?.order:void 0,g=(v==="follow"||v==="defend")&&e.mode==="engage"?e.objective:null,p=!!g&&wt(t,g)>(v==="follow"?20:18);if(e.debug.leash=p,c)h=e.aim??e.investigateGoal??e.patrolGoal,m=1;else if(e.avoidGoal)h=e.avoidGoal,m=.8,wt(t,h)<3&&(e.avoidGoal=null);else if(p&&g)e.fleeGoal=null,e.coverGoal=null,e.coverStructureId=null,h=g,m=.95;else if(d){if(e.fleeGoal=null,h=null,i.throttle=-.8,r){const E=ui(or(t,r)-t.heading);i.turn=Math.abs(E)>1.2?it(E*.8,-.35,.35):0}e.coverGoal=null,e.coverStructureId=null}else if(e.mode==="patrol"&&e.objective)e.fleeGoal=null,h=wt(t,e.objective)<=e.objective.holdRadius?null:e.objective,m=.7,e.objective.siegeId!==null&&e.objective.aim&&(e.aim=e.objective.aim,e.aimY=e.objective.aim.y);else if(e.mode==="patrol")e.fleeGoal=null,(!e.patrolGoal||wt(t,e.patrolGoal)<8)&&(e.patrolGoal=Uu(n,t)),h=e.patrolGoal,m=.85;else if(e.mode==="investigate")e.fleeGoal=null,h=e.investigateGoal,m=.95;else if(e.mode==="reposition")e.fleeGoal=null,h=e.reposition,m=.75,h&&wt(t,h)<6&&(e.reposition=null,e.mode=e.targetId?"investigate":"patrol");else if(e.mode==="engage"&&r){e.fleeGoal=null;const E=wt(t,r);if(e.coverStructureId!==null&&!n.structures.some(M=>M.id===e.coverStructureId&&M.grid.cells.some(R=>R))||n.tick>=e.nextCoverSeekTick){const M=KE(n,t,r,s.range,l);e.coverGoal=M?{x:M.x,z:M.z}:null,e.coverStructureId=M?.structureId??null,e.nextCoverSeekTick=n.tick+(u?45:90)}if(u&&E<s.range[1]+20&&(!e.coverGoal||wt(t,e.coverGoal)>18))h=null,i.throttle=-.8,i.turn=0;else if(E<s.range[0])e.coverGoal=null,h=null,i.throttle=-.65,i.turn=0;else if(e.coverGoal&&wt(t,e.coverGoal)<3)h=e.coverGoal,m=0;else if(e.coverGoal)h=e.coverGoal,m=.55;else if(E>s.range[1])e.coverGoal=null,h=r,m=.95;else if(e.coverGoal)h=e.coverGoal,m=.45;else{e.orbitAngle===null&&(e.orbitAngle=or(r,t)),n.tick>=e.nextOrbitTick&&(e.orbitAngle+=e.orbitDirection*.16,e.nextOrbitTick=n.tick+30);const M=(s.range[0]+s.range[1])/2;h={x:it(r.x+Math.sin(e.orbitAngle)*M,-190,190),z:it(r.z+Math.cos(e.orbitAngle)*M,-190,190)},m=u?.5:.35}}if(h&&WE(n,t,e,h,m,i),c)return i;if(n.hardMode&&t.pointDefense!==!0){const E=QE(n,t);if(E){i.throttle=0,i.turn=0;const y=eT(t,E),M=ui(or(t,y)-t.heading),R=ui(M-t.turretYaw);i.turretYaw=Math.abs(R)<.004?0:it(R*3,-1,1);const C=Math.hypot(y.x-t.x,y.z-t.z),P=t.turretPivot.y+le,b=Math.atan2(y.y-P,C)-t.gunPitch;return i.gunPitch=it(b*3,-1,1),e.debug.intent=[y.x,y.y,y.z],e.debug.los=!0,Math.abs(R)<.012&&Math.abs(b)<.005&&t.cooldown===0&&(i.fire=!0),i}}if(e.mode==="patrol"&&(i.turretYaw=Math.sin(n.tick*.01+t.id)*.35,!a))return i;if(e.aim){const E=ui(or(t,e.aim)-t.heading),y=ui(E-t.turretYaw);i.turretYaw=Math.abs(y)<(n.hardMode?.004:.015)?0:it(y*3,-1,1);const M=Math.hypot(e.aim.x-t.x,e.aim.z-t.z),R=t.turretPivot.y+le,P=Math.atan2(e.aim.y-R,M)-t.gunPitch;i.gunPitch=it(P*3,-1,1);const I=s.range[1]+(e.kind==="turret"?0:40),b=!!r&&e.debug.los&&Ps(n,[t.x,1.2,t.z],[r.x,1.2,r.z]);let T=!1;if(a&&o){const O=t.x-o.x,w=t.z-o.z,L=Math.hypot(O,w)||1,G=[o.x+O/L*1.2,o.y,o.z+w/L*1.2];T=Ps(n,[t.x,1.2,t.z],G)}const z=n.hardMode?Math.abs(y)<.012&&Math.abs(P)<.005:Math.abs(y)<.1;if((b||T)&&z&&M<I&&t.cooldown===0){const O=1+M/100+(r?r.speed*Math.abs(Math.sin(r.heading-or(t,r)))/10:0),w=e.shotsAtContact===0?2:1,L=n.hardMode?0:a?s.err*.2:s.err*O*w;e.debug.err=L,L>0&&(t.turretYaw+=(n.rng.next()-.5)*2*L),i.fire=!0,e.shotsAtContact++,e.lastShotTick=n.tick}}return i}function nT(n=pc){return{state:"dormant",untilTick:n-t0,nextBomb:0,bombsLeft:0}}function iT(n){const e=n.volcano;if(n.sky.volcano&&!(n.tick<n.matchTicks-t0))if(e.state==="dormant")e.state="rumble",e.untilTick=n.tick+600,n.events.push({kind:"volcanoRumble"});else if(e.state==="rumble")n.tick>=e.untilTick&&(e.state="erupt",e.untilTick=n.tick+600,e.bombsLeft=10+Math.floor(n.rng.next()*7),e.nextBomb=n.tick+30,n.events.push({kind:"volcanoErupt"}));else if(e.state==="erupt"){if(e.bombsLeft>0&&n.tick>=e.nextBomb){const t=(n.rng.next()-.5)*320,i=(n.rng.next()-.5)*320;n.telegraphs.push({x:t,z:i,impactTick:n.tick+90,radius:n0,kind:"volcano"}),n.events.push({kind:"bombTelegraph",pos:[t,0,i]}),e.bombsLeft--,e.nextBomb=n.tick+45}n.tick>=e.untilTick&&(e.state="cooldown",e.untilTick=n.tick+1200)}else e.state==="cooldown"&&n.tick>=e.untilTick&&(e.state="rumble",e.untilTick=n.tick+600,n.events.push({kind:"volcanoRumble"}))}function sT(n,e,t,i="volcano"){if(i==="volcano"){if(n.lavaPools.push({x:e,z:t,radius:xE+n.rng.next()*2,markerRadius:n0,untilTick:n.tick+vE}),n.rng.next()<.35){const s=Math.max(-190,Math.min(190,e+8)),r=Math.max(-190,Math.min(190,t+8));n.structures.push(Bt(n.nextId++,"rocks",s,r))}}else{const s=Math.max(-190,Math.min(190,e+3.5)),r=Math.max(-190,Math.min(190,t+3.5));n.structures.push(Bt(n.nextId++,"rocks",s,r))}}const Lh=3,Dh=4,Mo={slow:100,missile:250,super:500,bomber:1e3,block:5},m0=7200,Ih=90,rT=4,oT=1200,aT=3e3,zh=280,kh=240,cT=.45,ba=1/60,Aa={player:2,light:1,super:6,bomber:5},zi=(n,e,t)=>n<e?e:n>t?t:n,kr=n=>{const e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]};function Nu(n,e,t){const i=zi(n[0]*e[0]+n[1]*e[1]+n[2]*e[2],-1,1),s=Math.acos(i);if(s<=t||s<1e-6)return e;const r=t/s;return kr([n[0]+(e[0]-n[0])*r,n[1]+(e[1]-n[1])*r,n[2]+(e[2]-n[2])*r])}function g0(n){const e=n.tanks.filter(t=>t.human&&t.alive);return e.length<=1?e[0]??n.tanks.find(t=>t.human):e[Math.floor(n.rng.next()*e.length)]}function lT(n,e){for(let i=0;i<24;i++){const s=n.rng.next()*Math.PI*2,r=100+n.rng.next()*40,o=zi(e.x+Math.sin(s)*r,-190,190),a=zi(e.z+Math.cos(s)*r,-190,190);let c=!0;for(const l of n.structures){if(!l.grid.cells.some(u=>u))continue;const d=l.grid.size.x*le/2+5,f=l.grid.size.z*le/2+5;if(Math.abs(o-l.x)<d&&Math.abs(a-l.z)<f){c=!1;break}}if(c&&n.tanks.every(l=>!l.alive||Math.hypot(l.x-o,l.z-a)>14))return{x:o,z:a}}const t=n.rng.next()*Math.PI*2;return{x:Math.sin(t)*170,z:Math.cos(t)*170}}function fr(n,e,t=1,i){const s=g0(n)??n.tanks[0];let r;if(n.mode==="tdm")r=a0(n,t);else if(n.ffaEdgeSpawns)r=l0(n);else{const l=lT(n,s);r={...l,heading:Math.atan2(s.x-l.x,s.z-l.z)}}const o=r.heading??Math.atan2(s.x-r.x,s.z-r.z),a=Ld(n.nextId++,e,r.x,r.z,o,t);a.spawnTick=n.tick,n.tanks.push(a);const c=Dc(e);if(c.nextThink=a.id*13%Ii[e].thinkTicks,n.brains.set(a.id,c),e==="slow"){const l=["scanner","mines","shield"][(a.id-1)%3];n.abilities.set(a.id,zr(l))}else e==="super"&&n.abilities.set(a.id,zr("caltrops"));e==="super"&&(n.events.push({kind:"superSpawn",pos:[r.x,1,r.z]}),n.nextSuperVolleyTick=n.tick+480)}function uT(n){const e=n.tanks.filter(s=>!s.human&&s.alive&&n.brains.has(s.id));if(!e.length||e.filter(s=>n.brains.get(s.id).playerTracker).length===1)return;for(const s of e)n.brains.get(s.id).playerTracker=!1;const i=e.find(s=>n.brains.get(s.id).kind==="slow")??e[0];n.brains.get(i.id).playerTracker=!0}function dT(n){const e=[];for(const t of n.tanks){if(!t.alive)continue;const i=n.brains.get(t.id)?.kind;e.push({kind:"tank",id:t.id,weight:t.human?Aa.player:i==="super"?Aa.super:Aa.light,pos:[t.x,1,t.z]})}return n.bomber?.alive&&e.push({kind:"bomber",id:n.bomber.id,weight:Aa.bomber,pos:[...n.bomber.pos]}),e}function fT(n,e){const t=e.reduce((s,r)=>s+r.weight,0);let i=n.rng.next()*t;for(const s of e)if(i-=s.weight,i<=0)return s;return e[e.length-1]}function kd(n,e={}){const t=dT(n);if(!t.length&&!e.target)return;const i=t.filter(p=>p.kind==="tank"&&n.tanks.find(E=>E.id===p.id)?.human===!0),s=i.length?i[Math.floor(n.rng.next()*i.length)]:void 0,r=e.target??(s&&n.rng.next()<.55?s:fT(n,t)),o=n.rng.next()*Math.PI*2,a=e.small?20+n.rng.next()*4:18+n.rng.next()*6,c=e.standOff?e.standOff[0]+n.rng.next()*(e.standOff[1]-e.standOff[0]):205,l=e.standOff?{x:r.pos[0],z:r.pos[2]}:{x:0,z:0},d=[zi(l.x+Math.sin(o)*c,-250,250),a,zi(l.z+Math.cos(o)*c,-250,250)],f=e.small?!0:n.rng.next()<.6,u=e.speed??[14,18],h=u[0]+n.rng.next()*(u[1]-u[0]),m=Math.hypot(r.pos[0]-d[0],r.pos[1]-d[1],r.pos[2]-d[2]),v=zi(Math.ceil(m/h*60*1.6)+240,oT,aT),g=n.nextId++;n.missiles.push({id:g,pos:d,dir:kr([r.pos[0]-d[0],0,r.pos[2]-d[2]]),speed:h,age:0,maxAge:v,alive:!0,targetKind:r.kind,targetId:r.id,owner:e.owner,mode:"cruise",acquireRange:e.small?70:80,scale:e.small?.62:1,tracking:f,turnRate:f?.45:.25,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:-9999}),r.kind==="tank"&&n.tanks.find(p=>p.id===r.id)?.human&&n.events.push({kind:"missileLock",id:g,pos:d,targetId:r.id})}function Uh(n,e){const t=e.kind==="bomber",i=t?3+Math.floor(n.rng.next()*3):3+Math.floor(n.rng.next()*2);for(let r=0;r<i;r++)kd(n,{target:e,small:!0,speed:[24,30],standOff:[90,140]});const s=t?540+Math.floor(n.rng.next()*300):720+Math.floor(n.rng.next()*360);t?n.nextBomberVolleyTick=n.tick+s:n.nextSuperVolleyTick=n.tick+s,n.events.push({kind:"defenseVolley",defenderId:e.id,count:i,pos:[...e.pos]})}function Nh(n,e){return n.tanks.filter(t=>t.alive&&!t.human&&!t.stationary&&n.brains.has(t.id)&&t.team===e).length}function hT(n){if(n.phase!=="play")return;if(n.tick===1){for(let t=0;t<Lh;t++)fr(n,"slow",0);for(let t=0;t<Dh;t++)fr(n,"slow",1);n.nextSpawnTick=n.tick+90;return}if(n.tick<n.nextSpawnTick)return;let e=!1;Nh(n,0)<Lh&&n.tick>=n.aiRespawnTick[0]&&(fr(n,"slow",0),n.aiRespawnTick[0]=n.tick+90,e=!0),Nh(n,1)<Dh&&n.tick>=n.aiRespawnTick[1]&&(fr(n,"slow",1),n.aiRespawnTick[1]=n.tick+90,e=!0),e&&(n.nextSpawnTick=n.tick+90)}function pT(n){if(n.mode==="tdm"){hT(n),Hh(n),Fh(n),Oh(n),Bh(n);return}if(n.phase==="play"){let e=n.tanks.filter(o=>o.alive&&n.brains.get(o.id)?.kind==="slow").length;for(;e<rT&&n.tick>=n.nextSpawnTick&&n.tick>=n.aiRespawnTick[1];)fr(n,"slow"),e++,n.nextSpawnTick=n.tick+90;!n.tanks.some(o=>o.alive&&n.brains.get(o.id)?.kind==="super")&&n.tick>=n.nextSuperTick&&(fr(n,"super"),n.nextSuperTick=n.tick+7200+Math.floor(n.rng.next()*3600)),uT(n);const i=n.missiles.filter(o=>o.alive&&o.scale>=1).length;if(n.tick>=n.nextMissileTick&&i<3&&n.missiles.length<12&&(kd(n),n.nextMissileTick=n.tick+1500+Math.floor(n.rng.next()*1800)),!n.bomber&&n.tick>=n.nextBomberTick){const o=g0(n)??n.tanks.find(m=>m.alive)??n.tanks[0],a=o.x,c=o.z,d=Math.hypot(a,c)<1e-6?n.rng.next()*Math.PI*2:Math.atan2(a,c),f=[Math.sin(d),0,Math.cos(d)],u=o.x-f[0]*205,h=o.z-f[2]*205;n.bomber={id:n.nextId++,pos:[u,15,h],dir:f,speed:8,hp:3,alive:!0,nextBomb:n.tick+60,targetId:o.id},n.nextBomberTick=n.tick+m0,n.nextBomberVolleyTick=n.tick+360,n.events.push({kind:"bomberInbound",pos:[u,15,h]})}const s=n.bomber?.alive?{kind:"bomber",id:n.bomber.id,weight:0,pos:[...n.bomber.pos]}:null;s&&(n.nextBomberVolleyTick>=1e9&&(n.nextBomberVolleyTick=n.tick+360),n.tick>=n.nextBomberVolleyTick&&(n.missiles.length<10?Uh(n,s):n.nextBomberVolleyTick=n.tick+120));const r=n.tanks.find(o=>o.alive&&n.brains.get(o.id)?.kind==="super");if(r&&(n.nextSuperVolleyTick>=1e9&&(n.nextSuperVolleyTick=n.tick+480),n.tick>=n.nextSuperVolleyTick)){const o={kind:"tank",id:r.id,weight:0,pos:[r.x,1,r.z]};n.missiles.length<10?Uh(n,o):n.nextSuperVolleyTick=n.tick+120}}Hh(n),Fh(n),Oh(n),Bh(n)}function mT(n,e){if(e.targetKind==="bomber"){const i=n.bomber;return i?.alive&&i.id===e.targetId?[...i.pos]:null}const t=n.tanks.find(i=>i.id===e.targetId);return t?.alive?[t.x,1,t.z]:null}function Fu(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=i[0]*i[0]+i[1]*i[1]+i[2]*i[2];if(s<1e-9)return Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]);const r=zi(((n[0]-e[0])*i[0]+(n[1]-e[1])*i[1]+(n[2]-e[2])*i[2])/s,0,1);return Math.hypot(n[0]-e[0]-i[0]*r,n[1]-e[1]-i[1]*r,n[2]-e[2]-i[2]*r)}function gT(n,e){const t=n.bomber;if(t?.alive&&t.id===e)return[t.pos[0],t.pos[1]-.2,t.pos[2]];const i=n.tanks.find(s=>s.id===e&&s.alive);return i?Gr(i,[0,le,i.turret.size.z/2*le+.15]):null}function xT(n,e){if(e.interceptTick!==null||e.targetId===null)return;if(e.targetKind==="bomber"){const i=n.bomber;i?.alive&&i.id===e.targetId&&Math.hypot(i.pos[0]-e.pos[0],i.pos[1]-e.pos[1],i.pos[2]-e.pos[2])<(e.scale<1?32:26)&&(e.interceptorId=i.id,e.interceptTick=n.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=n.tick,e.lastDefenseTick=-9999);return}const t=n.tanks.find(i=>i.id===e.targetId&&i.alive);!t||t.pointDefense!==!0||Math.hypot(t.x-e.pos[0],1-e.pos[1],t.z-e.pos[2])<(e.scale<1?26:18)&&(e.interceptorId=t.id,e.interceptTick=n.tick+48,e.defenseShotsFired=0,e.nextDefenseShotTick=n.tick,e.lastDefenseTick=-9999)}function vT(n,e,t){const s=Math.hypot(e.pos[0]-t[0],e.pos[1]-t[1],e.pos[2]-t[2])/kh,r=[e.pos[0]+e.dir[0]*s,e.pos[1]+e.dir[1]*s,e.pos[2]+e.dir[2]*s],o=e.defenseShotsFired+1,a=o>=4;if(!a){const l=kr([e.dir[2],0,-e.dir[0]]),d=4-o;r[0]+=l[0]*d*.9,r[1]+=d*.35,r[2]+=l[2]*d*.9}const c=kr([r[0]-t[0],r[1]-t[1],r[2]-t[2]]);n.defenseShots.push({id:n.nextId++,ownerId:e.interceptorId,missileId:e.id,pos:[...t],dir:c,speed:kh,life:cT,canHit:a}),n.events.push({kind:"defenseFire",pos:t,dir:c,owner:e.interceptorId,missileId:e.id,shotNumber:o,canHit:a}),e.defenseShotsFired=o,e.nextDefenseShotTick=n.tick+4,e.lastDefenseTick=n.tick}function _T(n,e){if(xT(n,e),e.interceptTick===null||e.interceptorId===null)return;const t=gT(n,e.interceptorId);if(!t){e.interceptTick=null,e.interceptorId=null;return}if(e.defenseShotsFired<4&&n.tick>=e.nextDefenseShotTick){vT(n,e,t);return}n.tick>=e.interceptTick&&(e.alive=!1,n.events.push({kind:"kill",id:e.id,what:"missile",by:e.interceptorId}),n.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:0,source:"airburst"}))}function Fh(n){for(const e of n.defenseShots){if(e.life<=0)continue;e.life-=ba;const t=[...e.pos];if(e.pos[0]+=e.dir[0]*e.speed*ba,e.pos[1]+=e.dir[1]*e.speed*ba,e.pos[2]+=e.dir[2]*e.speed*ba,!e.canHit)continue;const i=n.missiles.find(s=>s.id===e.missileId&&s.alive);i&&Fu(i.pos,t,e.pos)<2.2&&(i.alive=!1,e.life=0,n.events.push({kind:"kill",id:i.id,what:"missile",by:e.ownerId}),n.events.push({kind:"explosion",pos:[...i.pos],radius:1.5,damage:0,source:"airburst"}))}n.defenseShots=n.defenseShots.filter(e=>e.life>0),n.missiles=n.missiles.filter(e=>e.alive)}function MT(n,e,t){const i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return null;const r=[i[0]/s,i[1]/s,i[2]/s];let o=s,a=null;for(const c of n.structures){if(!c.grid.cells.some(f=>f))continue;const l=[e[0]-c.x,e[1],e[2]-c.z],d=Do(c.grid,l,r,o,!0);d.length&&d[0].t<o&&(o=d[0].t,a=[e[0]+r[0]*o,e[1]+r[1]*o,e[2]+r[2]*o])}return a}function Hh(n){for(const e of n.missiles){if(!e.alive||(e.age++,_T(n,e),!e.alive))continue;const t=mT(n,e);if(t){const a=Math.hypot(t[0]-e.pos[0],t[2]-e.pos[2]);if(e.mode==="cruise")if(a<=e.acquireRange)e.mode="attack";else{const c=kr([t[0]-e.pos[0],0,t[2]-e.pos[2]]);e.dir=Nu(e.dir,c,(e.tracking?.16:.08)/60)}if(e.mode==="attack"){const c=kr([t[0]-e.pos[0],t[1]-e.pos[1],t[2]-e.pos[2]]);e.dir=Nu(e.dir,c,e.turnRate/60)}}const i=[...e.pos];e.pos[0]+=e.dir[0]*e.speed/60,e.pos[1]+=e.dir[1]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;for(const a of n.shells)if(Math.hypot(a.pos[0]-e.pos[0],a.pos[1]-e.pos[1],a.pos[2]-e.pos[2])<1.8*e.scale){e.alive=!1,a.alive=!1,n.events.push({kind:"kill",id:e.id,what:"missile",by:a.owner}),n.events.push({kind:"explosion",pos:[...e.pos],radius:1.5,damage:2,source:"airburst"});break}if(!e.alive)continue;const s=MT(n,i,e.pos);if(s){e.alive=!1,n.pendingExplosions.push({pos:[s[0],Math.max(.5,s[1]),s[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}let r=!1;for(const a of n.tanks)if(a.alive&&Fu([a.x,1,a.z],i,e.pos)<2.4*e.scale){r=!0;break}if(r){e.alive=!1,n.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null});continue}const o=n.bomber;if(o?.alive&&Fu(o.pos,i,e.pos)<2.8*e.scale){e.alive=!1,o.alive=!1,n.events.push({kind:"kill",id:o.id,what:"bomber",by:null}),n.events.push({kind:"explosion",pos:[...o.pos],radius:3,damage:0,source:"airburst"});continue}e.pos[1]<=.35?(e.alive=!1,n.pendingExplosions.push({pos:[e.pos[0],.5,e.pos[2]],radius:3,damage:4,source:"missile",by:e.owner??null})):(e.age>e.maxAge||Math.abs(e.pos[0])>zh||Math.abs(e.pos[2])>zh)&&(e.alive=!1)}n.missiles=n.missiles.filter(e=>e.alive)}function Oh(n){const e=n.bomber;if(!e||!e.alive){e&&!e.alive&&(n.bomber=null),n.bomberAim=null;return}const t=(i,s)=>{n.telegraphs.push({x:i,z:s,impactTick:n.tick+Ih,radius:2,kind:"bomb",ownerId:e.owner??e.id,sx:e.pos[0],sy:e.pos[1],sz:e.pos[2],startTick:n.tick}),n.events.push({kind:"bombTelegraph",pos:[i,0,s]}),e.nextBomb=n.tick+hE};if(e.playerControlled){const i=n.bomberCommand??bi(),s=Math.atan2(e.dir[0],e.dir[2])+zi(i.turn,-1,1)*1/60;e.dir=[Math.sin(s),0,Math.cos(s)];const r=Math.max(6,20+22*zi(i.throttle,-1,1));e.speed+=Math.max(-.7,Math.min(.6,r-e.speed)),e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60;const o=e.speed*(Ih/60);n.bomberAim={x:e.pos[0]+e.dir[0]*o,z:e.pos[2]+e.dir[2]*o},i.fire&&n.tick>=e.nextBomb&&t(n.bomberAim.x,n.bomberAim.z)}else{n.bomberAim=null;const i=n.tanks.find(s=>s.id===e.targetId&&s.alive)??n.tanks.find(s=>s.alive)??n.tanks[0];if(i.alive){const s=[i.x-e.pos[0],0,i.z-e.pos[2]],r=Math.hypot(s[0],s[2])||1;e.dir=Nu(e.dir,[s[0]/r,0,s[2]/r],.0025)}if(e.pos[0]+=e.dir[0]*e.speed/60,e.pos[2]+=e.dir[2]*e.speed/60,n.tick>=e.nextBomb){let s=e.pos[0],r=e.pos[2];for(const o of n.tanks)if(o.alive&&Math.hypot(o.x-e.pos[0],o.z-e.pos[2])<4){s=o.x,r=o.z;break}t(s,r)}}for(const i of n.shells)if(i.pos[1]>10&&Math.abs(i.pos[1]-e.pos[1])<3.5&&Math.hypot(i.pos[0]-e.pos[0],i.pos[2]-e.pos[2])<5.5){e.hp--,i.alive=!1,e.hp<=0&&(e.alive=!1,n.events.push({kind:"kill",id:e.id,what:"bomber",by:i.owner}),n.events.push({kind:"explosion",pos:[e.pos[0],e.pos[1],e.pos[2]],radius:3,damage:0,source:"airburst"}));break}e.playerControlled&&e.runUntilTick!==void 0&&n.tick>=e.runUntilTick&&(e.alive=!1),(Math.abs(e.pos[0])>220||Math.abs(e.pos[2])>220)&&(e.alive=!1),e.alive||(n.bomber=null,n.bomberAim=null)}function Bh(n){const e=n.telegraphs.filter(t=>n.tick>=t.impactTick);if(e.length){n.telegraphs=n.telegraphs.filter(t=>n.tick<t.impactTick);for(const t of e){const i=t.kind==="volcano",s=t.kind==="meteor",r=t.kind==="artillery";n.pendingExplosions.push({pos:[t.x,.5,t.z],radius:i||r?t.radius:s?4:t.radius,damage:i?mE:r?gE:s?5:3,source:i?"volcano":r?"artillery":s?"meteor":"bomb",by:t.ownerId??null}),(t.kind==="volcano"||t.kind==="meteor")&&sT(n,t.x,t.z,t.kind)}}}const yT={missile:3,supertank:5,bomber:7,artillery:9};function Hu(){return{missile:!1,supertank:!1,bomber:!1,artillery:!1}}const Gh=[{dc:0,dr:1,from:"n",to:"s"},{dc:1,dr:0,from:"e",to:"w"},{dc:0,dr:-1,from:"s",to:"n"},{dc:-1,dr:0,from:"w",to:"e"}],ST=()=>({n:!1,e:!1,s:!1,w:!1}),ET=n=>(n.n?1:0)+(n.e?1:0)+(n.s?1:0)+(n.w?1:0);function x0(n=7,e=334542){if(n<2)throw new Error("maze needs at least 2 cells per side");const t=Bm(e),i=Array.from({length:n*n},ST),s=(c,l)=>l*n+c,r=(c,l)=>c>=0&&l>=0&&c<n&&l<n,o=new Uint8Array(n*n),a=[s(0,0)];for(o[0]=1;a.length;){const c=a[a.length-1],l=c%n,d=Math.floor(c/n),f=Gh.filter(m=>r(l+m.dc,d+m.dr)&&!o[s(l+m.dc,d+m.dr)]);if(!f.length){a.pop();continue}const u=f[Math.floor(t.next()*f.length)],h=s(l+u.dc,d+u.dr);i[c][u.from]=!0,i[h][u.to]=!0,o[h]=1,a.push(h)}for(;;){const c=i.findIndex(m=>ET(m)<=1);if(c<0)break;const l=c%n,d=Math.floor(c/n),f=Gh.filter(m=>r(l+m.dc,d+m.dr)&&!i[c][m.from]);if(!f.length)break;const u=f[Math.floor(t.next()*f.length)],h=s(l+u.dc,d+u.dr);i[c][u.from]=!0,i[h][u.to]=!0}return{n,cells:i}}const Ud=x0(7),TT=x0(7,1217),bT=()=>$m.map(n=>({kind:n.kind,x:n.x,z:n.z})),AT=(n,e,t,i,s,r,o)=>({id:n,ax:e,az:t,bx:i,bz:s,pylonA:r,pylonB:o,height:2.4}),Ic=18,v0=30,zc=Ud.n,_0=zc*Ic/2,RT=zc*v0/2,M0=(n,e=Ic)=>(n-(zc-1)/2)*e,CT=(n,e=Ic)=>(n+.5-(zc-1)/2)*e,Ou=[{side:"w",index:5},{side:"e",index:1},{side:"w",index:1},{side:"e",index:5},{side:"s",index:5},{side:"n",index:1},{side:"s",index:1},{side:"n",index:5},{side:"w",index:3},{side:"e",index:3},{side:"s",index:3},{side:"n",index:3}],wT=[{side:"w",index:3},{side:"e",index:3}],Vh=n=>{const e=Ud.n-1;return n.side==="w"?{c:0,r:n.index}:n.side==="e"?{c:e,r:n.index}:n.side==="s"?{c:n.index,r:0}:{c:n.index,r:e}},PT=n=>{const e=_0+12,t=M0(n.index);return n.side==="w"?{x:-e,z:t,heading:Math.PI/2}:n.side==="e"?{x:e,z:t,heading:-Math.PI/2}:n.side==="s"?{x:t,z:-e,heading:0}:{x:t,z:e,heading:Math.PI}},LT=Ou.map(PT),Wh=n=>{const e=[],t=(m,v,g)=>{e.push({kind:m,x:v,z:g,indestructible:!0})},i=n==="ffa"?Ud:TT,s=i.n,r=n==="ffa"?Ic:v0,o=n==="ffa"?_0:RT,a=n==="ffa"?"mazeWallX":"mazeWallX30",c=n==="ffa"?"mazeWallZ":"mazeWallZ30",l=m=>M0(m,r),d=m=>CT(m,r),f=n==="ffa"?Ou:wT,u=new Set(f.map(m=>{const{c:v,r:g}=Vh(m);return`${v},${g}`})),h=(m,v)=>u.has(`${m},${v}`);for(let m=0;m<s;m++)for(let v=0;v<s;v++){const g=i.cells[m*s+v];v<s-1&&!g.e&&t(c,d(v),l(m)),m<s-1&&!g.n&&t(a,l(v),d(m)),v===0&&!g.w&&!h(v,m)&&t(c,-o,l(m)),v===s-1&&!g.e&&!h(v,m)&&t(c,o,l(m)),m===0&&!g.s&&!h(v,m)&&t(a,l(v),-o),m===s-1&&!g.n&&!h(v,m)&&t(a,l(v),o)}if(n==="ffa")for(const m of Ou){const{c:v,r:g}=Vh(m);if(m.side==="w"||m.side==="e"){const p=m.side==="w"?-1:1,E=l(g);t(a,p*(o+9),E-9),t(a,p*(o+9),E+9),t(c,p*(o+18),E)}else{const p=m.side==="s"?-1:1,E=l(v);t(c,E-9,p*(o+9)),t(c,E+9,p*(o+9)),t(a,E,p*(o+18))}}else for(const m of[-1,1])t(a,m*(o+15),-12),t(a,m*(o+15),12);return e},DT=()=>{const n=[];for(let e=-60;e<=60;e+=30)for(let t=-60;t<=60;t+=30)e===0&&t===0||n.push({kind:"pine",x:e,z:t});for(const e of[-150,150])for(const t of[-150,150])n.push({kind:"pine",x:e,z:t});return n},Bu={classic:{id:"classic",label:"FOREST",placements:[{kind:"wall",x:-20,z:-35},{kind:"wall",x:35,z:55},{kind:"bunker",x:-55,z:40},{kind:"tower",x:70,z:-70},{kind:"depot",x:15,z:-55},{kind:"scan",x:-40,z:-80},{kind:"pylon",x:-6,z:70},{kind:"pylon",x:6,z:70},...bT(),{kind:"pine",x:-130,z:20},{kind:"pine",x:130,z:-60},{kind:"pine",x:-20,z:125},{kind:"pine",x:110,z:125},{kind:"pine",x:-140,z:120}],tdmPlacements:DT(),fences:[AT(300,-6,70,6,70,106,107)],sky:{storm:!1,meteors:!1,volcano:!0}},battleground:{id:"battleground",label:"BATTLEGROUND",placements:[],fences:[],sky:{storm:!1,meteors:!1,volcano:!0}},maze:{id:"maze",label:"MAZE",placements:Wh("ffa"),tdmPlacements:Wh("tdm"),fences:[],sky:{storm:!1,meteors:!1,volcano:!1},spawns:LT}},y0=["classic","battleground","maze"],IT=420,zT=9e3;function kT(n){const e=n.sky;if(e.storm&&n.tick>=n.nextStormTick&&n.stormUntil<=n.tick&&(n.stormUntil=n.tick+IT,n.nextStormTick=n.tick+24e3+Math.floor(n.rng.next()*12e3),n.events.push({kind:"ionStorm"})),e.meteors&&n.tick>=n.nextMeteorTick){const t=(n.rng.next()-.5)*300,i=(n.rng.next()-.5)*300;n.telegraphs.push({x:t,z:i,impactTick:n.tick+90,radius:2,kind:"meteor"}),n.events.push({kind:"meteorInbound",pos:[t,0,i]}),n.nextMeteorTick=n.tick+zT+Math.floor(n.rng.next()*3e3)}}const ja=[{x:-140,z:0,radius:8,turrets:2,drones:0},{x:-160,z:0,radius:8,turrets:4,drones:2},{x:-184,z:-18,radius:8,turrets:4,drones:4}],bl=ja.map(n=>({...n,x:-n.x})),UT=[{team:0,x:ja[0].x,z:0,radius:ja[0].radius,stages:ja,spawnX:-186,spawnZ:20,repairX:-186,repairZ:28,repairRadius:3.5},{team:1,x:bl[0].x,z:0,radius:bl[0].radius,stages:bl,spawnX:186,spawnZ:20,repairX:186,repairZ:28,repairRadius:3.5}],S0=60,un=1/S0,Xh=30,Al=4;function NT(n,e,t,i=3){for(const s of n.structures){if(!s.grid.cells.some(a=>a))continue;const r=s.grid.size.x*le/2+i,o=s.grid.size.z*le/2+i;if(Math.abs(e-s.x)<r&&Math.abs(t-s.z)<o)return!0}return!1}function FT(n){for(const t of n.bases){const i=t.team===0?-1:1,s=-i,r=t.stages,o=r[0],a=r[r.length-1],c=12,l=36,d=a.x+i*12,f=a.x-i*12;for(let p=-30;p<=30;p+=12)n.structures.push(Bt(n.nextId++,"baseWallZ",d,p));for(const p of[-l,l])for(const E of[6,18])n.structures.push(Bt(n.nextId++,"baseWallX",d+s*E,p));for(const p of[-30,-18,18,30])n.structures.push(Bt(n.nextId++,"baseWallZ",f,p));for(const p of[-c,c])for(const E of[6,18,30,42])n.structures.push(Bt(n.nextId++,"baseWallX",f+s*E,p));const u=o.x-i*16,h=Bt(n.nextId++,"pylon",u,-c),m=Bt(n.nextId++,"pylon",u,c);n.structures.push(h,m),n.fences.push({id:n.nextId++,ax:u,az:-c,bx:u,bz:c,pylonA:h.id,pylonB:m.id,height:3,kind:"gate",charges:300,passTeam:t.team});const v=(p,E,y)=>{const M=n.nextId++,R=Km(M,t.team,E,y,s*Math.PI/2);R.defenseStage=p,R.defenseBaseTeam=t.team,R.dormant=p>0,n.tanks.push(R);const C=Dc("turret");C.nextThink=M*7%Ii.turret.thinkTicks,n.brains.set(M,C)},g=[[{x:o.x+i*2,z:-9.5},{x:o.x+i*2,z:9.5}],[{x:r[1].x+i*7,z:-7},{x:r[1].x+i*7,z:7},{x:r[1].x-i*7,z:-7},{x:r[1].x-i*7,z:7}],[{x:a.x+i*7,z:a.z-7},{x:a.x+i*7,z:a.z+7},{x:a.x-i*7,z:a.z-7},{x:a.x-i*7,z:a.z+7}]];for(let p=0;p<g.length;p++)for(const E of g[p])v(p,E.x,E.z);for(let p=0;p<r.length;p++){const E=r[p];if(E.drones<=0)continue;const y=E.x+i*9.5,M=E.z;for(let R=0;R<E.drones;R++){const C=(R+.5)/Math.max(1,E.drones)*Math.PI*2;n.drones.push({id:n.nextId++,team:t.team,baseTeam:t.team,stage:p,x:y+i*Math.sin(C)*.7,y:1.2,z:M+Math.cos(C)*.7,dirX:i*Math.sin(C),dirZ:Math.cos(C),hp:3,alive:!0,active:!1,cooldown:0,angle:C*i,orbitDir:R%2===0?1:-1,targetId:null})}}}}const HT=[{x:-30,z:0},{x:30,z:0},{x:0,z:58}],OT=[{x:-52,z:30},{x:52,z:30},{x:0,z:-46}],BT=[{x:-40,z:0},{x:40,z:0},{x:0,z:40},{x:0,z:-40},{x:-70,z:0},{x:70,z:0},{x:0,z:70},{x:0,z:-70},{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130},{x:-80,z:-80},{x:80,z:80},{x:-80,z:80},{x:80,z:-80}],GT=[{x:-90,z:0},{x:90,z:0},{x:25,z:90},{x:-25,z:-90},{x:-25,z:25},{x:25,z:-25},{x:-55,z:55},{x:55,z:-55},{x:-55,z:-55},{x:55,z:55}],VT=[{x:0,z:150},{x:0,z:-150},{x:120,z:130},{x:-120,z:130},{x:120,z:-130},{x:-120,z:-130},{x:160,z:80},{x:-160,z:80},{x:160,z:-80},{x:-160,z:-80}],WT=[{x:80,z:150},{x:-80,z:150},{x:80,z:-150},{x:-80,z:-150},{x:150,z:150},{x:-150,z:150},{x:150,z:-150},{x:-150,z:-150}],E0=[{x:0,z:20},{x:20,z:0},{x:0,z:-20},{x:-20,z:0},{x:14,z:14},{x:-14,z:14},{x:14,z:-14},{x:-14,z:-14},{x:0,z:50},{x:50,z:0},{x:0,z:-50},{x:-50,z:0}],T0=[{x:0,z:32},{x:32,z:0},{x:0,z:-32},{x:-32,z:0},{x:24,z:24},{x:-24,z:24},{x:24,z:-24},{x:-24,z:-24},{x:0,z:72},{x:0,z:-72}],XT=[...E0,{x:-100,z:0},{x:100,z:0},{x:0,z:100},{x:0,z:-100},{x:-75,z:-75},{x:75,z:-75},{x:-75,z:75},{x:75,z:75}],qT=[...T0,{x:-130,z:0},{x:130,z:0},{x:0,z:130},{x:0,z:-130}];function YT(n,e,t){const i=e==="battleground",s=i&&t==="ffa",r=!i&&t==="ffa",o=e==="classic"&&t==="tdm",a=s?XT:i?E0:o?VT:r?BT:HT,c=s?qT:i?T0:o?WT:r?GT:OT,l=i?5:4,d=(f,u,h)=>t!=="ffa"||c0.every(m=>Math.hypot(f-m.x,u-m.z)>h);for(const f of a)if(d(f.x,f.z,30))for(let u=0;u<l;u++){const h=u/l*Math.PI*2;n.mines.push({id:n.nextId++,owner:-1,x:f.x+Math.sin(h)*2.2,z:f.z+Math.cos(h)*2.2,armedTick:0,untilTick:pc+600,armed:!0})}for(const f of c)d(f.x,f.z,28)&&n.caltrops.push({id:n.nextId++,owner:-1,x:f.x,z:f.z,radius:i?4.5:4,untilTick:pc+600})}function KT(n){const e=n.bases;for(let t=0;t<28;t++)for(let i=0;i<40;i++){const s=(n.rng.next()*2-1)*185,r=(n.rng.next()*2-1)*185;if(!(Math.abs(s)<18&&Math.abs(r)<18)&&!e.some(o=>{const a=Math.min(o.spawnX,o.stages[o.stages.length-1].x)-8,c=Math.max(o.spawnX,o.stages[0].x)+8;return s>a&&s<c&&Math.abs(r)<44})&&!n.tanks.some(o=>o.alive&&Math.hypot(o.x-s,o.z-r)<12)&&!NT(n,s,r,3)){n.structures.push(Bt(n.nextId++,"pine",s,r));break}}}function Rl(n,e="classic",t="mines",i="ffa",s={}){const r=Bu[e],o=Math.max(60,Math.floor(s.matchTicks??pc)),a=r.spawns??c0.map(R=>({x:R.x,z:R.z,heading:Math.atan2(-R.x,-R.z)})),c=Math.max(1,Math.min(a.length,Math.floor(s.humanCount??1))),l=c>1,d=i==="tdm"&&e==="classic",f=i==="ffa"&&(e==="battleground"||e==="maze"||s.ffaEdgeSpawns===!0||l),u=i==="tdm"&&r.tdmPlacements?r.tdmPlacements:r.placements,h=d?u.filter(R=>R.kind==="pine"):u,m=i==="tdm"?UT.map(R=>({...R})):[],v=m[0],g=a[0],p=v?v.spawnX:f?g.x:0,E=v?v.spawnZ:f?g.z:0,y=v?Math.atan2(v.stages[0].x-v.spawnX,v.stages[0].z-v.spawnZ):f?g.heading:0,M={seed:n,mapId:e,matchTicks:o,spawns:a,teamOrders:new Map,mode:i,tick:0,rng:Bm(n),arenaHalf:200,ffaEdgeSpawns:f,tanks:Array.from({length:c},(R,C)=>{if(i==="tdm"){if(c===1)return dr(0,p,E,y,0,!0);const I=C%2,b=m[I],T=Math.floor(C/2),z=Math.max(-195,Math.min(195,b.spawnX+(I===0?-1:1)*T*5)),O=b.spawnZ+(T===0?0:(T%2===0?1:-1)*Math.ceil(T/2)*5);return dr(C,z,O,I===0?Math.PI/2:-Math.PI/2,I,!0)}if(C===0)return dr(0,p,E,y,0,!0);const P=a[C];return dr(C,P.x,P.z,P.heading,0,!0)}),players:new Map,aiRewards:new Map,multiplayer:l,hardMode:!1,bases:m,structures:h.map((R,C)=>Bt(100+C,R.kind,R.x,R.z,void 0,R.indestructible)),shells:[],chunks:[],rubble:[],rubbleRev:0,events:[],pendingExplosions:[],nextId:100+Math.max(r.placements.length,r.tdmPlacements?.length??0),awareness:new Map,brains:new Map,threats:new Map,incomingFire:new Map,missiles:[],defenseShots:[],mines:[],caltrops:[],drones:[],droneShots:[],abilities:new Map(Array.from({length:c},(R,C)=>[C,zr(t)])),bomber:null,bomberAim:null,bomberCommand:null,artilleryAim:null,artilleryUsed:!1,artilleryWatchUntil:0,telegraphs:[],fences:d?[]:r.fences.map(R=>({...R})),sky:r.sky,nextStormTick:15e3,nextMeteorTick:6e3,volcano:nT(o),lavaPools:[],stormUntil:0,score:0,lives:3,teamScores:[0,0],aiDeaths:[0,0],aiRespawnTick:[0,0],playerStreak:0,powerups:Hu(),captures:m.map(R=>({baseTeam:R.team,stage:0,progress:0,attackers:0,defenders:0})),matchWinner:null,phase:"play",nextSpawnTick:i==="tdm"?1:120,nextSuperTick:i==="tdm"?1e9:9e3,nextMissileTick:i==="tdm"?1e9:1800,nextBomberVolleyTick:1e9,nextSuperVolleyTick:1e9,nextBomberTick:i==="tdm"?1e9:m0,respawnTick:0,nextLifeAt:1e4,lastHitBy:new Map,lastHitSource:new Map};for(const R of M.tanks)R.human&&M.players.set(R.id,{tankId:R.id,human:!0,score:0,lives:3,streak:0,powerups:R.id===0?M.powerups:Hu(),respawnTick:0,nextLifeAt:1e4,kills:0,deaths:0,artilleryAim:null,artilleryWatchUntil:0});return i==="tdm"&&FT(M),s.denseForest&&e==="classic"&&KT(M),e!=="maze"&&(d||e==="battleground"||i==="ffa"&&f)&&YT(M,e,i),M}function mc(n,e){return e==null?!1:n.tanks.find(t=>t.id===e)?.human===!0}function $T(n,e,t){return n.mode==="ffa"?e.id!==t.id:e.team!==t.team}function Sr(n,e){return e.human===!0&&n.bomber?.playerControlled===!0&&n.bomber.owner===e.id}function b0(n,e){return e===0?n.powerups:n.players.get(e)?.powerups??n.aiRewards.get(e)?.powerups}function Nd(n,e){return e===0?n.playerStreak:n.players.get(e)?.streak??n.aiRewards.get(e)?.streak??0}function Fd(n,e,t){const i=n.players.get(e);i&&(i.streak=t);const s=n.aiRewards.get(e);s&&(s.streak=t),e===0&&(n.playerStreak=t)}function ZT(n,e){let t=n.aiRewards.get(e);return t||(t={streak:0,powerups:Hu()},n.aiRewards.set(e,t)),t}function jT(n,e){return e===0?n.score:n.players.get(e)?.score??0}function Gu(n,e,t){const i=n.players.get(e);i&&(i.score+=t),e===0&&(n.score+=t)}function JT(n,e){return e===0?n.lives:n.players.get(e)?.lives??0}function QT(n,e,t){const i=n.players.get(e);i&&(i.lives=t),e===0&&(n.lives=t)}function eb(n,e){return e===0?n.respawnTick:n.players.get(e)?.respawnTick??0}function Vu(n,e,t){const i=n.players.get(e);i&&(i.respawnTick=t),e===0&&(n.respawnTick=t)}function qh(n,e){return e===0?n.nextLifeAt:n.players.get(e)?.nextLifeAt??1e4}function tb(n,e,t){const i=n.players.get(e);i&&(i.nextLifeAt=t),e===0&&(n.nextLifeAt=t)}function Ja(n,e){return e===0?n.artilleryAim:n.players.get(e)?.artilleryAim??null}function gc(n,e,t){const i=n.players.get(e);i&&(i.artilleryAim=t),e===0&&(n.artilleryAim=t)}function Yh(n,e){return e===0?n.artilleryWatchUntil:n.players.get(e)?.artilleryWatchUntil??0}function A0(n,e,t){const i=n.players.get(e);i&&(i.artilleryWatchUntil=t),e===0&&(n.artilleryWatchUntil=t)}function nb(n,e,t,i,s){const r=n.bounds;if(r.r=Math.hypot(e.size.x*le/2,e.size.y*le/2,e.size.z*le/2)+le/2,r.cy=e.size.y*le/2,s)r.cx=s.x,r.cz=s.z;else if(i==="turret"&&t){const o=Gr(t,[0,0,0]);r.cx=o[0],r.cy=o[1],r.cz=o[2]}else r.cx=t.x,r.cz=t.z}const Kh=new WeakMap;function Hd(n){const e=Kh.get(n);if(e&&e.tick===n.tick&&e.structureCount===n.structures.length)return e.ctxs;const t=e?.ctxs??[];let i=0;const s=(r,o,a,c)=>{let l=t[i];l||(l={g:r,bounds:{cx:0,cy:0,cz:0,r:0}},t[i]=l),l.g=r,l.tank=o,l.part=a,l.structure=c,nb(l,r,o,a,c),i++};for(const r of n.structures)s(r.grid,void 0,void 0,r);for(const r of n.tanks)r.alive&&(s(r.hull,r,"hull"),s(r.turret,r,"turret"));return t.length=i,Kh.set(n,{tick:n.tick,structureCount:n.structures.length,ctxs:t}),t}function ib(n,e,t,i,s,r,o){const a=i-n,c=s-e,l=r-t,d=n-o.cx,f=e-o.cy,u=t-o.cz,h=a*a+c*c+l*l;let m=h>1e-9?-(d*a+f*c+u*l)/h:0;m=m<0?0:m>1?1:m;const v=d+a*m,g=f+c*m,p=u+l*m;return v*v+g*g+p*p<=o.r*o.r}function sb(n,e){return[(e[0]-n.size.x/2+.5)*le,(e[1]+.5)*le,(e[2]-n.size.z/2+.5)*le]}function Bo(n,e){const t=sb(n.g,e);return n.structure?[n.structure.x+t[0],t[1],n.structure.z+t[2]]:n.part==="turret"?Gr(n.tank,t):Xm(n.tank,t)}const fo=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],R0=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],Qa=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],rb=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]);function C0(n){return n.tank?"metal":n.structure?.kind==="pine"?"wood":"stone"}function ob(n){return n.tank?"tank":n.structure?"structure":"ground"}function Od(n,e,t,i,s,r="shell"){const o=Xt(e.g,t[0],t[1],t[2]);if(!o)return;const a=Bo(e,t);ws(e.g,t[0],t[1],t[2],null),i.set(e.g,e),e.tank&&(n.lastHitSource.set(e.tank.id,r),s!==null?(n.threats.set(e.tank.id,{tick:n.tick,from:s}),n.lastHitBy.set(e.tank.id,s),Id(n,e.tank.id,s)):n.lastHitBy.set(e.tank.id,null)),n.events.push({kind:"blockDestroyed",pos:a,by:s,material:C0(e)}),o.type==="ammo"&&n.pendingExplosions.push({pos:a,radius:Jm,damage:Qm,source:"ammo",by:s});for(const c of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const l=[t[0]+c[0],t[1]+c[1],t[2]+c[2]],d=Xt(e.g,l[0],l[1],l[2]);d&&(d.hp-=dE*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),d.hp<=0&&Od(n,e,l,i,s,r))}}function Go(n,e,t,i,s,r,o="shell"){if(e.structure?.indestructible||e.tank&&Sr(n,e.tank))return;const a=Xt(e.g,t[0],t[1],t[2]);a&&(a.hp-=i*(e.tank?.stats.damageTakenMul??1),e.tank&&(e.tank.systems=void 0),e.tank&&(n.lastHitSource.set(e.tank.id,o),r!==null?(n.threats.set(e.tank.id,{tick:n.tick,from:r}),n.lastHitBy.set(e.tank.id,r),Id(n,e.tank.id,r)):n.lastHitBy.set(e.tank.id,null)),a.hp<=0&&Od(n,e,t,s,r,o))}function $h(n,e,t,i,s,r,o){const a=t-n,c=i-e,l=a*a+c*c,d=l>1e-9?Math.max(0,Math.min(1,((s-n)*a+(r-e)*c)/l)):1,f=n+a*d,u=e+c*d;return Math.hypot(s-f,r-u)<=o}function ab(n,e){const t=Dd*un,i=Hd(n);for(const r of n.shells){if(!r.alive||r.spawnedTick===n.tick)continue;let o=1/0,a=null;for(const m of n.fences){if(!Di(n,m)||m.owner===r.owner||m.passTeam!==void 0&&n.tanks.find(p=>p.id===r.owner)?.team===m.passTeam)continue;const v=LE(m,r.pos,r.dir,t);v!==null&&v<o&&(o=v,a=m)}const c=r.pos[0]+r.dir[0]*t,l=r.pos[2]+r.dir[2]*t;let d=!1;if(r.pos[1]<1.5)for(let m=0;m<n.mines.length;m++){const v=n.mines[m];if($h(r.pos[0],r.pos[2],c,l,v.x,v.z,.85)){n.mines.splice(m,1),n.pendingExplosions.push({pos:[v.x,.4,v.z],radius:bd,damage:km,source:"mine",by:v.owner<0?null:v.owner}),r.alive=!1,n.events.push({kind:"shellImpact",pos:[v.x,.4,v.z],surface:"ground"}),d=!0;break}}if(!d&&r.pos[1]<.9)for(let m=0;m<n.caltrops.length;m++){const v=n.caltrops[m];if($h(r.pos[0],r.pos[2],c,l,v.x,v.z,v.radius)){n.caltrops.splice(m,1),n.pendingExplosions.push({pos:[v.x,.4,v.z],radius:3,damage:6,source:"caltrops",by:v.owner<0?null:v.owner}),r.alive=!1,n.events.push({kind:"shellImpact",pos:[v.x,.4,v.z],surface:"ground"}),d=!0;break}}if(d)continue;const f=[],u=r.pos[1]+r.dir[1]*t;for(const m of i){if(m.tank&&m.tank.id===r.owner||m.bounds&&!ib(r.pos[0],r.pos[1],r.pos[2],c,u,l,m.bounds))continue;let v,g;if(m.structure)v=[r.pos[0]-m.structure.x,r.pos[1],r.pos[2]-m.structure.z],g=r.dir;else{const p=m.part==="turret"?qm:Lc;v=p(m.tank,r.pos),g=R0(p(m.tank,fo(r.pos,r.dir)),v)}for(const p of Do(m.g,v,g,t))f.push({t:p.t,ctx:m,cell:p.cell})}if(f.sort((m,v)=>m.t-v.t),r.hitTanks||(r.hitTanks=[]),o!==1/0&&a&&(!f.length||o<=f[0].t)&&a){r.pos=fo(r.pos,Qa(r.dir,o)),r.alive=!1,a.charges!==void 0&&a.charges--,n.events.push({kind:"shellImpact",pos:[...r.pos],surface:"fence"});continue}for(const m of f){if(!r.alive||a&&Di(n,a)&&m.t>=o)break;const v=Xt(m.ctx.g,m.cell[0],m.cell[1],m.cell[2]);if(!v)continue;const g=Bo(m.ctx,m.cell);if(m.ctx.tank&&(n.lastHitBy.set(m.ctx.tank.id,r.owner),n.lastHitSource.set(m.ctx.tank.id,"shell"),r.hitTanks.includes(m.ctx.tank.id)||(r.hitTanks.push(m.ctx.tank.id),n.events.push({kind:"tankHit",id:m.ctx.tank.id,pos:g,by:r.owner}))),m.ctx.structure?.indestructible){r.alive=!1,n.events.push({kind:"shellImpact",pos:g,surface:"structure"});break}const p=pE[v.type];if(r.budget<p){Go(n,m.ctx,m.cell,1,e,r.owner),r.alive=!1,n.events.push({kind:"shellImpact",pos:g,surface:ob(m.ctx)});break}r.budget-=p,Od(n,m.ctx,m.cell,e,r.owner)}if(r.alive){if(o!==1/0&&a&&Di(n,a)&&o<t){r.pos=fo(r.pos,Qa(r.dir,o)),r.alive=!1,a.charges!==void 0&&a.charges--,n.events.push({kind:"shellImpact",pos:[...r.pos],surface:"fence"});continue}r.pos=fo(r.pos,Qa(r.dir,t)),r.pos[1]<0?(r.alive=!1,n.events.push({kind:"shellImpact",pos:[r.pos[0],0,r.pos[2]],surface:"ground"})):(Math.abs(r.pos[0])>n.arenaHalf||Math.abs(r.pos[2])>n.arenaHalf)&&(r.alive=!1)}}let s=0;for(const r of n.shells)r.alive&&(n.shells[s++]=r);n.shells.length=s}function cb(n,e){const t=Hd(n);for(;n.pendingExplosions.length;){const i=n.pendingExplosions.shift();n.events.push({kind:"explosion",pos:i.pos,radius:i.radius,damage:i.damage,source:i.source});for(const s of t)if(!(s.tank&&!s.tank.alive)){if(s.bounds){const r=s.bounds;if(Math.hypot(i.pos[0]-r.cx,i.pos[1]-r.cy,i.pos[2]-r.cz)>i.radius+r.r)continue}for(let r=0;r<s.g.size.z;r++)for(let o=0;o<s.g.size.y;o++)for(let a=0;a<s.g.size.x;a++){if(!Xt(s.g,a,o,r))continue;const c=[a,o,r];rb(Bo(s,c),i.pos)<=i.radius&&Go(n,s,c,i.damage,e,i.by??null,i.source)}}}}function yo(n,e,t,i){if(!t.length)return;const s=t.map(a=>Bo(e,a)),r=[0,0,0];for(const a of s)r[0]+=a[0]/s.length,r[1]+=a[1]/s.length,r[2]+=a[2]/s.length;const o={id:n.nextId++,pos:r,vel:[(n.rng.next()-.5)*3,2+n.rng.next()*2,(n.rng.next()-.5)*3],angle:0,spin:(n.rng.next()-.5)*6,settleTick:n.tick+fE,cells:t.map((a,c)=>({off:R0(s[c],r),type:i[c]??"hull"}))};n.chunks.push(o),n.events.push({kind:"chunkDetached",id:o.id,pos:[...r],material:C0(e)})}function lb(n,e){const t=new Set,i=Hd(n);for(const[s,r]of e){if(r.tank&&(r.tank.systems=void 0),t.has(s))continue;t.add(s);const o=r.structure?"structure":r.part,a=[],c=Zm(s,o);if(c.length===0){const l=Ka(s,[],a,$a);if(yo(n,r,l,a),r.tank&&r.part==="hull"){r.tank.alive=!1;const d=n.lastHitBy.get(r.tank.id)??null;n.events.push({kind:"tankKilled",id:r.tank.id,pos:[r.tank.x,1,r.tank.z],by:d,cause:"core",source:n.lastHitSource.get(r.tank.id)??"shell"}),U0(n,r.tank,d),r.tank.human?F0(n,r.tank):(k0(n,r.tank.id),N0(n,r.tank));const f=i.find(u=>u.tank===r.tank&&u.part==="turret");if(f&&!t.has(f.g)){t.add(f.g);const u=[],h=Ka(f.g,[],u,$a);yo(n,f,h,u)}}}else{const l=Ka(s,c,a,$a);l.length&&yo(n,r,l,a)}}}function ub(n,e){for(const t of n.tanks){if(!t.alive)continue;if(t.selfDestructTick===null){if(wd(t.turret,"gun")>0)continue;t.selfDestructBy=n.lastHitBy.get(t.id)??null,t.selfDestructTick=n.tick+i0,n.events.push({kind:"selfDestructArmed",id:t.id,pos:[t.x,1,t.z],seconds:10});continue}if(n.tick<t.selfDestructTick)continue;n.pendingExplosions.push({pos:[t.x,.6,t.z],radius:yE,damage:SE,source:"selfDestruct"});for(const[s,r]of[[t.hull,"hull"],[t.turret,"turret"]]){const o={g:s,tank:t,part:r},a=[],c=Ka(s,[],a,$a);yo(n,o,c,a),e.set(s,o)}t.alive=!1;const i=t.selfDestructBy??null;n.events.push({kind:"tankKilled",id:t.id,pos:[t.x,1,t.z],by:i,cause:"selfDestruct",source:"selfDestruct"}),U0(n,t,i),t.human?F0(n,t):(k0(n,t.id),N0(n,t))}}function db(n){let e=0,t=!1;for(let i=0;i<n.chunks.length;i++){const s=n.chunks[i];if(s.vel[1]-=9.8*un,s.pos=fo(s.pos,Qa(s.vel,un)),s.angle+=s.spin*un,s.pos[1]>.2&&n.tick<s.settleTick){n.chunks[e++]=s;continue}t=!0;for(const r of s.cells)n.rubble.push({x:s.pos[0]+r.off[0],z:s.pos[2]+r.off[2],type:r.type,born:n.tick})}if(t){for(n.chunks.length=e;n.rubble.length>e0;)n.rubble.shift();n.rubbleRev++,n.events.push({kind:"rubbleChanged"})}}function w0(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="mines"||t.charges<=0||n.tick<t.cooldownUntil||n.mines.filter(s=>s.owner>=0).length>=12)return;t.charges--,t.cooldownUntil=n.tick+zm;const i=2.6;n.mines.push({id:n.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),armedTick:n.tick+h1,untilTick:n.tick+p1,armed:!1})}function fb(n){if(n.tick%60===0)for(const e of n.tanks){if(e.human||!e.alive)continue;const t=n.abilities.get(e.id);if(!t||Pu(t.id)&&t.charges<=0||n.tick<t.cooldownUntil||t.id!=="mines"&&t.id!=="caltrops"&&t.id!=="scanner"&&t.id!=="shield")continue;const i=n.brains.get(e.id);if(!i)continue;if(t.id==="scanner"){if(n.structures.some(l=>l.kind==="beacon"&&l.owner===e.id&&l.grid.cells.some(Boolean))||i.mode==="engage"&&i.debug.los||n.tick%600!==0)continue;L0(n,e);continue}if(i.targetId===null)continue;const s=n.tanks.find(c=>c.id===i.targetId);if(!s||!s.alive)continue;const r=Math.hypot(s.x-e.x,s.z-e.z);if(r<8||r>55)continue;const o=n.threats.get(e.id),a=o!==void 0&&n.tick-o.tick<120;if(t.id==="shield"){if(!a&&i.mode!=="engage")continue;D0(n,e)}else if(t.id==="caltrops"){if(r>35||i.mode!=="engage"&&i.mode!=="reposition"&&!a)continue;P0(n,e)}else{if(r>38||i.mode!=="engage"&&i.mode!=="reposition"&&!a)continue;w0(n,e)}}}function hb(n){if(!n.hardMode||n.tick%30!==0)return;const e=n.tanks.filter(t=>t.alive&&t.human!==!0&&!t.stationary&&n.aiRewards.has(t.id)).map(t=>t.id);for(const t of e){const i=n.tanks.find(r=>r.id===t);if(!i?.alive)continue;const s=n.aiRewards.get(t);if(s){if(s.powerups.supertank){ho(n,i,"supertank");continue}if(s.powerups.bomber){ho(n,i,"bomber");continue}if(s.powerups.missile){ho(n,i,"missile");continue}s.powerups.artillery&&ho(n,i,"artillery")}}}function P0(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="caltrops"||t.charges<=0||n.tick<t.cooldownUntil||n.caltrops.length>=10)return;t.charges--,t.cooldownUntil=n.tick+Um;const i=4.2;n.caltrops.push({id:n.nextId++,owner:e.id,x:Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*i)),z:Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*i)),radius:Nm,untilTick:n.tick+x1})}function L0(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="scanner"||n.tick<t.cooldownUntil||n.structures.filter(c=>c.kind==="beacon"&&c.owner===e.id&&c.grid.cells.some(Boolean)).length>=2)return;t.cooldownUntil=n.tick+Fm;const s=4.2,r=Math.max(-190,Math.min(190,e.x-Math.sin(e.heading)*s)),o=Math.max(-190,Math.min(190,e.z-Math.cos(e.heading)*s)),a=Bt(n.nextId++,"beacon",r,o,e.id);a.untilTick=n.tick+y1,n.structures.push(a),n.events.push({kind:"scanPing",owner:e.id,pos:[r,.5,o]})}function D0(n,e){const t=n.abilities.get(e.id);if(!t||t.id!=="shield"||n.tick<t.cooldownUntil)return;t.cooldownUntil=n.tick+Hm;const i=e.heading,s=Math.max(-190,Math.min(190,e.x+Math.sin(i)*gh)),r=Math.max(-190,Math.min(190,e.z+Math.cos(i)*gh)),o=A1/2,a=Math.cos(i)*o,c=-Math.sin(i)*o,l=Math.max(-190,Math.min(190,s+a)),d=Math.max(-190,Math.min(190,r+c)),f=Math.max(-190,Math.min(190,s-a)),u=Math.max(-190,Math.min(190,r-c));n.fences.push({id:n.nextId++,ax:l,az:d,bx:f,bz:u,pylonA:0,pylonB:0,height:R1,owner:e.id,kind:"shield",charges:T1,untilTick:n.tick+b1})}function Yi(n,e,t){const i=b0(n,e);if(!i||i[t])return;const s=Nd(n,e);s===yT[t]&&(t==="artillery"&&n.artilleryUsed||(i[t]=!0,n.events.push({kind:"powerupEarned",powerup:t,streak:s,owner:e})))}function I0(n,e){const t=n.players.get(e);t&&(t.kills++,Fd(n,e,Nd(n,e)+1),Yi(n,e,"missile"),Yi(n,e,"supertank"),Yi(n,e,"bomber"),Yi(n,e,"artillery"))}function z0(n,e){n.hardMode&&(ZT(n,e),Fd(n,e,Nd(n,e)+1),Yi(n,e,"missile"),Yi(n,e,"supertank"),Yi(n,e,"bomber"),Yi(n,e,"artillery"))}function k0(n,e){n.aiRewards.delete(e)}function U0(n,e,t){const i=t===null?void 0:n.tanks.find(s=>s.id===t);if(!(!i||!$T(n,i,e)))if(n.mode==="tdm"&&(n.teamScores[i.team]+=1),t!==null&&mc(n,t)){if(I0(n,t),!e.human){const s=n.brains.get(e.id);Gu(n,t,s?.kind==="super"?Mo.super:Mo.slow)}}else n.hardMode&&i.human!==!0&&!i.stationary&&z0(n,i.id)}function N0(n,e){e.team<0||e.team>1||e.stationary||n.brains.get(e.id)?.kind==="slow"&&(n.aiDeaths[e.team]++,n.aiRespawnTick[e.team]=Math.max(n.aiRespawnTick[e.team],n.tick+zu(n.aiDeaths[e.team])))}function F0(n,e){const t=n.players.get(e.id);if(!t)return;if(t.deaths++,Fd(n,e.id,0),gc(n,e.id,null),A0(n,e.id,0),n.mode==="tdm"||n.multiplayer){Vu(n,e.id,n.tick+zu(t.deaths));return}const i=JT(n,e.id)-1;QT(n,e.id,i),i<=0?n.phase="over":Vu(n,e.id,n.tick+zu(t.deaths))}function ho(n,e,t){const i=b0(n,e.id);if(!i||!i[t]||!e.alive)return!1;const r=n.tanks.filter(o=>o.alive&&o.id!==e.id&&(n.mode==="ffa"||o.team!==e.team)).reduce((o,a)=>o?Math.hypot(a.x-e.x,a.z-e.z)<Math.hypot(o.x-e.x,o.z-e.z)?a:o:a,null);if(t==="artillery")return n.artilleryUsed?!1:e.human===!0?Ja(n,e.id)?!1:(n.artilleryUsed=!0,i.artillery=!1,gc(n,e.id,{x:e.x,z:e.z}),n.events.push({kind:"powerupUsed",powerup:"artillery",owner:e.id}),!0):r?(n.artilleryUsed=!0,i.artillery=!1,H0(n,e.id,r.x,r.z),n.events.push({kind:"powerupUsed",powerup:"artillery",owner:e.id}),!0):!1;if(t==="missile"){if(!r)return!1;kd(n,{target:{kind:"tank",id:r.id,weight:1,pos:[r.x,1,r.z]},owner:e.id})}else if(t==="supertank"){const o=e.human===!0,a=Ld(e.id,"super",e.x,e.z,e.heading,e.team,o);a.turretYaw=e.turretYaw,a.gunPitch=e.gunPitch,a.speed=e.speed,a.cooldown=e.cooldown,a.spawnTick=e.spawnTick,a.selfDestructTick=e.selfDestructTick,a.selfDestructBy=e.selfDestructBy??null;const c=n.tanks.findIndex(l=>l.id===e.id);if(c>=0&&(n.tanks[c]=a),!o){const l=n.brains.get(e.id);l&&(l.kind="super")}n.abilities.set(e.id,zr(n.abilities.get(e.id)?.id??"mines"))}else{if(n.bomber)return!1;const o=r?Math.atan2(r.x-e.x,r.z-e.z):e.heading,a=Math.max(-190,Math.min(190,e.x-Math.sin(o)*165)),c=Math.max(-190,Math.min(190,e.z-Math.cos(o)*165)),l=e.human===!0;n.bomber={id:n.nextId++,pos:[a,22,c],dir:[Math.sin(o),0,Math.cos(o)],speed:30,hp:4,alive:!0,nextBomb:n.tick+30,targetId:r?.id??e.id,owner:e.id,playerControlled:l,runUntilTick:l?n.tick+1500:void 0}}return i[t]=!1,n.events.push({kind:"powerupUsed",powerup:t,owner:e.id}),!0}function H0(n,e,t,i){const s=n.arenaHalf-(bs+Io),r=Math.max(-s,Math.min(s,t)),o=Math.max(-s,Math.min(s,i));for(let a=0;a<Tl;a++){const c=a/Tl*Math.PI*2,l=r+Math.sin(c)*bs,d=o+Math.cos(c)*bs;n.telegraphs.push({x:l,z:d,impactTick:n.tick+_h+a*Mh,radius:Io,kind:"artillery",ownerId:e}),n.events.push({kind:"bombTelegraph",pos:[l,0,d]})}A0(n,e,n.tick+_h+Mh*(Tl-1)+30),n.events.push({kind:"artilleryCalled",pos:[r,0,o],owner:e})}function pb(n,e){if(!n.caltrops.length)return;const t=n.tick%30===0;for(const s of n.caltrops){if(n.tick>=s.untilTick)continue;const r=n.tanks.find(o=>o.id===s.owner);for(const o of n.tanks){if(!o.alive||Math.hypot(o.x-s.x,o.z-s.z)>s.radius||n.mode==="tdm"&&r&&o.team===r.team||(o.speed*=M1,!t))continue;const a=[];for(let c=0;c<o.hull.size.z;c++)for(let l=0;l<o.hull.size.y;l++)for(let d=0;d<o.hull.size.x;d++)Xt(o.hull,d,l,c)?.type==="tread"&&a.push([d,l,c]);if(a.length)for(let c=0;c<_1&&a.length;c++){const l=a.splice(Math.floor(n.rng.next()*a.length),1)[0];Go(n,{g:o.hull,tank:o,part:"hull"},l,v1,e,s.owner<0?null:s.owner,"caltrops")}}}let i=0;for(const s of n.caltrops)n.tick<s.untilTick&&(n.caltrops[i++]=s);n.caltrops.length=i}function mb(n){let e=0;for(const t of n.mines){if(n.tick>=t.untilTick)continue;!t.armed&&n.tick>=t.armedTick&&(t.armed=!0);let i=!1;if(t.armed){const s=n.tanks.find(r=>r.id===t.owner);for(const r of n.tanks)if(!(!r.alive||r.id===t.owner||!gs(n,r))&&!(n.mode==="tdm"&&s&&r.team===s.team)&&Math.hypot(r.x-t.x,r.z-t.z)<=m1){i=!0;break}}i?n.pendingExplosions.push({pos:[t.x,.4,t.z],radius:bd,damage:km,source:"mine",by:t.owner<0?null:t.owner}):n.mines[e++]=t}n.mines.length=e}function gb(n){let e=0;for(const t of[n.hull,n.turret])for(const i of t.cells){if(e>=Al)break;if(!i)continue;const s=Pc[i.type];i.hp>=s||(i.hp=Math.min(s,i.hp+1),e++)}if(e<Al){const t=[[n.hull,n.hullBlueprint],[n.turret,n.turretBlueprint]];for(const[i,s]of t)for(let r=0;r<i.cells.length&&e<Al;r++){if(i.cells[r])continue;const o=s.cells[r];o&&(i.cells[r]={type:o.type,hp:o.hp},i.rev++,e++)}}e&&(n.systems=void 0)}function xb(n){if(n.tick%30===0)for(const e of n.bases)for(const t of n.tanks)!t.alive||t.team!==e.team||Sr(n,t)||Math.hypot(t.x-e.repairX,t.z-e.repairZ)>e.repairRadius||gb(t);for(const e of n.bases){const t=n.captures.find(o=>o.baseTeam===e.team);if(!t||t.stage>=e.stages.length)continue;const i=e.stages[t.stage];let s=0,r=0;for(const o of n.tanks)o.alive&&(Sr(n,o)||Math.hypot(o.x-i.x,o.z-i.z)>i.radius||(o.team===e.team?r++:s++));if(t.attackers=s,t.defenders=r,s>0&&r===0?t.progress+=un/Xh*(1+.7*(s-1)):r>0&&(t.progress-=un/(Xh*2)),t.progress=Math.max(0,Math.min(1,t.progress)),t.progress>=1){const o=s>0?e.team===0?1:0:null;o!==null?(t.stage+=1,t.progress=0,n.events.push({kind:"baseStageCaptured",team:o,baseTeam:e.team,stage:t.stage,stages:e.stages.length}),t.stage>=e.stages.length&&(n.matchWinner=o,n.phase="over",n.events.push({kind:"baseCaptured",team:o,baseTeam:e.team}))):t.progress=0}}}function vb(n,e){const t=n.droneShots;let i=0;for(let r=0;r<t.length;r++){const o=t[r];if(o.life-=1,o.pos[0]+=o.dir[0]*o.speed/60,o.pos[1]+=o.dir[1]*o.speed/60,o.pos[2]+=o.dir[2]*o.speed/60,o.life<=0)continue;let a=!1;for(const c of n.tanks){if(!c.alive||c.team===o.team||Sr(n,c)||Math.hypot(c.x-o.pos[0],1-o.pos[1],c.z-o.pos[2])>1.8)continue;const l={g:c.hull,tank:c,part:"hull"},d=[];for(let f=0;f<c.hull.size.z;f++)for(let u=0;u<c.hull.size.y;u++)for(let h=0;h<c.hull.size.x;h++)Xt(c.hull,h,u,f)&&d.push([h,u,f]);if(d.length){const f=d[Math.floor(n.rng.next()*d.length)];Go(n,l,f,2,e,null,"drone")}n.events.push({kind:"explosion",pos:[...o.pos],radius:.5,damage:0,source:"airburst"}),a=!0;break}a||(t[i++]=o)}t.length=i;for(const r of n.drones)if(r.alive){for(const o of n.shells)if(o.alive&&!(Math.hypot(o.pos[0]-r.x,o.pos[1]-r.y,o.pos[2]-r.z)>2.4)){if(o.alive=!1,r.hp-=1,r.hp<=0){r.alive=!1;const a=n.tanks.find(c=>c.id===o.owner);a&&a.team!==r.team&&(n.teamScores[a.team]+=1),o.owner!==void 0&&a&&a.team!==r.team&&(mc(n,o.owner)?I0(n,o.owner):n.hardMode&&a.human!==!0&&!a.stationary&&z0(n,o.owner)),n.events.push({kind:"droneKilled",id:r.id,team:r.team,by:o.owner,pos:[r.x,r.y,r.z]}),n.events.push({kind:"explosion",pos:[r.x,r.y,r.z],radius:2,damage:0,source:"airburst"})}break}}for(const r of n.drones){if(!r.alive)continue;const o=n.bases.find(y=>y.team===r.baseTeam),a=n.captures.find(y=>y.baseTeam===r.baseTeam);if(!o||!a)continue;if(!r.active){if(a.stage<r.stage||!o.stages[r.stage]||!n.tanks.some(R=>R.alive&&R.team!==r.baseTeam&&!Sr(n,R)&&Math.hypot(R.x-o.x,R.z-o.z)<=62))continue;r.active=!0,r.cooldown=n.tick+30,n.events.push({kind:"droneLaunched",id:r.id,team:r.team,pos:[r.x,r.y,r.z]})}let c=null,l=25;for(const y of n.tanks){if(!y.alive||y.team===r.baseTeam||!gs(n,y)||Sr(n,y))continue;const M=Math.hypot(y.x-r.x,y.z-r.z);M>=l||Ps(n,[r.x,r.y,r.z],[y.x,1.2,y.z])&&(l=M,c=y)}r.targetId=c?.id??null,r.angle+=r.orbitDir*.45/60;const d=o.stages[Math.min(r.stage,o.stages.length-1)],f=c??d,u=c?26:16,h=f.x+Math.sin(r.angle)*u,m=f.z+Math.cos(r.angle)*u,v=h-r.x,g=m-r.z,p=Math.hypot(v,g),E=Math.min(p,14/60);if(p>1e-6&&(r.dirX=v/p,r.dirZ=g/p,r.x+=r.dirX*E,r.z+=r.dirZ*E),r.x=Math.max(-190,Math.min(190,r.x)),r.z=Math.max(-190,Math.min(190,r.z)),r.y+=((c?9:8)-r.y)*.05,c&&n.tick>=r.cooldown&&l<=25){const y=Math.hypot(c.x-r.x,1.2-r.y,c.z-r.z)||1;n.droneShots.push({id:n.nextId++,droneId:r.id,team:r.team,pos:[r.x,r.y,r.z],dir:[(c.x-r.x)/y,(1.2-r.y)/y,(c.z-r.z)/y],speed:60,life:90}),r.cooldown=n.tick+90+Math.floor(n.rng.next()*60)}}let s=0;for(const r of n.drones)r.alive&&(n.drones[s++]=r);n.drones.length=s}function O0(n){return n.kind==="baseWallX"||n.kind==="baseWallZ"}function Zh(n){return Math.max(n.hull.size.x,n.hull.size.z)*le*.45}function _b(n){for(let e=0;e<n.tanks.length;e++){const t=n.tanks[e];if(t.alive)for(let i=e+1;i<n.tanks.length;i++){const s=n.tanks[i];if(!s.alive||t.stationary&&s.stationary)continue;const r=Zh(t),o=Zh(s),a=r+o;let c=s.x-t.x,l=s.z-t.z,d=Math.hypot(c,l);if(d>=a)continue;if(d<1e-5){const g=(t.id*37+s.id*91)%360*(Math.PI/180);c=Math.sin(g),l=Math.cos(g),d=1}const f=c/d,u=l/d,h=a-d,m=t.stationary?0:s.stationary?1:.5,v=s.stationary?0:t.stationary?1:.5;t.x=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,t.x-f*h*m)),t.z=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,t.z-u*h*m)),s.x=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,s.x+f*h*v)),s.z=Math.max(-n.arenaHalf+1.5,Math.min(n.arenaHalf-1.5,s.z+u*h*v))}}}function Mb(n,e){const t=e.hull.size.x*le/2,i=e.hull.size.z*le/2,s=Math.hypot(t,i)*.9,r=le/2,o=e.hull.size.y*le,a=Math.sin(e.heading),c=Math.cos(e.heading);for(let l=0;l<6;l++){let d=0,f=0,u=0;for(const m of n.structures){if(!O0(m)&&!m.indestructible||!m.grid.cells.some(R=>R))continue;const v=m.grid.size.x*le/2,g=m.grid.size.z*le/2;if(e.x<m.x-v-s||e.x>m.x+v+s||e.z<m.z-g-s||e.z>m.z+g+s)continue;const p=Math.max(0,Math.floor((e.x-s-m.x)/le+m.grid.size.x/2)),E=Math.min(m.grid.size.x-1,Math.floor((e.x+s-m.x)/le+m.grid.size.x/2)),y=Math.max(0,Math.floor((e.z-s-m.z)/le+m.grid.size.z/2)),M=Math.min(m.grid.size.z-1,Math.floor((e.z+s-m.z)/le+m.grid.size.z/2));for(let R=y;R<=M;R++)for(let C=p;C<=E;C++){let P=!1;for(let W=0;W<m.grid.size.y&&W*le<o;W++)if(Xt(m.grid,C,W,R)){P=!0;break}if(!P)continue;const I=m.x+(C-m.grid.size.x/2+.5)*le,b=m.z+(R-m.grid.size.z/2+.5)*le,T=Math.max(I-r,Math.min(e.x,I+r)),z=Math.max(b-r,Math.min(e.z,b+r)),O=e.x-T,w=e.z-z,L=Math.hypot(O,w);if(L>=s)continue;let G,V,ee;if(L>1e-6)G=O/L,V=w/L,ee=s-L;else{const W=r+s-Math.abs(e.x-I),$=r+s-Math.abs(e.z-b);W<$?(G=e.x>=I?1:-1,V=0,ee=W):(G=0,V=e.z>=b?1:-1,ee=$)}ee>d&&(d=ee,f=G,u=V)}}if(d<=0)break;e.x+=f*d,e.z+=u*d,a*f+c*u<-.995&&(e.speed*=.5)}}function B0(n,e=[]){if(n.events.length=0,n.phase==="over")return;n.tick+=1;const t=new Map;if(n.mode==="tdm")for(const s of n.tanks){if(!s.human||!s.alive)continue;const r=e[s.id]?.aiOrder;r&&(n.teamOrders.set(s.team,{order:r,sourceId:s.id,tick:n.tick}),n.events.push({kind:"aiOrder",team:s.team,order:r,by:s.id}))}if(n.phase==="play")for(let s=0;s<n.tanks.length;s++){const r=n.tanks[s];if(!r.human||r.alive)continue;const o=eb(n,r.id);if(o<=0||n.tick<o)continue;const a=e[r.id];if(n.mode!=="tdm"&&!a?.firePressed)continue;let c,l,d;if(n.mode==="tdm"){const u=a0(n,r.team);c=u.x,l=u.z,d=u.heading}else if(n.ffaEdgeSpawns){const u=l0(n);c=u.x,l=u.z,d=u.heading}else{const u=n.rng.next()*Math.PI*2;c=Math.sin(u)*120,l=Math.cos(u)*120,d=n.rng.next()*Math.PI*2}const f=dr(r.id,c,l,d,r.team,!0);f.spawnTick=n.tick,n.tanks[s]=f,n.abilities.set(r.id,zr(n.abilities.get(r.id)?.id??"mines")),Vu(n,r.id,0)}if(n.mode==="tdm")for(const s of n.tanks){if(!s.stationary||s.defenseBaseTeam===void 0)continue;const r=n.captures.find(o=>o.baseTeam===s.defenseBaseTeam);s.dormant&&(!r||r.stage>=(s.defenseStage??0))&&(s.dormant=!1,s.warmupUntil=n.tick+90)}for(const s of n.tanks){if(!s.human||!s.alive)continue;const r=e[s.id],o=n.bomber?.playerControlled===!0&&n.bomber.owner===s.id,a=Ja(n,s.id)!==null||n.tick<Yh(n,s.id);r?.powerup&&!o&&!a&&ho(n,s,r.powerup)}for(const s of n.tanks){if(!s.human)continue;const r=Ja(n,s.id);if(!r)continue;const o=e[s.id]??bi();if(!s.alive||o.artilleryCancel){gc(n,s.id,null);continue}if(o.artilleryAim){const a=n.arenaHalf-(bs+Io);r.x=Math.max(-a,Math.min(a,o.artilleryAim.x)),r.z=Math.max(-a,Math.min(a,o.artilleryAim.z))}o.artilleryFire&&(H0(n,s.id,r.x,r.z),gc(n,s.id,null))}const i=n.bomber?.playerControlled===!0?n.bomber.owner:void 0;n.bomberCommand=i!==void 0?e[i]??bi():null;for(let s=0;s<n.tanks.length;s++){const r=n.tanks[s];if(!r.alive||r.dormant||r.warmupUntil!==void 0&&n.tick<r.warmupUntil)continue;const o=n.brains.get(r.id),a=n.bomber?.playerControlled===!0&&n.bomber.owner===r.id,c=Ja(n,r.id)!==null||n.tick<Yh(n,r.id),l=r.human?a||c?bi():e[r.id]??bi():o?p0(n,o,r):bi();if(r.human&&l.selfDestruct&&r.selfDestructTick===null&&hc(r).drive<=0&&(r.selfDestructTick=n.tick+i0,n.events.push({kind:"selfDestructArmed",id:r.id,pos:[r.x,1,r.z],seconds:10})),l.deployPressed){const d=n.abilities.get(r.id);d?.id==="caltrops"?P0(n,r):d?.id==="scanner"?L0(n,r):d?.id==="shield"?D0(n,r):w0(n,r)}if(Ym(r,l,un,n.arenaHalf),r.cooldown=Math.max(0,r.cooldown-un),l.fire&&r.cooldown===0&&Zm(r.turret,"turret").length>0){const d=l.aimDir??Iu(r),f=Gr(r,[0,le,r.turret.size.z/2*le+.15]);n.shells.push({id:n.nextId++,owner:r.id,pos:f,dir:d,budget:uE,alive:!0,spawnedTick:n.tick});const u=n.brains.get(r.id)?.kind,h=u?Ii[u].cooldown:null,m=U1(hc(r).weapon);r.cooldown=(h?h[0]+n.rng.next()*(h[1]-h[0]):jm)*m*r.stats.fireRateMul,n.events.push({kind:"fire",pos:f,dir:d,owner:r.id})}}if(ab(n,t),pT(n),iT(n),kT(n),fb(n),hb(n),mb(n),n.tick%600===0){for(const s of n.structures)if(s.kind==="scan"&&s.grid.cells.some(r=>r)){n.events.push({kind:"scanPing",pos:[s.x,.5,s.z]});break}}cb(n,t),_b(n);for(const s of n.tanks)s.alive&&Mb(n,s);for(const s of n.tanks){if(!s.alive||Math.abs(s.speed)<.5)continue;const r=s.hull.size.x*le/2,o=s.hull.size.z*le/2,a=Math.hypot(r,o)+le,c=s.hull.size.y*le;for(const l of n.structures){if(O0(l)||l.indestructible)continue;const d=l.grid.size.x*le/2+a,f=l.grid.size.z*le/2+a;if(Math.abs(s.x-l.x)>d||Math.abs(s.z-l.z)>f)continue;const u=s.x-l.x,h=s.z-l.z,m=Math.max(0,Math.floor((u-a)/le+l.grid.size.x/2)),v=Math.min(l.grid.size.x-1,Math.ceil((u+a)/le+l.grid.size.x/2)),g=Math.max(0,Math.floor((h-a)/le+l.grid.size.z/2)),p=Math.min(l.grid.size.z-1,Math.ceil((h+a)/le+l.grid.size.z/2)),E=[];for(let C=g;C<=p;C++)for(let P=m;P<=v;P++)for(let I=0;I<l.grid.size.y&&!(I*le>=c);I++){if(!Xt(l.grid,P,I,C))continue;const b=l.x+(P-l.grid.size.x/2+.5)*le,T=l.z+(C-l.grid.size.z/2+.5)*le,z=Lc(s,[b,0,T]);Math.abs(z[0])<=r+le*.5&&Math.abs(z[2])<=o+le*.5&&E.push([P,I,C])}if(!E.length)continue;const y={g:l.grid,structure:l},M=[],R=[];for(const C of E){const P=Xt(l.grid,C[0],C[1],C[2]);P?.type==="ammo"?n.pendingExplosions.push({pos:Bo(y,C),radius:Jm,damage:Qm,source:"ammo",by:s.id}):(R.push(C),M.push(P?.type??"hull")),ws(l.grid,C[0],C[1],C[2],null)}t.set(l.grid,y),yo(n,y,R,M),s.speed*=.85}for(const l of n.fences){if(!Di(n,l)||l.owner===s.id||l.passTeam!==void 0&&s.team===l.passTeam)continue;const d=DE(l,s.x,s.z,s.hull.size.z*le/2);d&&(s.x+=d.x,s.z+=d.z,s.speed*=.5)}}if(n.tick%30===0){for(const r of n.lavaPools)if(!(n.tick>=r.untilTick))for(const o of n.tanks){if(!o.alive||Math.hypot(o.x-r.x,o.z-r.z)>r.radius)continue;const a=[];for(let c=0;c<o.hull.size.z;c++)for(let l=0;l<o.hull.size.y;l++)for(let d=0;d<o.hull.size.x;d++)Xt(o.hull,d,l,c)&&a.push([d,l,c]);if(a.length)for(let c=0;c<ME&&a.length;c++){const l=a.splice(Math.floor(n.rng.next()*a.length),1)[0];Go(n,{g:o.hull,tank:o,part:"hull"},l,_E,t,null,"volcano")}}let s=0;for(const r of n.lavaPools)n.tick<r.untilTick&&(n.lavaPools[s++]=r);n.lavaPools.length=s}pb(n,t),vb(n,t),lb(n,t),ub(n,t),db(n),o0(n),n.mode==="tdm"&&xb(n);for(const s of n.events)s.kind==="blockDestroyed"&&s.by!==null&&mc(n,s.by)?Gu(n,s.by,Mo.block):s.kind==="kill"&&s.by!==null&&mc(n,s.by)&&Gu(n,s.by,s.what==="bomber"?Mo.bomber:Mo.missile);for(const s of n.tanks)if(s.human)for(;jT(n,s.id)>=qh(n,s.id);){const r=n.players.get(s.id);r&&r.lives++,s.id===0&&n.lives++,tb(n,s.id,qh(n,s.id)+1e4)}for(;n.rubble.length>e0;)n.rubble.shift(),n.rubbleRev++;n.phase==="play"&&n.tick>=n.matchTicks&&(n.phase="over",n.events.push({kind:"matchEnd"}))}const yb=5;function Sb(n){const e=n.toUpperCase();let t=2166136261;for(let i=0;i<e.length;i++)t^=e.charCodeAt(i),t=Math.imul(t,16777619);return t>>>0||42}const L2=[3800939,3531007,16755251,16739286,10320895,16769899,7077808,16743275],Eb=["missile","supertank","bomber","artillery"];function Ra(n){return typeof n!="number"||!Number.isFinite(n)?0:Math.max(-1,Math.min(1,n))}function cs(n){return n===!0}function D2(n){const e=Eb.includes(n.powerup)?n.powerup:void 0,t=n.artilleryAim,i=t&&Number.isFinite(t.x)&&Number.isFinite(t.z)?{x:t.x,z:t.z}:void 0,s=n.aimDir;let r;if(s&&s.every(o=>Number.isFinite(o))){const o=Math.hypot(s[0],s[1],s[2]);o>1e-4&&(r=[s[0]/o,s[1]/o,s[2]/o])}return{throttle:Ra(n.throttle),turn:Ra(n.turn),turretYaw:Ra(n.turretYaw),gunPitch:Ra(n.gunPitch),fire:cs(n.fire),firePressed:cs(n.firePressed),deploy:cs(n.deploy),deployPressed:cs(n.deployPressed),selfDestruct:cs(n.selfDestruct),powerup:e,artilleryAim:i,artilleryFire:cs(n.artilleryFire),artilleryCancel:cs(n.artilleryCancel),aiOrder:n.aiOrder==="follow"||n.aiOrder==="capture"||n.aiOrder==="defend"?n.aiOrder:void 0,aimDir:r}}const Tb=n=>{const e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]};class bb{shells=[];nextVolley;recent=[];explosions=0;constructor(e=Math.random){this.nextVolley=.15+e()*.35}get activeCount(){return this.shells.length}get recentEvents(){return this.recent}get explosionCount(){return this.explosions}clear(){this.shells=[],this.recent=[]}forceVolley(e=Math.random,t=0){this.spawnVolley(e,t)}update(e,t=Math.random,i=0){this.nextVolley-=e;const s=[],r=[];for(const o of this.shells)o.age+=e,o.pos[0]+=o.dir[0]*o.speed*e,o.pos[1]+=o.dir[1]*o.speed*e,o.pos[2]+=o.dir[2]*o.speed*e,s.push({kind:"tracer",pos:[...o.pos],dir:[...o.dir]}),o.age>=o.life?(this.explosions++,s.push({kind:"explosion",pos:[...o.pos]})):r.push(o);return this.shells=r,this.nextVolley<=0&&this.spawnVolley(t,i),this.recent=s,s}spawnVolley(e,t){const i=2+Math.floor(e()*2),s=t+(e()-.5)*1.2;for(let r=0;r<i;r++){const o=s+(e()-.5)*.3,a=700+e()*100,c=[Math.sin(o)*a,.6+e()*.8,Math.cos(o)*a],l=o+(e()-.5)*.35,d=a+(e()-.5)*80,f=[Math.sin(l)*d,160+e()*80,Math.cos(l)*d],u=Tb([f[0]-c[0],f[1]-c[1],f[2]-c[2]]),h=85+e()*35;this.shells.push({pos:c,dir:u,speed:h,age:0,life:.9+e()*.3})}this.nextVolley=.7+e()*1.1}}const $t=(n,e,t)=>n<e?e:n>t?t:n,Ab=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);class Rb{ctx=null;master=null;sfx=null;noiseBuffer=null;reverbSend=null;masterValue;sfxValue;hidden=!1;listener=null;localEngine=null;localTread=null;localServo=null;localRepair=null;volcano=null;storm=null;bomber=null;gateHum=null;enemyEngines=new Map;droneLoops=new Map;missileLoops=new Map;lastAt=new Map;blockPending={n:0,x:0,y:0,z:0,wood:0,metal:0,stone:0};chunkPending={n:0,x:0,y:0,z:0,wood:0,metal:0,stone:0};shellPrev=new Map;flybyDone=new Set;liveFences=new Map;fencesSeeded=!1;selfDestructBeep=0;hoverAt=0;duckUntil=0;constructor(e,t){this.masterValue=$t(e,0,1),this.sfxValue=$t(t,0,1)}get started(){return this.ctx!==null}unlock(){if(this.ctx){if(this.hidden)return;this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t;try{t=new e({latencyHint:"interactive"})}catch{return}this.ctx=t;const i=t.createGain(),s=t.createGain(),r=t.createDynamicsCompressor();r.threshold.value=-12,r.knee.value=8,r.ratio.value=12,r.attack.value=.003,r.release.value=.25,i.connect(r),r.connect(t.destination),s.connect(i),this.master=i,this.sfx=s;const o=Math.floor(t.sampleRate*2),a=t.createBuffer(1,o,t.sampleRate),c=a.getChannelData(0);for(let l=0;l<o;l++)c[l]=Math.random()*2-1;this.noiseBuffer=a,this.applyVolumes(),this.buildReverb(t),this.buildContinuousLoops(),t.state==="suspended"&&t.resume()}setVolumes(e,t){this.masterValue=$t(e,0,1),this.sfxValue=$t(t,0,1),this.applyVolumes()}setHidden(e){this.hidden=e,this.ctx&&(e?this.ctx.state==="running"&&this.ctx.suspend():this.ctx.state==="suspended"&&this.ctx.resume())}applyVolumes(){if(!this.ctx||!this.master||!this.sfx)return;const e=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.masterValue,e,.04),this.sfx.gain.setTargetAtTime(this.sfxValue,e,.04)}now(){return this.ctx?.currentTime??0}can(e,t){const i=this.now()*1e3,s=this.lastAt.get(e)??-1/0;return i-s<t?!1:(this.lastAt.set(e,i),!0)}buildReverb(e){if(!this.master)return;const i=Math.floor(e.sampleRate*1.5),s=e.createBuffer(2,i,e.sampleRate);for(let c=0;c<2;c++){const l=s.getChannelData(c);let d=0;for(let f=0;f<i;f++){const u=f/i,h=Math.random()*2-1;d=d*.55+h*.45,l[f]=d*Math.pow(1-u,2.6)*(c===0?.92:1)}}const r=e.createConvolver();r.buffer=s;const o=e.createGain();o.gain.value=.5;const a=e.createGain();a.gain.value=1,a.connect(r),r.connect(o),o.connect(this.master),this.reverbSend=a}distanceTo(e){const t=this.listener;return t?Math.hypot(e[0]-t.x,e[1]-t.y,e[2]-t.z):0}panner(e,t=12,i=260,s="HRTF"){const o=this.ctx.createPanner();return o.panningModel=s,o.distanceModel="inverse",o.refDistance=t,o.maxDistance=i,o.rolloffFactor=1.25,typeof o.positionX<"u"?(o.positionX.value=e[0],o.positionY.value=e[1],o.positionZ.value=e[2]):o.setPosition(e[0],e[1],e[2]),o}route(e,t={}){const i=this.ctx,s=this.sfx;if(!i||!s)return[];const r=[];let o=e,a=e;if(t.pos){if(t.air!==!1){const l=this.distanceTo(t.pos);if(l>14){const d=i.createBiquadFilter();d.type="lowpass",d.frequency.value=$t(17e3*Math.exp(-l/85),600,17e3),d.Q.value=.4,o.connect(d),o=d,r.push(d)}}const c=this.panner(t.pos,t.ref??12,t.max??260,t.model??"HRTF");if(t.coneDir){const l=t.coneDir;typeof c.orientationX<"u"?(c.orientationX.value=l[0],c.orientationY.value=l[1],c.orientationZ.value=l[2]):c.setOrientation(l[0],l[1],l[2]),c.coneInnerAngle=70,c.coneOuterAngle=165,c.coneOuterGain=.3}o.connect(c),c.connect(s),a=c,r.push(c)}else o.connect(s);if(t.reverb&&this.reverbSend){const c=i.createGain();c.gain.value=t.reverb,a.connect(c),c.connect(this.reverbSend),r.push(c)}return r}tone(e,t,i,s={}){const r=this.ctx;if(!r||i<=0||this.hidden||s.pos&&this.distanceTo(s.pos)>(s.max??260)*1.1)return;const o=r.currentTime,a=Math.max(.004,s.attack??.008),c=r.createOscillator();c.type=s.type??"sine",c.frequency.setValueAtTime(Math.max(20,e),o),s.endFreq!==void 0&&c.frequency.exponentialRampToValueAtTime(Math.max(20,s.endFreq),o+t);const l=r.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(i,o+a),l.gain.exponentialRampToValueAtTime(1e-4,o+t);let d=l;if(c.connect(l),s.filter){const u=r.createBiquadFilter();u.type=s.filter.type,u.frequency.value=s.filter.freq,u.Q.value=s.filter.q??.7,l.connect(u),d=u}const f=this.route(d,{pos:s.pos,ref:s.ref??12,max:s.max??260,air:s.air,coneDir:s.cone,reverb:s.reverb});c.start(o),c.stop(o+t+.03),c.onended=()=>{try{c.disconnect(),l.disconnect(),d.disconnect();for(const u of f)u.disconnect()}catch{}}}noiseBurst(e,t,i){const s=this.ctx,r=this.noiseBuffer;if(!s||!r||t<=0||this.hidden||i.pos&&this.distanceTo(i.pos)>(i.max??260)*1.1)return;const o=s.currentTime,a=s.createBufferSource();a.buffer=r,a.loop=!0;const c=s.createBiquadFilter();c.type=i.type??"lowpass",c.frequency.setValueAtTime(Math.max(40,i.freq),o),i.endFreq!==void 0&&c.frequency.exponentialRampToValueAtTime(Math.max(40,i.endFreq),o+e),c.Q.value=i.q??.8;const l=s.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(t,o+.006),l.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(c).connect(l);const d=this.route(l,{pos:i.pos,ref:i.ref??12,max:i.max??260,model:i.model??"HRTF",air:i.air,coneDir:i.cone,reverb:i.reverb});a.start(o),a.stop(o+e+.03),a.onended=()=>{try{a.disconnect(),c.disconnect(),l.disconnect();for(const f of d)f.disconnect()}catch{}}}buildContinuousLoops(){!this.ctx||!this.sfx||!this.noiseBuffer||(this.localEngine=this.createEngineLoop(),this.localTread=this.createNoiseLoop("bandpass",700,.8,0),this.localServo=this.createServoLoop(),this.localRepair=this.createServoLoop(160),this.volcano=this.createNoiseLoop("lowpass",95,.7,0),this.storm=this.createNoiseLoop("highpass",1300,.9,0),this.gateHum=this.createNoiseLoop("bandpass",105,12,0,[0,1.2,0]),this.setLoopGain(this.localEngine,0),this.setLoopGain(this.localTread,0),this.setLoopGain(this.localServo,0),this.setLoopGain(this.localRepair,0),this.setLoopGain(this.volcano,0),this.setLoopGain(this.storm,0),this.setLoopGain(this.gateHum,0))}createEngineLoop(e){const t=this.ctx,i=t.createOscillator();i.type="sawtooth",i.frequency.value=52;const s=t.createOscillator();s.type="triangle",s.frequency.value=79,s.detune.value=9;const r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=260,r.Q.value=.9;const o=t.createGain();o.gain.value=0,i.connect(r),s.connect(r),r.connect(o);let a;return e?(a=this.panner(e,9,110,"HRTF"),o.connect(a),a.connect(this.sfx)):o.connect(this.sfx),i.start(),s.start(),{a:i,b:s,filter:r,gain:o,panner:a}}createNoiseLoop(e,t,i,s,r){const o=this.ctx,a=o.createBufferSource();a.buffer=this.noiseBuffer,a.loop=!0;const c=o.createBiquadFilter();c.type=e,c.frequency.value=t,c.Q.value=i;const l=o.createGain();l.gain.value=s,a.connect(c).connect(l);let d;return r?(d=this.panner(r,10,100),l.connect(d),d.connect(this.sfx)):l.connect(this.sfx),a.start(),{source:a,filter:c,gain:l,panner:d}}createServoLoop(e=420){const t=this.ctx,i=t.createOscillator();i.type="triangle",i.frequency.value=e;const s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=e,s.Q.value=3;const r=t.createGain();return r.gain.value=0,i.connect(s).connect(r).connect(this.sfx),i.start(),{osc:i,filter:s,gain:r}}setLoopGain(e,t){!this.ctx||!e||e.gain.gain.setTargetAtTime(t,this.ctx.currentTime,.06)}createRotorLoop(e){const t=this.ctx,i=t.createOscillator();i.type="sawtooth",i.frequency.value=185;const s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=760,s.Q.value=1.7;const r=t.createGain();r.gain.value=.5;const o=t.createOscillator();o.type="square",o.frequency.value=21;const a=t.createGain();a.gain.value=.46,o.connect(a),a.connect(r.gain),i.connect(s),s.connect(r);const c=t.createGain();c.gain.value=0,r.connect(c);const l=this.panner(e,7,150);return c.connect(l),l.connect(this.sfx),i.start(),o.start(),{osc:i,lfo:o,lfoGain:a,filter:s,gain:c,panner:l}}killRotor(e){try{e.osc.stop(),e.lfo.stop(),e.osc.disconnect(),e.lfo.disconnect(),e.lfoGain.disconnect(),e.filter.disconnect(),e.gain.disconnect(),e.panner.disconnect()}catch{}}createMissileLoop(e){const t=this.ctx,i=t.createBufferSource();i.buffer=this.noiseBuffer,i.loop=!0;const s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=1100,s.Q.value=.9;const r=t.createOscillator();r.type="sawtooth",r.frequency.value=120;const o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=520,o.Q.value=1.1;const a=t.createGain();a.gain.value=0,i.connect(s).connect(a),r.connect(o).connect(a);const c=this.panner(e,14,220);return a.connect(c),c.connect(this.sfx),i.start(),r.start(),{noise:i,osc:r,noiseFilter:s,oscFilter:o,gain:a,panner:c,prevDist:0}}killMissile(e){try{e.noise.stop(),e.osc.stop(),e.noise.disconnect(),e.osc.disconnect(),e.noiseFilter.disconnect(),e.oscFilter.disconnect(),e.gain.disconnect(),e.panner.disconnect()}catch{}}setPannerPos(e,t,i=.03){const s=this.now();typeof e.positionX<"u"?(e.positionX.setTargetAtTime(t[0],s,i),e.positionY.setTargetAtTime(t[1],s,i),e.positionZ.setTargetAtTime(t[2],s,i)):e.setPosition(t[0],t[1],t[2])}killEngine(e){try{e.a.stop(),e.b.stop(),e.a.disconnect(),e.b.disconnect(),e.filter.disconnect(),e.gain.disconnect(),e.panner?.disconnect()}catch{}}updateListener(e){this.listener=e;const t=this.ctx;if(!t)return;const i=t.listener;if(typeof i.positionX<"u"){const s=t.currentTime;i.positionX.setTargetAtTime(e.x,s,.01),i.positionY.setTargetAtTime(e.y,s,.01),i.positionZ.setTargetAtTime(e.z,s,.01),i.forwardX.setTargetAtTime(e.fx,s,.01),i.forwardY.setTargetAtTime(e.fy,s,.01),i.forwardZ.setTargetAtTime(e.fz,s,.01),i.upX.setTargetAtTime(e.ux,s,.01),i.upY.setTargetAtTime(e.uy,s,.01),i.upZ.setTargetAtTime(e.uz,s,.01)}else i.setPosition(e.x,e.y,e.z),i.setOrientation(e.fx,e.fy,e.fz,e.ux,e.uy,e.uz)}update(e,t){if(!this.ctx)return;this.updateListener(t.listener);const{active:i,localAttached:s,local:r,command:o,world:a}=t,c=this.ctx.currentTime,l=$t(Math.abs(r.speed)/Math.max(8,r.stats.topSpeed),0,1),d=i&&s&&r.alive&&a.bomber?.playerControlled!==!0;if(this.flushBlocks(),this.flushChunks(),this.updateFences(a),this.updateShellFlybys(e,a,i),s&&i&&r.selfDestructTick!==null&&r.selfDestructTick!==void 0){const u=Math.max(0,Math.ceil((r.selfDestructTick-a.tick)/60));u>0&&u!==this.selfDestructBeep&&(this.selfDestructBeep=u,this.tone(520+(10-Math.min(10,u))*38,.09,.03,{type:"square"}))}else this.selfDestructBeep=0;if(this.localEngine){const u=$t(Math.abs(o.throttle),0,1),h=34+l*52+u*6;this.localEngine.a.frequency.setTargetAtTime(h,c,.08),this.localEngine.b.frequency.setTargetAtTime(h*1.5+2,c,.08),this.localEngine.filter.frequency.setTargetAtTime(180+l*520+u*220,c,.08),this.setLoopGain(this.localEngine,d?.018+l*.03+u*.01:0)}if(this.localTread){const u=$t(Math.abs(r.speed)/Math.max(8,r.stats.topSpeed),0,1),h=$t(Math.abs(o.turn),0,1);this.localTread.filter.frequency.setTargetAtTime(420+u*720,c,.08),this.setLoopGain(this.localTread,d?u*.018+h*.012:0)}if(this.localServo){const u=$t(Math.abs(o.turretYaw),0,1),h=$t(Math.abs(o.gunPitch),0,1);this.localServo.osc.frequency.setTargetAtTime(430+u*280+h*90,c,.04),this.localServo.filter.frequency.setTargetAtTime(500+u*380,c,.04),this.setLoopGain(this.localServo,d?u*.012+h*.007:0)}if(this.localRepair){const u=a.bases.find(m=>m.team===r.team),h=a.mode==="tdm"&&d&&!!u&&Math.hypot(r.x-u.repairX,r.z-u.repairZ)<=u.repairRadius;if(this.setLoopGain(this.localRepair,h?.012:0),h&&(this.localRepair.osc.frequency.setTargetAtTime(155,c,.2),this.can("repair",240))){const m=[u.repairX,.3,u.repairZ];this.noiseBurst(.06,.022,{type:"highpass",freq:2600,endFreq:1200,pos:m,ref:4,max:30,air:!1}),this.tone(980,.05,.012,{type:"sine",endFreq:1320,pos:m,ref:4,max:30,air:!1})}}const f=[];if(i)for(const u of a.tanks){if(!u.alive||u.stationary||s&&u.id===r.id)continue;const h=Ab(u,r);if(!(h>110))if(f.length<4)f.push({id:u.id,tank:u,dist:h});else{let m=0;for(let v=1;v<f.length;v++)f[v].dist>f[m].dist&&(m=v);h<f[m].dist&&(f[m]={id:u.id,tank:u,dist:h})}}for(const[u,h]of this.enemyEngines)f.some(m=>m.id===u)||(this.killEngine(h),this.enemyEngines.delete(u));for(const u of f){let h=this.enemyEngines.get(u.id);h||(h=this.createEngineLoop([u.tank.x,.8,u.tank.z]),this.enemyEngines.set(u.id,h)),h.panner&&(typeof h.panner.positionX<"u"?(h.panner.positionX.setTargetAtTime(u.tank.x,c,.03),h.panner.positionY.setTargetAtTime(.8,c,.03),h.panner.positionZ.setTargetAtTime(u.tank.z,c,.03)):h.panner.setPosition(u.tank.x,.8,u.tank.z));const m=$t(Math.abs(u.tank.speed)/Math.max(8,u.tank.stats.topSpeed),0,1);h.a.frequency.setTargetAtTime(36+m*50,c,.1),h.b.frequency.setTargetAtTime(60+m*72,c,.1),h.filter.frequency.setTargetAtTime(220+m*380,c,.1),this.setLoopGain(h,.022+m*.02)}if(this.updateDrones(i,a),this.updateMissiles(i,e,a),this.updateGateHum(i,a),a.bomber?.alive&&i){const u=a.bomber;this.bomber||(this.bomber=this.createMissileLoop([u.pos[0],u.pos[1],u.pos[2]])),this.setPannerPos(this.bomber.panner,u.pos);const h=Math.abs(u.speed);this.bomber.osc.frequency.setTargetAtTime(60+h*.85,c,.1),this.bomber.oscFilter.frequency.setTargetAtTime(380,c,.1),this.bomber.osc.detune.setTargetAtTime(0,c,.1),this.bomber.noiseFilter.frequency.setTargetAtTime(700+h*5,c,.1),this.bomber.noise.playbackRate.setTargetAtTime($t(.55+h/110,.55,1.4),c,.1),this.setLoopGain(this.bomber,u.playerControlled?.02:.038)}else this.bomber&&this.setLoopGain(this.bomber,0);if(this.volcano){const u=a.volcano.state,h=c<this.duckUntil?.45:1,m=u==="erupt"?.055:u==="rumble"?.03:u==="cooldown"?.012:.006;this.setLoopGain(this.volcano,i?m*h:0)}if(this.storm){const u=c<this.duckUntil?.45:1;this.setLoopGain(this.storm,i&&a.stormUntil>a.tick?.022*u:0)}}updateDrones(e,t){const i=this.listener;if(!i)return;const s=this.now(),r=[];if(e)for(const o of t.drones){if(!o.alive||!o.active)continue;const a=Math.hypot(o.x-i.x,o.y-i.y,o.z-i.z);if(!(a>130))if(r.length<3)r.push({id:o.id,x:o.x,y:o.y,z:o.z,dist:a});else{let c=0;for(let l=1;l<r.length;l++)r[l].dist>r[c].dist&&(c=l);a<r[c].dist&&(r[c]={id:o.id,x:o.x,y:o.y,z:o.z,dist:a})}}for(const[o,a]of this.droneLoops)r.some(c=>c.id===o)||(this.killRotor(a),this.droneLoops.delete(o));for(const o of r){let a=this.droneLoops.get(o.id);a||(a=this.createRotorLoop([o.x,o.y,o.z]),this.droneLoops.set(o.id,a)),this.setPannerPos(a.panner,[o.x,o.y,o.z]),a.osc.frequency.setTargetAtTime(168+o.id%6*7,s,.1),a.filter.frequency.setTargetAtTime(700+80/(1+o.dist*.02),s,.1),this.setLoopGain(a,.013)}}updateMissiles(e,t,i){const s=this.listener;if(!s)return;const r=this.now(),o=[];if(e)for(const a of i.missiles){if(!a.alive)continue;const c=Math.hypot(a.pos[0]-s.x,a.pos[1]-s.y,a.pos[2]-s.z);if(!(c>170))if(o.length<3)o.push({id:a.id,x:a.pos[0],y:a.pos[1],z:a.pos[2],speed:a.speed,dist:c});else{let l=0;for(let d=1;d<o.length;d++)o[d].dist>o[l].dist&&(l=d);c<o[l].dist&&(o[l]={id:a.id,x:a.pos[0],y:a.pos[1],z:a.pos[2],speed:a.speed,dist:c})}}for(const[a,c]of this.missileLoops)o.some(l=>l.id===a)||(this.killMissile(c),this.missileLoops.delete(a));for(const a of o){let c=this.missileLoops.get(a.id);c||(c=this.createMissileLoop([a.x,a.y,a.z]),c.prevDist=a.dist,this.missileLoops.set(a.id,c)),this.setPannerPos(c.panner,[a.x,a.y,a.z]);const l=(a.dist-c.prevDist)/Math.max(t,1/240);c.prevDist=a.dist;const d=$t(-l*4.5,-480,620);c.osc.detune.setTargetAtTime(d,r,.05),c.osc.frequency.setTargetAtTime(92+a.speed*1.1,r,.08),c.noise.playbackRate.setTargetAtTime($t(.65+a.speed/80,.65,1.7),r,.08),c.noiseFilter.frequency.setTargetAtTime(900+a.speed*7,r,.08),this.setLoopGain(c,.03)}}updateGateHum(e,t){const i=this.gateHum;if(!i?.panner)return;const s=this.listener;if(!s||!e){this.setLoopGain(i,0);return}let r=null;for(const o of t.fences){if(o.kind==="shield"||!Di(t,o))continue;const a=(o.ax+o.bx)/2,c=(o.az+o.bz)/2,l=Math.hypot(a-s.x,c-s.z);(!r||l<r.dist)&&(r={x:a,z:c,dist:l})}if(!r||r.dist>90){this.setLoopGain(i,0);return}this.setPannerPos(i.panner,[r.x,1.2,r.z]),i.filter.frequency.setTargetAtTime(96+(1-r.dist/90)*26,this.now(),.12),this.setLoopGain(i,this.now()<this.duckUntil?.009:.02)}updateFences(e){const t=new Set;for(const i of e.fences){t.add(i.id);const s=Di(e,i),r=this.liveFences.get(i.id);if(this.liveFences.set(i.id,s),!this.fencesSeeded)continue;const o=[(i.ax+i.bx)/2,1.2,(i.az+i.bz)/2];r===!0&&!s?this.fenceBreak(o,i.kind==="shield"):r===void 0&&s&&i.kind==="shield"&&this.shieldDeploy(o)}for(const i of this.liveFences.keys())t.has(i)||this.liveFences.delete(i);this.fencesSeeded=!0}updateShellFlybys(e,t,i){const s=this.listener,r=new Set;for(const o of t.shells){r.add(o.id);const a=this.shellPrev.get(o.id);if(this.shellPrev.set(o.id,[o.pos[0],o.pos[1],o.pos[2]]),!s||!i||!a||this.flybyDone.has(o.id))continue;const c=o.pos[0]-a[0],l=o.pos[1]-a[1],d=o.pos[2]-a[2],f=c*c+l*l+d*d;if(f<.01)continue;const u=$t(((s.x-a[0])*c+(s.y-a[1])*l+(s.z-a[2])*d)/f,0,1),h=a[0]+c*u,m=a[1]+l*u,v=a[2]+d*u,g=Math.hypot(h-s.x,m-s.y,v-s.z);g>3&&g<16&&(this.flybyDone.add(o.id),this.shellWhizz([h,m,v],g))}for(const o of this.shellPrev.keys())r.has(o)||this.shellPrev.delete(o);for(const o of this.flybyDone)r.has(o)||this.flybyDone.delete(o)}flushBlocks(){const e=this.blockPending;if(e.n===0||!this.can("crunch",40))return;const t=e.n,i=[e.x/t,e.y/t,e.z/t],s=Math.min(.15,.022+t*.006),r=e.wood/t,o=e.stone/t,a=e.metal/t;r>.2&&(this.noiseBurst(.11,s*(.65+r*.35),{type:"bandpass",freq:1050,endFreq:260,q:1.1,pos:i}),this.tone(128,.1,s*.35,{type:"triangle",endFreq:82,pos:i})),o>.2&&this.noiseBurst(.1,s*(.75+o*.25),{type:"lowpass",freq:680,endFreq:150,pos:i}),a>.2&&(this.noiseBurst(.08,s*(.55+a*.3),{type:"highpass",freq:2200,endFreq:650,pos:i}),this.tone(760+a*260,.13,s*.42,{type:"sine",endFreq:430,pos:i,reverb:.12})),e.n=0,e.x=0,e.y=0,e.z=0,e.wood=0,e.metal=0,e.stone=0}flushChunks(){const e=this.chunkPending;if(e.n===0||!this.can("chunk",110))return;const t=e.n,i=[e.x/t,e.y/t,e.z/t],s=Math.min(.13,.02+t*.009),r=e.wood/t,o=e.stone/t,a=e.metal/t;r>.2&&(this.noiseBurst(.35,s,{type:"bandpass",freq:620,endFreq:150,q:.8,pos:i,reverb:.2}),this.tone(112,.28,s*.4,{type:"triangle",endFreq:64,pos:i})),o>.2&&this.noiseBurst(.3,s*.9,{type:"lowpass",freq:420,endFreq:90,pos:i,reverb:.28}),a>.2&&(this.noiseBurst(.24,s*.8,{type:"bandpass",freq:1700,endFreq:480,q:1,pos:i,reverb:.2}),this.tone(640,.3,s*.35,{type:"sine",endFreq:260,pos:i})),e.n=0,e.x=0,e.y=0,e.z=0,e.wood=0,e.metal=0,e.stone=0}shellWhizz(e,t){const i=$t(1-t/16,0,1);this.noiseBurst(.12,.025+i*.07,{type:"highpass",freq:2800,endFreq:650,pos:e,ref:2.5,max:50,air:!1}),this.tone(1750,.11,.012+i*.02,{type:"sine",endFreq:880,pos:e,ref:2.5,max:50,air:!1})}fenceBreak(e,t){this.noiseBurst(.32,t?.07:.09,{type:"bandpass",freq:1700,endFreq:220,q:.9,pos:e,reverb:.28}),this.tone(t?280:150,.42,t?.055:.07,{type:"sawtooth",endFreq:42,pos:e,filter:{type:"lowpass",freq:700}}),t||this.noiseBurst(.8,.06,{type:"lowpass",freq:320,endFreq:60,pos:e,reverb:.35})}shieldDeploy(e){this.tone(130,.38,.045,{type:"sawtooth",endFreq:560,pos:e}),this.noiseBurst(.35,.035,{type:"bandpass",freq:500,endFreq:2400,q:.7,pos:e})}event(e,t,i,s,r=!0){if(this.ctx)switch(e.kind){case"fire":this.cannon(e.pos,r&&e.owner===t,e.dir);break;case"defenseFire":this.tone(1150,.045,.035,{type:"square",endFreq:720,pos:e.pos});break;case"defenseVolley":this.beepSequence([880,1040,1280],.035,.025);break;case"shellImpact":this.impact(e.pos,e.surface);break;case"tankHit":this.tankHit(e.pos,r&&e.id===t);break;case"blockDestroyed":{const o=this.blockPending;o.n++,o.x+=e.pos[0],o.y+=e.pos[1],o.z+=e.pos[2],e.material==="wood"?o.wood++:e.material==="stone"?o.stone++:o.metal++;break}case"explosion":this.explosion(e.pos,e.source,e.radius);break;case"tankKilled":this.explosion(e.pos,"tank",5),r&&e.id===t&&this.deathTone();break;case"selfDestructArmed":r&&e.id===t?this.warningBeeps(3):this.tone(620,.12,.03,{type:"square",pos:e.pos});break;case"kill":e.what==="missile"?(this.noiseBurst(.16,.07,{type:"highpass",freq:2600,endFreq:700,reverb:.2}),this.tone(150,.2,.05,{type:"sine",endFreq:48})):(this.noiseBurst(.5,.08,{type:"lowpass",freq:900,endFreq:120,reverb:.4}),this.tone(70,.55,.05,{type:"sine",endFreq:30}));break;case"scanPing":this.ping(e.pos,e.owner===void 0||r&&e.owner===t);break;case"bomberInbound":this.siren(e.pos);break;case"superSpawn":this.superHorn(e.pos);break;case"volcanoRumble":this.noiseBurst(2.2,.05,{freq:70,type:"lowpass",max:800,reverb:.5}),this.tone(33,2.4,.035,{endFreq:24,type:"sine",reverb:.4});break;case"volcanoErupt":this.explosion([0,3,0],"volcano",30),this.noiseBurst(3.5,.08,{freq:55,type:"lowpass",max:1e3,reverb:.7});break;case"ionStorm":this.stormBurst();break;case"meteorInbound":this.tone(1400,.7,.045,{endFreq:280,type:"sine",pos:e.pos,max:400,reverb:.25});break;case"missileLock":r&&e.targetId===t?this.warningBeeps(2):this.tone(980,.08,.018,{type:"square",pos:e.pos});break;case"matchEnd":s===i?this.cadence([392,523,659,784],.16,.09):s===null?this.cadence([330,294,247],.18,.07):this.cadence([330,277,220],.18,.07);break;case"bombTelegraph":this.tone(900,.6,.03,{endFreq:220,type:"sine",pos:e.pos,max:350,reverb:.15});break;case"powerupEarned":{const o=e.powerup==="artillery"?[440,554,659,880]:e.powerup==="supertank"?[220,330,440]:e.powerup==="bomber"?[330,392,494]:[392,523,659];this.cadence(o,.09,r&&e.owner===t?.07:.03);break}case"powerupUsed":(e.owner===void 0||r&&e.owner===t)&&(e.powerup==="missile"?this.missileLaunch([0,1,0]):e.powerup==="supertank"?this.superHorn([0,1,0]):e.powerup==="bomber"&&this.siren([0,10,0]));break;case"artilleryCalled":this.siren(e.pos);break;case"baseCaptured":this.cadence(e.team===i?[392,523,659,784]:[330,277,220],.18,.08);break;case"baseStageCaptured":this.cadence(e.team===i?[392,523,659]:[330,294,247],.12,.06);break;case"droneLaunched":this.tone(260,.18,.035,{type:"sawtooth",endFreq:520,pos:e.pos}),this.noiseBurst(.25,.025,{type:"bandpass",freq:900,endFreq:1800,pos:e.pos});break;case"droneKilled":this.noiseBurst(.12,.07,{type:"bandpass",freq:1400,endFreq:500,pos:e.pos}),this.tone(180,.22,.025,{type:"sawtooth",endFreq:60,pos:e.pos});break;case"aiOrder":e.team===i&&this.beepSequence(e.order==="defend"?[330,330]:[520,660],.06,.03);break;case"chunkDetached":{if(!e.pos)break;const o=this.chunkPending;o.n++,o.x+=e.pos[0],o.y+=e.pos[1],o.z+=e.pos[2],e.material==="wood"?o.wood++:e.material==="stone"?o.stone++:o.metal++;break}}}ui(e){if(this.ctx)switch(e){case"click":this.tone(760,.045,.025,{type:"square"});break;case"hover":{const t=this.now()*1e3;if(t-this.hoverAt<55)return;this.hoverAt=t,this.tone(1040,.025,.012,{type:"sine"});break}case"select":this.beepSequence([620,880],.04,.025);break;case"error":this.beepSequence([220,196],.09,.04);break;case"ready":this.beepSequence([520,660],.05,.025);break;case"countdown":this.tone(660,.08,.03,{type:"square"});break;case"start":this.cadence([392,523,659],.1,.05);break;case"win":this.cadence([392,523,659,784],.16,.08);break;case"lose":this.cadence([330,277,220],.18,.07);break;case"join":this.beepSequence([440,528,660],.045,.024);break;case"leave":this.beepSequence([440,370,294],.055,.02);break}}cannon(e,t,i){const s=t?void 0:e,r=t?void 0:i;this.noiseBurst(.13,t?.22:.09,{type:"lowpass",freq:2400,endFreq:500,pos:s,ref:18,cone:r,reverb:t?.12:.22}),this.tone(t?92:80,.18,t?.18:.07,{type:"sine",endFreq:42,pos:s,ref:18,cone:r}),this.noiseBurst(.035,t?.06:.025,{type:"highpass",freq:1800,pos:s,ref:18,cone:r})}impact(e,t){if(this.can("impact",22)){if(t==="fence"){this.noiseBurst(.1,.06,{type:"highpass",freq:3200,endFreq:900,pos:e,reverb:.15}),this.tone(1450,.12,.03,{type:"sawtooth",endFreq:420,pos:e});return}if(t==="tank"){this.noiseBurst(.06,.03,{type:"bandpass",freq:900,endFreq:260,pos:e});return}if(t==="structure"){this.noiseBurst(.09,.07,{type:"lowpass",freq:900,endFreq:220,pos:e}),this.tone(220,.08,.03,{endFreq:90,pos:e});return}this.noiseBurst(.08,.05,{type:"lowpass",freq:1100,endFreq:260,pos:e}),this.tone(150,.07,.02,{endFreq:70,pos:e})}}tankHit(e,t){if(!this.can("tankHit",55))return;const i=t?.16:.13;this.noiseBurst(.22,i,{type:"bandpass",freq:1900,endFreq:260,q:.9,pos:e,reverb:.22}),this.tone(t?72:82,.28,i*.9,{type:"sine",endFreq:32,pos:e,reverb:.18}),this.tone(430,.36,i*.42,{type:"triangle",endFreq:130,pos:e,filter:{type:"lowpass",freq:1500},reverb:.15}),this.noiseBurst(.1,i*.65,{type:"highpass",freq:2800,endFreq:900,pos:e}),this.noiseBurst(.35,i*.5,{type:"lowpass",freq:320,endFreq:55,pos:e,reverb:.25}),t&&this.tone(65,.5,.05,{type:"sawtooth",endFreq:30,pos:e,reverb:.2})}explosion(e,t,i){const s=t==="volcano"||t==="meteor"||t==="artillery"||t==="bomb"||t==="selfDestruct",r=t==="airburst"||t==="drone"||t==="caltrops",o=t==="mine",a=t==="caltrops"||t==="drone";s&&(this.duckUntil=Math.max(this.duckUntil,this.now()+1.2));const c=s?1.1:r?.22:.55,l=$t((s?.16:r?.07:.11)+i*.004,.05,.22);this.noiseBurst(c,l,{type:s?"lowpass":a?"highpass":"lowpass",freq:s?480:o?600:a?2600:1500,endFreq:s?60:o?90:a?700:180,pos:e,ref:s?22:14,max:s?500:280,reverb:s?.5:o?.12:.2}),this.tone(s?46:o?55:72,c*.9,l*.7,{type:"sine",endFreq:22,pos:e,ref:s?22:14,max:s?500:280,reverb:s?.4:0}),(t==="ammo"||t==="volcano")&&this.noiseBurst(c*1.2,l*.45,{type:"lowpass",freq:300,endFreq:80,pos:e,reverb:.35}),a&&this.noiseBurst(.18,l*.25,{type:"bandpass",freq:2200,endFreq:700,pos:e})}missileLaunch(e){this.noiseBurst(.45,.055,{type:"bandpass",freq:900,endFreq:240,pos:e,max:400,reverb:.2}),this.tone(160,.5,.035,{type:"sawtooth",endFreq:70,pos:e,max:400})}siren(e){const t=this.ctx;if(!t)return;const i=t.currentTime;for(let s=0;s<4;s++){const r=i+s*.18,o=t.createOscillator();o.type="square",o.frequency.value=s%2?660:440;const a=t.createGain();a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(.045,r+.01),a.gain.exponentialRampToValueAtTime(1e-4,r+.16),o.connect(a);const c=this.route(a,{pos:e,ref:10,max:300});o.start(r),o.stop(r+.17),o.onended=()=>{try{o.disconnect(),a.disconnect();for(const l of c)l.disconnect()}catch{}}}}superHorn(e){this.tone(70,.7,.07,{type:"sawtooth",endFreq:52,pos:e,filter:{type:"lowpass",freq:300},reverb:.25}),this.tone(105,.7,.045,{type:"triangle",endFreq:78,pos:e})}ping(e,t){this.tone(t?980:760,.12,t?.04:.025,{type:"sine",endFreq:560,pos:t?void 0:e})}warningBeeps(e){const t=Array.from({length:e},(i,s)=>s%2?760:620);this.beepSequence(t,.08,.035)}beepSequence(e,t,i){const s=this.ctx;if(!s)return;const r=s.currentTime;e.forEach((o,a)=>{const c=r+a*t,l=s.createOscillator(),d=s.createGain();l.type="square",l.frequency.value=o,d.gain.setValueAtTime(1e-4,c),d.gain.linearRampToValueAtTime(i,c+.006),d.gain.exponentialRampToValueAtTime(1e-4,c+t*.8),l.connect(d).connect(this.sfx),l.start(c),l.stop(c+t),l.onended=()=>{try{l.disconnect(),d.disconnect()}catch{}}})}cadence(e,t,i){const s=this.ctx;if(!s)return;const r=s.currentTime;e.forEach((o,a)=>{const c=r+a*t,l=s.createOscillator(),d=s.createGain();l.type=a===e.length-1?"sine":"triangle",l.frequency.value=o,d.gain.setValueAtTime(1e-4,c),d.gain.linearRampToValueAtTime(i,c+.008),d.gain.exponentialRampToValueAtTime(1e-4,c+t*1.6),l.connect(d).connect(this.sfx),l.start(c),l.stop(c+t*1.8),l.onended=()=>{try{l.disconnect(),d.disconnect()}catch{}}})}deathTone(){this.cadence([196,147,98],.22,.07),this.noiseBurst(.7,.08,{type:"lowpass",freq:260,endFreq:60})}stormBurst(){this.noiseBurst(.8,.035,{type:"highpass",freq:1500,endFreq:700}),this.tone(180,.6,.025,{type:"sawtooth",endFreq:90})}}function Cb(n,e){return new Rb(n,e)}const wb=[{d:[1,0,0],corners:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]},{d:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]},{d:[0,1,0],corners:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]},{d:[0,-1,0],corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{d:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{d:[0,0,-1],corners:[[0,0,0],[0,1,0],[1,1,0],[1,0,0]]}];function Bd(n,e,t="cells",i=!1){const s=[],r=new Map,o=le,a=p=>(p-n.size.x/2)*o,c=p=>p*o,l=p=>(p-n.size.z/2)*o,d=(p,E,y,M)=>[a(E+p[0]),c(y+p[1]),l(M+p[2])],f=128,u=f*f*f,h=(p,E,y)=>(p*f+E)*f+y;for(let p=e.z0;p<=e.z1;p++)for(let E=e.y0;E<=e.y1;E++)for(let y=e.x0;y<=e.x1;y++)if(Xt(n,y,E,p))for(const{d:M,corners:R}of wb){if(Xt(n,y+M[0],E+M[1],p+M[2]))continue;const C=R.map(P=>d(P,y,E,p));if(!i)for(const P of[0,1,2,0,2,3])s.push(...C[P]);for(let P=0;P<4;P++){const I=R[P],b=R[(P+1)%4];if(t==="silhouette"){const $=I[0]!==b[0]?0:I[1]!==b[1]?1:2,J=M[0]!==0?0:M[1]!==0?1:2,te=3-$-J,ye=[0,0,0];if(ye[te]=I[te]===1?1:-1,Xt(n,y+ye[0],E+ye[1],p+ye[2])&&!Xt(n,y+ye[0]+M[0],E+ye[1]+M[1],p+ye[2]+M[2]))continue}const T=y+I[0],z=E+I[1],O=p+I[2],w=y+b[0],L=E+b[1],G=p+b[2],V=h(T,z,O),ee=h(w,L,G),W=V<ee?V*u+ee:ee*u+V;r.has(W)||r.set(W,[a(T),c(z),l(O),a(w),c(L),l(G)])}}const m=new pt;m.setAttribute("position",new ct(s,3));const v=[];for(const p of r.values())v.push(...p);const g=new pt;return g.setAttribute("position",new ct(v,3)),{faces:m,edges:g}}function Gd(n,e="cells",t=!1){return Bd(n,{x0:0,y0:0,z0:0,x1:n.size.x-1,y1:n.size.y-1,z1:n.size.z-1},e,t)}const So=[200,140,90,50,30],Pb=So[0],Lb=4e3;function Db(n,e){const t=So.indexOf(n),i=t<0?0:t,s=Math.max(0,Math.min(So.length-1,i+(e?1:-1)));return So[s]}function Ib(n,e,t,i=200,s=38){const r=Math.cos(t),o=Math.sin(t);let a=(-n*r+e*o)*(s/i),c=-(n*o+e*r)*(s/i);const l=Math.hypot(a,c),d=l>s;return d&&(a*=s/l,c*=s/l),{x:a,y:c,clamped:d}}function jh(n,e){return{x:Math.sin(n)*e,y:-Math.cos(n)*e}}function Vd(n,e){return n+e}function Bi(n,e=0){return e-n}function zb(n,e,t=1200){const i=n-e;return i>=0&&i<t?i/t:null}function kb(n,e,t){return t-Math.atan2(n,e)}const Hn=58,G0=12,Jh=G0+Hn*2+18,Ub=62,Qh=[16729139,16723245,13840175,12986408,12000284];function Nb(n,e=255,t=!1){return"#"+(t?16723245:Qh[Math.abs(n)%Qh.length]).toString(16).padStart(6,"0")+Math.max(0,Math.min(255,e)).toString(16).padStart(2,"0")}function Fb(n){return n>1?`MISSILE LOCK ×${n}`:"MISSILE LOCK"}function Hb(n){return .35+.65*(.5+.5*Math.sin(n/120))}function Ob(n,e){return n&&e>0}function Bb(){const n=document.createElement("canvas");n.id="hud",document.body.append(n);const e=n.getContext("2d"),t=document.createElement("div");t.id="alerts",document.body.append(t);const i=document.createElement("button");i.id="self-destruct",i.type="button",i.textContent="SELF-DESTRUCT [B]",document.body.append(i);const s=()=>{n.width=window.innerWidth,n.height=window.innerHeight};s(),window.addEventListener("resize",s);function r(c){const l=document.createElement("div");for(l.className="alert",l.textContent=c,t.append(l),setTimeout(()=>l.remove(),4200);t.children.length>3;)t.firstChild?.remove()}function o(c,l,d,f,u){e.fillStyle=u,e.beginPath(),e.moveTo(c+Math.sin(d)*f,l-Math.cos(d)*f),e.lineTo(c+Math.sin(d+2.55)*f*.75,l-Math.cos(d+2.55)*f*.75),e.lineTo(c+Math.sin(d-2.55)*f*.75,l-Math.cos(d-2.55)*f*.75),e.closePath(),e.fill()}function a(c){const l=n.width,d=n.height;e.clearRect(0,0,l,d);const f=c.palette,u=f.hud,h=c.directorFree?0:Vd(c.heading,c.turretYaw);c.artilleryAim&&(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.shadowColor="#ffaa33",e.shadowBlur=12,e.fillText("ARTILLERY BOMBARD",l/2,40),e.font="bold 11px monospace",e.fillText("MOVE CURSOR · CLICK TO FIRE 4 SHELLS · ESC TO CANCEL",l/2,60),e.shadowBlur=0,e.textAlign="left");const m=l/2,v=G0+Hn;e.save(),e.beginPath(),e.arc(m,v,Hn+1,0,Math.PI*2),e.fillStyle="#000",e.fill(),e.restore(),e.strokeStyle=u+"aa",e.beginPath(),e.arc(m,v,Hn,0,Math.PI*2),e.stroke(),e.strokeStyle=u+"44",e.beginPath(),e.arc(m,v,Hn*30/c.radarRange,0,Math.PI*2),e.stroke();const g=Bi(h,h),p=jh(g,Hn);e.strokeStyle=u+"55",e.beginPath(),e.moveTo(m,v),e.lineTo(m+p.x,v+p.y),e.stroke();const E=(w,L)=>{const G=Ib(w-c.x,L-c.z,h,c.radarRange,Hn-3);return{x:m+G.x,y:v+G.y}},y=c.team===0?"#39ff6b":"#ff4433",M=c.team===0?"#ff4433":"#39ff6b";if(c.storm){e.fillStyle=u+"66";for(let w=0;w<60;w++){const L=Math.random()*Math.PI*2,G=Math.random()*Hn;e.fillRect(m+Math.sin(L)*G,v-Math.cos(L)*G,1.5,1.5)}}else{for(const w of c.bases){if(Math.hypot(w.x-c.x,w.z-c.z)>c.radarRange)continue;const L=E(w.x,w.z),G=w.team===c.team?y:M;e.fillStyle=G+"22",e.fillRect(L.x-4,L.y-4,8,8),e.strokeStyle=G+"cc",e.lineWidth=2,e.strokeRect(L.x-4,L.y-4,8,8)}for(const w of c.allies){const L=E(w.x,w.z),G=Bi(w.heading,h),V=Bi(w.heading+w.turretYaw,h);o(L.x,L.y,G,w.super?8.5:6,y),e.strokeStyle=y+"cc",e.beginPath(),e.moveTo(L.x,L.y),e.lineTo(L.x+Math.sin(V)*11,L.y-Math.cos(V)*11),e.stroke()}if(c.known)for(const[w,L]of c.known){const G=E(L.x,L.z),V=c.tick-L.tick,ee=L.source==="gunfire"||L.source==="ping"?Math.max(0,1-V/180):1,W=Math.floor(ee*255),$=c.superIds.has(w),J=c.contactColors.get(w),te=J!==void 0?`#${J.toString(16).padStart(6,"0")}${W.toString(16).padStart(2,"0")}`:Nb(w,W,$),ye=c.tankHeadings.get(w)??L.heading,ze=c.tankTurrets.get(w)??L.turretYaw??0;o(G.x,G.y,Bi(ye,h),$?8.5:6,te);const qe=Bi(ye+ze,h);e.strokeStyle=te,e.beginPath(),e.moveTo(G.x,G.y),e.lineTo(G.x+Math.sin(qe)*11,G.y-Math.cos(qe)*11),e.stroke()}e.fillStyle="#35e0ff";for(const w of c.scanners){const L=E(w.x,w.z);e.beginPath(),e.moveTo(L.x,L.y-6),e.lineTo(L.x+6,L.y),e.lineTo(L.x,L.y+6),e.lineTo(L.x-6,L.y),e.closePath(),e.fill()}if(c.scanPulses.length){e.save(),e.beginPath(),e.arc(m,v,Hn,0,Math.PI*2),e.clip(),e.lineWidth=2;for(const w of c.scanPulses){const L=E(w.x,w.z),G=Math.max(0,Math.min(1,w.progress));e.strokeStyle=`rgba(53,224,255,${(1-G).toFixed(3)})`,e.beginPath(),e.arc(L.x,L.y,5+G*26,0,Math.PI*2),e.stroke()}e.restore()}if(!c.directorFree){for(const w of c.mineBlips){const L=E(w.x,w.z);e.fillStyle=w.armed?f.worldCss:f.worldCss+"55",e.fillRect(L.x-2.5,L.y-2.5,5,5)}for(const w of c.caltropBlips){const L=E(w.x,w.z);e.strokeStyle=f.worldCss+"cc",e.strokeRect(L.x-3,L.y-3,6,6)}e.strokeStyle=f.worldCss+"bb",e.lineWidth=1.5;for(const w of c.shieldLines){const L=E(w.ax,w.az),G=E(w.bx,w.bz);e.beginPath(),e.moveTo(L.x,L.y),e.lineTo(G.x,G.y),e.stroke()}}for(const w of c.missiles){const L=E(w.x,w.z),G=(w.targeted?7+Math.sin(c.tick*.4)*2:5)*w.scale,V=w.owned?f.worldCss:"#ff4433";o(L.x,L.y,Bi(w.heading,h),G,V)}if(c.bomber&&c.bomberBlip){const w=E(c.bomber.x,c.bomber.z);o(w.x,w.y,Bi(c.bomber.heading,h),8,c.bomberRun?f.worldCss:"#ff4433")}}if(c.threatBearing){const w=c.threatBearing.angle,L=Hn-5,G=m+Math.sin(w)*L,V=v-Math.cos(w)*L,ee=Math.max(0,Math.min(1,c.threatBearing.progress)),W=ee<.55?1:Math.max(0,(1-ee)/.45),$=11+Math.sin(c.now/110)*2;o(G,V,w,$+4,`rgba(0,0,0,${(W*.75).toFixed(3)})`),o(G,V,w,$,`rgba(255,204,0,${W.toFixed(3)})`)}o(m,v,Bi(c.heading,h),8,f.worldCss);const R=jh(0,14);e.strokeStyle=f.worldCss,e.beginPath(),e.moveTo(m,v),e.lineTo(m+R.x,v+R.y),e.stroke(),e.font="13px monospace",e.textAlign="left",c.mode==="tdm"?(e.fillStyle="#39ff6b",e.fillText(`GREEN ${String(c.teamScores[0]).padStart(3,"0")}`,12,32),e.fillStyle="#ff4433",e.fillText(`RED ${String(c.teamScores[1]).padStart(3,"0")}`,12,52)):(e.fillStyle=u,e.fillText(`SCORE ${String(c.score).padStart(6,"0")}`,12,32),e.fillText(`LIVES ${c.lives}`,12,52));const C=Math.floor(c.secondsLeft/60),P=Math.floor(c.secondsLeft%60);e.textAlign="right",e.fillStyle=u,e.fillText(`T-${String(C).padStart(2,"0")}:${String(P).padStart(2,"0")}`,m-Hn-14,32),e.font="10px monospace",e.fillStyle=u+"99",e.fillText(`RADAR ${Math.round(c.radarRange)}M`,m-Hn-14,48),c.mode==="tdm"&&c.squadOrder&&(e.textAlign="left",e.fillStyle=y,e.fillText(`SQUAD · ${c.squadOrder==="follow"?"FOLLOW ME":c.squadOrder==="capture"?"CAPTURE POINT":"DEFEND BASE"}`,12,72)),e.textAlign="left";const I=c.mode==="tdm"?c.captures.filter(w=>w.progress>0||w.attackers>0):[];if(I.length){e.font="bold 11px monospace",e.textAlign="center";let w=Jh;for(const L of I){const G=L.baseTeam===c.team,V=L.attackers>0&&L.defenders>0,ee=V?"#ffaa33":G?M:y,W=G?V?"BASE CONTESTED":"BASE UNDER ATTACK":V?"ENEMY BASE CONTESTED":"ENEMY BASE";e.fillStyle=ee,e.fillText(`${W} · STAGE ${Math.min(L.stage+1,3)}/3 · ${Math.round(L.progress*100)}%`,l/2,w),e.fillStyle=ee+"33",e.fillRect(l/2-120,w+5,240,5),e.fillStyle=ee,e.fillRect(l/2-120,w+5,240*L.progress,5),w+=24}e.textAlign="left"}const b=`${Jh+I.length*24+8}px`;if(t.style.top!==b&&(t.style.top=b),c.alive&&!c.bomberRun&&!c.directorFree){const w=c.aim?Math.max(24,Math.min(l-24,c.aim.x*l)):l/2,L=c.aim?Math.max(24,Math.min(d-54,c.aim.y*d)):d/2;e.strokeStyle=f.worldCss+"cc",e.beginPath(),e.moveTo(w-10,L),e.lineTo(w-4,L),e.moveTo(w+4,L),e.lineTo(w+10,L),e.moveTo(w,L-10),e.lineTo(w,L-4),e.moveTo(w,L+4),e.lineTo(w,L+10),e.stroke(),e.strokeStyle=u+"aa",e.beginPath(),e.arc(w,L,15,-Math.PI/2,-Math.PI/2+Math.PI*2*c.cooldownFrac),e.stroke();const G=L-c.elevation*40;if(e.strokeStyle=f.worldCss+"88",e.beginPath(),e.moveTo(w-6,G),e.lineTo(w+6,G),e.stroke(),c.aim){const V=c.aim.moon?"MOON · 384,400 km":c.aim.hit?`${Math.round(c.aim.distance)}m`:"---";e.font="bold 11px monospace",e.textAlign="left",e.textBaseline="top";const ee=e.measureText(V).width;let W=w+20;W+ee>l-8&&(W=w-20-ee),e.fillStyle="rgba(0,0,0,0.6)",e.fillRect(W-2,L+14,ee+4,14),e.fillStyle=c.aim.moon?f.hud:f.worldCss+"dd",e.fillText(V,W,L+15),e.textBaseline="alphabetic",e.textAlign="left"}if(c.threatBearing){const V=Math.max(0,Math.min(1,c.threatBearing.progress)),ee=V<.55?1:Math.max(0,(1-V)/.45),W=c.threatBearing.angle,$=27,J=w+Math.sin(W)*$,te=L-Math.cos(W)*$,ye=w+Math.sin(W)*($-8),ze=L-Math.cos(W)*($-8),qe=Math.cos(W)*6,ke=Math.sin(W)*6;e.strokeStyle=`rgba(0,0,0,${(ee*.8).toFixed(3)})`,e.lineWidth=6,e.beginPath(),e.moveTo(ye+qe,ze+ke),e.lineTo(J,te),e.lineTo(ye-qe,ze-ke),e.stroke(),e.strokeStyle=`rgba(255,204,0,${ee.toFixed(3)})`,e.lineWidth=3,e.beginPath(),e.moveTo(ye+qe,ze+ke),e.lineTo(J,te),e.lineTo(ye-qe,ze-ke),e.stroke()}}if(c.deathcam){const w=Math.max(120,d*.24);e.font="bold 16px monospace",e.textAlign="center";const L=e.measureText(c.deathcam).width;e.fillStyle=u+"20",e.fillRect(l/2-L/2-16,w-22,L+32,32),e.fillStyle=u,e.fillText(c.deathcam,l/2,w),e.textAlign="left"}if(c.bomberRun){if(e.font="bold 18px monospace",e.textAlign="center",e.fillStyle="#ffaa33",e.fillText("BOMBER RUN",l/2,d*.28),c.bomberSecondsLeft!==null){const w=Math.max(0,Math.ceil(c.bomberSecondsLeft));e.font="bold 14px monospace",e.fillStyle=w<=5?"#ff4433":"#ffcc66",e.fillText(`CONTROL ${w}s`,l/2,d*.28+20)}e.font="11px monospace",e.fillStyle=u+"cc",e.fillText("W/S THROTTLE · A/D STEER · C CAMERA · SPACE BOMB",l/2,d*.28+38),e.textAlign="left"}if(c.alive&&c.missileLocks>0){const w=d*.82,L=Hb(c.now),G=Fb(c.missileLocks);e.font="bold 16px monospace",e.textAlign="center";const V=e.measureText(G).width;e.fillStyle=u+Math.floor(L*32).toString(16).padStart(2,"0"),e.fillRect(l/2-V/2-16,w-22,V+32,32),e.strokeStyle=u+Math.floor(L*220).toString(16).padStart(2,"0"),e.lineWidth=1.5,e.strokeRect(l/2-V/2-16,w-22,V+32,32),e.fillStyle=u+Math.floor(L*255).toString(16).padStart(2,"0"),e.fillText(G,l/2,w),e.textAlign="left"}if(c.alive&&Ob(c.pointDefense,c.missileLocks)){const w=.7+.3*(.5+.5*Math.sin(c.now/170));e.font="bold 12px monospace",e.textAlign="center",e.fillStyle="#ffaa33"+Math.floor(w*255).toString(16).padStart(2,"0"),e.fillText("POINT DEFENSE ACTIVE",l/2,d*.82+30),e.textAlign="left"}const T=d*.68,z=w=>{e.font="bold 13px monospace",e.textAlign="center";const L=e.measureText(w).width;e.fillStyle=u+"18",e.fillRect(l/2-L/2-12,T-19,L+24,28),e.fillStyle=u,e.fillText(w,l/2,T),e.textAlign="left"};if(c.spectator?z(c.respawnReady?`SPECTATING ${c.spectator.label} · ←/→ CYCLE · PRESS SPACE TO RESPAWN`:`SPECTATING ${c.spectator.label} · ←/→ CYCLE · RESPAWN ${Math.ceil(c.spectator.secondsLeft)}s`):c.respawnReady&&z("PRESS SPACE TO RESPAWN"),c.alive&&!c.bomberRun&&!c.directorFree&&c.status.drive<=0){const w=c.selfDestructSeconds!==null?`SELF-DESTRUCT ${Math.ceil(c.selfDestructSeconds)}s`:"SELF-DESTRUCT [B]";i.textContent!==w&&(i.textContent=w),i.style.display="block"}else i.style.display="none";if(c.alive&&!c.directorFree&&c.selfDestructSeconds!==null&&c.status.drive>0&&(e.font="bold 16px monospace",e.textAlign="center",e.fillStyle=u,e.fillText(`SELF-DESTRUCT ${Math.ceil(c.selfDestructSeconds)}s`,l/2,d-96),e.textAlign="left"),!c.directorFree){const w=[["HULL",c.status.hull],["CORE",c.status.core],["DRIVE",c.status.drive],["WEAPON",c.status.weapon]],L=50,G=78,V=c.mobile?62:d-78;e.font="10px monospace",w.forEach(([ee,W],$)=>{const J=V+$*14;e.fillStyle=u+"cc",e.fillText(ee,12,J+4),e.fillStyle=u+"22",e.fillRect(L,J-3,G,7),e.fillStyle=W<.35?u:f.worldCss,e.fillRect(L,J-3,G*W,7),e.strokeStyle=u+"77",e.strokeRect(L+.5,J-2.5,G-1,6),e.fillStyle=u+"cc",e.fillText(`${Math.round(W*100)}%`,L+G+7,J+4)})}if(!c.mobile&&!c.directorFree){e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=u+"cc",e.fillText(`STREAK ${c.streak}`,l-12,d-108);const w=[];if(c.powerups.missile&&w.push("1 MISSILE"),c.powerups.supertank&&w.push("2 SUPERTANK"),c.powerups.bomber&&w.push("3 BOMBER"),c.powerups.artillery&&w.push("4 ARTILLERY"),w.length&&(e.fillStyle="#ffaa33",e.fillText(w.join(" · "),l-12,d-94)),e.textAlign="left",c.ability){const L=c.ability.charges!==null,G=c.ability.charges??0,V=c.ability.cooldownFrac>=1&&(!L||G>0);e.font="bold 11px monospace",e.textAlign="right",e.fillStyle=V?u:u+"77";const ee=L&&G<=0?" · EMPTY":c.ability.cooldownFrac<1?` · ${c.ability.cooldownSeconds}s`:" · [E]",W=L?` ×${G}`:"";e.fillText(`${c.ability.code}${W}${ee}`,l-12,d-80),e.textAlign="left"}}c.repairing&&!c.directorFree&&(e.font="bold 11px monospace",e.textAlign="center",e.fillStyle="#39ff6b",e.fillText("REPAIR AREA",l/2,d-64),e.textAlign="left"),e.font="11px monospace",e.textAlign="right",c.killfeed.slice(-4).forEach((w,L)=>{const G=c.now-w.born,V=Math.max(0,1-G/6e3);e.fillStyle=u+Math.floor(V*220).toString(16).padStart(2,"0"),e.fillText(w.text,l-12,Ub+L*14)}),e.textAlign="left"}return{canvas:n,selfDestructButton:i,draw:a,alert:r}}function Gb(n,e){return(n?1:0)-(e?1:0)}function Vb(n,e){return(n?1:0)-(e?1:0)}function ep(n,e,t,i=3.2,s=9){const o=(e===0||n!==0&&Math.sign(e)!==Math.sign(n)?s:i)*Math.max(0,Math.min(t,.1));return n+Math.max(-o,Math.min(o,e-n))}const bn=new Set;let tp=!1,np=!1,ip=!1,sp=!1,Er=!1,Tr=!1,vs=null,br=null,kc=!1;const sn={throttle:0,turn:0,turretYaw:0,gunPitch:0};let xc=!1,vc=!1,to=0,no=0;const Wb=new Set(["KeyW","KeyA","KeyS","KeyD","KeyE","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space","Digit1","Digit2","Digit3","Digit4","KeyB","KeyF","KeyG","KeyH"]);function Xb(n){const e=n.target;e&&(e.tagName==="INPUT"||e.tagName==="SELECT"||e.tagName==="TEXTAREA")||Wb.has(n.code)&&(n.preventDefault(),bn.add(n.code),n.repeat||(n.code==="Space"?Er=!0:n.code==="KeyE"?Tr=!0:n.code==="Digit1"?vs="missile":n.code==="Digit2"?vs="supertank":n.code==="Digit3"?vs="bomber":n.code==="Digit4"?vs="artillery":n.code==="KeyB"?kc=!0:n.code==="KeyF"?br="follow":n.code==="KeyG"?br="capture":n.code==="KeyH"&&(br="defend")))}function qb(n){bn.delete(n.code)}function Yb(){bn.clear(),sn.throttle=0,sn.turn=0,sn.turretYaw=0,sn.gunPitch=0,xc=!1,vc=!1}function Ca(n){const e=t=>Math.max(-1,Math.min(1,t));n.throttle!==void 0&&(sn.throttle=e(n.throttle)),n.turn!==void 0&&(sn.turn=e(n.turn)),n.turretYaw!==void 0&&(sn.turretYaw=e(n.turretYaw)),n.gunPitch!==void 0&&(sn.gunPitch=e(n.gunPitch))}function wa(n,e){n==="fire"?(e&&!xc&&(Er=!0),xc=e):(e&&!vc&&(Tr=!0),vc=e)}function Kb(){window.addEventListener("keydown",Xb),window.addEventListener("keyup",qb),window.addEventListener("blur",Yb)}function $b(){kc=!0}function V0(n=1/60){const e=bi();e.throttle=(bn.has("KeyW")?1:0)-(bn.has("KeyS")?1:0),e.turn=Vb(bn.has("KeyA"),bn.has("KeyD"));const t=Gb(bn.has("ArrowLeft"),bn.has("ArrowRight")),i=(bn.has("ArrowUp")?1:0)-(bn.has("ArrowDown")?1:0);to=ep(to,t,n),no=ep(no,i,n),e.turretYaw=to,e.gunPitch=no,(sn.throttle!==0||sn.turn!==0||sn.turretYaw!==0||sn.gunPitch!==0)&&(e.throttle=sn.throttle,e.turn=sn.turn,e.turretYaw=sn.turretYaw,e.gunPitch=sn.gunPitch,to=e.turretYaw,no=e.gunPitch);const s=bn.has("Space")||xc;s&&!tp&&(Er=!0),tp=s,e.fire=s;const r=bn.has("KeyE")||vc;r&&!np&&(Tr=!0),np=r,e.deploy=r;const o=navigator.getGamepads?navigator.getGamepads():[];for(const a of o){if(!a)continue;const c=v=>Math.abs(v)>.15?v:0,l=c(a.axes[0]??0),d=c(a.axes[1]??0),f=c(a.axes[2]??0),u=c(a.axes[3]??0),h=!!a.buttons[0]?.pressed||!!a.buttons[7]?.pressed,m=!!a.buttons[2]?.pressed;if(h&&!ip&&(Er=!0),m&&!sp&&(Tr=!0),ip=h,sp=m,l||d||f||u||h||m){e.throttle=-d,e.turn=-l,e.turretYaw=-f,e.gunPitch=-u,to=e.turretYaw,no=e.gunPitch,e.fire=h,e.deploy=m;break}}return e.firePressed=Er,e.deployPressed=Tr,vs&&(e.powerup=vs),kc&&(e.selfDestruct=!0),br&&(e.aiOrder=br),e}function Ds(n){Er=!1,Tr=!1,vs=null,br=null,kc=!1,n&&(n.firePressed=!1,n.deployPressed=!1,n.powerup=void 0,n.selfDestruct=!1,n.aiOrder=void 0)}const Jn=[{id:"green",label:"P1 green",world:3800939,worldCss:"#39ff6b",dim:1931834,grid:668441,gridCenter:1002788,rubble:1931834,moon:10485696,hud:"#ff4433",hazard:[1,.35,.1],skyTop:198405,skyHorizon:726800,ground:593418,mountain:1055251,volcano:1445643},{id:"amber",label:"P3 amber",world:16756736,worldCss:"#ffb000",dim:9064960,grid:3350528,gridCenter:5058560,rubble:9064960,moon:16769184,hud:"#ffcc55",hazard:[1,.25,.1],skyTop:591362,skyHorizon:1642758,ground:1117189,mountain:2037514,volcano:2363657},{id:"cyan",label:"P4 cyan",world:3531007,worldCss:"#35e0ff",dim:1927802,grid:665651,gridCenter:997965,rubble:1927802,moon:10547455,hud:"#77ffff",hazard:[1,.35,.1],skyTop:132874,skyHorizon:596e3,ground:396818,mountain:858656,volcano:1904395},{id:"bw",label:"B&W",world:16777215,worldCss:"#ffffff",dim:10066329,grid:2236962,gridCenter:3355443,rubble:10066329,moon:16777215,hud:"#ffffff",hazard:[1,1,1],skyTop:263172,skyHorizon:1381653,ground:921102,mountain:1907997,volcano:1775381}];class Zb{object;max;pos;col;p;cursor=0;constructor(e=1024,t=!0){this.max=e,this.pos=new Float32Array(e*6),this.col=new Float32Array(e*6),this.p=new Float32Array(e*15);const i=new pt;i.setAttribute("position",new In(this.pos,3).setUsage(lf)),i.setAttribute("color",new In(this.col,3).setUsage(lf));const s=new vd({vertexColors:!0,blending:bo,depthWrite:!1,transparent:!0,fog:t});this.object=new Mm(i,s),this.object.frustumCulled=!1}spawn(e,t,i,s,r,o,a,c,l,d,f=.5,u=0,h=0,m=0){const v=this.cursor++%this.max*15,g=this.p;g[v]=e,g[v+1]=t,g[v+2]=i,g[v+3]=s,g[v+4]=r,g[v+5]=o,g[v+6]=a,g[v+7]=a,g[v+8]=f,g[v+9]=c,g[v+10]=l,g[v+11]=d,g[v+12]=u,g[v+13]=h,g[v+14]=m}update(e){const t=this.p;for(let i=0;i<this.max;i++){const s=i*15,r=i*6;if(t[s+6]<=0){this.pos[r]=this.pos[r+3]=0,this.pos[r+1]=this.pos[r+4]=-1e3,this.pos[r+2]=this.pos[r+5]=0,this.col[r]=this.col[r+1]=this.col[r+2]=0,this.col[r+3]=this.col[r+4]=this.col[r+5]=0;continue}t[s+6]-=e,t[s]+=t[s+3]*e,t[s+1]+=t[s+4]*e,t[s+2]+=t[s+5]*e;let o=t[s+12],a=t[s+13],c=t[s+14];o===0&&a===0&&c===0&&(o=t[s+3],a=t[s+4],c=t[s+5]);const l=Math.hypot(o,a,c)||1,d=t[s+8]/l;this.pos[r]=t[s],this.pos[r+1]=t[s+1],this.pos[r+2]=t[s+2],this.pos[r+3]=t[s]-o*d,this.pos[r+4]=t[s+1]-a*d,this.pos[r+5]=t[s+2]-c*d;const f=Math.max(t[s+6],0)/t[s+7];this.col[r]=this.col[r+3]=t[s+9]*f,this.col[r+1]=this.col[r+4]=t[s+10]*f,this.col[r+2]=this.col[r+5]=t[s+11]*f}this.object.geometry.attributes.position.needsUpdate=!0,this.object.geometry.attributes.color.needsUpdate=!0}}const ec={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Vo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const jb=new Em(-1,1,1,-1,0,1);class Jb extends pt{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}}const Qb=new Jb;class W0{constructor(e){this._mesh=new Nt(Qb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,jb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Wu extends Vo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof fn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ir.clone(e.uniforms),this.material=new fn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new W0(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class rp extends Vo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class eA extends Vo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class tA{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ie);this._width=i.width,this._height=i.height,t=new Dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:wi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Wu(ec),this.copyPass.material.blending=Ci,this.clock=new Mv}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}rp!==void 0&&(o instanceof rp?i=!0:o instanceof eA&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class nA extends Vo{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Je}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const iA={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Je(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ur extends Vo{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ie(e.x,e.y):new Ie(256,256),this.clearColor=new Je(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Dn(r,o,{type:wi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new Dn(r,o,{type:wi});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const u=new Dn(r,o,{type:wi});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}const a=iA;this.highPassUniforms=Ir.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new fn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Ie(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ir.clone(ec.uniforms),this.blendMaterial=new fn({uniforms:this.copyUniforms,vertexShader:ec.vertexShader,fragmentShader:ec.fragmentShader,blending:bo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Je,this._oldClearAlpha=1,this._basic=new Wn,this._fsQuad=new W0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ie(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Ur.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Ur.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new fn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ie(.5,.5)},direction:{value:new Ie(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new fn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ur.BlurDirectionX=new Ie(1,0);Ur.BlurDirectionY=new Ie(0,1);const sA={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Ie(1/1024,1/512)}},vertexShader:`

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

		}`},rA={uniforms:{tDiffuse:{value:null},tPrev:{value:null},uTime:{value:0},uRes:{value:new Ie(1,1)},uScan:{value:.2},uVignette:{value:.4},uBarrel:{value:.04},uPersist:{value:.4},uRoll:{value:.08},uSafe:{value:0}},vertexShader:`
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
  `};function oA(n,e,t){const i=n.getDrawingBufferSize(new Ie),s=new Dn(i.x,i.y,{type:ti,samples:8}),r=new tA(n,s);r.addPass(new nA(e,t));const o=new Ur(new Ie(i.x,i.y),.9,.5,0);r.addPass(o);const a=new Wu(sA);a.uniforms.resolution.value.set(1/i.x,1/i.y),r.addPass(a);const c=new Wu(rA);c.uniforms.uRes.value.set(i.x,i.y),r.addPass(c);let l=new kf(i.x,i.y);return c.uniforms.tPrev.value=l,{composer:r,bloom:o,crt:c,render(d){c.uniforms.uTime.value=d,r.render(),n.copyFramebufferToTexture(l)},resize(d,f){r.setSize(d,f);const u=n.getDrawingBufferSize(new Ie);c.uniforms.uRes.value.set(u.x,u.y),a.uniforms.resolution.value.set(1/u.x,1/u.y),l.dispose(),l=new kf(u.x,u.y),c.uniforms.tPrev.value=l}}}const op=1931834,ir=Math.PI*2,Xu=-350,qu=210,Yu=-520,X0=14;function aA(n){const e=($,J)=>new bv(400,80,$,J),t=new yd(900,32,16);t.setAttribute("color",new ct(new Float32Array(t.attributes.position.count*3),3));const i=new Wn({vertexColors:!0,side:hn,depthWrite:!1,depthTest:!1,fog:!1}),s=new Nt(t,i);s.renderOrder=-100,s.frustumCulled=!1,n.add(s);const r=($,J)=>{const te=t.attributes.position,ye=t.attributes.color,ze=new Je($),qe=new Je(J),ke=new Je;for(let Q=0;Q<te.count;Q++){const ie=Math.max(0,Math.min(1,te.getY(Q)/900));ke.copy(qe).lerp(ze,Math.pow(ie,.55)),ye.setXYZ(Q,ke.r,ke.g,ke.b)}ye.needsUpdate=!0};r(198405,726800);const o=new Wn({color:593418}),a=new Nt(new Ho(1600,1600),o);a.rotation.x=-Math.PI/2,a.position.y=-.06,a.renderOrder=-90,n.add(a);const c=[],l=256;for(let $=0;$<l;$++){const J=$/l*ir,te=14+22*Math.abs(Math.sin(J*3.1))+12*Math.abs(Math.sin(J*7.3+1.7))+6*Math.sin(J*13.7);c.push(Math.sin(J)*620,te,Math.cos(J)*620)}new pt().setAttribute("position",new ct(c,3));const f=[];for(let $=0;$<l;$++){const J=$*3,te=($+1)%l*3;f.push(c[J],c[J+1],c[J+2],c[te],c[te+1],c[te+2])}const u=ht(op,1.1,{fog:!1});n.add(en(f,u));const h=[];for(let $=0;$<l;$++){const J=$*3,te=($+1)%l*3;h.push(c[J],-2,c[J+2],c[te],-2,c[te+2],c[te],c[te+1],c[te+2],c[J],-2,c[J+2],c[te],c[te+1],c[te+2],c[J],c[J+1],c[J+2])}const m=new pt;m.setAttribute("position",new ct(h,3));const v=new Wn({color:1055251,side:dn,fog:!1}),g=new Nt(m,v);n.add(g);const p=.9,E=Math.sin(p)*620,y=Math.cos(p)*620,M=[[0,95],[22,64],[44,40],[64,24],[76,15]],R=10,C=[];for(const[$,J]of M)for(let te=0;te<R;te++){const ye=te/R*ir,ze=(te+1)/R*ir;C.push(E+Math.sin(ye)*J,$,y+Math.cos(ye)*J,E+Math.sin(ze)*J,$,y+Math.cos(ze)*J)}const P=[];for(let $=0;$<M.length-1;$++){const[J,te]=M[$],[ye,ze]=M[$+1];for(let qe=0;qe<R;qe++){const ke=qe/R*ir,Q=(qe+1)/R*ir,ie=[E+Math.sin(ke)*te,J,y+Math.cos(ke)*te],ve=[E+Math.sin(Q)*te,J,y+Math.cos(Q)*te],Fe=[E+Math.sin(Q)*ze,ye,y+Math.cos(Q)*ze],ge=[E+Math.sin(ke)*ze,ye,y+Math.cos(ke)*ze];P.push(...ie,...ve,...Fe,...ie,...Fe,...ge)}}for(let $=0;$<R;$++){const J=$/R*ir;for(let te=0;te<M.length-1;te++){const[ye,ze]=M[te],[qe,ke]=M[te+1];C.push(E+Math.sin(J)*ze,ye,y+Math.cos(J)*ze,E+Math.sin(J)*ke,qe,y+Math.cos(J)*ke)}}const I=new pt;I.setAttribute("position",new ct(P,3));const b=new Wn({color:1445643,side:dn,fog:!1});n.add(new Nt(I,b));const T=ht(op,1.2,{fog:!1});n.add(en(C,T));const z=new H(E,78,y),O=[],w=Xu,L=qu,G=Yu,V=X0;for(let $=0;$<=40;$++){const J=Math.PI*.25+$/40*Math.PI*1.5;O.push(w+Math.cos(J)*V,L+Math.sin(J)*V,G)}for(let $=40;$>=0;$--){const J=Math.PI*.25+$/40*Math.PI*1.5;O.push(w+6+Math.cos(J)*V*.92,L+Math.sin(J)*V*.92,G)}const ee=[];for(let $=0;$<O.length/3-1;$++){const J=$*3,te=J+3;ee.push(O[J],O[J+1],O[J+2],O[te],O[te+1],O[te+2])}const W=ht(10485696,1.2,{fog:!1});return n.add(en(ee,W)),{crater:z,mountainMat:u,mountainFaceMat:v,volcanoMat:T,volcanoFaceMat:b,moonMat:W,setSky:r,groundMat:o,makeGrid:e}}function cA(n){const e=[],t=[],i=le;for(const o of n){const a=o.x-i/2,c=o.x+i/2,l=0,d=i,f=o.z-i/2,u=o.z+i/2,h=[[a,l,f],[c,l,f],[c,l,u],[a,l,u],[a,d,f],[c,d,f],[c,d,u],[a,d,u]],m=[[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];for(const v of m)for(const g of[0,1,2,0,2,3])e.push(...h[v[g]]);for(let v=0;v<4;v++)t.push(...h[4+v],...h[4+(v+1)%4]);for(let v=0;v<4;v++)t.push(...h[v],...h[4+v])}const s=new pt;s.setAttribute("position",new ct(e,3));const r=new pt;return r.setAttribute("position",new ct(t,3)),{faces:s,edges:r}}function lA(n){const e=le/2;if(n.length>96){let s=1/0,r=1/0,o=1/0,a=-1/0,c=-1/0,l=-1/0;const d=[];for(const{off:h}of n){const m=Math.round(h[0]/le),v=Math.round(h[1]/le),g=Math.round(h[2]/le);d.push([m,v,g]),s=Math.min(s,m),a=Math.max(a,m),r=Math.min(r,v),c=Math.max(c,v),o=Math.min(o,g),l=Math.max(l,g)}const f=Ad({x:a-s+1,y:c-r+1,z:l-o+1});for(let h=0;h<n.length;h++){const[m,v,g]=d[h];ws(f,m-s,v-r,g-o,{type:n[h].type??"hull",hp:1})}const u=Gd(f,"silhouette",!0);return u.faces.dispose(),u.edges.translate((s-.5+f.size.x/2)*le,(r-.5)*le,(o-.5+f.size.z/2)*le),u.edges}const t=[];for(const{off:s}of n){const[r,o,a]=s,c=[[r-e,o-e,a-e],[r+e,o-e,a-e],[r+e,o-e,a+e],[r-e,o-e,a+e],[r-e,o+e,a-e],[r+e,o+e,a-e],[r+e,o+e,a+e],[r-e,o+e,a+e]],l=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];for(const[d,f]of l)t.push(...c[d],...c[f])}const i=new pt;return i.setAttribute("position",new ct(t,3)),i}const Xi={palette:0,bloom:.9,crt:.6,wireframe:!1,safe:!1,shake:!0,fov:60,res:1,map:"classic",mode:"ffa",ability:"mines",devMode:!1,director:!1,directorFirstPerson:!1,showUi:!0,startChase:!1,mouseAim:!1,mouseSens:1,hardMode:!1,volMaster:.8,volSfx:.8},q0="vectorzone-settings";function uA(n){const e={...Xi,...n??{}};return d1.includes(e.ability)||(e.ability=Xi.ability),wc.includes(e.ability)||(e.ability=Xi.ability),y0.includes(e.map)||(e.map=Xi.map),e.mode==="solo"&&(e.mode="ffa"),e.mode!=="ffa"&&e.mode!=="tdm"&&(e.mode="ffa"),Number.isFinite(e.mouseSens)||(e.mouseSens=Xi.mouseSens),e.mouseSens=Math.max(.4,Math.min(2,e.mouseSens)),typeof e.startChase!="boolean"&&(e.startChase=Xi.startChase),typeof e.hardMode!="boolean"&&(e.hardMode=n?.accurateAi===!0),e}function dA(){try{const n=localStorage.getItem(q0);return n?uA(JSON.parse(n)):{...Xi}}catch{return{...Xi}}}function Ar(n){try{localStorage.setItem(q0,JSON.stringify(n))}catch{}}function fA(n,e,t,i=!1){const s=document.createElement("div");s.id="panel";const r=()=>{Ar(n),t(n)},o=(T,z)=>{const O=document.createElement("label");O.className="row";const w=document.createElement("span");w.textContent=T,O.append(w,z),s.append(O)},a=document.createElement("button"),c=()=>{a.textContent=e[n.palette%e.length]};c(),a.onclick=()=>{n.palette=(n.palette+1)%e.length,c(),r()},o("phosphor",a);const l=document.createElement("input");l.type="checkbox",l.checked=n.wireframe,l.onchange=()=>{n.wireframe=l.checked,r()},o("wireframe",l);const d=document.createElement("input");d.type="checkbox",d.checked=n.safe,d.onchange=()=>{n.safe=d.checked,r()},o("safe mode",d);const f=document.createElement("input");f.type="range",f.min="0",f.max="2",f.step="0.1",f.value=String(n.bloom),f.oninput=()=>{n.bloom=Number(f.value),r()},o("bloom",f);const u=document.createElement("input");u.type="range",u.min="0",u.max="1",u.step="0.1",u.value=String(n.crt),u.oninput=()=>{n.crt=Number(u.value),r()},o("crt",u);const h=document.createElement("input");h.type="checkbox",h.checked=n.shake,h.onchange=()=>{n.shake=h.checked,r()},o("shake",h);const m=document.createElement("input");m.type="range",m.min="50",m.max="90",m.step="5",m.value=String(n.fov),m.oninput=()=>{n.fov=Number(m.value),r()},o("fov",m);const v=document.createElement("input");v.type="range",v.min="0.5",v.max="1",v.step="0.25",v.value=String(n.res),v.oninput=()=>{n.res=Number(v.value),r()},o("res",v);const g=document.createElement("button");g.type="button",g.id="setting-fullscreen";const p=()=>{g.textContent=document.fullscreenElement?"EXIT":"ENTER"};typeof document.documentElement.requestFullscreen!="function"?(g.textContent="N/A",g.disabled=!0):(g.onclick=()=>{if(document.fullscreenElement){document.exitFullscreen?.();return}document.documentElement.requestFullscreen?.({navigationUI:"hide"}).catch(()=>{})},document.addEventListener("fullscreenchange",p),p()),o("fullscreen",g);const E=document.createElement("input");if(E.type="checkbox",E.checked=n.devMode,E.onchange=()=>{n.devMode=E.checked,r()},o("dev mode",E),i){const T=document.createElement("input");T.type="checkbox",T.id="setting-director",T.checked=n.director,T.onchange=()=>{n.director=T.checked,r()},o("director cam",T);const z=document.createElement("input");z.type="checkbox",z.id="setting-director-first",z.checked=n.directorFirstPerson,z.onchange=()=>{n.directorFirstPerson=z.checked,r()},o("director 1P",z)}const y=document.createElement("input");y.type="checkbox",y.id="setting-ui",y.checked=n.showUi,y.onchange=()=>{n.showUi=y.checked,r()},o("ui",y);const M=document.createElement("input");M.type="checkbox",M.id="setting-mouse-aim",M.checked=n.mouseAim;const R=document.createElement("input");R.type="range",R.min="0.4",R.max="2",R.step="0.1",R.value=String(n.mouseSens),R.disabled=!n.mouseAim,R.oninput=()=>{n.mouseSens=Number(R.value),r()},M.onchange=()=>{n.mouseAim=M.checked,R.disabled=!n.mouseAim,r()},o("mouse aim (slower)",M),o("mouse sens",R);const C=document.createElement("input");C.type="checkbox",C.id="setting-start-chase",C.checked=n.startChase,C.onchange=()=>{n.startChase=C.checked,r()},o("start in chase",C);const P=document.createElement("input");P.type="checkbox",P.id="setting-hard-mode",P.checked=n.hardMode,P.onchange=()=>{n.hardMode=P.checked,r()},o("hard mode",P);const I=document.createElement("input");I.type="range",I.min="0",I.max="1",I.step="0.1",I.value=String(n.volMaster),I.oninput=()=>{n.volMaster=Number(I.value),r()},o("vol",I);const b=document.createElement("input");return b.type="range",b.min="0",b.max="1",b.step="0.1",b.value=String(n.volSfx),b.oninput=()=>{n.volSfx=Number(b.value),r()},o("sfx",b),s}function hA(n,e,t,i){const s=document.createElement("div");s.id="start-menu";const r=document.createElement("div");r.className="menu-panel",s.append(r);const o=document.createElement("h1");o.textContent="VECTORZONE";const a=document.createElement("p");a.className="menu-sub",a.textContent="V1.0 · SELECT MODE, MAP AND LOADOUT",r.append(o,a);const c=document.createElement("div");c.className="mode-row";const l=document.createElement("button");l.type="button",l.className="mode-card",l.textContent="FFA";const d=document.createElement("button");d.type="button",d.className="mode-card",d.textContent="TDM";const f=()=>{l.classList.toggle("active",n.mode==="ffa"),d.classList.toggle("active",n.mode==="tdm")};l.onclick=()=>{n.mode!=="ffa"&&(n.mode="ffa",e(n),f())},d.onclick=()=>{n.mode!=="tdm"&&(n.mode="tdm",e(n),f())},f(),c.append(l,d),r.append(c);const u=document.createElement("div");u.className="mode-row map-row";const h=new Map,m=()=>{for(const[be,ae]of h)ae.classList.toggle("active",n.map===be)};for(const be of y0){const ae=document.createElement("button");ae.type="button",ae.className="mode-card",ae.textContent=Bu[be].label,ae.onclick=()=>{n.map!==be&&(n.map=be,e(n),m())},h.set(be,ae),u.append(ae)}m(),r.append(u);const v=document.createElement("div");v.className="ability-grid";const g=new Map;for(const be of Om){const ae=wc.includes(be.id),x=document.createElement("button");x.type="button",x.className="ability-card",x.disabled=!ae;const D=document.createElement("strong");D.textContent=ae?be.code:`${be.code}·LOCK`;const F=document.createElement("span");F.textContent=be.label;const S=document.createElement("small");S.textContent=ae?be.description:`${be.description} Coming soon.`,x.append(D,F,S),x.onclick=()=>{if(ae){n.ability=be.id,e(n);for(const[_,U]of g)U.classList.toggle("selected",_===be.id)}},g.set(be.id,x),v.append(x)}r.append(v);const p=document.createElement("div");p.className="mp-block";const E=document.createElement("div");E.className="mp-head",E.textContent="ONLINE MULTIPLAYER · WEBRTC";const y=document.createElement("div");y.className="mp-row",y.style.gridTemplateColumns="1fr 1fr 0.7fr";const M=(be,ae,x,D=y)=>{const F=document.createElement("label"),S=document.createElement("span");S.textContent=be;const _=document.createElement("input");return _.type="text",_.value=ae,_.placeholder=x,_.spellcheck=!1,F.append(S,_),D.append(F),_};let R="PILOT";try{R=localStorage.getItem("vectorzone-mp-name")||R}catch{}const C=M("JOIN CODE","","ABCDE");C.maxLength=8;const P=M("NAME",R,"PILOT"),I=document.createElement("label"),b=document.createElement("span");b.textContent="PLAYERS";const T=document.createElement("select");for(let be=2;be<=8;be++){const ae=document.createElement("option");ae.value=String(be),ae.textContent=String(be),T.append(ae)}T.value="2",I.append(b,T),y.append(I);const z=document.createElement("div");z.className="mp-row",z.style.gridTemplateColumns="0.8fr 1.1fr 1.1fr";const O=(be,ae,x)=>{const D=document.createElement("label"),F=document.createElement("span");F.textContent=be;const S=document.createElement("select");for(const[_,U]of ae){const Y=document.createElement("option");Y.value=_,Y.textContent=U,S.append(Y)}return S.value=x,D.append(F,S),z.append(D),S},w=O("MODE",[["ffa","FFA"],["tdm","TDM"]],"ffa"),L=O("MAP",[["battleground","BATTLEGROUND"],["classic","FOREST"],["maze","MAZE"]],"battleground"),G=O("ABILITY",[["mines","MINES"],["caltrops","CALTROPS"],["scanner","SCANNER"],["shield","SHIELD"]],"mines");let V="",ee="",W="";try{V=localStorage.getItem("vectorzone-turn")||"",ee=localStorage.getItem("vectorzone-turn-user")||"",W=localStorage.getItem("vectorzone-turn-pass")||""}catch{}const $=document.createElement("details");$.className="mp-turn";const J=document.createElement("summary");J.textContent="TURN / RELAY (OPTIONAL)";const te=document.createElement("div");te.className="mp-row",te.style.gridTemplateColumns="1.4fr 0.8fr 0.8fr";const ye=M("TURN URL",V,"turns:turn.example.com:5349?transport=tcp",te),ze=M("USER",ee,"vz",te),qe=M("PASS",W,"secret",te),ke=document.createElement("p");ke.className="mp-note",ke.textContent="Self-hosted TURN is shared in the join link/QR. Leave blank to use the public dev relay.",$.append(J,te,ke);const Q=document.createElement("div");Q.className="mp-actions";const ie=document.createElement("button");ie.type="button",ie.className="mp-join",ie.textContent="HOST ONLINE";const ve=document.createElement("button");ve.type="button",ve.className="mp-join",ve.textContent="JOIN ONLINE";const Fe=()=>P.value.trim().slice(0,24)||"PILOT",ge=(be,ae)=>{const x=Fe();try{localStorage.setItem("vectorzone-mp-name",x)}catch{}const D=new URL(window.location.href);D.search="",D.searchParams.set("webrtc",be),D.searchParams.set("code",ae),D.searchParams.set("name",x),D.searchParams.set("players",T.value),D.searchParams.set("mode",w.value),D.searchParams.set("map",L.value),D.searchParams.set("ability",G.value);const F=ye.value.trim(),S=ze.value.trim(),_=qe.value;if(F&&S&&_){D.searchParams.set("turn",F),D.searchParams.set("turnUser",S),D.searchParams.set("turnPass",_);try{localStorage.setItem("vectorzone-turn",F),localStorage.setItem("vectorzone-turn-user",S),localStorage.setItem("vectorzone-turn-pass",_)}catch{}}return D.toString()};ie.onclick=()=>{const be="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let ae="";for(let x=0;x<5;x++)ae+=be[Math.floor(Math.random()*be.length)];window.location.assign(ge("host",ae))},ve.onclick=()=>{const be=C.value.trim().toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8);if(be.length<4){C.focus();return}window.location.assign(ge("join",be))},Q.append(ie,ve);const Ze=document.createElement("p");Ze.className="mp-note",Ze.textContent="Host keeps the tab open. WebRTC connects peers directly; some strict NATs still need a relay.",p.append(E,y,z,Q,Ze,$),r.append(p);const zt=document.createElement("p");zt.className="menu-hint",zt.textContent="WASD DRIVE · ARROWS AIM · SPACE FIRE · E DEPLOY",r.append(zt);const k=document.createElement("div");k.className="menu-footer";const gt=document.createElement("span");gt.textContent=`MODE: ${n.mode.toUpperCase()} · MAP: ${Bu[n.map].label}`;const Oe=document.createElement("button");Oe.type="button",Oe.id="start-match",Oe.textContent="START MATCH",Oe.onclick=t;const Ue=document.createElement("button");Ue.type="button",Ue.id="menu-options",Ue.textContent="OPTIONS",Ue.onclick=i;const Se=document.createElement("div");Se.className="menu-actions",Se.append(Ue,Oe),k.append(gt,Se),r.append(k);for(const[be,ae]of g)ae.classList.toggle("selected",be===n.ability);return s}function Nn(n,e,t){return n+(e-n)*t}function ap(n,e,t){const i=Math.atan2(Math.sin(e-n),Math.cos(e-n));return n+i*t}function pA(n){let e;return n.kind==="turret"?(e=Km(n.id,n.team,n.x,n.z,n.heading),e.dormant=!1):n.kind==="player"?e=dr(n.id,n.x,n.z,n.heading,n.team,!0):e=Ld(n.id,n.kind,n.x,n.z,n.heading,n.team,n.human),e.spawnTick=-1e3,e}function Cl(n,e){e.reset&&(n.size.x=e.reset.size[0],n.size.y=e.reset.size[1],n.size.z=e.reset.size[2],n.cells=e.reset.cells.map(t=>t?{type:t.type,hp:t.hp}:null),n.rev++)}function mA(n,e){if(e.kind==="tank"){const i=n.tanks.find(r=>r.id===e.id);if(!i)return;const s=e.part==="turret"?i.turret:i.hull;if(e.reset){Cl(s,e);return}for(const r of e.changes??[])s.cells[r.index]=r.remove?null:r.type?{type:r.type,hp:r.hp??1}:s.cells[r.index];s.rev++;return}let t=n.structures.find(i=>i.id===e.id);if(!t&&e.structure&&e.reset){const i={size:{x:1,y:1,z:1},cells:[],rev:0};Cl(i,e),t={id:e.id,kind:e.structure.kind,x:e.structure.x,z:e.structure.z,grid:i},n.structures.push(t);return}if(t){if(e.reset){Cl(t.grid,e);return}for(const i of e.changes??[])t.grid.cells[i.index]=i.remove?null:i.type?{type:i.type,hp:i.hp??1}:t.grid.cells[i.index];t.grid.rev++}}function gA(n,e,t={}){const i=t.previous??null,s=t.alpha??1,r=t.localTankId,o=i?new Map(i.tanks.map(u=>[u.id,u])):null;n.tick=e.tick,n.phase=e.phase,n.teamScores=[e.teamScores[0],e.teamScores[1]],n.matchWinner=e.matchWinner,n.stormUntil=e.stormUntil,n.volcano.state=e.volcanoState,n.captures=e.captures.map(u=>({...u}));const a=new Map,c=new Set;for(const u of e.tanks){c.add(u.id),a.set(u.id,u.kind);let h=n.tanks.find(E=>E.id===u.id);const m=h?h.mpKind:void 0,v=h!==void 0&&!h.alive&&u.alive;if(!h||m!==u.kind||v){h=pA(u),h.mpKind=u.kind,!u.human&&u.kind!=="player"&&n.brains.set(u.id,Dc(u.kind));const E=n.tanks.findIndex(y=>y.id===u.id);E>=0?n.tanks[E]=h:n.tanks.push(h)}const g=o?.get(u.id),p=g&&g.alive&&u.alive&&u.id!==r?s:1;h.x=g?Nn(g.x,u.x,p):u.x,h.z=g?Nn(g.z,u.z,p):u.z,h.heading=g?ap(g.heading,u.heading,p):u.heading,h.speed=u.speed,h.turretYaw=g?ap(g.turretYaw,u.turretYaw,p):u.turretYaw,h.gunPitch=g?Nn(g.gunPitch,u.gunPitch,p):u.gunPitch,h.alive=u.alive}n.tanks=n.tanks.filter(u=>c.has(u.id));const l=i?new Map(i.missiles.map(u=>[u.id,u])):null;n.missiles=e.missiles.map(u=>{const h=l?.get(u.id),m=h?Nn(h.x,u.x,s):u.x,v=h?Nn(h.y,u.y,s):u.y,g=h?Nn(h.z,u.z,s):u.z;return{id:u.id,pos:[m,v,g],dir:[u.dirX,u.dirY,u.dirZ],speed:0,age:0,maxAge:1e9,alive:!0,targetKind:u.targetKind,targetId:u.targetId,owner:u.owner,mode:u.mode,acquireRange:0,scale:u.scale,tracking:!1,turnRate:0,interceptTick:null,interceptorId:null,defenseShotsFired:0,nextDefenseShotTick:0,lastDefenseTick:0}});const d=i?new Map(i.shells.map(u=>[u.id,u])):null;n.shells=e.shells.map(u=>{const h=d?.get(u.id);return{id:u.id,owner:u.owner,pos:h?[Nn(h.x,u.x,s),Nn(h.y,u.y,s),Nn(h.z,u.z,s)]:[u.x,u.y,u.z],dir:[u.dirX,u.dirY,u.dirZ],budget:1,alive:!0}}),e.mines&&(n.mines=e.mines.map(u=>({id:u.id,owner:u.owner,x:u.x,z:u.z,armedTick:0,untilTick:u.untilTick,armed:u.armed}))),e.caltrops&&(n.caltrops=e.caltrops.map(u=>({id:u.id,owner:u.owner,x:u.x,z:u.z,radius:u.radius,untilTick:u.untilTick}))),n.fences=e.fences.map(u=>({id:u.id,owner:u.owner,ax:u.ax,az:u.az,bx:u.bx,bz:u.bz,pylonA:0,pylonB:0,height:u.height,kind:u.kind,charges:u.charges,untilTick:u.untilTick,passTeam:u.passTeam})),n.drones=e.drones.map(u=>({id:u.id,team:u.team,baseTeam:u.team,stage:0,x:u.x,y:u.y,z:u.z,dirX:u.dirX,dirZ:u.dirZ,hp:1,alive:u.alive,active:u.active,cooldown:0,angle:0,orbitDir:1,targetId:null})),n.telegraphs=e.telegraphs.map(u=>({x:u.x,z:u.z,impactTick:u.impactTick,radius:u.radius,kind:u.kind,ownerId:u.ownerId,sx:u.sx,sy:u.sy,sz:u.sz,startTick:u.startTick})),n.lavaPools=e.lavaPools.map(u=>({x:u.x,z:u.z,radius:u.radius,markerRadius:u.markerRadius,untilTick:u.untilTick}));const f=i?.bomber??null;n.bomber=e.bomber?{id:e.bomber.id,pos:f?.id===e.bomber.id?[Nn(f.x,e.bomber.x,s),Nn(f.y,e.bomber.y,s),Nn(f.z,e.bomber.z,s)]:[e.bomber.x,e.bomber.y,e.bomber.z],dir:[e.bomber.dirX,0,e.bomber.dirZ],speed:0,hp:1,alive:e.bomber.alive,nextBomb:1e9,targetId:0,owner:e.bomber.owner??void 0,playerControlled:e.bomber.playerControlled,runUntilTick:e.bomber.runUntilTick}:null,n.bomberAim=e.bomber&&e.bomber.aimX!==null&&e.bomber.aimZ!==null?{x:e.bomber.aimX,z:e.bomber.aimZ}:null;for(const u of e.players)u.ability?n.abilities.set(u.id,{...u.ability}):n.abilities.delete(u.id);for(const u of e.gridDeltas)mA(n,u);n.events=e.events,o0(n);for(const u of e.players)u.threat?n.threats.set(u.id,{tick:u.threat.tick,from:u.threat.from}):n.threats.delete(u.id),u.lastHitSource?n.lastHitSource.set(u.id,u.lastHitSource):n.lastHitSource.delete(u.id);return new Map(e.tanks.map(u=>[u.id,u.status]))}class I2{connected=!1;playerId=0;started=!1;lobby=null;latest=null;previous=null;latestAt=0;intervalMs=1e3/60;events=[];seq=0;lastSentAt=0;pendingCommand=null;onWelcome=null;onLobby=null;onStarted=null;onRematch=null;onRehost=null;onClose=null;onError=null;connectionInfo(){return Promise.resolve(null)}rematch(){}setReady(e){}rehost(e){}resetSession(){this.connected=!1,this.started=!1,this.lobby=null,this.latest=null,this.previous=null,this.events=[],this.pendingCommand=null,this.lastSentAt=0}receiveSnapshot(e){const t=performance.now();if(this.latest){const i=e.tick-this.latest.tick;i>0&&(this.intervalMs=Math.max(8,Math.min(200,i*1e3/60))),this.previous=this.latest}this.latest=e,this.latestAt=t,this.events.push(...e.events)}handleMessage(e){if(e.type==="welcome"){if(e.protocol!==yb){this.onError?.("PROTOCOL MISMATCH"),this.closeRaw();return}this.connected=!0,this.playerId=e.playerId,this.onWelcome?.(e.playerId)}else e.type==="lobby"?(this.lobby=e.lobby,this.onLobby?.(e.lobby)):e.type==="started"?(this.started=!0,this.onStarted?.()):e.type==="rematch"?this.onRematch?.():e.type==="rehost"?this.onRehost?.({mode:e.mode,map:e.map,ability:e.ability,players:e.players}):e.type==="snapshot"?this.receiveSnapshot(e.snapshot):e.type==="error"&&this.onError?.(e.message)}consume(){if(!this.latest)return null;const e=this.latest,t=this.events,i=this.previous?Math.max(0,Math.min(1,(performance.now()-this.latestAt)/this.intervalMs)):1;return this.events=[],{snapshot:e,previous:this.previous,alpha:i,events:t}}sendCommand(e){if(!this.connected)return;const t=this.pendingCommand,i={...e,firePressed:e.firePressed||t?.firePressed===!0,deployPressed:e.deployPressed||t?.deployPressed===!0,selfDestruct:e.selfDestruct||t?.selfDestruct===!0,artilleryFire:e.artilleryFire||t?.artilleryFire===!0,artilleryCancel:e.artilleryCancel||t?.artilleryCancel===!0,powerup:e.powerup??t?.powerup,aiOrder:e.aiOrder??t?.aiOrder};this.pendingCommand=i;const s=performance.now();s-this.lastSentAt<1e3/60||(this.lastSentAt=s,this.pendingCommand=null,this.seq++,this.sendRaw(JSON.stringify({type:"input",seq:this.seq,command:i})))}}function cp(n,e){return e<=0?0:Math.max(0,Math.min(1,n/e))}function xA(n){const e=hc(n);return{hull:cp(Gn(n.hull,"hull")+Gn(n.turret,"hull"),n.maxHp.hull),core:cp(Gn(n.hull,"core"),n.maxHp.core),drive:e.drive,weapon:e.weapon}}function Y0(n,e=0){return n.filter(t=>t.id!==e&&t.alive).sort((t,i)=>t.id-i.id)}function vA(n,e,t){if(n.length===0)return null;const i=n.findIndex(r=>r.id===e),s=i<0?0:(i+t+n.length)%n.length;return n[s].id}function _A(n,e){return e==="super"?"SUPERTANK":`LIGHT TANK ${n.id}`}function MA(n,e,t){if(t==="airburst")return 0;const i=Math.max(14,e*3.5);if(n>=i)return 0;const s=1-n/i;return Math.min(.85,s*(.25+e*.07))}function yA(n){return n<5?(1-n/5)*.18:0}const SA=900,EA=1400,TA=2200;function bA(n){return n.cause==="selfDestruct"||n.source==="selfDestruct"?n.by!==null?n.killerKind==="super"?`SUPERTANK AI-${n.by}`:`AI-${n.by}`:"SELF-DESTRUCT":n.source==="missile"?"MISSILE":n.source==="bomb"?"BOMBER":n.source==="volcano"?"VOLCANO":n.source==="meteor"?"METEOR":n.source==="artillery"?"ARTILLERY":n.source==="ammo"?"AMMO EXPLOSION":n.source==="mine"?"MINE":n.source==="caltrops"?"CALTROPS":n.source==="drone"?"BASE DRONE":n.by!==null?n.killerKind==="super"?`SUPERTANK AI-${n.by}`:`AI-${n.by}`:"THE ZONE"}function AA(n,e,t,i){return{stage:"explosion",startedAt:n,pos:[...e],killerId:t,bomberId:i}}function RA(n,e,t){const i=e-n.startedAt;if(n.stage==="explosion"){const s=n.killerId!==null&&t;if(i>=(s?SA:TA))return{...n,stage:s?"killer":"spectator",startedAt:e}}else if(n.stage==="killer"&&(!t||i>=EA))return{...n,stage:"spectator",startedAt:e};return n}const Wd=3800939,rt=new c1({antialias:!0});rt.setPixelRatio(Math.min(window.devicePixelRatio,2));rt.setSize(window.innerWidth,window.innerHeight);rt.info.autoReset=!1;document.body.appendChild(rt.domElement);const tt=new cv;tt.background=new Je(0);tt.fog=new xd(0,60,260);const po=tt.fog,Be=new Bn(60,window.innerWidth/window.innerHeight,.1,2e3),Pa=new H,La=new H,io=new H,dt={x:.5,y:.5,distance:0,hit:!1,moon:!1,active:!1,missFrames:0,moonFrames:0};function CA(n,e){const t=Xu-n[0],i=qu-n[1],s=Yu-n[2],r=t*e[0]+i*e[1]+s*e[2];if(r<=0)return!1;const o=n[0]+e[0]*r-Xu,a=n[1]+e[1]*r-qu,c=n[2]+e[2]*r-Yu,l=X0+5;return o*o+a*a+c*c<=l*l}const Eo=document.getElementById("stats"),Xd=new Wn({color:0,side:dn}),zo=ht(Wd,2.7),tc=ht(3800939,2.7),so=ht(16729139,2.7),wA=ht(1534772,2.4),PA=ht(8002070,2.4),K0=ht(Wd,1.6),$0=ht(Wd,2),LA=ht(16755251,2.8,{fog:!1}),DA=new Wn({color:16739115,fog:!1,depthWrite:!1}),IA=ht(16729139,2),zA=ht(3531007,2),Me=dA(),Zt=Cb(Me.volMaster,Me.volSfx),Pt=new URLSearchParams(window.location.search);let Uc=Pt.get("perf")==="1";const bt=Pt.get("demo")==="1"||Pt.get("ai")==="1",kA=Math.max(1,Math.min(10,Number(Pt.get("minutes")??5)||5)),UA=Math.round(kA*60*S0),NA=Pt.get("seed")?Math.abs(Math.floor(Number(Pt.get("seed"))||0))>>>0:11827170,Z0=n=>n==="maze"?"maze":n==="battleground"?"battleground":"classic",FA=Z0(Pt.get("map")),HA=Pt.get("mode")==="tdm"?"tdm":"ffa";bt&&(Me.map=FA,Me.mode=HA,Me.ability="mines",Me.director=!0,Me.directorFirstPerson=!1);const mi=Pt.get("webrtc"),Qn=(Pt.get("code")||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8),j0=!bt&&(mi==="host"||mi==="join")&&Qn.length>=4,ko=Qn||"LOBBY",_s=Pt.get("mode")==="tdm"?"tdm":"ffa",Ms=Math.max(2,Math.min(8,Number(Pt.get("players")??2)||2)),ys=Z0(Pt.get("map")),Da=Pt.get("ability"),Ss=Da==="scanner"||Da==="shield"||Da==="caltrops"?Da:"mines",lp=(Pt.get("turn")??"").split(",").map(n=>n.trim()).filter(Boolean),up=Pt.get("turnUser")??"",dp=Pt.get("turnPass")??"",OA=lp.length&&up&&dp?{urls:lp,username:up,credential:dp}:void 0,J0=Pt.get("seed")?Math.abs(Math.floor(Number(Pt.get("seed"))||0))>>>0:Sb(Qn||ko),BA=(Pt.get("name")||`PILOT ${Math.floor(Math.random()*900+100)}`).slice(0,24),GA=(()=>{try{const n="vectorzone-peer-token";let e=sessionStorage.getItem(n);return e||(e=crypto.randomUUID?.()??`${Date.now()}-${Math.random().toString(36).slice(2)}`,sessionStorage.setItem(n,e)),e}catch{return`${Date.now()}-${Math.random().toString(36).slice(2)}`}})(),N=j0?Rl(J0,ys,Ss,_s,{humanCount:Ms,ffaEdgeSpawns:_s==="ffa"}):bt?Rl(NA,Me.map,Me.ability,Me.mode,{humanCount:1,ffaEdgeSpawns:!0,matchTicks:UA}):Rl(11827170,Me.map,Me.ability,Me.mode,{denseForest:Me.map==="classic",ffaEdgeSpawns:!0});if(bt&&Me.mode==="ffa"){N.lives=999;const n=N.players.get(0);n&&(n.lives=999)}const fp=bt?Dc("slow"):null;let de=N.tanks[0],Ye=0,Xe=null,Fn=null,fs=null,ci=null,Ia=null,hp=new Set,ro=-1,ln=null,nc=!1,On=new Map,Ot=null,mo=0,pp=-1,_c=null,Ku=!1;const ar=new Map;function $u(n){return Gr(n,[0,le,n.turret.size.z/2*le+.15])}function VA(){if(!_c)return null;const n=$u(de),e={...de,..._c},t=$u(e);return[n[0]-t[0],n[1]-t[1],n[2]-t[2]]}let mp="",Rr=null,As="",oo="",Tn=null,Pn=null,Zu=null,ao=null,gp=0,wl=!1;function ju(n){Ot={x:n.x,z:n.z,heading:n.heading,speed:n.speed,turretYaw:n.turretYaw,gunPitch:n.gunPitch},mo=0}function Mc(n,e){return Math.atan2(Math.sin(n-e),Math.cos(n-e))}let Ki=1;const Ct={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},Gt={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},xp={x:0,z:0,heading:0,turretYaw:0,gunPitch:0},Ke={x:0,y:0,z:0},Kn=n=>n,xn=(n,e)=>n+(e-n)*Ki,vp=(n,e)=>n+Mc(e,n)*Ki;function WA(n){for(const e of n.tanks){if(!e.alive)continue;const t=Kn(e);t._px=e.x,t._pz=e.z,t._ph=e.heading,t._pt=e.turretYaw,t._pg=e.gunPitch}for(const e of n.shells){const t=Kn(e);t._px=e.pos[0],t._py=e.pos[1],t._pz=e.pos[2]}for(const e of n.defenseShots){const t=Kn(e);t._px=e.pos[0],t._py=e.pos[1],t._pz=e.pos[2]}for(const e of n.missiles){const t=Kn(e);t._px=e.pos[0],t._py=e.pos[1],t._pz=e.pos[2]}if(n.bomber){const e=Kn(n.bomber);e._px=n.bomber.pos[0],e._py=n.bomber.pos[1],e._pz=n.bomber.pos[2]}for(const e of n.drones){const t=Kn(e);t._px=e.x,t._py=e.y,t._pz=e.z}for(const e of n.chunks){const t=Kn(e);t._px=e.pos[0],t._py=e.pos[1],t._pz=e.pos[2],t._pa=e.angle}}function sr(n,e){const t=Kn(n);if(Xe||t._px===void 0||Ki>=1){e.x=n.x,e.z=n.z,e.heading=n.heading,e.turretYaw=n.turretYaw,e.gunPitch=n.gunPitch;return}e.x=xn(t._px,n.x),e.z=xn(t._pz,n.z),e.heading=vp(t._ph,n.heading),e.turretYaw=vp(t._pt,n.turretYaw),e.gunPitch=xn(t._pg,n.gunPitch)}function co(n,e){const t=Kn(n);if(Xe||t._px===void 0||Ki>=1){e.x=n.pos[0],e.y=n.pos[1],e.z=n.pos[2];return}e.x=xn(t._px,n.pos[0]),e.y=xn(t._py,n.pos[1]),e.z=xn(t._pz,n.pos[2])}function XA(n,e){if(!e.alive){ju(e);return}const t=e.x-n.x,i=e.z-n.z,s=Math.hypot(t,i),r=Mc(e.heading,n.heading),o=Mc(e.turretYaw,n.turretYaw),a=e.gunPitch-n.gunPitch;if(s>5||Math.abs(r)>1.2){ju(e);return}(s>.6||Math.abs(r)>.3)&&(n.x+=t*.35,n.z+=i*.35,n.heading+=r*.35,n.speed+=(e.speed-n.speed)*.35),Math.abs(o)>.25&&(n.turretYaw+=o*.35),Math.abs(a)>.15&&(n.gunPitch+=a*.35)}function Q0(){if(!ci)return;if(Ku){ci.textContent="RECONNECTING…",ro=-1;return}if(!fs){ci.textContent="CONNECTING…",ro=-1;return}if(fs.countdownEndsAt){const t=Math.max(0,fs.countdownEndsAt-Date.now()),i=Math.ceil(t/1e3);i>0&&i<=3&&i!==ro&&(ro=i,Zt.ui("countdown")),ci.textContent=t>0?`STARTING IN ${(t/1e3).toFixed(1)}S`:"STARTING…";return}ro=-1;const n=fs.players.length;if(n<2){ci.textContent="WAITING FOR PLAYERS";return}const e=fs.ready.length;ci.textContent=e<n?`${e} / ${n} READY`:"READY"}async function qA(){const n=`webrtc|${Qn}|${Ms}|${ys}|${Ss}`;if(mp===n&&Rr){Tn&&(Tn.src=Rr);return}if(oo!==n){oo=n,Tn&&(Tn.classList.add("mp-qr-loading"),Tn.alt="BUILDING QR…");try{const e=new URL(window.location.href);e.search="",e.searchParams.set("webrtc","join"),e.searchParams.set("code",Qn),e.searchParams.set("players",String(Ms)),e.searchParams.set("mode",_s),e.searchParams.set("map",ys),e.searchParams.set("ability",Ss);for(const s of["turn","turnUser","turnPass","relay"]){const r=Pt.get(s);r&&e.searchParams.set(s,r)}As=e.toString(),Zu&&(Zu.value=As);const{renderJoinQr:t}=await $p(async()=>{const{renderJoinQr:s}=await import("./qr-BPPBriOl.js");return{renderJoinQr:s}},[],import.meta.url),i=t(As);if(oo!==n)return;mp=n,Rr=i,Tn&&(Tn.src=i,Tn.alt=`JOIN ${Qn}`,Tn.classList.remove("mp-qr-loading")),Pn&&(Pn.textContent=`SCAN TO JOIN · ${Qn}`)}catch{Pn&&(Pn.textContent="QR UNAVAILABLE"),Tn&&(Tn.classList.remove("mp-qr-loading"),Tn.alt="QR UNAVAILABLE")}finally{oo===n&&(oo="")}}}async function YA(){if(!Rr)return;try{if(navigator.clipboard?.write&&typeof ClipboardItem<"u"){const e=await(await fetch(Rr)).blob();await navigator.clipboard.write([new ClipboardItem({"image/png":e})]),Pn&&(Pn.textContent="QR IMAGE COPIED");return}}catch{}const n=document.createElement("a");n.href=Rr,n.download=`vectorzone-${ko}.png`,n.click(),Pn&&(Pn.textContent="QR IMAGE DOWNLOADED")}async function KA(){if(As)try{await navigator.clipboard.writeText(As),Pn&&(Pn.textContent="JOIN LINK COPIED")}catch{Pn&&(Pn.textContent=As)}}function $A(){if(!ln)return;const n=[...On.values()].sort((s,r)=>r.score-s.score||r.kills-s.kills||s.id-r.id);ln.replaceChildren();const e=document.createElement("h2");e.textContent=`FFA ROOM ${ko}`;const t=document.createElement("div");t.className="mp-score-head",t.textContent="PLAYER · SCORE · K / D · STREAK · PWR";const i=document.createElement("ol");i.className="mp-score-list";for(const s of n){const r=document.createElement("li"),o=document.createElement("i");o.style.background=`#${s.color.toString(16).padStart(6,"0")}`;const a=document.createElement("span");a.className="mp-score-name",a.textContent=s.id===Ye?`${s.name} (YOU)`:s.name;const c=document.createElement("span");c.textContent=String(s.score).padStart(6,"0");const l=document.createElement("span");l.textContent=`${s.kills} / ${s.deaths}`;const d=document.createElement("span");d.textContent=s.streak>0?`x${s.streak}`:"—";const f=document.createElement("span");f.className="mp-score-tokens";const u=[s.powerups.missile&&"M",s.powerups.supertank&&"S",s.powerups.bomber&&"B",s.powerups.artillery&&"A"].filter(Boolean).join("");f.textContent=u||"—",r.append(o,a,c,l,d,f),i.append(r)}ln.append(e,t,i)}let _p=new Map,ai=null,Mp=null,ut=null,ic=null;function hr(n,e=zo,t="silhouette"){const i=Gd(n,t),s=new Nt(i.faces,Xd),r=_o(i.edges,e),o=new ms;return o.add(s,r),{group:o,mesh:s,lines:r,rev:n.rev,grid:n,edgeStyle:t}}const Rs=[];let Nr=1/0;function za(n,e,t=""){if(n.rev===e.rev&&n.grid===e||Nr<=0)return;const i=performance.now(),s=Gd(e,n.edgeStyle);n.mesh.geometry.dispose(),n.lines.geometry.dispose(),n.mesh.geometry=s.faces,Td(n.lines,s.edges),n.rev=e.rev,n.grid=e,Nc++,Nr-=performance.now()-i,Uc&&(Rs.push({label:t,size:[e.size.x,e.size.y,e.size.z],ms:performance.now()-i,t:i}),Rs.length>300&&Rs.shift())}function ZA(n){const e={x0:0,y0:0,z0:0,x1:n.x-1,y1:n.y-1,z1:n.z-1},t=Math.max(n.x,n.y,n.z);if(t<24)return[e];const i=Math.floor(t/2),s={...e},r={...e};return n.x===t?(s.x1=i-1,r.x0=i):n.y===t?(s.y1=i-1,r.y0=i):(s.z1=i-1,r.z0=i),[s,r]}function eg(n,e){let t=2166136261,i=!1;const s=n.size.x,r=n.size.y;for(let o=e.z0;o<=e.z1;o++)for(let a=e.y0;a<=e.y1;a++){const c=a*s+o*s*r;for(let l=e.x0;l<=e.x1;l++){const d=c+l;n.cells[d]&&(i=!0,t=Math.imul(t^d+1,16777619))}}return{sig:t|0,hasCells:i}}function jA(n,e,t,i){const s=Bd(n,e,i),r=new Nt(s.faces,Xd),o=_o(s.edges,t),a=new ms;a.add(r,o);const c=eg(n,e);return a.visible=c.hasCells,{group:a,mesh:r,lines:o,bounds:e,sig:c.sig,edgeStyle:i}}function tg(n,e,t=!1,i="cells"){const s=new ms,r={x0:0,y0:0,z0:0,x1:n.size.x-1,y1:n.size.y-1,z1:n.size.z-1},o=(t?[r]:ZA(n.size)).map(a=>{const c=jA(n,a,e,i);return s.add(c.group),c});return{group:s,chunks:o,rev:n.rev,grid:n}}function JA(n,e,t){Nc++,Uc&&(Rs.push({label:n,size:[e.x1-e.x0+1,e.y1-e.y0+1,e.z1-e.z0+1],ms:performance.now()-t,t}),Rs.length>300&&Rs.shift())}function QA(n,e,t){if(Nr<=0)return;const i=performance.now(),s=Bd(e,n.bounds,n.edgeStyle);n.mesh.geometry.dispose(),n.lines.geometry.dispose(),n.mesh.geometry=s.faces,Td(n.lines,s.edges),Nr-=performance.now()-i,JA(t,n.bounds,i)}function e2(n,e,t){if(!(n.rev===e.rev&&n.grid===e)){for(const i of n.chunks){if(Nr<=0)return;const s=eg(e,i.bounds);i.group.visible=s.hasCells,s.sig!==i.sig&&(QA(i,e,t),i.sig=s.sig)}n.rev=e.rev,n.grid=e}}const yc=N.mode==="tdm"?tc:zo,pr=hr(de.hull,yc),gn=hr(de.turret,yc),yp=new Map;function Sp(n){let e=yp.get(n);return e||(e=ht(n,2.4),yp.set(n,e)),e}gn.group.position.set(de.turretPivot.x,de.turretPivot.y,de.turretPivot.z);gn.group.rotation.order="YXZ";pr.group.add(gn.group);tt.add(pr.group);let Nc=0;const Ju=new Map,ng=n=>n==="depot"?IA:n==="scan"||n==="beacon"?zA:K0,ig=n=>n==="rocks"?"cells":"silhouette";for(const n of N.structures){const e=tg(n.grid,ng(n.kind),n.indestructible===!0,ig(n.kind));e.group.position.set(n.x,0,n.z),tt.add(e.group),Ju.set(n.id,e)}const sg=new Wn({color:0,side:dn}),qd=ht(1931834,1.2);let Sc=new Nt(new pt,sg),Ec=en(new Float32Array(6),qd);Sc.frustumCulled=!1;Ec.frustumCulled=!1;tt.add(Sc,Ec);let Ep=-1,Tp=0;const ka=new Map,bp=ht(3800939,1.4,{transparent:!0,opacity:.4}),Ap=ht(16755251,2),t2=(()=>{const n=[],e=[0,.8,0],t=[[.62,.1,0],[0,.1,.62],[-.62,.1,0],[0,.1,-.62]];for(const i of t)n.push(e[0],e[1],e[2],i[0],i[1],i[2]);for(let i=0;i<t.length;i++){const s=t[i],r=t[(i+1)%t.length];n.push(s[0],s[1],s[2],r[0],r[1],r[2])}return new Float32Array(n)})(),Ua=new Map,Pl=new Map,Rp=ht(3800939,1.2,{transparent:!0,opacity:.6}),Cp=ht(3531007,1.5,{transparent:!0,opacity:.55}),rg=ht(16726831,3.6,{transparent:!0,opacity:.8}),og=new Wn({color:16726831,transparent:!0,opacity:.12,side:dn,depthWrite:!1,fog:!1}),Qu=en(new Float32Array(6),rg),mr=new Nt(new pt,og);mr.frustumCulled=!1;tt.add(Qu,mr);let wp="",Ll=0;const ag=ht(16758861,2,{transparent:!0,opacity:.85,fog:!1}),cg=new Wn({color:16758861,transparent:!0,opacity:.02,side:dn,depthWrite:!1,fog:!1}),ed=en(new Float32Array(6),ag),gr=new Nt(new pt,cg);gr.frustumCulled=!1;tt.add(ed,gr);let Pp="";const Lp=n=>{const e=Math.sin(n*12.9898)*43758.5453;return e-Math.floor(e)},n2=ht(3800939,2.2,{transparent:!0,opacity:.5,fog:!1}),i2=ht(16729139,2.2,{transparent:!0,opacity:.5,fog:!1}),s2=ht(3800939,1.6,{transparent:!0,opacity:.3,fog:!1}),r2=ht(16729139,1.6,{transparent:!0,opacity:.3,fog:!1});for(const n of N.bases){const e=[];for(const r of n.stages){const o=r.radius;for(let a=0;a<48;a++){const c=a/48*Math.PI*2,l=(a+1)/48*Math.PI*2;e.push(r.x+Math.sin(c)*o,.08,r.z+Math.cos(c)*o,r.x+Math.sin(l)*o,.08,r.z+Math.cos(l)*o)}}const t=n.stages[n.stages.length-1];e.push(t.x,.08,t.z,t.x,12,t.z),e.push(t.x-1,12,t.z,t.x+1,12,t.z),e.push(t.x,12,t.z-1,t.x,12,t.z+1),tt.add(en(new Float32Array(e),n.team===0?n2:i2));const i=[],s=n.repairRadius;for(let r=0;r<32;r++){const o=r/32*Math.PI*2,a=(r+1)/32*Math.PI*2;i.push(n.repairX+Math.sin(o)*s,.07,n.repairZ+Math.cos(o)*s,n.repairX+Math.sin(a)*s,.07,n.repairZ+Math.cos(a)*s)}i.push(n.repairX-1.4,.09,n.repairZ,n.repairX+1.4,.09,n.repairZ,n.repairX,.09,n.repairZ-1.4,n.repairX,.09,n.repairZ+1.4),tt.add(en(new Float32Array(i),n.team===0?s2:r2))}let En=0;const Gi=new Float32Array(432),lg=ht(3531007,1.1,{transparent:!0,opacity:.5,fog:!1}),Tc=en(Gi,lg);Tc.visible=!1;tt.add(Tc);let Dl=0;const go=new Map,Na=new Map,Fa=new Map,o2=new Float32Array([-1.4,0,0,1.4,0,0,0,0,-1.4,0,0,1.4,-1.4,0,.8,0,.5,1.4,1.4,0,.8,0,.5,1.4,0,0,0,0,1,0]);let Si=null;const a2=(()=>{const n=[];for(let t=0;t<24;t++){const i=t/24*Math.PI*2,s=(t+1)/24*Math.PI*2;n.push(Math.sin(i)*2,0,Math.cos(i)*2,Math.sin(s)*2,0,Math.cos(s)*2)}return n.push(-2.8,0,0,2.8,0,0,0,0,-2.8,0,0,2.8),new Float32Array(n)})(),c2=ht(16729139,2.4,{transparent:!0,opacity:.9,fog:!1}),xr=en(a2,c2);xr.visible=!1;tt.add(xr);const l2=new Float32Array([-.35,.15,0,.35,.15,0,0,.15,-.35,0,.15,.35,0,.55,0,0,-.85,0]),u2=ht(16755251,2.2,{fog:!1}),Ha=new Map,d2=bs+Io,f2=340,h2=(()=>{const n=[],e=(t,i,s,r)=>{for(let o=0;o<r;o++){const a=o/r*Math.PI*2,c=(o+1)/r*Math.PI*2;n.push(t+Math.sin(a)*s,0,i+Math.cos(a)*s,t+Math.sin(c)*s,0,i+Math.cos(c)*s)}};e(0,0,d2,48);for(let t=0;t<4;t++){const i=t/4*Math.PI*2;e(Math.sin(i)*bs,Math.cos(i)*bs,Io,20)}return n.push(-3,0,0,3,0,0,0,0,-3,0,0,3),new Float32Array(n)})(),ug=ht(16755251,2.2,{transparent:!0,opacity:.9,fog:!1}),vr=en(h2,ug);vr.visible=!1;tt.add(vr);const Cn={x:0,y:0,has:!1,click:!1,cancel:!1};rt.domElement.addEventListener("pointermove",n=>{Cn.x=n.clientX/window.innerWidth*2-1,Cn.y=-(n.clientY/window.innerHeight)*2+1,Cn.has=!0});rt.domElement.addEventListener("pointerdown",n=>{n.button===0&&(Cn.click=!0)});window.addEventListener("keydown",n=>{n.code==="Escape"&&(Cn.cancel=!0)});let Il=!1;const Dp=new yv,Ip=new Ie,p2=new Wi(new H(0,1,0),0),zl=new H;let Uo=!1;window.addEventListener("keydown",n=>{n.code==="KeyX"&&(Uo=!Uo)});const zp=new Float32Array(4096),bc=en(new Float32Array(6),ht(16729139,1,{transparent:!0,opacity:.7}));bc.visible=!1;tt.add(bc);const dg=ht(1931834,.9,{transparent:!0,opacity:.5}),Ht=new Float32Array(18),sc=en(Ht,dg);tt.add(sc);const Tt=Bb();Tt.selfDestructButton.addEventListener("click",$b);let kp=-1e9;const rr=[];let Up=!1;const Vi=[],Np=Math.ceil(Lb/1e3*60);function fg(){if(!de.alive)return null;const n=N.threats.get(Ye);if(!n||n.from===Ye)return null;const e=N.tick-n.tick;if(e<0||e>Np)return null;const t=N.lastHitSource.get(Ye);if(t!=="shell"&&t!=="missile"&&t!=="bomb")return null;const i=N.tanks.find(a=>a.id===n.from),s=N.awareness.get(Ye)?.get(n.from),r=i?.x??s?.x,o=i?.z??s?.z;return r===void 0||o===void 0?null:{angle:kb(r-de.x,o-de.z,Vd(de.heading,de.turretYaw)),progress:e/Np}}const hg="vectorzone-scores";function m2(){try{return JSON.parse(localStorage.getItem(hg)??"[]")}catch{return[]}}function g2(){const n=Jn[Me.palette%Jn.length],e=document.createElement("div");if(e.id="gameover",Xe&&N.mode==="tdm"){const r=N.teamScores[0],o=N.teamScores[1],a=N.matchWinner!==null,c=a?N.matchWinner:r>o?0:o>r?1:-1;e.style.color=c===1?"#ff4433":"#39ff6b";const l=document.createElement("h1");l.textContent=a?`${c===0?"GREEN":"RED"} CAPTURED ${c===0?"RED":"GREEN"} BASE`:c===0?"GREEN TEAM WINS":c===1?"RED TEAM WINS":"DRAW";const d=document.createElement("p");if(d.className="final",d.textContent=`GREEN ${r} · RED ${o}`,e.append(l,d),mi==="host"){const f=document.createElement("button");f.type="button",f.textContent="REMATCH",f.onclick=()=>Xe?.rematch(),e.append(f)}else{const f=document.createElement("p");f.className="hint",f.textContent="WAITING FOR HOST TO REMATCH",e.append(f)}document.body.append(e);return}if(Xe){const r=[...On.values()].sort((l,d)=>d.score-l.score||d.kills-l.kills||l.id-d.id),o=document.createElement("h1");o.textContent="MATCH COMPLETE",e.append(o);const a=document.createElement("table"),c=document.createElement("tr");for(const l of["PLAYER","SCORE","K / D","STREAK"]){const d=document.createElement("th");d.textContent=l,c.append(d)}a.append(c);for(const l of r){const d=document.createElement("tr");l.id===Ye&&(d.className="me");const f=document.createElement("td");f.textContent=l.id===Ye?`${l.name} (YOU)`:l.name;const u=document.createElement("td");u.textContent=String(l.score).padStart(6,"0");const h=document.createElement("td");h.textContent=`${l.kills} / ${l.deaths}`;const m=document.createElement("td");m.textContent=l.streak>0?`x${l.streak}`:"—",d.append(f,u,h,m),a.append(d)}if(e.append(a),mi==="host"){const l=document.createElement("button");l.type="button",l.textContent="REMATCH",l.onclick=()=>Xe?.rematch(),e.append(l)}else{const l=document.createElement("p");l.className="hint",l.textContent="WAITING FOR HOST TO REMATCH",e.append(l)}document.body.append(e);return}if(N.mode==="tdm"){const r=N.teamScores[0],o=N.teamScores[1],a=N.matchWinner!==null,c=a?N.matchWinner:r>o?0:o>r?1:-1;e.style.color=c===1?"#ff4433":"#39ff6b";const l=a?`${c===0?"GREEN":"RED"} CAPTURED ${c===0?"RED":"GREEN"} BASE`:c===0?"GREEN TEAM WINS":c===1?"RED TEAM WINS":"DRAW";e.innerHTML=`<h1>${l}</h1><p class="final"><span style="color:#39ff6b">GREEN ${r}</span> · <span style="color:#ff4433">RED ${o}</span></p><p class="hint">PRESS R TO RESTART</p>`,document.body.append(e);return}const t=m2();t.push({score:N.score,date:new Date().toISOString().slice(0,10)}),t.sort((r,o)=>o.score-r.score);const i=t.slice(0,5);try{localStorage.setItem(hg,JSON.stringify(i))}catch{}e.style.color=n.hud;const s=N.lives<=0?"GAME OVER":"MATCH COMPLETE";e.innerHTML=`<h1>${s}</h1><p class="final">SCORE ${String(N.score).padStart(6,"0")}</p><table><tr><th>#</th><th>SCORE</th><th>DATE</th></tr>`+i.map((r,o)=>`<tr${r.score===N.score&&r.date===new Date().toISOString().slice(0,10)?' class="me"':""}><td>${o+1}</td><td>${String(r.score).padStart(6,"0")}</td><td>${r.date}</td></tr>`).join("")+'</table><p class="hint">PRESS R TO RESTART</p>',document.body.append(e)}window.addEventListener("keydown",n=>{n.code!=="KeyR"||N.phase!=="over"||(Xe?mi==="host"&&Xe.rematch():location.reload())});function x2(){const n=[0,0,2.2,0,0,-1.6,0,0,2.2,-.45,0,1.2,0,0,2.2,.45,0,1.2,0,0,2.2,0,.45,1.2,0,0,2.2,0,-.45,1.2,-.45,0,1.2,-.9,0,.2,.45,0,1.2,.9,0,.2,0,.45,1.2,0,.9,.2,0,-.45,1.2,0,-.9,.2,-.9,0,.2,-.9,0,-.7,.9,0,.2,.9,0,-.7,0,.9,.2,0,.9,-.7,0,-.9,.2,0,-.9,-.7,0,0,-1.6,0,0,-2.6],e=new pt;return e.setAttribute("position",new ct(n,3)),e}const pg=new Md(.28,1.4,4);pg.rotateX(Math.PI/2);function v2(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d");e.clearRect(0,0,64,64),e.strokeStyle="#ffaa33",e.lineWidth=5,e.beginPath(),e.moveTo(32,5),e.lineTo(59,32),e.lineTo(32,59),e.lineTo(5,32),e.closePath(),e.stroke(),e.fillStyle="#fff3c4",e.fillRect(27,27,10,10);const t=new pv(n);return t.colorSpace=Rn,t}const _2=new xm({map:v2(),transparent:!0,fog:!1,depthWrite:!1,blending:bo});function M2(){const n=[0,0,-2.4,0,0,2.4,0,.25,1.5,0,.25,2.1,-3.2,0,.2,3.2,0,.2,-3.2,0,.2,-3.2,.3,0,3.2,0,.2,3.2,.3,0,-1.2,0,-2.1,1.2,0,-2.1,0,0,-2.2,0,.9,-2.3,0,.9,-2.3,0,.5,-1.7],e=new pt;return e.setAttribute("position",new ct(n,3)),e}const Oa=new H(0,de.turret.size.y*le+.25,-.9),Fp=new zs().setFromAxisAngle(new H(0,1,0),Math.PI);Kb();window.addEventListener("pointerdown",()=>Zt.unlock(),{passive:!0});window.addEventListener("keydown",()=>Zt.unlock());document.addEventListener("click",n=>{n.target instanceof Element&&n.target.closest("button")&&Zt.ui("click")});document.addEventListener("pointerover",n=>{const e=n.target instanceof Element?n.target.closest("button"):null;e&&!e.disabled&&Zt.ui("hover")},{passive:!0});document.addEventListener("change",n=>{n.target instanceof HTMLSelectElement&&Zt.ui("select")});document.addEventListener("visibilitychange",()=>Zt.setHidden(document.hidden));const Ji=document.createElement("div");Ji.id="touch-controls";Ji.hidden=!0;const td=Pt.get("touch")==="1"||window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0,mg=[];let cr=null;const Hp=n=>{const e=document.createElement("div");e.className=`touch-stick touch-${n}`;const t=document.createElement("div");t.className="touch-knob",e.append(t);let i=!1,s=-1;const r=c=>{const l=e.getBoundingClientRect(),d=Math.max(1,l.width/2);let f=(c.clientX-(l.left+d))/d,u=(c.clientY-(l.top+d))/d;const h=Math.hypot(f,u);h>1&&(f/=h,u/=h);const m=.12;f=Math.abs(f)<m?0:f,u=Math.abs(u)<m?0:u,t.style.transform=`translate(${f*d*.55}px, ${u*d*.55}px)`,Ca(n==="drive"?{throttle:-u,turn:-f}:{turretYaw:-f,gunPitch:-u})},o=()=>{i=!1,s=-1,t.style.transform="translate(0, 0)",Ca(n==="drive"?{throttle:0,turn:0}:{turretYaw:0,gunPitch:0})};e.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),i=!0,s=c.pointerId;try{e.setPointerCapture(c.pointerId)}catch{}r(c)}),e.addEventListener("pointermove",c=>{!i||c.pointerId!==s||(c.preventDefault(),r(c))});const a=c=>{c.pointerId===s&&(c.preventDefault(),o())};return e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("lostpointercapture",a),e},nd=(n,e,t,i)=>{const s=document.createElement("button");s.type="button",s.textContent=n,s.className=e,s.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation();try{s.setPointerCapture(o.pointerId)}catch{}t()});const r=o=>{o.preventDefault(),o.stopPropagation(),i()};return s.addEventListener("pointerup",r),s.addEventListener("pointercancel",r),s.addEventListener("lostpointercapture",r),s},lo=(n,e,t="")=>nd(n,t,()=>window.dispatchEvent(new KeyboardEvent("keydown",{code:e,bubbles:!0})),()=>window.dispatchEvent(new KeyboardEvent("keyup",{code:e,bubbles:!0})));if(td){document.body.classList.add("touch");const n=Hp("drive"),e=Hp("aim"),t=document.createElement("div");t.className="touch-powerups";const i=["MISSILE","SUPER","BOMBER","ARTY"];for(let v=1;v<=4;v++){const g=lo(i[v-1],`Digit${v}`,"touch-power");g.title=`${v}: ${i[v-1]}`,mg.push(g),t.append(g)}const s=document.createElement("div");s.className="touch-cluster",s.append(t,n);const r=nd("FIRE","touch-fire",()=>wa("fire",!0),()=>wa("fire",!1)),o=nd("DEPLOY","touch-deploy",()=>wa("deploy",!0),()=>wa("deploy",!1));cr=o;const a=lo("VIEW","KeyC","touch-view"),c=document.createElement("div");c.className="touch-action-row",c.append(o,a);const l=document.createElement("button");l.type="button",l.className="touch-menu",l.textContent="MENU",l.title="Pause / options",l.onclick=()=>Fc("pause");const d=document.createElement("button");d.type="button",d.className="touch-fullscreen",d.textContent="⛶",d.title="Fullscreen",typeof document.documentElement.requestFullscreen!="function"?(d.textContent="HOME",d.title="Add to Home Screen for fullscreen",d.onclick=()=>Tt.alert("ADD TO HOME SCREEN FOR FULLSCREEN")):d.onclick=()=>{if(document.fullscreenElement){document.exitFullscreen?.();return}document.documentElement.requestFullscreen?.({navigationUI:"hide"}).then(()=>{screen.orientation?.lock?.("landscape").catch(()=>{})}).catch(()=>{})};const f=document.createElement("div");f.className="touch-top-row",f.append(l,d);const u=document.createElement("div");u.className="touch-orders",u.hidden=N.mode!=="tdm",u.append(lo("FOLLOW","KeyF","touch-order"),lo("CAPTURE","KeyG","touch-order"),lo("DEFEND","KeyH","touch-order"));const h=document.createElement("div");h.className="touch-cluster",h.append(f,c,r,e),Ji.append(s,u,h),document.body.append(Ji);const m=document.createElement("div");m.id="rotate-hint",m.textContent="ROTATE TO LANDSCAPE",document.body.append(m)}const An=aA(tt);let lr=An.makeGrid(Jn[0].gridCenter,Jn[0].grid);tt.add(lr);const Ut=new Zb(1024,!1);tt.add(Ut.object);let kl=0;const di=oA(rt,tt,Be),Ae={tracer:[.6,1,.7],spark:[.2,.9,.4],hazard:[1,.35,.1],scorch:[.45,.22,.08],smoke:[.1,.35,.16]},rc=new bb;let Op=Me.map,Bp=Me.mode,Gp=Me.ability,Ai=Me.startChase,Vp=Me.startChase,St=!1,Wp=null;function Yd(n){if(n.map!==Op){Op=n.map,Ar(n),location.reload();return}if(n.mode!==Bp){Bp=n.mode,Ar(n),location.reload();return}if(n.ability!==Gp){Gp=n.ability,!St&&wc.includes(n.ability)&&N.abilities.set(0,zr(n.ability)),Ar(n);return}const e=Jn[n.palette%Jn.length];n.startChase!==Vp&&(Vp=n.startChase,Ai=n.startChase),N.hardMode=n.hardMode||bt&&n.director,Zt.setVolumes(n.volMaster,n.volSfx),Be.fov=n.fov,Be.updateProjectionMatrix(),rt.setPixelRatio(Math.min(window.devicePixelRatio,2)*n.res),rt.setSize(window.innerWidth,window.innerHeight),di.resize(window.innerWidth,window.innerHeight);const t=rt.getDrawingBufferSize(new Ie);Im(t.x,t.y,rt.getPixelRatio()),zo.color.setHex(e.world),K0.color.setHex(e.world),$0.color.setHex(e.world),qd.color.setHex(e.rubble),dg.color.setHex(e.dim),An.mountainMat.color.setHex(e.dim),An.volcanoMat.color.setHex(e.dim),An.moonMat.color.setHex(e.moon),An.setSky(e.skyTop,e.skyHorizon),An.groundMat.color.setHex(e.ground),An.mountainFaceMat.color.setHex(e.mountain),An.volcanoFaceMat.color.setHex(e.volcano),po.color.setHex(e.skyHorizon),tt.background.setHex(e.skyTop),tt.remove(lr),lr.geometry.dispose(),lr.material.dispose(),lr=An.makeGrid(e.gridCenter,e.grid),tt.add(lr);const i=new Je(e.world);Ae.tracer=[i.r*.7+.2,i.g*.7+.2,i.b*.7+.2],Ae.spark=[i.r*.4,i.g*.9,i.b*.5],Ae.hazard=e.hazard,Ae.scorch=[e.hazard[0]*.45,e.hazard[1]*.45,e.hazard[2]*.45];const s=new Je(e.dim);Ae.smoke=[s.r*.6,s.g*.6,s.b*.6],Eo.style.color=e.hud,Eo.style.textShadow=`0 0 6px ${e.hud}99`,document.getElementById("alerts").style.color=e.hud,di.bloom.strength=n.bloom;const r=di.crt.uniforms;r.uScan.value=.22*n.crt,r.uVignette.value=.6*n.crt,r.uBarrel.value=.06*n.crt,r.uPersist.value=n.safe?0:.3*n.crt,r.uRoll.value=n.safe?0:.08*n.crt,r.uSafe.value=n.safe?1:0,Xd.visible=!n.wireframe,sg.visible=!n.wireframe,!n.mouseAim&&!(bt&&n.director&&!n.directorFirstPerson)&&document.pointerLockElement&&document.exitPointerLock(),Eo.style.display=n.showUi&&n.devMode?"":"none",Uo=n.devMode,Uc=n.devMode||Pt.get("perf")==="1",_g()}const Vr=document.createElement("div");Vr.id="pause-menu";Vr.hidden=!0;const Kd=document.createElement("div");Kd.className="pause-panel";const gg=document.createElement("h2"),$d=document.createElement("p");$d.className="pause-sub";const y2=fA(Me,Jn.map(n=>n.label),Yd,bt),Zd=document.createElement("div");Zd.className="pause-actions";const Wo=document.createElement("button");Wo.type="button";Wo.textContent="RESUME";const Xo=document.createElement("button");Xo.type="button";Xo.textContent="MAIN MENU";const qo=document.createElement("button");qo.type="button";qo.textContent="BACK";Zd.append(Wo,Xo,qo);Kd.append(gg,$d,y2,Zd);Vr.append(Kd);document.body.append(Vr);let ei=!1,xg="pause",vg=0;function S2(){const n=St&&N.phase==="play",e=xg==="options";gg.textContent=e?"OPTIONS":Xe?"MENU":"PAUSED",$d.textContent=e?"SETTINGS":Xe?"MULTIPLAYER · GAME CONTINUES":"SIMULATION PAUSED",Wo.hidden=e||!n,Xo.hidden=e||!n,qo.hidden=!e}function Fc(n="pause"){n==="pause"&&(!St||N.phase!=="play")||(xg=n,ei=!0,vg=performance.now(),Vr.hidden=!1,S2(),window.dispatchEvent(new Event("blur")),Ds(),Cn.cancel=!0,document.pointerLockElement&&document.exitPointerLock(),Xe||($n=0,Is=performance.now()))}function Zi(){ei&&(ei=!1,Vr.hidden=!0,Ds(),window.dispatchEvent(new Event("blur")),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),$n=0,Is=performance.now())}Wo.onclick=Zi;qo.onclick=Zi;Xo.onclick=()=>{const n=new URL(window.location.href);n.search="",window.location.assign(n.toString())};let Ul=!1;document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===rt.domElement){Ul=!0;return}Ul&&(Ul=!1,St&&N.phase==="play"&&!ei&&Fc("pause"))});window.addEventListener("keydown",n=>{if(n.code==="Escape"){if(document.pointerLockElement===rt.domElement){document.exitPointerLock();return}if(N.artilleryAim!==null){Cn.cancel=!0;return}if(!St){ei&&Zi();return}if(N.phase==="play"){if(ei){performance.now()-vg>250&&Zi();return}n.preventDefault(),Fc("pause")}}});Yd(Me);let id=!1;const ot={active:!1,pos:new H,yaw:0,pitch:0,keys:new Set,dragging:!1},E2=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight"]);let Ac=0,No=0,oc=!1;const Xp=.0022,Ba=.6;function T2(){ot.active=!0,ot.pos.copy(Be.position);const n=new ni().setFromQuaternion(Be.quaternion,"YXZ");ot.yaw=n.y,ot.pitch=n.x}function b2(n){if(ei)return;ot.active||T2();const e=(ot.keys.has("ShiftLeft")||ot.keys.has("ShiftRight")?70:22)*n,t=new zs().setFromEuler(new ni(ot.pitch,ot.yaw,0,"YXZ")),i=new H(0,0,-1).applyQuaternion(t).normalize(),s=new H(1,0,0).applyAxisAngle(new H(0,1,0),ot.yaw);ot.keys.has("KeyW")&&ot.pos.addScaledVector(i,e),ot.keys.has("KeyS")&&ot.pos.addScaledVector(i,-e),ot.keys.has("KeyD")&&ot.pos.addScaledVector(s,e),ot.keys.has("KeyA")&&ot.pos.addScaledVector(s,-e),ot.keys.has("KeyE")&&(ot.pos.y+=e),ot.keys.has("KeyQ")&&(ot.pos.y-=e),Be.position.copy(ot.pos),Be.quaternion.copy(t)}function qp(n){const e=n.heading+n.turretYaw,t=Math.cos(n.gunPitch);Be.position.set(n.x-Math.sin(e)*12.5,3.8,n.z-Math.cos(e)*12.5),Be.lookAt(Be.position.x+Math.sin(e)*t,Be.position.y+Math.sin(n.gunPitch),Be.position.z+Math.cos(e)*t)}function _g(){const n=bt&&Me.director&&(!Me.directorFirstPerson||!de.alive),e=Me.showUi;Tt.canvas&&(Tt.canvas.style.display=e?"":"none");const t=document.getElementById("alerts");t&&(t.style.display=e?"":"none"),Tt.selfDestructButton&&(Tt.selfDestructButton.style.display=e?"":"none"),typeof Ji<"u"&&(Ji.hidden=!e||!St||N.phase==="over"||n||ei),Eo.style.display=e&&Me.devMode?"":"none"}function Mg(){const n=document.getElementById("setting-director"),e=document.getElementById("setting-director-first"),t=document.getElementById("setting-ui");n&&(n.checked=Me.director),e&&(e.checked=Me.directorFirstPerson),t&&(t.checked=Me.showUi)}function A2(){Me.showUi=!Me.showUi,Ar(Me),Mg(),_g()}function R2(){!bt||!Me.director||(Me.directorFirstPerson=!Me.directorFirstPerson,Ar(Me),Mg(),Me.directorFirstPerson&&document.pointerLockElement&&document.exitPointerLock())}function C2(n){const t=n.target?.tagName;return t==="INPUT"||t==="SELECT"||t==="TEXTAREA"}window.addEventListener("keydown",n=>{if(!C2(n)){if(n.code==="KeyU"){A2();return}if(n.code==="KeyV"){R2();return}bt&&Me.director&&!Me.directorFirstPerson&&E2.has(n.code)&&(ot.keys.add(n.code),n.preventDefault())}});window.addEventListener("keyup",n=>{ot.keys.delete(n.code)});window.addEventListener("blur",()=>ot.keys.clear());rt.domElement.addEventListener("click",()=>{if(bt){if(!Me.director||Me.directorFirstPerson)return;rt.domElement.requestPointerLock?.();return}!Me.mouseAim||!St||N.artilleryAim!==null||N.bomber?.playerControlled||rt.domElement.requestPointerLock?.()});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===rt.domElement&&(Ac=de.heading+de.turretYaw,No=de.gunPitch,oc=!0)});document.addEventListener("mousemove",n=>{!Me.mouseAim||bt||document.pointerLockElement===rt.domElement&&(Ac-=n.movementX*Xp*Me.mouseSens,No=Math.max(Gm,Math.min(Vm,No-n.movementY*Xp*Me.mouseSens)))});rt.domElement.addEventListener("pointerdown",n=>{if(!(!bt||!Me.director||Me.directorFirstPerson)){ot.dragging=!0;try{rt.domElement.setPointerCapture(n.pointerId)}catch{}}});window.addEventListener("pointerup",()=>{ot.dragging=!1});rt.domElement.addEventListener("pointermove",n=>{if(!bt||!Me.director||Me.directorFirstPerson||!ot.dragging||document.pointerLockElement===rt.domElement)return;const e=.0025;ot.yaw-=n.movementX*e,ot.pitch=Math.max(-1.5,Math.min(1.5,ot.pitch-n.movementY*e))});document.addEventListener("mousemove",n=>{if(!bt||!Me.director||Me.directorFirstPerson||document.pointerLockElement!==rt.domElement)return;const e=.0022;ot.yaw-=n.movementX*e,ot.pitch=Math.max(-1.5,Math.min(1.5,ot.pitch-n.movementY*e))});const yg="vectorzone-radar-range";let Es=Pb;try{const n=Number(localStorage.getItem(yg));So.some(e=>e===n)&&(Es=n)}catch{}function sd(n){const e=Db(Es,n);if(e!==Es){Es=e;try{localStorage.setItem(yg,String(Es))}catch{}}}window.addEventListener("wheel",n=>{!St||n.ctrlKey||n.metaKey||n.deltaY===0||(n.preventDefault(),sd(n.deltaY<0))},{passive:!1});window.addEventListener("keydown",n=>{St&&(n.code==="BracketLeft"?sd(!1):n.code==="BracketRight"&&sd(!0))});window.addEventListener("keydown",n=>{n.code==="KeyC"&&(N.bomber?.playerControlled?id=!id:Ai=!Ai),!de.alive&&(n.code==="ArrowLeft"||n.code==="ArrowRight")&&(ai=vA(Y0(N.tanks,Ye),ai,n.code==="ArrowRight"?1:-1))});function Nl(n,e,t){for(let i=0;i<16;i++){const s=i/16*Math.PI*2;Ut.spawn(n+Math.sin(s)*t,.02,e+Math.cos(s)*t,0,0,0,20,Ae.scorch[0],Ae.scorch[1],Ae.scorch[2],.5,Math.cos(s),0,-Math.sin(s))}}const ac={cam:null},Sg=4e3,To=[];function w2(n){To.push(n),To.length>Sg&&To.shift()}const P2={samples:To,limit:Sg,reset:()=>{To.length=0}};window.__vz={world:N,renderer:rt,debug:ac,perf:P2,hud:Tt,audio:Zt,get radarRange(){return Es},get threatBearing(){return fg()},get killfeed(){return Vi},get mpShellOffsets(){return ar},get mpPrediction(){return Ot},get mpAuthTank(){return _c},get chase(){return Ai},get aimReticle(){return dt.active?{...dt}:null},get mpSession(){return Xe},get mpPlayers(){return On},get enemyBodies(){return go},get rebuildLog(){return Rs},aa:rc,camera:Be,turretObj:gn.group,step:(n,e)=>{for(let t=0;t<e;t++)B0(N,n)},get rebuilds(){return Nc},get spectatorId(){return ai},get deathStage(){return ut?.stage??null},get deathLabel(){return ic},post:di,scene:tt,command:V0,sample:n=>{const t=rt.getDrawingBufferSize(new Ie),i=Math.floor(t.x/2-96/2),s=Math.floor(t.y/2-96/2);if(n){di.composer.renderToScreen=!1,di.composer.render();const a=new Uint8Array(9216*4);return rt.readRenderTargetPixels(di.composer.readBuffer,i,s,96,96,a),di.composer.renderToScreen=!0,Yp(a,96)}const r=new Dn(t.x,t.y,{type:ti});rt.setRenderTarget(r),rt.render(tt,Be);const o=new Uint8Array(9216*4);return rt.readRenderTargetPixels(r,i,s,96,96,o),rt.setRenderTarget(null),r.dispose(),Yp(o,96)}};function Yp(n,e){let t=0;const i=[0,0,0],s=new Array(e).fill(0);for(let a=0;a<e;a++)for(let c=0;c<e;c++){const l=(a*e+c)*4,d=n[l]+n[l+1]+n[l+2];s[a]+=d,d>60&&(t++,i[0]+=n[l],i[1]+=n[l+1],i[2]+=n[l+2])}t&&(i[0]/=t,i[1]/=t,i[2]/=t);const r=s.reduce((a,c)=>a+c,0)/e,o=s.reduce((a,c)=>a+(c-r)*(c-r),0)/e;return{lit:t,mean:i.map(a=>Math.round(a)),rowVar:Math.round(o)}}let $n=0,Is=performance.now(),Fl=0,Ga=0,Kp=0;const rd=hA(Me,Yd,()=>{Zt.unlock(),Zt.ui("start"),Zi(),St=!0,Ds(),$n=0,Is=performance.now(),rd.remove()},()=>Fc("options"));if(bt)St=!0,Ds(),$n=0,Is=performance.now(),rd.remove();else if(!j0)document.body.append(rd);else{const n=document.createElement("div");n.id="mp-connect",n.style.cssText=["position:fixed","inset:0","z-index:20","display:flex","align-items:center","justify-content:center","background:rgba(0,0,0,0.82)","color:#39ff6b","font:bold 15px monospace","letter-spacing:2px","text-align:center","padding:24px","text-shadow:0 0 10px rgba(57,255,107,0.55)"].join(";"),document.body.append(n),ln=document.createElement("div"),ln.id="mp-scoreboard",ln.hidden=!0,document.body.append(ln),window.addEventListener("keydown",i=>{i.code==="Tab"&&(i.preventDefault(),nc=!0,ln&&(ln.hidden=!St))}),window.addEventListener("keyup",i=>{i.code==="Tab"&&(i.preventDefault(),nc=!1,ln&&(ln.hidden=!0))}),window.addEventListener("blur",()=>{nc=!1,ln&&(ln.hidden=!0)});const e=(i,s="")=>{fs=i,n.replaceChildren();const r=document.createElement("div");r.className="mp-lobby";const o=document.createElement("h2");o.textContent=`ROOM ${ko}`;const a=document.createElement("p");a.className="mp-lobby-sub";const c=i?.mode??_s,l=i?.map??ys,d=i?.ability??Ss,f=i?.capacity??Ms;a.textContent=`${f} PLAYER ${c.toUpperCase()} · ${l.toUpperCase()} · ${d.toUpperCase()}`;const u=document.createElement("ul");if(u.className="mp-lobby-list",i?.players.length)for(const g of i.players){const p=document.createElement("li"),E=document.createElement("i");E.style.background=`#${g.color.toString(16).padStart(6,"0")}`;const y=document.createElement("span");y.textContent=g.id===Ye?`${g.name} (YOU)`:g.name;const M=document.createElement("span");M.className="mp-ready-mark",M.textContent=i.ready.includes(g.id)?"READY":"—",p.append(E,y,M),u.append(p)}else{const g=document.createElement("li");g.textContent=s||"WAITING FOR PLAYERS",u.append(g)}const h=document.createElement("p");h.className="mp-lobby-status",h.textContent="CONNECTING…",ci=h;const m=document.createElement("div");if(m.className="mp-lobby-ready",i&&i.players.some(g=>g.id===Ye)){const g=i.ready.includes(Ye),p=document.createElement("button");p.type="button",p.textContent=g?"CANCEL READY":"READY",p.onclick=()=>Xe?.setReady(!g),m.append(p)}const v=()=>{const g=document.createElement("div");g.className="mp-lobby-qr";const p=document.createElement("img");p.width=190,p.height=190,p.alt="BUILDING QR…",p.className="mp-qr-loading",Tn=p;const E=document.createElement("p");E.className="mp-qr-note",E.textContent="SCAN TO JOIN",Pn=E;const y=document.createElement("input");y.type="text",y.readOnly=!0,y.className="mp-qr-link",y.placeholder="BUILDING JOIN LINK…",y.value=As,Zu=y;const M=document.createElement("div");M.className="mp-qr-actions";const R=document.createElement("button");R.type="button",R.textContent="COPY QR",R.onclick=()=>{YA()};const C=document.createElement("button");return C.type="button",C.textContent="COPY LINK",C.onclick=()=>{KA()},M.append(R,C),g.append(p,E,y,M),g};if(mi==="host"){const g=document.createElement("div");g.className="mp-host-settings";const p=document.createElement("p");p.className="mp-qr-note",p.textContent="HOST SETTINGS",g.append(p);const E=document.createElement("div");E.className="mp-host-setting-row";const y=(G,V,ee)=>{const W=document.createElement("label"),$=document.createElement("span");$.textContent=G;const J=document.createElement("select");for(const[te,ye]of V){const ze=document.createElement("option");ze.value=te,ze.textContent=ye,J.append(ze)}return J.value=ee,W.append($,J),E.append(W),J},M=y("MODE",[["ffa","FFA"],["tdm","TDM"]],i?.mode??_s),R=y("MAP",[["battleground","BATTLEGROUND"],["classic","FOREST"],["maze","MAZE"]],i?.map??ys),C=y("ABILITY",[["mines","MINES"],["caltrops","CALTROPS"],["scanner","SCANNER"],["shield","SHIELD"]],i?.ability??Ss),P=Math.max(2,i?.players.length??2),I=y("PLAYERS",Array.from({length:9-P},(G,V)=>{const ee=V+P;return[String(ee),String(ee)]}),String(Math.max(P,i?.capacity??Ms))),b=document.createElement("button");b.type="button",b.textContent="APPLY & RESTART LOBBY",b.onclick=()=>{Xe?.rehost({mode:M.value==="tdm"?"tdm":"ffa",map:R.value==="maze"?"maze":R.value==="classic"?"classic":"battleground",ability:C.value,players:Number(I.value)})};const T=document.createElement("p");T.className="mp-qr-note",T.textContent="Changing settings restarts the lobby and clears ready state.",g.append(E,b,T);const z=document.createElement("div");z.className="mp-lobby-code";const O=document.createElement("p");O.className="mp-qr-note",O.textContent="SHARE THIS CODE · KEEP THIS TAB ACTIVE";const w=document.createElement("input");w.type="text",w.readOnly=!0,w.className="mp-online-code",w.value=Qn;const L=document.createElement("button");L.type="button",L.textContent="COPY CODE",L.onclick=()=>{navigator.clipboard.writeText(Qn).then(()=>{O.textContent="JOIN CODE COPIED"}).catch(()=>{w.select()})},z.append(O,w,L),r.append(o,a,u,g,m,z,v(),h),qA()}else r.append(o,a,u,m,h);n.append(r),Q0()};e(null,`CONNECTING TO ${ko}…`);const t=i=>{Xe=i,i.onWelcome=s=>{Ku=!1,Ye=s,de=N.tanks.find(r=>r.id===s)??N.tanks[0],e(Xe?.lobby??null,"CONNECTED")},i.onLobby=s=>{if(mi==="join"&&(s.mode!==_s||s.map!==ys||s.ability!==Ss||s.capacity!==Ms)){const a=new URL(window.location.href);a.searchParams.set("players",String(s.capacity)),a.searchParams.set("mode",s.mode),a.searchParams.set("map",s.map),a.searchParams.set("ability",s.ability),setTimeout(()=>window.location.assign(a.toString()),120);return}const r=new Set(s.players.map(a=>a.id));if(Ia){for(const a of r)Ia.has(a)||Zt.ui("join");for(const a of Ia)r.has(a)||Zt.ui("leave")}Ia=r;const o=new Set(s.ready);for(const a of o)hp.has(a)||Zt.ui("ready");hp=o,e(s)},i.onStarted=()=>{fs=null,ci=null,Zi(),Zt.unlock(),Zt.ui("start"),St=!0,Ds(),$n=0,Is=performance.now(),n.remove()},i.onRematch=()=>{setTimeout(()=>window.location.reload(),300)},i.onRehost=s=>{const r=new URL(window.location.href);r.searchParams.set("players",String(s.players)),r.searchParams.set("mode",s.mode),r.searchParams.set("map",s.map),r.searchParams.set("ability",s.ability),window.location.assign(r.toString())},i.onError=s=>{Zi(),n.isConnected||document.body.append(n),n.replaceChildren();const r=document.createElement("div");r.className="mp-lobby",r.textContent=`MULTIPLAYER ERROR: ${s}`,n.append(r)},i.onClose=s=>{Zi(),s&&(Ku=!0,Ot=null,St=!1,n.isConnected||document.body.append(n),e(null,"CONNECTION LOST"),ci&&(ci.textContent="RECONNECTING…"))}};{n.replaceChildren();const i=document.createElement("div");i.className="mp-lobby",i.textContent=mi==="host"?"STARTING ONLINE ROOM…":`CONNECTING TO ${Qn}…`,n.append(i),$p(async()=>{const{HostSession:s,PeerClient:r}=await import("./webrtc-BGfbxxMd.js");return{HostSession:s,PeerClient:r}},[],import.meta.url).then(({HostSession:s,PeerClient:r})=>{const o={code:Qn,name:BA,players:Ms,map:ys,ability:Ss,mode:_s,seed:J0,relayOnly:Pt.get("relay")==="1",turn:OA,token:GA};t(mi==="host"?new s(o):new r(o))}).catch(()=>{n.replaceChildren();const s=document.createElement("div");s.className="mp-lobby",s.textContent="ONLINE MULTIPLAYER UNAVAILABLE",n.append(s)})}}function Eg(n){requestAnimationFrame(Eg);const e=performance.now(),t=Math.min((n-Is)/1e3,.25);Is=n,$n+=t;const i=bt&&Me.director&&(!Me.directorFirstPerson||!de.alive),s=!i,r=ei&&!Xe&&St&&N.phase==="play";(!bt||!Me.director)&&ot.active&&(ot.active=!1,ot.keys.clear());let o=V0(t);if(bt){const x=o.aiOrder,D=N.tanks.find(F=>F.id===Ye);D?.alive&&fp?o=p0(N,fp,D):o={...bi(),firePressed:!0},x&&(o.aiOrder=x)}if(ei&&(o=bi()),de.alive||(oc=!1),Me.mouseAim&&!bt&&St&&de.alive&&!N.artilleryAim&&!N.bomber?.playerControlled&&document.pointerLockElement===rt.domElement){oc||(Ac=de.heading+de.turretYaw,No=de.gunPitch,oc=!0);const x=Mc(Ac,de.heading+de.turretYaw),D=No-de.gunPitch;o.turretYaw=Math.max(-Ba,Math.min(Ba,x*2.6)),o.gunPitch=Math.max(-Ba,Math.min(Ba,D*2.6))}if(document.pointerLockElement===rt.domElement&&(N.artilleryAim!==null||N.bomber?.playerControlled||N.phase==="over")&&document.exitPointerLock(),mi==="host"&&St&&(document.hidden?wl=!0:wl&&(wl=!1,Tt.alert("HOST TAB WAS BACKGROUNDED — GUESTS MAY HAVE LAGGED"))),Ji&&(Ji.hidden=!Me.showUi||!St||N.phase==="over"||i||ei),td){const x=Xe?Fn?.powerups:N.powerups;if(x){const F=[x.missile,x.supertank,x.bomber,x.artillery];mg.forEach((S,_)=>{S.disabled=!F[_],S.classList.toggle("ready",F[_])})}const D=N.abilities.get(Ye);cr&&(D?D.cooldownUntil>N.tick?cr.textContent=`DEPLOY ${Math.ceil((D.cooldownUntil-N.tick)/60)}s`:Pu(D.id)?cr.textContent=`DEPLOY ${D.charges}`:cr.textContent="DEPLOY":cr.textContent="DEPLOY")}Xe&&!St&&Q0(),Xe&&ln&&nc&&St&&(ln.hidden=!1,$A()),St&&N.artilleryAim&&Il&&(Ip.set(Cn.x,Cn.y),Dp.setFromCamera(Ip,Be),Dp.ray.intersectPlane(p2,zl)&&(o.artilleryAim={x:zl.x,z:zl.z}),Cn.click&&(o.artilleryFire=!0),Cn.cancel&&(o.artilleryCancel=!0));const a=[];let c=0,l=0;if(Xe){if(St){const x=Xe.consume();if(x){_p=gA(N,x.snapshot,{previous:x.previous,alpha:x.alpha,localTankId:Ye}),On=new Map(x.snapshot.players.map(U=>[U.id,U])),Fn=On.get(Ye)??null;const D=Fn?.color;N.mode==="tdm"?yc.color.setHex(de.team===0?3800939:16729139):D!==void 0&&yc.color.setHex(D),N.artilleryAim=Fn?.artilleryAim??null,N.artilleryWatchUntil=Fn?.artilleryWatchUntil??0;const F=x.snapshot.tanks.find(U=>U.id===Ye);_c=F??null;const S=N.artilleryAim!==null||N.tick<N.artilleryWatchUntil;if(!F||!F.alive||S||N.bomber?.playerControlled===!0)Ot=null;else if(Ot?x.snapshot.tick!==pp&&XA(Ot,F):ju(F),pp=x.snapshot.tick,Ot){for(mo=Math.min(mo+t,un*4);mo>=un;){const U={...de,...Ot};Ym(U,o,un,N.arenaHalf),Ot.x=U.x,Ot.z=U.z,Ot.heading=U.heading,Ot.speed=U.speed,Ot.turretYaw=U.turretYaw,Ot.gunPitch=U.gunPitch,mo-=un}de.x=Ot.x,de.z=Ot.z,de.heading=Ot.heading,de.speed=Ot.speed,de.turretYaw=Ot.turretYaw,de.gunPitch=Ot.gunPitch}const _=new Set(N.shells.map(U=>U.id));for(const U of ar.keys())_.has(U)||ar.delete(U);for(const U of N.shells)if(U.owner===Ye&&!ar.has(U.id)){const Y=VA();Y&&ar.set(U.id,Y)}a.push(...x.events),l=1}}St&&Xe.connected&&(o.aimDir=Iu(de),Xe.sendCommand(o),Ds(o)),St&&performance.now()-gp>2e3&&(gp=performance.now(),Xe.connectionInfo().then(x=>{ao=x})),$n=0}else if(St&&N.phase!=="over"&&!r){if(!bt&&N.tick>0){const x=Ct.heading+Ct.turretYaw,D=Math.cos(Ct.gunPitch);o.aimDir=[D*Math.sin(x),Math.sin(Ct.gunPitch),D*Math.cos(x)]}for(;$n>=un;){const x=performance.now();Xe||WA(N),B0(N,[o]),Ds(o),c+=performance.now()-x,a.push(...N.events),$n-=un,l++}Xe||(Ki=Math.max(0,Math.min(1,$n/un)))}else $n=0,Ki=1;(l>0||N.artilleryAim===null)&&(Cn.click=!1,Cn.cancel=!1);const d=performance.now();Nr=4,de=N.tanks.find(x=>x.id===Ye)??N.tanks[0],sr(de,Ct),de.alive&&(ut=null,ic=null),za(pr,de.hull,"player-hull"),za(gn,de.turret,"player-turret");const f=N.volcano.state,u=f==="erupt"?50:f==="rumble"?18:f==="cooldown"?10:3;for(kl+=t;kl>=1/u;){kl-=1/u;const x=f==="erupt",D=x?45:f==="rumble"?28:12,F=x&&Math.random()<.4;Ut.spawn(An.crater.x+(Math.random()-.5)*D,An.crater.y+(Math.random()-.5)*8,An.crater.z+(Math.random()-.5)*D,(Math.random()-.5)*(x?12:4)+(x?6:0),(x?16:6)+Math.random()*(x?14:5),(Math.random()-.5)*(x?12:4),(x?10:5)+Math.random()*(x?8:4),F?Ae.hazard[0]:Ae.smoke[0]*1.4,F?Ae.hazard[1]:Ae.smoke[1]*1.4,F?Ae.hazard[2]:Ae.smoke[2]*1.4,(x?12:f==="rumble"?6:2.5)+Math.random()*(x?18:5))}if(An.volcanoMat.color.setHex(f==="erupt"?16739115:f==="rumble"?9062944:Jn[Me.palette%Jn.length].dim),St&&N.phase==="play")for(const x of rc.update(t,Math.random,Vd(de.heading,de.turretYaw)))if(x.kind==="tracer")Ut.spawn(x.pos[0],x.pos[1],x.pos[2],x.dir[0]*80,x.dir[1]*80,x.dir[2]*80,.18,Ae.tracer[0],Ae.tracer[1],Ae.tracer[2],7);else{for(let D=0;D<10;D++){const F=Math.random()*Math.PI*2,S=(Math.random()-.5)*2,_=Math.hypot(Math.sin(F),S,Math.cos(F))||1;Ut.spawn(x.pos[0],x.pos[1],x.pos[2],0,0,0,.28,1,.9,.55,3+Math.random()*2,Math.sin(F)/_,S/_,Math.cos(F)/_)}for(let D=0;D<24;D++){const F=Math.random()*Math.PI*2,S=(Math.random()-.5)*2,_=12+Math.random()*10;Ut.spawn(x.pos[0],x.pos[1],x.pos[2],Math.sin(F)*_,S*_,Math.cos(F)*_,1+Math.random()*.6,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],1.5+Math.random()*1.5)}}else rc.clear();Ut.update(t);const h=N.bomber?.playerControlled?N.bomber:null,m=h?h.pos[0]:Ct.x,v=h?h.pos[2]:Ct.z,g=bt&&Me.director||N.artilleryAim!==null||N.tick<N.artilleryWatchUntil,p=g?1/0:260,E=h?300:p,y=h?320:p,M=E+(g?0:28),R=y+(g?0:32);pr.group.visible=de.alive&&!N.bomber?.playerControlled;let C=0;for(const x of N.structures){let D=Ju.get(x.id);D||(D=tg(x.grid,ng(x.kind),x.indestructible===!0,ig(x.kind)),D.group.position.set(x.x,0,x.z),tt.add(D.group),Ju.set(x.id,D)),e2(D,x.grid,`${x.kind}#${x.id}`);const F=Math.hypot(x.x-m,x.z-v),S=D.shown??!1;D.shown=S?F<M:F<E,D.group.visible=D.shown,D.group.visible&&C++}if(N.rubbleRev!==Ep&&n>=Tp){Ep=N.rubbleRev,Tp=n+120;const x=cA(N.rubble);Sc.geometry.dispose(),Ec.geometry.dispose(),Sc.geometry=x.faces,Td(Ec,x.edges),Nc++}for(const x of N.chunks){let D=ka.get(x.id);D||(D=_o(lA(x.cells),qd),ka.set(x.id,D),tt.add(D));const F=Kn(x);!Xe&&F._px!==void 0&&Ki<1?(Ke.x=xn(F._px,x.pos[0]),Ke.y=xn(F._py,x.pos[1]),Ke.z=xn(F._pz,x.pos[2]),D.position.set(Ke.x,Ke.y,Ke.z),D.rotation.set(xn(F._pa,x.angle)*.7,xn(F._pa,x.angle),0)):(D.position.set(x.pos[0],x.pos[1],x.pos[2]),D.rotation.set(x.angle*.7,x.angle,0))}for(const[x,D]of ka)N.chunks.some(F=>F.id===x)||(tt.remove(D),D.geometry.dispose(),ka.delete(x));for(const x of N.mines){let D=Ua.get(x.id);if(!D){const F=en(t2,x.armed?Ap:bp);tt.add(F),D={lines:F,armed:x.armed},Ua.set(x.id,D)}D.armed!==x.armed&&(D.armed=x.armed,D.lines.material=x.armed?Ap:bp),D.lines.position.set(x.x,0,x.z),D.lines.visible=x.armed||Math.floor(N.tick/8)%2===0}for(const[x,D]of Ua)N.mines.some(F=>F.id===x)||(tt.remove(D.lines),D.lines.geometry.dispose(),Ua.delete(x));for(const x of N.shells){const D=ar.get(x.id),F=D?.[0]??0,S=D?.[1]??0,_=D?.[2]??0;co(x,Ke),Ut.spawn(Ke.x+F,Ke.y+S,Ke.z+_,x.dir[0]*60,x.dir[1]*60,x.dir[2]*60,.06,Ae.tracer[0],Ae.tracer[1],Ae.tracer[2],2.5)}for(const x of N.droneShots)Ut.spawn(x.pos[0],x.pos[1],x.pos[2],x.dir[0]*45,x.dir[1]*45,x.dir[2]*45,.06,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],2);for(const x of N.tanks){if(x.id===Ye)continue;let D=go.get(x.id);if(!D){if(x.stationary){const _=ht(x.team===0?3800939:16729139,2.4),U=x.team===0?wA:PA,Y=x.dormant?U:_;D={hull:hr(x.hull,Y),turret:hr(x.turret,Y),turretMats:{active:_,dim:U}}}else{const _=Xe&&x.human?On.get(x.id)?.color:void 0,U=Xe?_!==void 0?Sp(_):so:N.mode==="tdm"?x.team===0?tc:so:zo;D={hull:hr(x.hull,U),turret:hr(x.turret,U)}}D.turret.group.position.set(x.turretPivot.x,x.turretPivot.y,x.turretPivot.z),D.turret.group.rotation.order="YXZ",D.hull.group.add(D.turret.group),tt.add(D.hull.group),go.set(x.id,D)}if(za(D.hull,x.hull,`tank${x.id}-hull`),za(D.turret,x.turret,`tank${x.id}-turret`),!D.turretMats){const _=Xe&&x.human?On.get(x.id)?.color:void 0,U=N.mode==="tdm"?x.team===de.team?tc:so:Xe?_!==void 0?Sp(_):so:zo;D.hull.lines.material!==U&&(D.hull.lines.material=U,D.turret.lines.material=U)}if(D.turretMats){const _=!x.dormant&&x.warmupUntil!==void 0&&N.tick<x.warmupUntil,U=Math.floor(N.tick/5)%2===0,Y=x.dormant||_&&!U?D.turretMats.dim:D.turretMats.active;D.hull.lines.material!==Y&&(D.hull.lines.material=Y,D.turret.lines.material=Y)}sr(x,Gt);const F=Math.hypot(Gt.x-m,Gt.z-v),S=D.shown??!1;D.shown=x.alive&&(S?F<R:F<y),D.hull.group.visible=D.shown,D.hull.group.position.set(Gt.x,0,Gt.z),D.hull.group.rotation.y=Gt.heading,D.turret.group.rotation.y=Gt.turretYaw,D.turret.group.rotation.x=-Gt.gunPitch}for(const[x,D]of go)N.tanks.some(F=>F.id===x)||(tt.remove(D.hull.group),go.delete(x));for(const x of N.missiles){let D=Na.get(x.id);if(!D){D=_o(x2(),LA);const S=new Nt(pg,DA);S.position.z=.25,D.add(S);const _=new lv(_2);_.scale.set(1.6,1.6,1.6),D.add(_),Na.set(x.id,D),tt.add(D)}co(x,Ke),D.position.set(Ke.x,Ke.y,Ke.z),D.scale.setScalar(x.scale);const F=new H(x.dir[0],x.dir[1],x.dir[2]).normalize();D.quaternion.setFromUnitVectors(new H(0,0,1),F);for(let S=0;S<2;S++){const _=(2.2+S*.8)*x.scale;Ut.spawn(Ke.x-F.x*_,Ke.y-F.y*_,Ke.z-F.z*_,-F.x*2+(Math.random()-.5),Math.random()-.5,-F.z*2+(Math.random()-.5),.45+S*.15,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],1.3*x.scale,F.x,F.y,F.z)}}for(const[x,D]of Na)N.missiles.some(F=>F.id===x)||(tt.remove(D),D.geometry.dispose(),Na.delete(x));for(const x of N.defenseShots)co(x,Ke),Ut.spawn(Ke.x,Ke.y,Ke.z,x.dir[0]*60,x.dir[1]*60,x.dir[2]*60,.06,Ae.tracer[0],Ae.tracer[1],Ae.tracer[2],1.3);N.bomber?(Si||(Si=_o(M2(),$0),tt.add(Si)),co(N.bomber,Ke),Si.position.set(Ke.x,Ke.y,Ke.z),Si.rotation.y=Math.atan2(N.bomber.dir[0],N.bomber.dir[2])):Si&&(tt.remove(Si),Si.geometry.dispose(),Si=null),N.bomber?.playerControlled&&N.bomberAim?(xr.visible=!0,xr.position.set(N.bomberAim.x,.1,N.bomberAim.z),xr.rotation.y=Math.atan2(N.bomber.dir[0],N.bomber.dir[2])):xr.visible=!1,N.artilleryAim?(vr.visible=!0,vr.position.set(N.artilleryAim.x,.15,N.artilleryAim.z),vr.rotation.y=n/4e3,ug.opacity=.55+.45*(.5+.5*Math.sin(n/160))):vr.visible=!1;for(const x of N.drones){if(!x.active||!x.alive)continue;let D=Fa.get(x.id);D||(D=en(o2,x.team===0?tc:so),tt.add(D),Fa.set(x.id,D));const F=Kn(x);!Xe&&F._px!==void 0&&Ki<1?(Ke.x=xn(F._px,x.x),Ke.y=xn(F._py,x.y),Ke.z=xn(F._pz,x.z)):(Ke.x=x.x,Ke.y=x.y,Ke.z=x.z),D.position.set(Ke.x,Ke.y+Math.sin(n/180+x.id)*.25,Ke.z),D.rotation.y=Math.atan2(x.dirX,x.dirZ)}for(const[x,D]of Fa){const F=N.drones.find(S=>S.id===x);F&&F.active&&F.alive||(tt.remove(D),D.geometry.dispose(),Fa.delete(x))}const P=new Set;for(const x of N.telegraphs){const D=.5+.5*Math.sin(n/90),F=x.kind==="volcano"?32:x.kind==="artillery"?24:16;for(let S=0;S<F;S++){const _=S/F*Math.PI*2;Ut.spawn(x.x+Math.sin(_)*x.radius,.05,x.z+Math.cos(_)*x.radius,0,0,0,.12,Ae.hazard[0]*D,Ae.hazard[1]*D,Ae.hazard[2]*D,x.kind==="volcano"?1.2:x.kind==="artillery"?.9:.5,Math.cos(_),0,-Math.sin(_))}if(x.kind==="volcano"||x.kind==="meteor"||x.kind==="artillery"){const _=1-Math.max(0,x.impactTick-N.tick)/90,U=85*(1-_)*(1-_)+1;for(let Y=0;Y<7;Y++)Ut.spawn(x.x+Math.sin(Y*.7+n/200)*.5,U+Y*1.4,x.z+Math.cos(Y*.7+n/200)*.5,-1.5,-22,-1.5,.25,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],2.2)}if(x.kind==="bomb"){const S=`${x.impactTick}:${x.x.toFixed(2)}:${x.z.toFixed(2)}`;P.add(S);let _=Ha.get(S);_||(_=en(l2,u2),tt.add(_),Ha.set(S,_));const U=x.startTick??x.impactTick-90,Y=Math.max(1,x.impactTick-U),ne=Math.max(0,Math.min(1,(N.tick-U)/Y)),K=x.sx??x.x,Re=x.sy??22,fe=x.sz??x.z,Ce=K+(x.x-K)*ne,Pe=fe+(x.z-fe)*ne,re=Re*(1-ne*ne)+.25;_.position.set(Ce,re,Pe),_.rotation.set(n/90+x.x,n/140+x.z,n/110),Ut.spawn(Ce,re+.15,Pe,0,-3,0,.12,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],.7)}}for(const[x,D]of Ha)P.has(x)||(tt.remove(D),D.geometry.dispose(),Ha.delete(x));for(const x of N.fences){const D=Di(N,x);let F=Pl.get(x.id);if(D&&!F){const S=[],_=Math.hypot(x.bx-x.ax,x.bz-x.az),U=Math.max(2,Math.floor(_/.6));for(let Y=0;Y<=U;Y++){const ne=Y/U,K=x.ax+(x.bx-x.ax)*ne,Re=x.az+(x.bz-x.az)*ne;S.push(K,0,Re,K,x.height,Re)}S.push(x.ax,x.height,x.az,x.bx,x.height,x.bz),S.push(x.ax,.05,x.az,x.bx,.05,x.bz),F=en(S,x.kind==="gate"?Cp:Rp),Pl.set(x.id,F),tt.add(F)}else!D&&F&&(tt.remove(F),F.geometry.dispose(),Pl.delete(x.id))}const I=.45+.25*Math.sin(n/180);Rp.opacity=I,Cp.opacity=I;const b=N.stormUntil>N.tick;if(Tc.visible=b,b){let x=0;for(let D=0;D<3;D++)for(let F=0;F<24;F++){const S=F/24*Math.PI*2,_=(F+1)/24*Math.PI*2,U=130+D*18+Math.sin(S*3+n/400+D)*10,Y=130+D*18+Math.sin(_*3+n/400+D)*10;Gi[x++]=Math.sin(S)*520,Gi[x++]=U,Gi[x++]=Math.cos(S)*520,Gi[x++]=Math.sin(_)*520,Gi[x++]=Y,Gi[x++]=Math.cos(_)*520}Qr(Tc,Gi),lg.opacity=.3+.25*Math.sin(n/300)}if(N.sky.meteors)for(Dl+=t;Dl>.35;){Dl-=.35;const x=Math.random()*Math.PI*2;Ut.spawn(Math.sin(x)*400,150+Math.random()*60,Math.cos(x)*400,-Math.sin(x)*60-20,-35,-Math.cos(x)*60,1.2,Ae.tracer[0],Ae.tracer[1],Ae.tracer[2],6)}En*=Math.exp(-t*6);const T=N.lavaPools.map(x=>`${x.x.toFixed(1)},${x.z.toFixed(1)},${x.markerRadius.toFixed(1)},${x.untilTick}`).join("|");if(T!==wp){wp=T;const x=[],D=[];for(const F of N.lavaPools){const S=F.markerRadius;for(let _=0;_<32;_++){const U=_/32*Math.PI*2,Y=(_+1)/32*Math.PI*2;x.push(F.x+Math.sin(U)*S,.07,F.z+Math.cos(U)*S,F.x+Math.sin(Y)*S,.07,F.z+Math.cos(Y)*S),D.push(F.x,.03,F.z,F.x+Math.sin(U)*S,.03,F.z+Math.cos(U)*S,F.x+Math.sin(Y)*S,.03,F.z+Math.cos(Y)*S)}}Qr(Qu,x.length?x:new Float32Array(6)),Qu.visible=N.lavaPools.length>0,mr.geometry.dispose(),mr.geometry=new pt,mr.geometry.setAttribute("position",new ct(D,3)),mr.visible=D.length>0}for(rg.opacity=.65+.35*(.5+.5*Math.sin(n/180)),og.opacity=.1+.06*(.5+.5*Math.sin(n/180)),Ll+=t;Ll>.12&&N.lavaPools.length;){Ll-=.12;const x=N.lavaPools[Math.floor(Math.random()*N.lavaPools.length)];Ut.spawn(x.x+(Math.random()-.5)*x.radius,.1,x.z+(Math.random()-.5)*x.radius,(Math.random()-.5)*1.5,3+Math.random()*4,(Math.random()-.5)*1.5,.8,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],.7)}const z=N.caltrops.map(x=>`${x.id}:${x.x.toFixed(1)}:${x.z.toFixed(1)}`).join("|");if(z!==Pp){Pp=z;const x=[],D=[];for(const F of N.caltrops){const S=F.radius;for(let _=0;_<16;_+=2){const U=_/16*Math.PI*2,Y=(_+1)/16*Math.PI*2;x.push(F.x+Math.sin(U)*S,.09,F.z+Math.cos(U)*S,F.x+Math.sin(Y)*S,.09,F.z+Math.cos(Y)*S)}for(let _=0;_<16;_++){const U=_/16*Math.PI*2,Y=(_+1)/16*Math.PI*2;D.push(F.x,.03,F.z,F.x+Math.sin(U)*S,.03,F.z+Math.cos(U)*S,F.x+Math.sin(Y)*S,.03,F.z+Math.cos(Y)*S)}for(let _=0;_<24;_++){const U=Lp(F.id*31+_)*Math.PI*2,Y=Math.sqrt(Lp(F.id*57+_+7))*S*.82,ne=F.x+Math.sin(U)*Y,K=F.z+Math.cos(U)*Y;x.push(ne-.26,.16,K,ne+.26,.16,K,ne,.16,K-.26,ne,.16,K+.26,ne,.02,K,ne,.46,K,ne-.2,.04,K,ne+.2,.34,K,ne+.2,.04,K,ne-.2,.34,K,ne,.04,K-.2,ne,.34,K+.2,ne,.04,K+.2,ne,.34,K-.2)}}Qr(ed,x.length?x:new Float32Array(6)),ed.visible=N.caltrops.length>0,gr.geometry.dispose(),gr.geometry=new pt,gr.geometry.setAttribute("position",new ct(D,3)),gr.visible=D.length>0}if(ag.opacity=.8+.2*(.5+.5*Math.sin(n/220)),cg.opacity=.04+.03*(.5+.5*Math.sin(n/220)),bc.visible=Uo,Uo){let x=0;const D=(...F)=>{for(const S of F)zp[x++]=S};for(const F of N.tanks){const S=N.brains.get(F.id);if(!(!S||!F.alive)&&(S.debug.intent&&D(F.x,1.4,F.z,S.debug.intent[0],1.4,S.debug.intent[2]),S.aim)){const _=F.heading+F.turretYaw,U=S.debug.err||.05;for(const Y of[-1,1])D(F.x,1.4,F.z,F.x+Math.sin(_+U*Y)*20,1.4,F.z+Math.cos(_+U*Y)*20)}}Qr(bc,zp.subarray(0,x))}for(const x of a){if(Zt.event(x,Ye,de.team,N.matchWinner,s),x.kind==="superSpawn")Tt.alert("SUPERTANK INBOUND");else if(x.kind==="bomberInbound")Tt.alert("BOMBER RUN");else if(x.kind==="volcanoRumble")Tt.alert("VOLCANO RUMBLING — ERUPTION IMMINENT");else if(x.kind==="volcanoErupt")Tt.alert("ERUPTION");else if(x.kind==="matchEnd")Tt.alert("MATCH COMPLETE");else if(x.kind==="kill"&&x.what==="bomber")Tt.alert("BOMBER DOWN");else if(x.kind==="scanPing")x.owner===void 0?(Tt.alert("SCAN PING"),x.pos&&rr.push({x:x.pos[0],z:x.pos[2],born:n})):x.owner===Ye&&x.pos&&rr.push({x:x.pos[0],z:x.pos[2],born:n});else if(x.kind==="powerupEarned"&&x.owner===Ye){const D=x.powerup==="missile"?"MISSILE STRIKE [1]":x.powerup==="supertank"?"SUPERTANK [2]":x.powerup==="bomber"?"BOMBER RUN [3]":"ARTILLERY BOMBARD [4]";Tt.alert(`${D} READY`)}else if(x.kind==="powerupUsed"&&x.powerup!=="artillery"&&x.owner===Ye){const D=x.powerup==="missile"?"MISSILE AWAY":x.powerup==="supertank"?"SUPERTANK ONLINE":"BOMBER RUN STARTED";Tt.alert(D)}else x.kind==="baseCaptured"?Tt.alert(`${x.team===0?"GREEN":"RED"} CAPTURED THE ${x.baseTeam===0?"GREEN":"RED"} BASE`):x.kind==="baseStageCaptured"?Tt.alert(`${x.team===0?"GREEN":"RED"} TOOK ${x.baseTeam===0?"GREEN":"RED"} BASE STAGE ${x.stage}/${x.stages}`):x.kind==="droneLaunched"?Tt.alert(x.team===1?"ENEMY BASE DRONES DEPLOYED":"DEFENSE DRONES DEPLOYED"):x.kind==="aiOrder"&&x.team===de.team?(Wp=x.order,Tt.alert(x.order==="follow"?"SQUAD: FOLLOW ME":x.order==="capture"?"SQUAD: CAPTURE THE POINT":"SQUAD: DEFEND THE BASE")):x.kind==="ionStorm"?Tt.alert("ION STORM — RADAR DOWN"):x.kind==="meteorInbound"?Tt.alert("METEOR INBOUND"):x.kind==="missileLock"||(x.kind==="selfDestructArmed"&&x.id===Ye?Tt.alert("SELF-DESTRUCT ARMED — 10s"):x.kind==="bombTelegraph"?kp=n:x.kind==="artilleryCalled"&&Tt.alert("ARTILLERY INBOUND — 4 SHELLS"));if(x.kind==="fire"&&x.owner===Ye&&(En=Math.min(.35,En+.035)),x.kind==="explosion"){const D=Math.hypot(x.pos[0]-de.x,x.pos[2]-de.z);En=Math.min(1,En+MA(D,x.radius,x.source))}if(x.kind==="tankKilled"&&x.id===Ye&&(En=Math.min(.8,En+.3)),x.kind==="tankKilled"){if(x.id===Ye){Mp=x.by,ut=AA(n,x.pos,x.by,N.bomber?.id??null),ic=`KILLED BY: ${bA({by:x.by,cause:x.cause,source:x.source,killerKind:x.by===null?void 0:N.brains.get(x.by)?.kind})}`,ai=null;const D=x.by!==null?On.get(x.by)?.name:null;Vi.push({text:x.cause==="selfDestruct"?"YOU SELF-DESTRUCTED":x.by===null?"THE ZONE KILLED YOU":D?`${D} KILLED YOU`:"ENEMY KILLED YOU",born:n})}else if(x.by===Ye){const D=On.get(x.id)?.name;Vi.push({text:D?`YOU KILLED ${D}`:`YOU KILLED ${N.brains.get(x.id)?.kind==="super"?"SUPERTANK":"TANK"}`,born:n})}else if(x.cause==="selfDestruct")Vi.push({text:"ENEMY SELF-DESTRUCTED",born:n});else if(Xe){const D=x.by!==null?On.get(x.by)?.name:null,F=On.get(x.id)?.name;D?Vi.push({text:`${D} KILLED ${F??"TANK"}`,born:n}):F&&Vi.push({text:`${F} DESTROYED`,born:n})}}else x.kind==="kill"&&x.by===Ye&&Vi.push({text:x.what==="bomber"?"YOU DOWNED BOMBER":"YOU DOWNED MISSILE",born:n});if(x.kind==="blockDestroyed"&&x.by!==Ye&&Math.hypot(x.pos[0]-de.x,x.pos[2]-de.z)<4&&(En=Math.min(.5,En+yA(Math.hypot(x.pos[0]-de.x,x.pos[2]-de.z)))),x.kind==="fire"){const D=x.owner===Ye?$u(de):null,F=D?.[0]??x.pos[0],S=D?.[1]??x.pos[1],_=D?.[2]??x.pos[2];for(let U=0;U<8;U++)Ut.spawn(F,S,_,x.dir[0]*12+(Math.random()-.5)*6,x.dir[1]*12+(Math.random()-.5)*6,x.dir[2]*12+(Math.random()-.5)*6,.15,Ae.tracer[0],Ae.tracer[1],Ae.tracer[2],.6)}else if(x.kind==="blockDestroyed")for(let D=0;D<6;D++)Ut.spawn(x.pos[0],x.pos[1],x.pos[2],(Math.random()-.5)*8,Math.random()*6,(Math.random()-.5)*8,.4,Ae.spark[0],Ae.spark[1],Ae.spark[2],.4);else if(x.kind==="shellImpact"){Nl(x.pos[0],x.pos[2],1.2);for(let D=0;D<10;D++)Ut.spawn(x.pos[0],x.pos[1]+.1,x.pos[2],(Math.random()-.5)*7,Math.random()*5,(Math.random()-.5)*7,.35,Ae.spark[0],Ae.spark[1],Ae.spark[2],.4)}else if(x.kind==="explosion"){x.pos[1]<5&&Nl(x.pos[0],x.pos[2],x.radius);for(let D=0;D<40;D++){const F=Math.random()*Math.PI*2,S=4+Math.random()*8;Ut.spawn(x.pos[0],x.pos[1]+.2,x.pos[2],Math.sin(F)*S,Math.random()*9,Math.cos(F)*S,.7,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],.8)}}else if(x.kind==="tankKilled"){Nl(x.pos[0],x.pos[2],2.5);for(let D=0;D<60;D++){const F=Math.random()*Math.PI*2,S=3+Math.random()*10;Ut.spawn(x.pos[0],x.pos[1],x.pos[2],Math.sin(F)*S,Math.random()*12,Math.cos(F)*S,1,Ae.hazard[0],Ae.hazard[1],Ae.hazard[2],.9)}}}const O=de.alive||Xe?[]:Y0(N.tanks,Ye);if(!de.alive&&ut){const x=ut.stage,D=ut.killerId,F=D!==null&&(N.bomber?.alive===!0&&N.bomber.id===D||O.some(S=>S.id===D));ut=RA(ut,n,F),x==="explosion"&&ut.stage==="killer"&&!ut.focusPos&&(ut={...ut,focusPos:[Be.position.x,Be.position.y,Be.position.z]})}const w=!ut||ut.stage==="spectator";de.alive?ai=null:w&&O.length&&(ai===null?ai=O.find(x=>x.id===Mp)?.id??O[0].id:O.some(x=>x.id===ai)||(ai=O[0].id));const L=w?O.find(x=>x.id===ai)??null:null;N.phase==="over"&&!Up&&w&&(Up=!0,g2()),pr.group.position.set(Ct.x,0,Ct.z),pr.group.rotation.y=Ct.heading,gn.group.position.set(de.turretPivot.x,de.turretPivot.y,de.turretPivot.z),gn.group.rotation.y=Ct.turretYaw,gn.group.rotation.x=-Ct.gunPitch;const G=N.artilleryAim!==null||N.tick<N.artilleryWatchUntil;if(po.near=G?300:60,po.far=G?900:260,Il=!1,bt&&Me.director&&(!Me.directorFirstPerson||!de.alive))b2(t),po.near=300,po.far=1200;else if(bt&&Me.director&&Me.directorFirstPerson)Oa.set(0,de.turret.size.y*le+.25,-.9),gn.group.updateWorldMatrix(!0,!1),Be.position.copy(Oa).applyMatrix4(gn.group.matrixWorld),Be.quaternion.setFromRotationMatrix(gn.group.matrixWorld).multiply(Fp);else if(ac.cam)Be.position.set(...ac.cam.p),Be.lookAt(...ac.cam.l);else if(G)Il=!0,Be.position.set(0,f2,.01),Be.lookAt(0,0,0);else if(!Xe&&ut?.stage==="explosion"){const D=(n-ut.startedAt)/1e3*.25;Be.position.set(ut.pos[0]+Math.sin(D)*7,ut.pos[1]+3.5,ut.pos[2]+Math.cos(D)*7),Be.lookAt(ut.pos[0],ut.pos[1],ut.pos[2])}else if(!Xe&&ut?.stage==="killer"){ut.focusPos&&Be.position.set(...ut.focusPos);const x=ut.killerId,D=N.bomber?.alive&&N.bomber.id===x?N.bomber:null,F=N.tanks.find(S=>S.alive&&S.id===x);D?Be.lookAt(D.pos[0],D.pos[1],D.pos[2]):F?(sr(F,Gt),Be.lookAt(Gt.x,1.2,Gt.z)):Be.lookAt(ut.pos[0],ut.pos[1],ut.pos[2])}else if(!de.alive&&L)sr(L,xp),qp(xp);else if(!de.alive)Be.position.set(Ct.x+6,4,Ct.z+6),Be.lookAt(Ct.x,1,Ct.z);else if(N.bomber?.playerControlled){const x=N.bomber;co(x,Ke),id&&N.bomberAim?(Be.position.set(Ke.x-x.dir[0]*1.5,Ke.y-4,Ke.z-x.dir[2]*1.5),Be.lookAt(N.bomberAim.x,.3,N.bomberAim.z)):(Be.position.set(Ke.x-x.dir[0]*18,Ke.y+6,Ke.z-x.dir[2]*18),Be.lookAt(Ke.x+x.dir[0]*20,Ke.y-2,Ke.z+x.dir[2]*20))}else Ai?qp(Ct):(Oa.set(0,de.turret.size.y*le+.25,-.9),gn.group.updateWorldMatrix(!0,!1),Be.position.copy(Oa).applyMatrix4(gn.group.matrixWorld),Be.quaternion.setFromRotationMatrix(gn.group.matrixWorld).multiply(Fp));Me.shake&&!r&&!(bt&&Me.director&&!Me.directorFirstPerson)&&En>.001&&ut?.stage!=="killer"&&(Be.position.x+=(Math.random()-.5)*En,Be.position.y+=(Math.random()-.5)*En,Be.position.z+=(Math.random()-.5)*En),Be.getWorldDirection(Pa),La.set(0,1,0).applyQuaternion(Be.quaternion),Zt.update(t,{active:St&&N.phase==="play"&&!r,localAttached:s,local:de,command:o,world:N,listener:{x:Be.position.x,y:Be.position.y,z:Be.position.z,fx:Pa.x,fy:Pa.y,fz:Pa.z,ux:La.x,uy:La.y,uz:La.z}});const V=performance.now()-d;rt.info.reset();const ee=performance.now();di.render(n/1e3);const W=performance.now()-ee,$=rt.info.render.calls,J=rt.info.render.triangles;let te=null;const ye=performance.now();if(de.alive&&!i){const x=Iu(de),D=Gr(de,[0,le,de.turret.size.z/2*le+.15]),F=wE(N,D,x,400,0);Ht[0]=D[0],Ht[1]=D[1],Ht[2]=D[2],Ht[3]=F.pos[0],Ht[4]=F.pos[1],Ht[5]=F.pos[2];const S=.5;Ht[6]=F.pos[0]-S,Ht[7]=F.pos[1],Ht[8]=F.pos[2],Ht[9]=F.pos[0]+S,Ht[10]=F.pos[1],Ht[11]=F.pos[2],Ht[12]=F.pos[0],Ht[13]=F.pos[1],Ht[14]=F.pos[2]-S,Ht[15]=F.pos[0],Ht[16]=F.pos[1],Ht[17]=F.pos[2]+S,Qr(sc,Ht),sc.visible=!0,!G&&!N.bomber?.playerControlled&&(Be.updateMatrixWorld(),io.set(F.pos[0],F.pos[1],F.pos[2]).project(Be),io.z>-1&&io.z<1&&(te={x:io.x*.5+.5,y:.5-io.y*.5,distance:Math.hypot(F.pos[0]-D[0],F.pos[1]-D[1],F.pos[2]-D[2]),hit:F.hit!=="max",moon:F.hit==="max"&&CA(D,x)}))}else sc.visible=!1;if(te){if(!dt.active)dt.x=te.x,dt.y=te.y,dt.distance=te.distance,dt.hit=te.hit,dt.moon=te.moon,dt.missFrames=0,dt.moonFrames=0,dt.active=!0;else{const x=1-Math.exp(-t/(Ai?.11:.04)),D=1-Math.exp(-t/(Ai?.3:.12));dt.x+=(te.x-dt.x)*x,dt.y+=(te.y-dt.y)*x,dt.distance+=(te.distance-dt.distance)*D,te.hit?(dt.hit=!0,dt.missFrames=0):++dt.missFrames>(Ai?6:2)&&(dt.hit=!1),te.moon?(dt.moon=!0,dt.moonFrames=6):dt.moonFrames>0?dt.moonFrames--:dt.moon=!1}te={x:dt.x,y:dt.y,distance:dt.distance,hit:dt.hit,moon:dt.moon}}else dt.active=!1;const ze=performance.now()-ye,qe=performance.now(),ke=new Set,Q=new Map,ie=new Map;for(const x of N.tanks)sr(x,Gt),Q.set(x.id,Gt.heading),ie.set(x.id,Gt.turretYaw),(N.brains.get(x.id)?.kind==="super"||x.variant==="super")&&ke.add(x.id);const ve=N.structures.filter(x=>(x.kind==="scan"||x.kind==="beacon"&&x.owner===Ye)&&x.grid.cells.some(D=>D)).map(x=>({x:x.x,z:x.z}));for(;rr.length&&n-rr[0].born>=1200;)rr.shift();const Fe=rr.map(x=>({x:x.x,z:x.z,progress:zb(n,x.born)})).filter(x=>x.progress!==null),ge=N.abilities.get(Ye),Ze=N.bases.find(x=>x.team===de.team),zt=N.mode==="tdm"&&de.alive&&Ze!==void 0&&Math.hypot(de.x-Ze.repairX,de.z-Ze.repairZ)<=Ze.repairRadius,k=ge?Math.max(0,ge.cooldownUntil-N.tick):0,gt=ge?Math.max(1,w1(ge.id)):1,Oe=ge?Pu(ge.id):!1,Ue=N.mode==="tdm"?N.tanks.filter(x=>x.id!==Ye&&x.alive&&x.team===de.team).map(x=>(sr(x,Gt),{id:x.id,x:Gt.x,z:Gt.z,heading:Gt.heading,turretYaw:Gt.turretYaw,super:N.brains.get(x.id)?.kind==="super"})):[],Se=ge?Om.find(x=>x.id===ge.id):void 0,be=ge&&Se&&wc.includes(ge.id)?{code:Se.code,charges:Oe?ge.charges:null,cooldownFrac:k<=0?1:1-k/gt,cooldownSeconds:Math.ceil(k/60)}:null;Tt.draw({tick:N.tick,heading:Ct.heading,turretYaw:Ct.turretYaw,x:Ct.x,z:Ct.z,radarRange:Es,known:N.awareness.get(Ye),contactColors:Xe?new Map([...On.values()].filter(x=>x.id!==Ye).map(x=>[x.id,N.mode==="tdm"?de.team===0?16729139:3800939:x.color])):new Map,tankHeadings:Q,tankTurrets:ie,missiles:N.missiles.map(x=>({id:x.id,x:x.pos[0],z:x.pos[2],heading:Math.atan2(x.dir[0],x.dir[2]),targeted:x.targetId===Ye,scale:x.scale,mode:x.mode,owner:x.owner,owned:x.owner===Ye})),missileLocks:N.missiles.filter(x=>x.alive&&x.targetId===Ye).length,pointDefense:de.pointDefense===!0,scanners:ve,scanPulses:Fe,bomber:N.bomber?{x:N.bomber.pos[0],z:N.bomber.pos[2],heading:Math.atan2(N.bomber.dir[0],N.bomber.dir[2])}:null,bomberBlip:N.bomber?.playerControlled===!0||n-kp<3e3,superIds:ke,storm:N.stormUntil>N.tick,score:Xe?Fn?.score??0:N.score,lives:Xe?Fn?.lives??0:N.lives,mode:N.mode,team:de.team,teamScores:N.teamScores,allies:Ue,bases:N.bases.flatMap(x=>x.stages.map(D=>({team:x.team,x:D.x,z:D.z,radius:D.radius}))),captures:N.captures,squadOrder:Wp,repairing:zt,cooldownFrac:1-Math.min(1,de.cooldown/(jm*de.stats.fireRateMul)),secondsLeft:Math.max(0,(N.matchTicks-N.tick)/60),palette:Jn[Me.palette%Jn.length],alive:de.alive,status:_p.get(Ye)??xA(de),killfeed:Vi,threatBearing:fg(),elevation:Ct.gunPitch,aim:te,directorFree:i,selfDestructSeconds:Xe||de.selfDestructTick===null?null:Math.max(0,(de.selfDestructTick-N.tick)/60),spectator:!Xe&&L?{label:_A(L,N.brains.get(L.id)?.kind),secondsLeft:Math.max(0,(N.respawnTick-N.tick)/60)}:null,deathcam:!Xe&&ut&&ut.stage!=="spectator"?ic:null,respawnReady:Xe?!de.alive&&Fn!==null&&Fn.respawnTick>0&&N.tick>=Fn.respawnTick:w&&!de.alive&&N.respawnTick>0&&N.tick>=N.respawnTick,ability:be,mineBlips:N.mines.filter(x=>x.owner===Ye).map(x=>({x:x.x,z:x.z,armed:x.armed})),caltropBlips:N.caltrops.filter(x=>x.owner===Ye).map(x=>({x:x.x,z:x.z})),shieldLines:N.fences.filter(x=>x.owner===Ye&&Di(N,x)).map(x=>({ax:x.ax,az:x.az,bx:x.bx,bz:x.bz})),streak:Xe?Fn?.streak??0:N.playerStreak,powerups:Xe?Fn?.powerups??{missile:!1,supertank:!1,bomber:!1,artillery:!1}:N.powerups,artilleryAim:N.artilleryAim!==null,bomberRun:N.bomber?.playerControlled===!0,bomberSecondsLeft:N.bomber?.playerControlled===!0?Math.max(0,((N.bomber.runUntilTick??N.tick)-N.tick)/60):null,now:n,mobile:td});const ae=performance.now()-qe;if(Uc&&w2({t:n,total:performance.now()-e,sim:c,sync:V,render:W,trace:ze,hud:ae,calls:$,tris:J,structs:N.structures.length,visibleStructs:C,tanks:N.tanks.length,shells:N.shells.length,drones:N.drones.filter(x=>x.alive&&x.active).length,x:Ct.x,z:Ct.z,tick:N.tick}),Fl++,Ga+=t,Ga>=.5&&(Kp=Math.round(Fl/Ga),Fl=0,Ga=0),Me.devMode){const x=ao?` · ${ao.relay?"RELAY":"DIRECT"}${ao.rttMs!==null?` ${ao.rttMs}ms`:""}`:"";Eo.textContent=`FPS ${Kp} · calls ${rt.info.render.calls} · tick ${N.tick} · v ${de.speed.toFixed(1)} m/s · aa ${rc.activeCount} · ${Me.mode}/${Me.ability} · ${Ai?"chase":"scope"} [C]${x}`}}requestAnimationFrame(Eg);window.addEventListener("resize",()=>{Be.aspect=window.innerWidth/window.innerHeight,Be.updateProjectionMatrix(),rt.setSize(window.innerWidth,window.innerHeight),di.resize(window.innerWidth,window.innerHeight);const n=rt.getDrawingBufferSize(new Ie);Im(n.x,n.y,rt.getPixelRatio())});export{I2 as M,L2 as P,B0 as a,Gn as b,Rl as c,yb as d,Di as f,bi as n,D2 as s,hc as t};
